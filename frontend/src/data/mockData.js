/**
 * Données simulées (Mock Data) pour le Collège Privé Excellence - Tunis
 * Système éducatif tunisien (Collège : 7ème, 8ème, 9ème année de base)
 */

// =============================================================================
// 1. MATIÈRES DU PROGRAMME TUNISIEN AVEC COEFFICIENTS
// =============================================================================
export const matieres = [
  { id: 'mat-arabe', code: 'ARA', nom: 'Arabe', coefficient: 3, categorie: 'Langues', couleur: '#10b981' },
  { id: 'mat-francais', code: 'FRA', nom: 'Français', coefficient: 3, categorie: 'Langues', couleur: '#3b82f6' },
  { id: 'mat-anglais', code: 'ANG', nom: 'Anglais', coefficient: 2, categorie: 'Langues', couleur: '#6366f1' },
  { id: 'mat-maths', code: 'MAT', nom: 'Mathématiques', coefficient: 4, categorie: 'Sciences', couleur: '#f59e0b' },
  { id: 'mat-physique', code: 'PHY', nom: 'Sciences Physiques', coefficient: 2, categorie: 'Sciences', couleur: '#ec4899' },
  { id: 'mat-svt', code: 'SVT', nom: 'Sciences de la Vie et de la Terre (SVT)', coefficient: 2, categorie: 'Sciences', couleur: '#14b8a6' },
  { id: 'mat-info', code: 'INF', nom: 'Informatique', coefficient: 1, categorie: 'Technologie', couleur: '#8b5cf6' },
  { id: 'mat-histgeo', code: 'HG', nom: 'Histoire-Géographie', coefficient: 2, categorie: 'Sciences Humaines', couleur: '#f97316' },
  { id: 'mat-civique', code: 'EC', nom: 'Éducation Civique', coefficient: 1, categorie: 'Sciences Humaines', couleur: '#06b6d4' },
  { id: 'mat-islamique', code: 'EI', nom: 'Éducation Islamique', coefficient: 1, categorie: 'Sciences Humaines', couleur: '#059669' },
  { id: 'mat-arts', code: 'ART', nom: 'Éducation Artistique', coefficient: 1, categorie: 'Arts & Sports', couleur: '#d946ef' },
  { id: 'mat-eps', code: 'EPS', nom: 'Éducation Physique', coefficient: 1, categorie: 'Arts & Sports', couleur: '#e11d48' },
];

export const subjects = matieres;

// =============================================================================
// 2. CLASSES DU COLLÈGE
// =============================================================================
export const classes = [
  { id: '7A', nom: '7ème A', niveau: '7ème', effectif: 28, sallePrincipale: 'Salle 101', professeurPrincipalId: 'prof-math-1' },
  { id: '7B', nom: '7ème B', niveau: '7ème', effectif: 27, sallePrincipale: 'Salle 102', professeurPrincipalId: 'prof-fr-1' },
  { id: '8A', nom: '8ème A', niveau: '8ème', effectif: 26, sallePrincipale: 'Salle 201', professeurPrincipalId: 'prof-ar-1' },
  { id: '8B', nom: '8ème B', niveau: '8ème', effectif: 25, sallePrincipale: 'Salle 202', professeurPrincipalId: 'prof-phys-1' },
  { id: '9A', nom: '9ème A', niveau: '9ème', effectif: 29, sallePrincipale: 'Salle 301', professeurPrincipalId: 'prof-ang-1' },
  { id: '9B', nom: '9ème B', niveau: '9ème', effectif: 28, sallePrincipale: 'Salle 302', professeurPrincipalId: 'prof-svt-1' },
];

// =============================================================================
// 3. PROFESSEURS (Au moins 8)
// =============================================================================
export const professeurs = [
  {
    id: 'prof-math-1',
    nom: 'Ben Salah',
    prenom: 'Mohamed',
    email: 'mohamed.bensalah@excellence.tn',
    telephone: '+216 98 450 112',
    matieres: ['mat-maths'],
    classes: ['7ème A', '8ème A', '9ème A'],
    specialite: 'Mathématiques',
    anciennete: '8 ans',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'prof-fr-1',
    nom: 'Trabelsi',
    prenom: 'Salma',
    email: 'salma.trabelsi@excellence.tn',
    telephone: '+216 97 321 654',
    matieres: ['mat-francais'],
    classes: ['7ème A', '7ème B', '8ème B'],
    specialite: 'Français',
    anciennete: '6 ans',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'prof-ar-1',
    nom: 'Hammami',
    prenom: 'Youssef',
    email: 'youssef.hammami@excellence.tn',
    telephone: '+216 22 987 345',
    matieres: ['mat-arabe'],
    classes: ['8ème A', '8ème B', '9ème A', '9ème B'],
    specialite: 'Arabe',
    anciennete: '12 ans',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'prof-ang-1',
    nom: 'Bouzid',
    prenom: 'Monia',
    email: 'monia.bouzid@excellence.tn',
    telephone: '+216 26 123 789',
    matieres: ['mat-anglais'],
    classes: ['7ème A', '8ème A', '9ème A', '9ème B'],
    specialite: 'Anglais',
    anciennete: '5 ans',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'prof-phys-1',
    nom: 'Gharbi',
    prenom: 'Khaled',
    email: 'khaled.gharbi@excellence.tn',
    telephone: '+216 93 456 123',
    matieres: ['mat-physique'],
    classes: ['7ème B', '8ème A', '8ème B', '9ème A'],
    specialite: 'Sciences Physiques',
    anciennete: '9 ans',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'prof-svt-1',
    nom: 'Jelassi',
    prenom: 'Fatma',
    email: 'fatma.jelassi@excellence.tn',
    telephone: '+216 55 678 234',
    matieres: ['mat-svt'],
    classes: ['7ème A', '8ème B', '9ème A', '9ème B'],
    specialite: 'Sciences de la Vie et de la Terre',
    anciennete: '7 ans',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'prof-inf-1',
    nom: 'Chaabane',
    prenom: 'Tarak',
    email: 'tarak.chaabane@excellence.tn',
    telephone: '+216 99 234 876',
    matieres: ['mat-info'],
    classes: ['7ème A', '7ème B', '8ème A', '8ème B', '9ème A', '9ème B'],
    specialite: 'Informatique',
    anciennete: '4 ans',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'prof-hg-1',
    nom: 'Sfar',
    prenom: 'Olfa',
    email: 'olfa.sfar@excellence.tn',
    telephone: '+216 24 567 890',
    matieres: ['mat-histgeo', 'mat-civique'],
    classes: ['7ème A', '8ème A', '9ème A', '9ème B'],
    specialite: 'Histoire-Géographie & Éducation Civique',
    anciennete: '10 ans',
    photo: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'prof-is-1',
    nom: 'Riahi',
    prenom: 'Hichem',
    email: 'hichem.riahi@excellence.tn',
    telephone: '+216 92 111 222',
    matieres: ['mat-islamique'],
    classes: ['7ème A', '7ème B', '8ème A', '8ème B', '9ème A', '9ème B'],
    specialite: 'Éducation Islamique',
    anciennete: '15 ans',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'prof-art-1',
    nom: 'Khelifi',
    prenom: 'Sonia',
    email: 'sonia.khelifi@excellence.tn',
    telephone: '+216 29 888 777',
    matieres: ['mat-arts'],
    classes: ['7ème A', '7ème B', '8ème A', '8ème B', '9ème A', '9ème B'],
    specialite: 'Éducation Artistique',
    anciennete: '6 ans',
    photo: 'https://images.unsplash.com/photo-1534751516642-a171edd2521d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'prof-eps-1',
    nom: 'Mbarki',
    prenom: 'Mehdi',
    email: 'mehdi.mbarki@excellence.tn',
    telephone: '+216 95 333 444',
    matieres: ['mat-eps'],
    classes: ['7ème A', '7ème B', '8ème A', '8ème B', '9ème A', '9ème B'],
    specialite: 'Éducation Physique',
    anciennete: '8 ans',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80'
  }
];

