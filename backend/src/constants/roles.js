/**
 * Canonical role keys used by both the API and the React dashboards.
 * Keep these strings stable: the frontend derives dashboard routes from them.
 */
export const ROLES = Object.freeze({
  ADMIN: 'admin',
  DIRECTOR: 'directeur',
  GENERAL_SUPERVISOR: 'surveillant_general',
  FLOOR_SUPERVISOR: 'surveillant',
  TEACHER: 'professeur',
  STUDENT: 'eleve',
});

export const ROLE_VALUES = Object.freeze(Object.values(ROLES));

export const ROLE_LABELS = Object.freeze({
  [ROLES.ADMIN]: 'Administrateur Système',
  [ROLES.DIRECTOR]: 'Directeur Général',
  [ROLES.GENERAL_SUPERVISOR]: 'Surveillant Général',
  [ROLES.FLOOR_SUPERVISOR]: "Surveillant d'Étage",
  [ROLES.TEACHER]: 'Professeur',
  [ROLES.STUDENT]: 'Élève / Espace Parent',
});

/** Roles allowed to read every student record. */
export const SCHOOL_WIDE_ROLES = Object.freeze([
  ROLES.ADMIN,
  ROLES.DIRECTOR,
  ROLES.GENERAL_SUPERVISOR,
]);

/** Roles that can record attendance. */
export const ATTENDANCE_ROLES = Object.freeze([
  ROLES.ADMIN,
  ROLES.DIRECTOR,
  ROLES.GENERAL_SUPERVISOR,
  ROLES.FLOOR_SUPERVISOR,
  ROLES.TEACHER,
]);

/** Roles that can write grades. */
export const GRADE_ROLES = Object.freeze([
  ROLES.ADMIN,
  ROLES.DIRECTOR,
  ROLES.TEACHER,
]);

export const TRIMESTERS = Object.freeze([1, 2, 3]);

export const ATTENDANCE_STATUS = Object.freeze([
  'present',
  'absent',
  'late',
  'excused',
]);
