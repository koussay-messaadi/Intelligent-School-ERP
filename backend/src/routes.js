const express = require('express');
const c = require('./controllers');
const { auth, rbac } = require('./middleware');

const router = express.Router();
const ALL = ['admin', 'directeur', 'surveillant_general', 'surveillant', 'professeur', 'eleve'];
const STAFF = ['admin', 'directeur', 'surveillant_general', 'surveillant', 'professeur'];
const MANAGERS = ['admin', 'directeur', 'surveillant_general'];

router.get('/health', (req, res) => res.json({ status: 'ok', service: 'school-erp-api' }));

// Auth
router.post('/auth/register', c.register);
router.post('/auth/login', c.login);
router.get('/auth/me', auth, c.me);

// Dashboard
router.get('/dashboard', auth, rbac(...STAFF), c.dashboard);

// Users
router.get('/users', auth, rbac(...MANAGERS), c.listUsers);

// Students
router.get('/students', auth, rbac(...ALL), c.listStudents);
router.get('/students/:id', auth, rbac(...ALL), c.getStudent);
router.post('/students', auth, rbac(...MANAGERS), c.createStudent);
router.put('/students/:id', auth, rbac(...MANAGERS), c.updateStudent);

// Classes & subjects
router.get('/classes', auth, rbac(...ALL), c.listClasses);
router.post('/classes', auth, rbac(...MANAGERS), c.createClass);
router.get('/subjects', auth, rbac(...ALL), c.listSubjects);
router.post('/subjects', auth, rbac(...MANAGERS), c.createSubject);

// Grades
router.get('/grades', auth, rbac(...ALL), c.listGrades);
router.post('/grades', auth, rbac('admin', 'directeur', 'professeur'), c.createGrade);

// Attendance (one-tap)
router.get('/attendance', auth, rbac(...ALL), c.listAttendance);
router.post('/attendance', auth, rbac('admin', 'directeur', 'surveillant_general', 'surveillant', 'professeur'), c.recordAttendance);

// Tuition
router.get('/invoices', auth, rbac(...ALL), c.listInvoices);
router.post('/invoices', auth, rbac(...MANAGERS), c.createInvoice);
router.post('/invoices/:id/pay', auth, rbac(...MANAGERS), c.payInvoice);

// Bulletins (official Tunisian report cards)
router.get('/bulletins', auth, rbac(...ALL), c.listBulletins);
router.post('/bulletins/generate', auth, rbac(...MANAGERS), c.generateBulletin);

// Dropout risk
router.get('/risks', auth, rbac(...STAFF), c.listRisks);
router.post('/risks/:id/compute', auth, rbac(...STAFF), c.computeStudentRisk);

// AI parent chatbot
router.post('/chatbot/ask', auth, rbac(...ALL), c.askChatbot);
router.get('/chatbot/history', auth, rbac(...ALL), c.chatHistory);

module.exports = router;