export const professors = professeurs;

// =============================================================================
// 4. ÉLÈVES (Au moins 20 élèves tunisiens)
// =============================================================================
export const eleves = [
  {
    id: 'eleve-1',
    nom: 'Ben Ahmed',
    prenom: 'Yassine',
    dateNaissance: '2011-04-15',
    classe: '9ème A',
    niveau: '9ème',
    email: 'yassine.benahmed@excellence.tn',
    telephone: '+216 98 123 456',
    parent: {
      nom: 'Ben Ahmed',
      prenom: 'Moncef',
      telephone: '+216 98 234 567',
      email: 'moncef.benahmed@gmail.com'
    },
    photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-2',
    nom: 'Trabelsi',
    prenom: 'Nour',
    dateNaissance: '2011-08-22',
    classe: '9ème A',
    niveau: '9ème',
    email: 'nour.trabelsi@excellence.tn',
    telephone: '+216 97 234 567',
    parent: {
      nom: 'Trabelsi',
      prenom: 'Faouzi',
      telephone: '+216 97 345 678',
      email: 'faouzi.trabelsi@gnet.tn'
    },
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-3',
    nom: 'Hammami',
    prenom: 'Rayen',
    dateNaissance: '2011-02-10',
    classe: '9ème A',
    niveau: '9ème',
    email: 'rayen.hammami@excellence.tn',
    telephone: '+216 22 345 678',
    parent: {
      nom: 'Hammami',
      prenom: 'Kamel',
      telephone: '+216 22 456 789',
      email: 'kamel.hammami@topnet.tn'
    },
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-4',
    nom: 'Bouzid',
    prenom: 'Eya',
    dateNaissance: '2011-11-05',
    classe: '9ème B',
    niveau: '9ème',
    email: 'eya.bouzid@excellence.tn',
    telephone: '+216 26 456 789',
    parent: {
      nom: 'Bouzid',
      prenom: 'Ridha',
      telephone: '+216 26 567 890',
      email: 'ridha.bouzid@gmail.com'
    },
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-5',
    nom: 'Jelassi',
    prenom: 'Ahmed',
    dateNaissance: '2011-06-18',
    classe: '9ème B',
    niveau: '9ème',
    email: 'ahmed.jelassi@excellence.tn',
    telephone: '+216 55 567 890',
    parent: {
      nom: 'Jelassi',
      prenom: 'Samir',
      telephone: '+216 55 678 901',
      email: 'samir.jelassi@yahoo.fr'
    },
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-6',
    nom: 'Chaabane',
    prenom: 'Mariem',
    dateNaissance: '2012-03-12',
    classe: '8ème A',
    niveau: '8ème',
    email: 'mariem.chaabane@excellence.tn',
    telephone: '+216 99 678 901',
    parent: {
      nom: 'Chaabane',
      prenom: 'Lotfi',
      telephone: '+216 99 789 012',
      email: 'lotfi.chaabane@gmail.com'
    },
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-7',
    nom: 'Sfar',
    prenom: 'Khalil',
    dateNaissance: '2012-07-29',
    classe: '8ème A',
    niveau: '8ème',
    email: 'khalil.sfar@excellence.tn',
    telephone: '+216 24 789 012',
    parent: {
      nom: 'Sfar',
      prenom: 'Anis',
      telephone: '+216 24 890 123',
      email: 'anis.sfar@orange.tn'
    },
    photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-8',
    nom: 'Gharbi',
    prenom: 'Lina',
    dateNaissance: '2012-09-14',
    classe: '8ème B',
    niveau: '8ème',
    email: 'lina.gharbi@excellence.tn',
    telephone: '+216 93 890 123',
    parent: {
      nom: 'Gharbi',
      prenom: 'Hedi',
      telephone: '+216 93 901 234',
      email: 'hedi.gharbi@gmail.com'
    },
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-9',
    nom: 'Khelifi',
    prenom: 'Aziz',
    dateNaissance: '2012-01-08',
    classe: '8ème B',
    niveau: '8ème',
    email: 'aziz.khelifi@excellence.tn',
    telephone: '+216 29 901 234',
    parent: {
      nom: 'Khelifi',
      prenom: 'Slim',
      telephone: '+216 29 012 345',
      email: 'slim.khelifi@topnet.tn'
    },
    photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-10',
    nom: 'Mbarki',
    prenom: 'Yasmine',
    dateNaissance: '2013-05-20',
    classe: '7ème A',
    niveau: '7ème',
    email: 'yasmine.mbarki@excellence.tn',
    telephone: '+216 95 012 345',
    parent: {
      nom: 'Mbarki',
      prenom: 'Adel',
      telephone: '+216 95 123 456',
      email: 'adel.mbarki@gnet.tn'
    },
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-11',
    nom: 'Riahi',
    prenom: 'Mohamed',
    dateNaissance: '2013-10-03',
    classe: '7ème A',
    niveau: '7ème',
    email: 'mohamed.riahi@excellence.tn',
    telephone: '+216 92 123 456',
    parent: {
      nom: 'Riahi',
      prenom: 'Mounir',
      telephone: '+216 92 234 567',
      email: 'mounir.riahi@gmail.com'
    },
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-12',
    nom: 'Dridi',
    prenom: 'Sarra',
    dateNaissance: '2013-04-11',
    classe: '7ème A',
    niveau: '7ème',
    email: 'sarra.dridi@excellence.tn',
    telephone: '+216 98 567 890',
    parent: {
      nom: 'Dridi',
      prenom: 'Chokri',
      telephone: '+216 98 678 901',
      email: 'chokri.dridi@yahoo.fr'
    },
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-13',
    nom: 'Ayari',
    prenom: 'Adem',
    dateNaissance: '2013-02-17',
    classe: '7ème B',
    niveau: '7ème',
    email: 'adem.ayari@excellence.tn',
    telephone: '+216 97 678 901',
    parent: {
      nom: 'Ayari',
      prenom: 'Tarek',
      telephone: '+216 97 789 012',
      email: 'tarek.ayari@topnet.tn'
    },
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-14',
    nom: 'Jaziri',
    prenom: 'Ines',
    dateNaissance: '2013-12-01',
    classe: '7ème B',
    niveau: '7ème',
    email: 'ines.jaziri@excellence.tn',
    telephone: '+216 22 789 012',
    parent: {
      nom: 'Jaziri',
      prenom: 'Béchir',
      telephone: '+216 22 890 123',
      email: 'bechir.jaziri@gmail.com'
    },
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-15',
    nom: 'Mejri',
    prenom: 'Firas',
    dateNaissance: '2013-07-07',
    classe: '7ème B',
    niveau: '7ème',
    email: 'firas.mejri@excellence.tn',
    telephone: '+216 26 890 123',
    parent: {
      nom: 'Mejri',
      prenom: 'Nabil',
      telephone: '+216 26 901 234',
      email: 'nabil.mejri@orange.tn'
    },
    photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-16',
    nom: 'Mansour',
    prenom: 'Zeineb',
    dateNaissance: '2012-08-30',
    classe: '8ème A',
    niveau: '8ème',
    email: 'zeineb.mansour@excellence.tn',
    telephone: '+216 55 901 234',
    parent: {
      nom: 'Mansour',
      prenom: 'Imed',
      telephone: '+216 55 012 345',
      email: 'imed.mansour@gnet.tn'
    },
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-17',
    nom: 'Oueslati',
    prenom: 'Omar',
    dateNaissance: '2012-10-19',
    classe: '8ème B',
    niveau: '8ème',
    email: 'omar.oueslati@excellence.tn',
    telephone: '+216 99 012 345',
    parent: {
      nom: 'Oueslati',
      prenom: 'Habib',
      telephone: '+216 99 123 456',
      email: 'habib.oueslati@topnet.tn'
    },
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-18',
    nom: 'Touati',
    prenom: 'Farah',
    dateNaissance: '2011-09-09',
    classe: '9ème A',
    niveau: '9ème',
    email: 'farah.touati@excellence.tn',
    telephone: '+216 24 123 456',
    parent: {
      nom: 'Touati',
      prenom: 'Zouhair',
      telephone: '+216 24 234 567',
      email: 'zouhair.touati@gmail.com'
    },
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-19',
    nom: 'Marzouki',
    prenom: 'Selim',
    dateNaissance: '2013-03-25',
    classe: '7ème A',
    niveau: '7ème',
    email: 'selim.marzouki@excellence.tn',
    telephone: '+216 93 234 567',
    parent: {
      nom: 'Marzouki',
      prenom: 'Maher',
      telephone: '+216 93 345 678',
      email: 'maher.marzouki@yahoo.fr'
    },
    photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-20',
    nom: 'Cherif',
    prenom: 'Cyrine',
    dateNaissance: '2012-05-14',
    classe: '8ème B',
    niveau: '8ème',
    email: 'cyrine.cherif@excellence.tn',
    telephone: '+216 29 345 678',
    parent: {
      nom: 'Cherif',
      prenom: 'Walid',
      telephone: '+216 29 456 789',
      email: 'walid.cherif@orange.tn'
    },
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-21',
    nom: 'Guesmi',
    prenom: 'Haroun',
    dateNaissance: '2011-01-30',
    classe: '9ème B',
    niveau: '9ème',
    email: 'haroun.guesmi@excellence.tn',
    telephone: '+216 95 456 789',
    parent: {
      nom: 'Guesmi',
      prenom: 'Mokhtar',
      telephone: '+216 95 567 890',
      email: 'mokhtar.guesmi@gmail.com'
    },
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'eleve-22',
    nom: 'Triki',
    prenom: 'Mayssa',
    dateNaissance: '2013-09-16',
    classe: '7ème B',
    niveau: '7ème',
    email: 'mayssa.triki@excellence.tn',
    telephone: '+216 92 567 890',
    parent: {
      nom: 'Triki',
      prenom: 'Riadh',
      telephone: '+216 92 678 901',
      email: 'riadh.triki@gnet.tn'
    },
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
  }
];

