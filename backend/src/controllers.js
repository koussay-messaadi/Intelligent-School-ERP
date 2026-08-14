const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { config } = require('./config');
const models = require('./models');
const { buildBulletin, computeRisk, answerQuestion } = require('./services');
const { asyncHandler } = require('./middleware');

const {
  User, Student, Classroom, Subject, Grade, Attendance, Invoice, Bulletin, RiskAssessment, Conversation,
} = models;

const sign = user => jwt.sign(
  { sub: user._id.toString(), role: user.role, name: user.name, email: user.email },
  config.jwtSecret,
  { expiresIn: config.jwtExpiresIn }
);

/* ---------------- auth ---------------- */
exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, role = 'eleve' } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'name, email and password required' });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash, role });
  res.status(201).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token: sign(user) });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+passwordHash');
  if (!user || !user.active || !(await bcrypt.compare(password || '', user.passwordHash))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  res.json({
    token: sign(user),
    user: {
      id: user._id, name: user.name, email: user.email, role: user.role,
      roleLabel: user.role.replace(/_/g, ' '), studentId: user.studentId,
    },
  });
});

exports.me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.sub).select('-passwordHash');
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

/* ---------------- users & students ---------------- */
exports.listUsers = asyncHandler(async (req, res) => {
  res.json(await User.find().select('-passwordHash').sort({ createdAt: -1 }));
});

exports.listStudents = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.classId) filter.classId = req.query.classId;
  if (req.query.status) filter.status = req.query.status;
  res.json(await Student.find(filter).populate('classId', 'name level').sort({ lastName: 1 }));
});

exports.getStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id).populate('classId', 'name level');
  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json(student);
});

exports.createStudent = asyncHandler(async (req, res) => {
  res.status(201).json(await Student.create(req.body));
});

exports.updateStudent = asyncHandler(async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json(student);
});

/* ---------------- classes & subjects ---------------- */
exports.listClasses = asyncHandler(async (req, res) => {
  res.json(await Classroom.find().populate('supervisorId', 'name').sort({ level: 1, name: 1 }));
});

exports.createClass = asyncHandler(async (req, res) => {
  res.status(201).json(await Classroom.create(req.body));
});

exports.listSubjects = asyncHandler(async (req, res) => {
  const filter = req.query.classId ? { classId: req.query.classId } : {};
  res.json(await Subject.find(filter).populate('teacherId', 'name'));
});

exports.createSubject = asyncHandler(async (req, res) => {
  res.status(201).json(await Subject.create(req.body));
});

/* ---------------- grades ---------------- */
exports.listGrades = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.studentId) filter.studentId = req.query.studentId;
  if (req.query.term) filter.term = Number(req.query.term);
  res.json(await Grade.find(filter).populate('subjectId', 'name coefficient').sort({ createdAt: -1 }));
});

exports.createGrade = asyncHandler(async (req, res) => {
  const grade = await Grade.create({ ...req.body, teacherId: req.user.sub });
  res.status(201).json(grade);
});

/* ---------------- one-tap attendance ---------------- */
exports.recordAttendance = asyncHandler(async (req, res) => {
  const { studentId, classId, date, sessions, status = 'present', subjectId } = req.body;
  if (!studentId || !classId || !date) {
    return res.status(400).json({ error: 'studentId, classId and date are required' });
  }
  const sessionList = Array.isArray(sessions)
    ? sessions
    : [{ subjectId, status }];
  const attendance = await Attendance.findOneAndUpdate(
    { studentId, date },
    {
      $set: { classId, sessions: sessionList, recordedBy: req.user.sub },
      $setOnInsert: { studentId, date },
    },
    { new: true, upsert: true, runValidators: true }
  );
  res.json(attendance);
});

exports.listAttendance = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.studentId) filter.studentId = req.query.studentId;
  if (req.query.date) filter.date = req.query.date;
  res.json(await Attendance.find(filter).sort({ date: -1 }));
});

/* ---------------- tuition ---------------- */
exports.listInvoices = asyncHandler(async (req, res) => {
  const filter = req.query.studentId ? { studentId: req.query.studentId } : {};
  res.json(await Invoice.find(filter).populate('studentId', 'firstName lastName matricule').sort({ dueDate: -1 }));
});

exports.createInvoice = asyncHandler(async (req, res) => {
  res.status(201).json(await Invoice.create(req.body));
});

exports.payInvoice = asyncHandler(async (req, res) => {
  const { amount, method = 'cash' } = req.body;
  const invoice = await Invoice.findById(req.params.id);
  if (!invoice) return res.status(404).json({ error: 'Invoice not found' });
  invoice.payments.push({ amount, date: new Date(), method });
  const paid = invoice.payments.reduce((s, p) => s + p.amount, 0);
  invoice.status = paid >= invoice.amount ? 'paid' : 'partial';
  await invoice.save();
  res.json(invoice);
});

/* ---------------- bulletins ---------------- */
exports.generateBulletin = asyncHandler(async (req, res) => {
  const { studentId, classId, term } = req.body;
  const data = await buildBulletin(studentId, classId, Number(term), req.user.sub);
  if (!data) return res.status(404).json({ error: 'No grades found for this bulletin' });
  const bulletin = await Bulletin.findOneAndUpdate(
    { studentId, classId, term: Number(term) }, data, { new: true, upsert: true }
  );
  res.status(201).json(bulletin);
});

exports.listBulletins = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.studentId) filter.studentId = req.query.studentId;
  if (req.query.classId) filter.classId = req.query.classId;
  res.json(await Bulletin.find(filter).populate('studentId', 'firstName lastName matricule').sort({ term: -1 }));
});

/* ---------------- dropout risk ---------------- */
exports.computeStudentRisk = asyncHandler(async (req, res) => {
  const result = await computeRisk(req.params.id);
  if (!result) return res.status(404).json({ error: 'Student not found' });
  res.json(result);
});

exports.listRisks = asyncHandler(async (req, res) => {
  res.json(await RiskAssessment.find().populate('studentId', 'firstName lastName matricule').sort({ score: -1 }));
});

/* ---------------- parent chatbot ---------------- */
exports.askChatbot = asyncHandler(async (req, res) => {
  const { question } = req.body;
  if (!question) return res.status(400).json({ error: 'question is required' });
  res.json(await answerQuestion(req.user.email || req.body.email || '', question));
});

exports.chatHistory = asyncHandler(async (req, res) => {
  res.json(await Conversation.findOne({ userEmail: req.user.email }) || { messages: [] });
});

/* ---------------- dashboard stats ---------------- */
exports.dashboard = asyncHandler(async (req, res) => {
  const [students, classes, grades, unpaid, risks] = await Promise.all([
    Student.countDocuments(), Classroom.countDocuments(), Grade.countDocuments(),
    Invoice.countDocuments({ status: { $in: ['unpaid', 'overdue'] } }),
    RiskAssessment.countDocuments({ band: { $in: ['high', 'critical'] } }),
  ]);
  res.json({ students, classes, grades, unpaidInvoices: unpaid, highRiskStudents: risks });
});
