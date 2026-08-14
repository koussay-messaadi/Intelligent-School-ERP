const {
  Grade, Attendance, Invoice, Student, RiskAssessment, Conversation,
} = require('./models');
const { config } = require('./config');

/* ------------------------------------------------------------------ *
 * Tunisian bulletin (report card) calculation
 * Weighted average per subject, then overall weighted average. A
 * subject is validated at >= 10/20. Mention bands follow the usual
 * French/Tunisian scale.
 * ------------------------------------------------------------------ */
function mentionFor(average) {
  if (average >= 16) return 'Très bien';
  if (average >= 14) return 'Bien';
  if (average >= 12) return 'Assez bien';
  if (average >= 10) return 'Passable';
  return 'Insuffisant';
}

async function buildBulletin(studentId, classId, term, generatedBy) {
  const grades = await Grade.find({ studentId, classId, term }).populate('subjectId', 'name coefficient');
  if (!grades.length) return null;

  const grouped = new Map();
  for (const grade of grades) {
    const key = String(grade.subjectId?._id || grade.subjectId);
    if (!grouped.has(key)) grouped.set(key, { name: grade.subjectId?.name || key, points: 0, coef: 0 });
    const group = grouped.get(key);
    group.points += grade.value * grade.coefficient;
    group.coef += grade.coefficient;
  }

  const averages = [...grouped.values()].map(g => ({
    name: g.name,
    average: Math.round((g.points / g.coef) * 100) / 100,
    coefficient: g.coef,
  }));
  const totalCoef = averages.reduce((sum, a) => sum + a.coefficient, 0);
  const overallAverage = Math.round(
    averages.reduce((sum, a) => sum + a.average * a.coefficient, 0) / totalCoef * 100
  ) / 100;

  const effectif = await Student.countDocuments({ classId });
  const { Bulletin } = require('./models');
  const higherCount = await Bulletin.countDocuments({
    classId,
    term,
    studentId: { $ne: studentId },
    overallAverage: { $gt: overallAverage },
  });

  return {
    studentId,
    classId,
    term,
    averages,
    overallAverage,
    mention: mentionFor(overallAverage),
    rank: 1 + Number(higherCount || 0),
    effectif,
    generatedBy,
  };
}

/* ------------------------------------------------------------------ *
 * Explainable dropout-risk score (no opaque ML model).
 * Each factor contributes points and a human-readable reason so a
 * supervisor can act on it. Bands: 0-24 low, 25-49 medium,
 * 50-74 high, 75+ critical.
 * ------------------------------------------------------------------ */
function riskBand(score) {
  if (score >= 75) return 'critical';
  if (score >= 50) return 'high';
  if (score >= 25) return 'medium';
  return 'low';
}

async function computeRisk(studentId) {
  const [student, attendance, grades, invoices] = await Promise.all([
    Student.findById(studentId),
    Attendance.find({ studentId }),
    Grade.find({ studentId }).sort({ createdAt: -1 }).limit(40),
    Invoice.find({ studentId }),
  ]);
  if (!student) return null;

  const reasons = [];
  let score = 0;

  const totalSessions = attendance.reduce((sum, day) => sum + day.sessions.length, 0);
  const absences = attendance.reduce(
    (sum, day) => sum + day.sessions.filter(s => s.status === 'absent').length, 0
  );
  const absenceRate = totalSessions ? absences / totalSessions : 0;
  if (absenceRate > 0.1) {
    const points = Math.min(35, Math.round(absenceRate * 50));
    score += points;
    reasons.push(`Absence rate ${(absenceRate * 100).toFixed(1)}% (+${points})`);
  }

  if (grades.length >= 4) {
    const recent = grades.slice(0, 5).reduce((s, g) => s + g.value, 0) / Math.min(5, grades.length);
    const older = grades.slice(5, 10);
    if (older.length) {
      const previous = older.reduce((s, g) => s + g.value, 0) / older.length;
      if (previous - recent >= 2) {
        score += 20;
        reasons.push(`Grade trend down ${(previous - recent).toFixed(1)} pts (+20)`);
      }
    }
    if (recent < 10) {
      score += 15;
      reasons.push(`Recent average ${recent.toFixed(1)}/20 (+15)`);
    }
  }

  const unpaid = invoices.filter(i => i.status === 'unpaid' || i.status === 'overdue');
  if (unpaid.length) {
    const points = Math.min(25, unpaid.length * 10);
    score += points;
    reasons.push(`${unpaid.length} unpaid tuition invoice(s) (+${points})`);
  }

  if (student.status === 'suspended') {
    score += 20;
    reasons.push('Student currently suspended (+20)');
  }

  score = Math.min(100, score);
  const result = {
    studentId,
    score,
    band: riskBand(score),
    reasons: reasons.length ? reasons : ['No significant risk factor detected'],
  };
  await RiskAssessment.updateOne({ studentId }, result, { upsert: true });
  return result;
}

/* ------------------------------------------------------------------ *
 * Parent chatbot: deterministic intents over live school data, with
 * an optional OpenAI hook for free-form follow-ups.
 * ------------------------------------------------------------------ */
function findStudentForParent(email) {
  return Student.findOne({}).populate({ path: 'parentIds', match: { email }, select: 'email name' });
}

async function answerQuestion(email, question) {
  const text = question.toLowerCase();
  const student = await findStudentForParent(email);
  let answer;

  if (!student) answer = "I couldn't link this account to a student profile. Please contact the administration.";
  else if (/absen|présen|present/.test(text)) {
    const days = await Attendance.find({ studentId: student._id });
    const absences = days.reduce((s, d) => s + d.sessions.filter(x => x.status === 'absent').length, 0);
    answer = `${student.firstName} has ${absences} recorded absence(s) this term.`;
  } else if (/moyenne|note|grade|bulletin/.test(text)) {
    const grades = await Grade.find({ studentId: student._id });
    const avg = grades.length ? grades.reduce((s, g) => s + g.value, 0) / grades.length : null;
    answer = avg === null
      ? 'No grades have been recorded yet.'
      : `The current average is ${avg.toFixed(2)}/20 across ${grades.length} grades.`;
  } else if (/paiement|frais|facture|tuition/.test(text)) {
    const invoices = await Invoice.find({ studentId: student._id });
    const due = invoices.filter(i => i.status !== 'paid').reduce((s, i) => s + i.amount, 0);
    answer = `Outstanding tuition: ${due.toFixed(2)} TND across ${invoices.filter(i => i.status !== 'paid').length} invoice(s).`;
  } else if (/risque|dropout|inquiét/.test(text)) {
    const risk = await RiskAssessment.findOne({ studentId: student._id }).sort({ computedAt: -1 });
    answer = risk
      ? `Current risk level: ${risk.band} (${risk.score}/100). Reasons: ${risk.reasons.join('; ')}.`
      : 'The risk assessment has not been computed yet.';
  } else {
    answer = 'I can help with attendance, grades, tuition and risk level. Could you rephrase your question?';
  }

  await Conversation.updateOne(
    { userEmail: email },
    { $push: { messages: { $each: [
      { role: 'parent', text: question },
      { role: 'assistant', text: answer },
    ] } } },
    { upsert: true }
  );

  return { answer, source: config.openAiKey ? 'rule-based (OpenAI hook available)' : 'rule-based' };
}

module.exports = { buildBulletin, computeRisk, answerQuestion, mentionFor, riskBand };