export const students = eleves;

// =============================================================================
// 5. NOTES (Notes sur 20, 3 trimestres, coefficients)
// Calcul tunisien standard : Moyenne = (Devoir1 + Devoir2 + 2 * Examen) / 4
// 3 élèves avec données complètes sur les 3 trimestres pour l'ensemble des 12 matières
// =============================================================================
const genererNotesEleve = (eleveId, profil) => {
  // profil : 'excellent' (15-19), 'bon' (12-16), 'moyen' (10-14)
  const liste = [];
  const baseParMatiere = {
    'mat-arabe': profil === 'excellent' ? 16 : profil === 'bon' ? 13 : 11,
    'mat-francais': profil === 'excellent' ? 17 : profil === 'bon' ? 14 : 11.5,
    'mat-anglais': profil === 'excellent' ? 18 : profil === 'bon' ? 15 : 12,
    'mat-maths': profil === 'excellent' ? 17.5 : profil === 'bon' ? 14.5 : 10.5,
    'mat-physique': profil === 'excellent' ? 16.5 : profil === 'bon' ? 13.5 : 11,
    'mat-svt': profil === 'excellent' ? 17 : profil === 'bon' ? 14 : 12,
    'mat-info': profil === 'excellent' ? 19 : profil === 'bon' ? 16 : 14,
    'mat-histgeo': profil === 'excellent' ? 15.5 : profil === 'bon' ? 13 : 11,
    'mat-civique': profil === 'excellent' ? 16 : profil === 'bon' ? 14 : 12.5,
    'mat-islamique': profil === 'excellent' ? 18 : profil === 'bon' ? 15.5 : 13,
    'mat-arts': profil === 'excellent' ? 17 : profil === 'bon' ? 15 : 13,
    'mat-eps': profil === 'excellent' ? 16.5 : profil === 'bon' ? 16 : 14,
  };

  [1, 2, 3].forEach((trimestre) => {
    matieres.forEach((mat) => {
      const base = baseParMatiere[mat.id] || 14;
      // Variations légères selon le trimestre
      const deltaT = trimestre === 1 ? -0.25 : trimestre === 2 ? 0.25 : 0.5;
      const d1 = Math.min(20, Math.max(0, Number((base + deltaT + (Math.sin(trimestre + mat.coefficient) * 0.75)).toFixed(2))));
      const d2 = Math.min(20, Math.max(0, Number((base + deltaT - 0.25 + (Math.cos(trimestre * 2) * 0.5)).toFixed(2))));
      const ex = Math.min(20, Math.max(0, Number((base + deltaT + 0.5 + (Math.sin(trimestre) * 0.5)).toFixed(2))));
      const moy = Number(((d1 + d2 + 2 * ex) / 4).toFixed(2));

      liste.push({
        eleveId,
        matiereId: mat.id,
        trimestre,
        devoir1: d1,
        devoir2: d2,
        examen: ex,
        moyenne: moy
      });
    });
  });
  return liste;
};

