/* Demo data for local development. Never run against production. */
require('dotenv').config();
const bcrypt = require('bcryptjs');
const { connectDatabase } = require('./config');
const {
  User, Student, Classroom, Subject, Grade, Attendance, Invoice, RiskAssessment,
} = require('./models');
const { computeRisk } = require('./services');

const DEMO_PASSWORD = 'password123';

(async () => {
  await connectDatabase();
  await Promise.all([
    User.deleteMany({}), Student.deleteMany({}), Classroom.deleteMany({}),
    Subject.deleteMany({}), Grade.deleteMany({}), Attendance.deleteMany({}),
    Invoice.deleteMany({}), RiskAssessment.deleteMany({}),
  ]);

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const roles = [
    ['admin', 'Admin'], ['directeur', 'Director'], ['surveillant_general', 'General Supervisor'],
    ['surveillant', 'Floor Supervisor'], ['professeur', 'Teacher'], ['eleve', 'Student/Parent'],
  ];
  const users = {};
  for (const [role, label] of roles) {
    users[role] = await User.create({
      name: label,
      email: `${role}@esprit.tn`,
      passwordHash,
      role,
    });
  }

  const classroom = await Classroom.create({
    name: '3A Info', level: '3e année', section: 'Informatique', capacity: 30,
    supervisorId: users.surveillant._id,
  });

  const subjects = await Subject.insertMany([
    { name: 'Mathématiques', code: 'MATH', coefficient: 4, teacherId: users.professeur._id, classId: classroom._id },
    { name: 'Algorithmique', code: 'ALGO', coefficient: 3, teacherId: users.professeur._id, classId: classroom._id },
    { name: 'Réseaux', code: 'RSX', coefficient: 2, teacherId: users.professeur._id, classId: classroom._id },
  ]);

  const students = await Student.insertMany([
    { firstName: 'Mohamed', lastName: 'Ben Ali', matricule: 'E001', classId: classroom._id, parentIds: [users.eleve._id] },
    { firstName: 'Ines', lastName: 'Trabelsi', matricule: 'E002', classId: classroom._id },
    { firstName: 'Ayoub', lastName: 'Slimi', matricule: 'E003', classId: classroom._id },
  ]);
  await User.updateOne({ _id: users.eleve._id }, { studentId: students[0]._id });
  await Classroom.updateOne({ _id: classroom._id }, { studentIds: students.map(s => s._id) });

  const grades = [];
  for (const student of students) {
    for (const subject of subjects) {
      for (const term of [1, 2]) {
        grades.push({
          studentId: student._id, subjectId: subject._id, classId: classroom._id,
          value: 9 + Math.floor(Math.random() * 10), coefficient: subject.coefficient,
          term, teacherId: users.professeur._id,
        });
      }
    }
  }
  await Grade.insertMany(grades);

  const attendance = [];
  for (const student of students) {
    for (let day = 1; day <= 10; day++) {
      attendance.push({
        studentId: student._id, classId: classroom._id,
        date: `2026-11-${String(day).padStart(2, '0')}`,
        sessions: subjects.map(subject => ({
          subjectId: subject._id,
          status: Math.random() > 0.9 ? 'absent' : 'present',
        })),
        recordedBy: users.surveillant._id,
      });
    }
  }
  await Attendance.insertMany(attendance);

  await Invoice.insertMany(students.map((student, i) => ({
    studentId: student._id,
    reference: `FACT-2026-${String(i + 1).padStart(4, '0')}`,
    label: 'Frais de scolarité — 1er trimestre',
    amount: 1200,
    dueDate: new Date('2026-12-31'),
    status: i === 2 ? 'unpaid' : 'paid',
    payments: i === 2 ? [] : [{ amount: 1200, date: new Date(), method: 'cash' }],
  })));

  for (const student of students) await computeRisk(student._id);

  console.log('\nSeed complete.');
  console.log(`Demo password for all accounts: ${DEMO_PASSWORD}`);
  for (const [role] of roles) console.log(`  ${role}@esprit.tn  (${role})`);
  process.exit(0);
})().catch(error => {
  console.error('[seed] failed:', error);
  process.exit(1);
});
