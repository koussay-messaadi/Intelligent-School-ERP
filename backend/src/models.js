const mongoose = require('mongoose');
const { Schema } = mongoose;

const ROLES = ['admin', 'directeur', 'surveillant_general', 'surveillant', 'professeur', 'eleve'];

const userSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ROLES, required: true, index: true },
  phone: String,
  studentId: { type: Schema.Types.ObjectId, ref: 'Student' },
  active: { type: Boolean, default: true },
}, { timestamps: true });

const studentSchema = new Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  matricule: { type: String, required: true, unique: true, uppercase: true },
  dateOfBirth: Date,
  classId: { type: Schema.Types.ObjectId, ref: 'Classroom', index: true },
  parentIds: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  status: { type: String, enum: ['active', 'suspended', 'graduated'], default: 'active' },
}, { timestamps: true });

const classroomSchema = new Schema({
  name: { type: String, required: true, trim: true },
  level: { type: String, required: true },
  section: String,
  capacity: { type: Number, default: 30 },
  supervisorId: { type: Schema.Types.ObjectId, ref: 'User' },
  studentIds: [{ type: Schema.Types.ObjectId, ref: 'Student' }],
}, { timestamps: true });

const subjectSchema = new Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  coefficient: { type: Number, default: 1, min: 1 },
  teacherId: { type: Schema.Types.ObjectId, ref: 'User' },
  classId: { type: Schema.Types.ObjectId, ref: 'Classroom' },
}, { timestamps: true });

const gradeSchema = new Schema({
  studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true, index: true },
  subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
  classId: { type: Schema.Types.ObjectId, ref: 'Classroom', required: true },
  value: { type: Number, required: true, min: 0, max: 20 },
  coefficient: { type: Number, default: 1 },
  term: { type: Number, enum: [1, 2, 3], required: true },
  teacherId: { type: Schema.Types.ObjectId, ref: 'User' },
  comment: String,
}, { timestamps: true });

const attendanceSchema = new Schema({
  studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true, index: true },
  classId: { type: Schema.Types.ObjectId, ref: 'Classroom', required: true },
  date: { type: String, required: true }, // YYYY-MM-DD, index with student
  sessions: [{
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject' },
    status: { type: String, enum: ['present', 'absent', 'late', 'excused'], default: 'present' },
  }],
  recordedBy: { type: Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });
attendanceSchema.index({ studentId: 1, date: 1 }, { unique: true });

const invoiceSchema = new Schema({
  studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true, index: true },
  reference: { type: String, required: true, unique: true },
  label: { type: String, required: true },
  amount: { type: Number, required: true, min: 0 },
  dueDate: Date,
  status: { type: String, enum: ['unpaid', 'partial', 'paid', 'overdue'], default: 'unpaid' },
  payments: [{ amount: Number, date: Date, method: String }],
}, { timestamps: true });

const bulletinSchema = new Schema({
  studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true, index: true },
  classId: { type: Schema.Types.ObjectId, ref: 'Classroom', required: true },
  term: { type: Number, enum: [1, 2, 3], required: true },
  averages: [{
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject' },
    name: String,
    average: Number,
    coefficient: Number,
  }],
  overallAverage: Number,
  mention: String,
  rank: Number,
  effectif: Number,
  generatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

const riskSchema = new Schema({
  studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true, index: true },
  score: { type: Number, required: true, min: 0, max: 100 },
  band: { type: String, enum: ['low', 'medium', 'high', 'critical'] },
  reasons: [String],
  computedAt: { type: Date, default: Date.now },
}, { timestamps: true });

const conversationSchema = new Schema({
  userEmail: { type: String, required: true, index: true },
  messages: [{
    role: { type: String, enum: ['parent', 'assistant'] },
    text: String,
    at: { type: Date, default: Date.now },
  }],
}, { timestamps: true });

module.exports = {
  ROLES,
  User: mongoose.model('User', userSchema),
  Student: mongoose.model('Student', studentSchema),
  Classroom: mongoose.model('Classroom', classroomSchema),
  Subject: mongoose.model('Subject', subjectSchema),
  Grade: mongoose.model('Grade', gradeSchema),
  Attendance: mongoose.model('Attendance', attendanceSchema),
  Invoice: mongoose.model('Invoice', invoiceSchema),
  Bulletin: mongoose.model('Bulletin', bulletinSchema),
  RiskAssessment: mongoose.model('RiskAssessment', riskSchema),
  Conversation: mongoose.model('Conversation', conversationSchema),
};