export const notes = [
  // 3 élèves complets sur les 3 trimestres pour toutes les matières
  ...genererNotesEleve('eleve-1', 'excellent'), // Yassine Ben Ahmed
  ...genererNotesEleve('eleve-2', 'bon'),       // Nour Trabelsi
  ...genererNotesEleve('eleve-3', 'moyen'),     // Rayen Hammami

  // Données partielles pour d'autres élèves (Trimestres 1 et 2)
  ...genererNotesEleve('eleve-4', 'bon').filter(n => n.trimestre <= 2),
  ...genererNotesEleve('eleve-6', 'excellent').filter(n => n.trimestre <= 2),
  ...genererNotesEleve('eleve-10', 'bon').filter(n => n.trimestre <= 2),
];

export const grades = notes;

// =============================================================================
// 6. ABSENCES ET RETARDS
// =============================================================================
export const absences = [
  { id: 'abs-1', eleveId: 'eleve-1', date: '2026-10-12', seance: '08h00 - 10h00', justifiee: true, motif: 'Maladie (Certificat médical fourni)' },
  { id: 'abs-2', eleveId: 'eleve-3', date: '2026-10-14', seance: '14h00 - 16h00', justifiee: false, motif: 'Absence non justifiée' },
  { id: 'abs-3', eleveId: 'eleve-5', date: '2026-10-18', seance: '10h15 - 12h15', justifiee: true, motif: 'Rendez-vous médical spécialiste' },
  { id: 'abs-4', eleveId: 'eleve-7', date: '2026-10-21', seance: '08h00 - 09h00', justifiee: false, motif: 'Retard transport scolaire' },
  { id: 'abs-5', eleveId: 'eleve-9', date: '2026-10-22', seance: '15h00 - 17h00', justifiee: true, motif: 'Événement familial justifié' },
  { id: 'abs-6', eleveId: 'eleve-2', date: '2026-10-05', seance: '11h15 - 12h15', justifiee: true, motif: 'Grippe saisonnière' },
  { id: 'abs-7', eleveId: 'eleve-4', date: '2026-10-08', seance: '08h00 - 10h00', justifiee: true, motif: 'Certificat médical' },
  { id: 'abs-8', eleveId: 'eleve-11', date: '2026-10-24', seance: '14h00 - 15h00', justifiee: false, motif: 'Non renseigné' },
  { id: 'abs-9', eleveId: 'eleve-13', date: '2026-10-25', seance: '09h00 - 10h00', justifiee: true, motif: 'Convocation administrative' },
  { id: 'abs-10', eleveId: 'eleve-15', date: '2026-10-28', seance: '16h15 - 18h15', justifiee: false, motif: 'Absence injustifiée' },
  { id: 'abs-11', eleveId: 'eleve-3', date: '2026-10-29', seance: '08h00 - 10h00', justifiee: true, motif: 'Maladie aiguë' },
  { id: 'abs-12', eleveId: 'eleve-8', date: '2026-10-15', seance: '10h15 - 12h15', justifiee: true, motif: 'Consultation dentaire' },
];

// =============================================================================
// 7. EMPLOI DU TEMPS PAR CLASSE (Lundi à Samedi)
// =============================================================================
export const emploisDuTemps = [
  // 9ème A
  {
    classeId: '9A',
    jour: 'Lundi',
    creneaux: [
      { heure: '08:00 - 09:00', matiere: 'Mathématiques', professeur: 'Mohamed Ben Salah', salle: 'Salle 301' },
      { heure: '09:00 - 10:00', matiere: 'Mathématiques', professeur: 'Mohamed Ben Salah', salle: 'Salle 301' },
      { heure: '10:15 - 11:15', matiere: 'Arabe', professeur: 'Youssef Hammami', salle: 'Salle 301' },
      { heure: '11:15 - 12:15', matiere: 'Arabe', professeur: 'Youssef Hammami', salle: 'Salle 301' },
      { heure: '14:00 - 15:00', matiere: 'Sciences Physiques', professeur: 'Khaled Gharbi', salle: 'Labo Phys 1' },
      { heure: '15:00 - 16:00', matiere: 'Sciences Physiques', professeur: 'Khaled Gharbi', salle: 'Labo Phys 1' }
    ]
  },
  {
    classeId: '9A',
    jour: 'Mardi',
    creneaux: [
      { heure: '08:00 - 09:00', matiere: 'Français', professeur: 'Salma Trabelsi', salle: 'Salle 301' },
      { heure: '09:00 - 10:00', matiere: 'Français', professeur: 'Salma Trabelsi', salle: 'Salle 301' },
      { heure: '10:15 - 11:15', matiere: 'Anglais', professeur: 'Monia Bouzid', salle: 'Salle 301' },
      { heure: '11:15 - 12:15', matiere: 'Histoire-Géographie', professeur: 'Olfa Sfar', salle: 'Salle 301' },
      { heure: '14:00 - 16:00', matiere: 'Éducation Physique', professeur: 'Mehdi Mbarki', salle: 'Terrain de sport' }
    ]
  },
  {
    classeId: '9A',
    jour: 'Mercredi',
    creneaux: [
      { heure: '08:00 - 09:00', matiere: 'Mathématiques', professeur: 'Mohamed Ben Salah', salle: 'Salle 301' },
      { heure: '09:00 - 10:00', matiere: 'Mathématiques', professeur: 'Mohamed Ben Salah', salle: 'Salle 301' },
      { heure: '10:15 - 11:15', matiere: 'Informatique', professeur: 'Tarak Chaabane', salle: 'Salle Info 2' },
      { heure: '11:15 - 12:15', matiere: 'Éducation Islamique', professeur: 'Hichem Riahi', salle: 'Salle 301' }
    ]
  },
  {
    classeId: '9A',
    jour: 'Jeudi',
    creneaux: [
      { heure: '08:00 - 09:00', matiere: 'SVT', professeur: 'Fatma Jelassi', salle: 'Labo SVT 1' },
      { heure: '09:00 - 10:00', matiere: 'SVT', professeur: 'Fatma Jelassi', salle: 'Labo SVT 1' },
      { heure: '10:15 - 11:15', matiere: 'Français', professeur: 'Salma Trabelsi', salle: 'Salle 301' },
      { heure: '11:15 - 12:15', matiere: 'Éducation Civique', professeur: 'Olfa Sfar', salle: 'Salle 301' },
      { heure: '14:00 - 15:00', matiere: 'Éducation Artistique', professeur: 'Sonia Khelifi', salle: 'Atelier Arts' }
    ]
  },
  {
    classeId: '9A',
    jour: 'Vendredi',
    creneaux: [
      { heure: '08:00 - 09:00', matiere: 'Arabe', professeur: 'Youssef Hammami', salle: 'Salle 301' },
      { heure: '09:00 - 10:00', matiere: 'Anglais', professeur: 'Monia Bouzid', salle: 'Salle 301' },
      { heure: '10:15 - 11:15', matiere: 'Histoire-Géographie', professeur: 'Olfa Sfar', salle: 'Salle 301' },
      { heure: '11:15 - 12:15', matiere: 'Français', professeur: 'Salma Trabelsi', salle: 'Salle 301' }
    ]
  },
  {
    classeId: '9A',
    jour: 'Samedi',
    creneaux: [
      { heure: '08:00 - 10:00', matiere: 'Activités Pédagogiques & Soutien', professeur: 'Mohamed Ben Salah', salle: 'Salle 301' },
      { heure: '10:15 - 12:15', matiere: 'Club Robotique & Anglais Oral', professeur: 'Tarak Chaabane', salle: 'Salle Multimédia' }
    ]
  },

  // 8ème A
  {
    classeId: '8A',
    jour: 'Lundi',
    creneaux: [
      { heure: '08:00 - 09:00', matiere: 'Français', professeur: 'Salma Trabelsi', salle: 'Salle 201' },
      { heure: '09:00 - 10:00', matiere: 'Mathématiques', professeur: 'Mohamed Ben Salah', salle: 'Salle 201' },
      { heure: '10:15 - 11:15', matiere: 'Sciences Physiques', professeur: 'Khaled Gharbi', salle: 'Labo Phys 2' },
      { heure: '11:15 - 12:15', matiere: 'Arabe', professeur: 'Youssef Hammami', salle: 'Salle 201' }
    ]
  },
  {
    classeId: '8A',
    jour: 'Mardi',
    creneaux: [
      { heure: '08:00 - 09:00', matiere: 'Arabe', professeur: 'Youssef Hammami', salle: 'Salle 201' },
      { heure: '09:00 - 10:00', matiere: 'Arabe', professeur: 'Youssef Hammami', salle: 'Salle 201' },
      { heure: '10:15 - 11:15', matiere: 'Histoire-Géographie', professeur: 'Olfa Sfar', salle: 'Salle 201' },
      { heure: '11:15 - 12:15', matiere: 'Anglais', professeur: 'Monia Bouzid', salle: 'Salle 201' }
    ]
  },
  {
    classeId: '8A',
    jour: 'Mercredi',
    creneaux: [
      { heure: '08:00 - 10:00', matiere: 'Mathématiques', professeur: 'Mohamed Ben Salah', salle: 'Salle 201' },
      { heure: '10:15 - 11:15', matiere: 'Informatique', professeur: 'Tarak Chaabane', salle: 'Salle Info 1' },
      { heure: '11:15 - 12:15', matiere: 'Éducation Civique', professeur: 'Olfa Sfar', salle: 'Salle 201' }
    ]
  },
  {
    classeId: '8A',
    jour: 'Jeudi',
    creneaux: [
      { heure: '08:00 - 10:00', matiere: 'Éducation Physique', professeur: 'Mehdi Mbarki', salle: 'Terrain de sport' },
      { heure: '10:15 - 11:15', matiere: 'Français', professeur: 'Salma Trabelsi', salle: 'Salle 201' },
      { heure: '11:15 - 12:15', matiere: 'Sciences Physiques', professeur: 'Khaled Gharbi', salle: 'Salle 201' }
    ]
  },
  {
    classeId: '8A',
    jour: 'Vendredi',
    creneaux: [
      { heure: '08:00 - 10:00', matiere: 'SVT', professeur: 'Fatma Jelassi', salle: 'Labo SVT 2' },
      { heure: '10:15 - 11:15', matiere: 'Éducation Islamique', professeur: 'Hichem Riahi', salle: 'Salle 201' },
      { heure: '11:15 - 12:15', matiere: 'Éducation Artistique', professeur: 'Sonia Khelifi', salle: 'Atelier Arts' }
    ]
  },
  {
    classeId: '8A',
    jour: 'Samedi',
    creneaux: [
      { heure: '08:00 - 10:00', matiere: 'Club Théâtre & Lecture', professeur: 'Salma Trabelsi', salle: 'Bibliothèque' }
    ]
  },

  // 7ème A
  {
    classeId: '7A',
    jour: 'Lundi',
    creneaux: [
      { heure: '08:00 - 09:00', matiere: 'Arabe', professeur: 'Youssef Hammami', salle: 'Salle 101' },
      { heure: '09:00 - 10:00', matiere: 'Mathématiques', professeur: 'Mohamed Ben Salah', salle: 'Salle 101' },
      { heure: '10:15 - 11:15', matiere: 'Français', professeur: 'Salma Trabelsi', salle: 'Salle 101' },
      { heure: '11:15 - 12:15', matiere: 'Anglais', professeur: 'Monia Bouzid', salle: 'Salle 101' }
    ]
  },
  {
    classeId: '7A',
    jour: 'Mardi',
    creneaux: [
      { heure: '08:00 - 10:00', matiere: 'Mathématiques', professeur: 'Mohamed Ben Salah', salle: 'Salle 101' },
      { heure: '10:15 - 11:15', matiere: 'SVT', professeur: 'Fatma Jelassi', salle: 'Labo SVT 1' },
      { heure: '11:15 - 12:15', matiere: 'Histoire-Géographie', professeur: 'Olfa Sfar', salle: 'Salle 101' }
    ]
  },
  {
    classeId: '7A',
    jour: 'Mercredi',
    creneaux: [
      { heure: '08:00 - 09:00', matiere: 'Français', professeur: 'Salma Trabelsi', salle: 'Salle 101' },
      { heure: '09:00 - 10:00', matiere: 'Informatique', professeur: 'Tarak Chaabane', salle: 'Salle Info 1' },
      { heure: '10:15 - 11:15', matiere: 'Éducation Civique', professeur: 'Olfa Sfar', salle: 'Salle 101' },
      { heure: '11:15 - 12:15', matiere: 'Éducation Islamique', professeur: 'Hichem Riahi', salle: 'Salle 101' }
    ]
  },
  {
    classeId: '7A',
    jour: 'Jeudi',
    creneaux: [
      { heure: '08:00 - 10:00', matiere: 'Éducation Physique', professeur: 'Mehdi Mbarki', salle: 'Terrain de sport' },
      { heure: '10:15 - 11:15', matiere: 'Arabe', professeur: 'Youssef Hammami', salle: 'Salle 101' },
      { heure: '11:15 - 12:15', matiere: 'Éducation Artistique', professeur: 'Sonia Khelifi', salle: 'Atelier Arts' }
    ]
  },
  {
    classeId: '7A',
    jour: 'Vendredi',
    creneaux: [
      { heure: '08:00 - 09:00', matiere: 'Sciences Physiques', professeur: 'Khaled Gharbi', salle: 'Labo Phys 1' },
      { heure: '09:00 - 10:00', matiere: 'Sciences Physiques', professeur: 'Khaled Gharbi', salle: 'Labo Phys 1' },
      { heure: '10:15 - 11:15', matiere: 'Français', professeur: 'Salma Trabelsi', salle: 'Salle 101' },
      { heure: '11:15 - 12:15', matiere: 'Anglais', professeur: 'Monia Bouzid', salle: 'Salle 101' }
    ]
  },
  {
    classeId: '7A',
    jour: 'Samedi',
    creneaux: [
      { heure: '08:00 - 10:00', matiere: 'Soutien & Méthodologie', professeur: 'Mohamed Ben Salah', salle: 'Salle 101' }
    ]
  }
];

export const timetables = emploisDuTemps;

// =============================================================================
// 8. DONNÉES FINANCIÈRES (Frais en Dinars Tunisiens - DT)
// =============================================================================
export const finances = [
  {
    eleveId: 'eleve-1',
    fraisScolarite: 3200,
    montantPaye: 3200,
    reste: 0,
    statut: 'Soldé',
    paiements: [
      { date: '2026-09-05', montant: 1200, methode: 'Virement bancaire', reference: 'VIR-2026-001' },
      { date: '2026-10-01', montant: 1000, methode: 'Chèque', reference: 'CHQ-44892' },
      { date: '2026-10-25', montant: 1000, methode: 'Paiement en ligne', reference: 'CB-99412' }
    ]
  },
  {
    eleveId: 'eleve-2',
    fraisScolarite: 3200,
    montantPaye: 2200,
    reste: 1000,
    statut: 'Partiel',
    paiements: [
      { date: '2026-09-08', montant: 1200, methode: 'Virement bancaire', reference: 'VIR-2026-042' },
      { date: '2026-10-15', montant: 1000, methode: 'Chèque', reference: 'CHQ-77821' }
    ]
  },
  {
    eleveId: 'eleve-3',
    fraisScolarite: 3200,
    montantPaye: 1200,
    reste: 2000,
    statut: 'En attente',
    paiements: [
      { date: '2026-09-10', montant: 1200, methode: 'Espèces', reference: 'ESP-1029' }
    ]
  },
  {
    eleveId: 'eleve-4',
    fraisScolarite: 3200,
    montantPaye: 3200,
    reste: 0,
    statut: 'Soldé',
    paiements: [
      { date: '2026-09-02', montant: 3200, methode: 'Virement bancaire', reference: 'VIR-ANNUEL-01' }
    ]
  },
  {
    eleveId: 'eleve-5',
    fraisScolarite: 3200,
    montantPaye: 2000,
    reste: 1200,
    statut: 'Partiel',
    paiements: [
      { date: '2026-09-12', montant: 1000, methode: 'Chèque', reference: 'CHQ-88210' },
      { date: '2026-10-10', montant: 1000, methode: 'Chèque', reference: 'CHQ-88211' }
    ]
  },
  {
    eleveId: 'eleve-6',
    fraisScolarite: 3000,
    montantPaye: 3000,
    reste: 0,
    statut: 'Soldé',
    paiements: [
      { date: '2026-09-04', montant: 1500, methode: 'Virement bancaire', reference: 'VIR-2026-088' },
      { date: '2026-10-02', montant: 1500, methode: 'Paiement en ligne', reference: 'CB-10332' }
    ]
  },
  {
    eleveId: 'eleve-7',
    fraisScolarite: 3000,
    montantPaye: 1500,
    reste: 1500,
    statut: 'Partiel',
    paiements: [
      { date: '2026-09-06', montant: 1500, methode: 'Chèque', reference: 'CHQ-19043' }
    ]
  },
  {
    eleveId: 'eleve-8',
    fraisScolarite: 3000,
    montantPaye: 3000,
    reste: 0,
    statut: 'Soldé',
    paiements: [
      { date: '2026-09-03', montant: 3000, methode: 'Virement bancaire', reference: 'VIR-ANNUEL-02' }
    ]
  },
  {
    eleveId: 'eleve-10',
    fraisScolarite: 2800,
    montantPaye: 2800,
    reste: 0,
    statut: 'Soldé',
    paiements: [
      { date: '2026-09-01', montant: 2800, methode: 'Paiement en ligne', reference: 'CB-99011' }
    ]
  },
  {
    eleveId: 'eleve-11',
    fraisScolarite: 2800,
    montantPaye: 1400,
    reste: 1400,
    statut: 'Partiel',
    paiements: [
      { date: '2026-09-09', montant: 1400, methode: 'Chèque', reference: 'CHQ-33019' }
    ]
  }
];

export const financialData = finances;

// =============================================================================
// 9. REMARQUES PÉDAGOGIQUES DES PROFESSEURS
// =============================================================================
export const remarques = [
  {
    id: 'rem-1',
    eleveId: 'eleve-1',
    professeurId: 'prof-math-1',
    date: '2026-10-18',
    contenu: 'Excellent travail en géométrie et analyse. Yassine participe activement et aide ses camarades.',
    type: 'positive'
  },
  {
    id: 'rem-2',
    eleveId: 'eleve-1',
    professeurId: 'prof-fr-1',
    date: '2026-10-15',
    contenu: 'Très bonne maîtrise de l’expression écrite. Lecture fluide et riche vocabulaire.',
    type: 'positive'
  },
  {
    id: 'rem-3',
    eleveId: 'eleve-2',
    professeurId: 'prof-ang-1',
    date: '2026-10-20',
    contenu: 'Excellente aisance à l’oral, accent remarquable. Continue ainsi !',
    type: 'positive'
  },
  {
    id: 'rem-4',
    eleveId: 'eleve-3',
    professeurId: 'prof-phys-1',
    date: '2026-10-12',
    contenu: 'Attention aux distractions en travaux pratiques. Rayen a le potentiel pour réussir mais doit se concentrer davantage.',
    type: 'observation'
  },
  {
    id: 'rem-5',
    eleveId: 'eleve-3',
    professeurId: 'prof-ar-1',
    date: '2026-10-22',
    contenu: 'Travail à la maison non rendu à deux reprises. Nécessite plus de rigueur.',
    type: 'negative'
  },
  {
    id: 'rem-6',
    eleveId: 'eleve-5',
    professeurId: 'prof-inf-1',
    date: '2026-10-19',
    contenu: 'Projet d’algorithmique rendu avec brio. Esprit logique très aiguisé.',
    type: 'positive'
  },
  {
    id: 'rem-7',
    eleveId: 'eleve-7',
    professeurId: 'prof-hg-1',
    date: '2026-10-23',
    contenu: 'Bons acquis méthodologiques en étude de documents cartographiques.',
    type: 'positive'
  },
  {
    id: 'rem-8',
    eleveId: 'eleve-9',
    professeurId: 'prof-math-1',
    date: '2026-10-17',
    contenu: 'Des difficultés sur la factorisation. Une heure de soutien hebdomadaire recommandée.',
    type: 'observation'
  }
];

export const remarks = remarques;

// =============================================================================
// 10. STATISTIQUES POUR LES TABLEAUX DE BORD
// =============================================================================
export const statistiques = {
  totalEleves: 163,
  totalProfesseurs: 24,
  totalClasses: 6,
  tauxPresence: 96.4,
  tauxReussite: 98.2,
  moyenneGeneraleEcole: 14.85,
  fraisRecouvres: 412800, // TND
  fraisEnAttente: 64200,  // TND
  tauxRecouvrement: 86.5,
  absencesNonJustifiees: 14,
  repartitionParNiveau: [
    { niveau: '7ème année', eleves: 55, garcons: 28, filles: 27, moyenne: 14.2 },
    { niveau: '8ème année', eleves: 51, garcons: 25, filles: 26, moyenne: 14.9 },
    { niveau: '9ème année', eleves: 57, garcons: 29, filles: 28, moyenne: 15.4 }
  ],
  evolutionMoyennesTrimestrielles: [
    { trimestre: '1er Trimestre', '7ème': 13.8, '8ème': 14.3, '9ème': 14.9, global: 14.3 },
    { trimestre: '2ème Trimestre', '7ème': 14.1, '8ème': 14.7, '9ème': 15.2, global: 14.7 },
    { trimestre: '3ème Trimestre', '7ème': 14.4, '8ème': 15.1, '9ème': 15.8, global: 15.1 }
  ],
  distributionMentions: [
    { mention: 'Très Bien (>=16)', count: 48, percentage: 29.4 },
    { mention: 'Bien (14-16)', count: 62, percentage: 38.0 },
    { mention: 'Assez Bien (12-14)', count: 35, percentage: 21.5 },
    { mention: 'Passable (10-12)', count: 14, percentage: 8.6 },
    { mention: 'Insuffisant (<10)', count: 4, percentage: 2.5 }
  ],
  assiduiteHebdomadaire: [
    { jour: 'Lundi', presence: 97.2, retard: 2.1 },
    { jour: 'Mardi', presence: 96.8, retard: 1.8 },
    { jour: 'Mercredi', presence: 98.1, retard: 0.9 },
    { jour: 'Jeudi', presence: 95.5, retard: 3.2 },
    { jour: 'Vendredi', presence: 94.9, retard: 2.8 },
    { jour: 'Samedi', presence: 96.0, retard: 1.5 }
  ]
};

export const stats = statistiques;

// =============================================================================
// 11. UTILISATEURS POUR LA SIMULATION D'AUTHENTIFICATION
// Rôles : admin, directeur, surveillant_general, surveillant, professeur, eleve
// =============================================================================
export const utilisateurs = [
  {
    id: 'user-admin',
    email: 'admin@excellence.tn',
    password: 'password123',
    role: 'admin',
    nom: 'Ben Salem',
    prenom: 'Karim',
    roleLabel: 'Administrateur Système',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-directeur',
    email: 'directeur@excellence.tn',
    password: 'password123',
    role: 'directeur',
    nom: 'Mansouri',
    prenom: 'Habib',
    roleLabel: 'Directeur Général',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-sg',
    email: 'sg@excellence.tn',
    password: 'password123',
    role: 'surveillant_general',
    nom: 'Gharbi',
    prenom: 'Mounir',
    roleLabel: 'Surveillant Général',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-surveillant',
    email: 'surveillant@excellence.tn',
    password: 'password123',
    role: 'surveillant',
    nom: 'Kefi',
    prenom: 'Leila',
    roleLabel: 'Surveillante d’Étage',
    classesAssignees: ['7ème A', '7ème B', '8ème A'],
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-prof',
    email: 'professeur@excellence.tn',
    password: 'password123',
    role: 'professeur',
    nom: 'Ben Salah',
    prenom: 'Mohamed',
    roleLabel: 'Professeur de Mathématiques',
    professeurId: 'prof-math-1',
    classes: ['7ème A', '8ème A', '9ème A'],
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-eleve',
    email: 'eleve@excellence.tn',
    password: 'password123',
    role: 'eleve',
    nom: 'Ben Ahmed',
    prenom: 'Yassine',
    roleLabel: 'Élève / Espace Parent',
    eleveId: 'eleve-1',
    classe: '9ème A',
    parentEmail: 'moncef.benahmed@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80'
  }
];

export const users = utilisateurs;

// =============================================================================
// 12. ÉVÉNEMENTS DU CALENDRIER SCOLAIRE
// Types : 'examen' | 'reunion' | 'evenement' | 'vacances'
// =============================================================================
export const evenements = [
  {
    id: 'evt-1',
    titre: 'Devoirs de Synthèse - 1er Trimestre',
    date: '2026-11-24',
    dateFin: '2026-12-05',
    type: 'examen',
    lieu: 'Toutes les salles de classe',
    description: 'Semaine bloquée des examens du premier trimestre pour tous les niveaux.'
  },
  {
    id: 'evt-2',
    titre: 'Vacances de la mi-trimestre d’Automne',
    date: '2026-11-02',
    dateFin: '2026-11-08',
    type: 'vacances',
    lieu: 'Établissement fermé',
    description: 'Congés officiels selon le calendrier du Ministère de l’Éducation.'
  },
  {
    id: 'evt-3',
    titre: 'Réunion Parents - Professeurs (Trimestre 1)',
    date: '2026-12-12',
    dateFin: '2026-12-12',
    type: 'reunion',
    lieu: 'Amphithéâtre & Salles de classe',
    description: 'Remise en main propre des bulletins du premier trimestre et entretiens personnalisés.'
  },
  {
    id: 'evt-4',
    titre: 'Vacances d’Hiver & Fête du Nouvel An',
    date: '2026-12-21',
    dateFin: '2027-01-03',
    type: 'vacances',
    lieu: 'Établissement fermé',
    description: 'Vacances scolaires d’hiver.'
  },
  {
    id: 'evt-5',
    titre: 'Journée Scientifique & Compétition Robotique',
    date: '2027-02-13',
    dateFin: '2027-02-13',
    type: 'evenement',
    lieu: 'Hall principal & Labos Informatique',
    description: 'Exposition des projets des élèves et défis de programmation scratch & arduino.'
  },
  {
    id: 'evt-6',
    titre: 'Conseils de Classe - 2ème Trimestre',
    date: '2027-03-08',
    dateFin: '2027-03-12',
    type: 'reunion',
    lieu: 'Salle des conseils',
    description: 'Validation des moyennes et délibérations des mentions d’honneur.'
  },
  {
    id: 'evt-7',
    titre: 'Examen Blanc du Concours de 9ème (Diplôme)',
    date: '2027-05-10',
    dateFin: '2027-05-14',
    type: 'examen',
    lieu: 'Bâtiment 3ème cycle',
    description: 'Préparation intensive pour les élèves de 9ème année de base.'
  },
  {
    id: 'evt-8',
    titre: 'Cérémonie Annuelle d’Excellence & Remise des Prix',
    date: '2027-06-25',
    dateFin: '2027-06-25',
    type: 'evenement',
    lieu: 'Amphithéâtre Carthage',
    description: 'Fête de fin d’année récompensant les lauréats et majors de promotion.'
  }
];

export const events = evenements;
export const calendarEvents = evenements;

// =============================================================================
// 13. DOSSIERS DISCIPLINAIRES & SANCTIONS
// =============================================================================
export const sanctions = [
  {
    id: 'sanct-1',
    eleveId: 'eleve-3',
    date: '2026-10-14',
    type: 'Bavardage répété',
    description: 'Perturbation continue du cours de Sciences Physiques malgré plusieurs rappels à l’ordre.',
    sanction: 'Observation sur carnet de correspondance & convocation parentale'
  },
  {
    id: 'sanct-2',
    eleveId: 'eleve-7',
    date: '2026-10-21',
    type: 'Retards répétés',
    description: 'Cumul de plus de 4 retards non justifiés en première séance du matin sur 15 jours.',
    sanction: 'Avertissement écrit signé par le Surveillant Général'
  },
  {
    id: 'sanct-3',
    eleveId: 'eleve-15',
    date: '2026-10-28',
    type: 'Comportement inadapté',
    description: 'Usage du téléphone portable dans les couloirs durant les interclasses.',
    sanction: 'Confiscation temporaire du téléphone pour 24h et remise aux parents'
  },
  {
    id: 'sanct-4',
    eleveId: 'eleve-9',
    date: '2026-10-09',
    type: 'Oubli du matériel',
    description: 'Non possession répétée de la tenue sportive réglementaire en EPS.',
    sanction: 'Heure de retenue le samedi matin avec travail pédagogique'
  }
];

export const disciplinaryRecords = sanctions;
export const disciplines = sanctions;

// =============================================================================
// FONCTIONS UTILITAIRES D'AIDE AUX CALCULS SCOLAIRES
// =============================================================================

/**
 * Calcule la moyenne d'une matière selon la règle tunisienne
 * Formule standard collège : (Devoir1 + Devoir2 + 2 * Examen) / 4
 */
export const calculerMoyenneMatiere = (devoir1, devoir2, examen) => {
  const d1 = Number(devoir1) || 0;
  const d2 = Number(devoir2) || 0;
  const ex = Number(examen) || 0;
  return Number(((d1 + d2 + 2 * ex) / 4).toFixed(2));
};

/**
 * Récupère le bulletin complet d'un élève pour un trimestre donné
 */
export const getBulletinEleve = (eleveId, trimestre = 1) => {
  const eleve = eleves.find(e => e.id === eleveId);
  if (!eleve) return null;

  const notesEleve = notes.filter(n => n.eleveId === eleveId && n.trimestre === trimestre);
  
  let totalPoints = 0;
  let totalCoefficients = 0;

  const lignes = matieres.map(mat => {
    const noteMatiere = notesEleve.find(n => n.matiereId === mat.id);
    const moyenne = noteMatiere ? noteMatiere.moyenne : 0;
    const points = Number((moyenne * mat.coefficient).toFixed(2));

    if (noteMatiere) {
      totalPoints += points;
      totalCoefficients += mat.coefficient;
    }

    return {
      matiere: mat.nom,
      code: mat.code,
      coefficient: mat.coefficient,
      devoir1: noteMatiere ? noteMatiere.devoir1 : null,
      devoir2: noteMatiere ? noteMatiere.devoir2 : null,
      examen: noteMatiere ? noteMatiere.examen : null,
      moyenne: noteMatiere ? noteMatiere.moyenne : null,
      points
    };
  });

  const moyenneGenerale = totalCoefficients > 0 
    ? Number((totalPoints / totalCoefficients).toFixed(2)) 
    : 0;

  let mention = 'Insuffisant';
  if (moyenneGenerale >= 16) mention = 'Très Bien';
  else if (moyenneGenerale >= 14) mention = 'Bien';
  else if (moyenneGenerale >= 12) mention = 'Assez Bien';
  else if (moyenneGenerale >= 10) mention = 'Passable';

  return {
    eleve,
    trimestre,
    lignes,
    totalPoints: Number(totalPoints.toFixed(2)),
    totalCoefficients,
    moyenneGenerale,
    mention
  };
};

export default {
  matieres,
  subjects,
  classes,
  professeurs,
  professors,
  eleves,
  students,
  notes,
  grades,
  absences,
  emploisDuTemps,
  timetables,
  finances,
  financialData,
  remarques,
  remarks,
  statistiques,
  stats,
  utilisateurs,
  users,
  evenements,
  events,
  calendarEvents,
  sanctions,
  disciplinaryRecords,
  disciplines,
  calculerMoyenneMatiere,
  getBulletinEleve
};
