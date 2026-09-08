import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Shield,
  School,
  Sparkles
} from 'lucide-react';
import { useAuth, getDashboardRoute } from '../context/AuthContext';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    studentName: '',
    classe: '9ème Année B',
    password: '',
    confirmPassword: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const classesTunisiennes = [
    '7ème Année A',
    '7ème Année B',
    '7ème Année C',
    '8ème Année A',
    '8ème Année B',
    '9ème Année A',
    '9ème Année B',
    '9ème Année Pilote'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Réinitialiser l'erreur du champ modifié
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.nom.trim()) {
      newErrors.nom = 'Le nom de famille est obligatoire.';
    }

    if (!formData.prenom.trim()) {
      newErrors.prenom = 'Le prénom est obligatoire.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'L\'adresse e-mail est obligatoire.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Veuillez saisir une adresse e-mail valide.';
    }

    if (!formData.telephone.trim()) {
      newErrors.telephone = 'Le numéro de téléphone est requis.';
    } else if (!/^[0-9+ ]{8,14}$/.test(formData.telephone.replace(/\s+/g, ''))) {
      newErrors.telephone = 'Numéro de téléphone invalide (ex: +216 98 123 456).';
    }

    if (!formData.password) {
      newErrors.password = 'Le mot de passe est obligatoire.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Le mot de passe doit comporter au moins 6 caractères.';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setIsLoading(true);
      await register({
        nom: formData.nom,
        prenom: formData.prenom,
        email: formData.email,
        telephone: formData.telephone,
        studentName: formData.studentName || `${formData.prenom} ${formData.nom}`,
        classe: formData.classe
      });

      setRegistrationSuccess(true);
      setTimeout(() => {
        navigate(getDashboardRoute('Élève/Parent'));
      }, 1500);
    } catch {
      setErrors({ global: 'Une erreur s\'est produite lors de la création du compte.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-slate-50">
      {/* ========================================================= */}
      {/* SECTION GAUCHE : PRÉSENTATION & BRANDING                  */}
      {/* ========================================================= */}
      <div className="lg:w-5/12 bg-gradient-to-br from-[#0a1128] via-[#102a71] to-[#1e40af] text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden">
        {/* Cercles d'ambiance */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-500/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

        {/* Marque en haut */}
        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-500 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
              <GraduationCap className="h-7 w-7" />
            </div>
            <div>
              <span className="font-extrabold text-2xl tracking-tight text-white block">
                Collège Privé Excellence
              </span>
              <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold">
                Espace Familles & Élèves
              </span>
            </div>
          </Link>
        </div>

        {/* Message d'accueil */}
        <div className="relative z-10 my-8 lg:my-0">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-amber-300 text-xs font-semibold mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            Inscription Portail Parents / Élèves
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Restez connectés à la scolarité de vos enfants.
          </h2>

          <p className="mt-4 text-blue-100 text-base leading-relaxed">
            Créez votre compte en quelques instants pour suivre en direct les résultats, absences, devoirs et emplois du temps au collège.
          </p>

          {/* Liste des fonctionnalités */}
          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3 bg-white/5 backdrop-blur-xs p-3.5 rounded-xl border border-white/10">
              <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-white">Relevés de notes & Bulletins</h4>
                <p className="text-xs text-blue-200 mt-0.5">
                  Consultez les notes par matière sur 20 et le calcul automatique des moyennes trimestrielles.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white/5 backdrop-blur-xs p-3.5 rounded-xl border border-white/10">
              <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-white">Alertes instantanées d'absence</h4>
                <p className="text-xs text-blue-200 mt-0.5">
                  Soyez averti par SMS ou notification dès la constatation d'une absence ou d'un retard.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white/5 backdrop-blur-xs p-3.5 rounded-xl border border-white/10">
              <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-white">Cahier de texte & Devoirs</h4>
                <p className="text-xs text-blue-200 mt-0.5">
                  Suivez les cours et devoirs à la maison déposés par chaque enseignant.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pied de page gauche */}
        <div className="relative z-10 pt-6 border-t border-white/15 text-xs text-blue-200/80 flex items-center justify-between">
          <span>Collège Privé Excellence • Tunis</span>
          <span className="text-amber-400 font-medium">Secrétariat : +216 71 000 000</span>
        </div>
      </div>

      {/* ========================================================= */}
      {/* SECTION DROITE : FORMULAIRE D'INSCRIPTION                 */}
      {/* ========================================================= */}
      <div className="lg:w-7/12 flex items-center justify-center p-6 sm:p-10 lg:p-14">
        <div className="w-full max-w-xl">
          {/* Titre et badges */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <span className="inline-block p-1.5 px-3 rounded-lg bg-blue-50 text-blue-700 font-semibold text-xs border border-blue-100">
                Création de compte sécurisée
              </span>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
                <Shield className="h-3.5 w-3.5 text-blue-600" />
                <span>Rôle fixé : Élève / Parent</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-3">
              Inscription Élève & Parent
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Remplissez les informations ci-dessous pour ouvrir votre accès au portail scolaire.
            </p>
          </div>

          {/* Succès d'inscription */}
          {registrationSuccess && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-3 animate-in fade-in duration-200">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold">Inscription réussie !</p>
                <p className="text-xs text-emerald-700 mt-0.5">
                  Bienvenue au Collège Privé Excellence. Redirection vers votre tableau de bord...
                </p>
              </div>
            </div>
          )}

          {/* Erreur globale */}
          {errors.global && (
            <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-start gap-3">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <span>{errors.global}</span>
            </div>
          )}

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Ligne 1 : Nom & Prénom */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Nom de famille <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    placeholder="Ex: Chaari"
                    className={`w-full pl-9 pr-3 py-2.5 bg-white border rounded-xl text-sm focus:outline-none transition-all ${
                      errors.nom
                        ? 'border-rose-400 bg-rose-50/20 focus:ring-2 focus:ring-rose-500/20'
                        : 'border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20'
                    }`}
                  />
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                </div>
                {errors.nom && (
                  <p className="text-xs text-rose-600 mt-1">{errors.nom}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Prénom <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleChange}
                    placeholder="Ex: Mohamed"
                    className={`w-full pl-9 pr-3 py-2.5 bg-white border rounded-xl text-sm focus:outline-none transition-all ${
                      errors.prenom
                        ? 'border-rose-400 bg-rose-50/20 focus:ring-2 focus:ring-rose-500/20'
                        : 'border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20'
                    }`}
                  />
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                </div>
                {errors.prenom && (
                  <p className="text-xs text-rose-600 mt-1">{errors.prenom}</p>
                )}
              </div>
            </div>

            {/* Ligne 2 : Email & Téléphone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Adresse e-mail <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="parent@example.com"
                    className={`w-full pl-9 pr-3 py-2.5 bg-white border rounded-xl text-sm focus:outline-none transition-all ${
                      errors.email
                        ? 'border-rose-400 bg-rose-50/20 focus:ring-2 focus:ring-rose-500/20'
                        : 'border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20'
                    }`}
                  />
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                </div>
                {errors.email && (
                  <p className="text-xs text-rose-600 mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Téléphone (Tunisie) <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    placeholder="+216 98 123 456"
                    className={`w-full pl-9 pr-3 py-2.5 bg-white border rounded-xl text-sm focus:outline-none transition-all ${
                      errors.telephone
                        ? 'border-rose-400 bg-rose-50/20 focus:ring-2 focus:ring-rose-500/20'
                        : 'border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20'
                    }`}
                  />
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                </div>
                {errors.telephone && (
                  <p className="text-xs text-rose-600 mt-1">{errors.telephone}</p>
                )}
              </div>
            </div>

            {/* Ligne 3 : Nom de l'élève & Classe */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Nom de l'élève rattaché
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleChange}
                    placeholder="Ex: Youssef Chaari"
                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all"
                  />
                  <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Classe de l'élève
                </label>
                <div className="relative">
                  <select
                    name="classe"
                    value={formData.classe}
                    onChange={handleChange}
                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all appearance-none cursor-pointer"
                  >
                    {classesTunisiennes.map((cl) => (
                      <option key={cl} value={cl}>
                        {cl}
                      </option>
                    ))}
                  </select>
                  <School className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Ligne 4 : Mot de passe & Confirmation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Mot de passe <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min. 6 caractères"
                    className={`w-full pl-9 pr-10 py-2.5 bg-white border rounded-xl text-sm focus:outline-none transition-all ${
                      errors.password
                        ? 'border-rose-400 bg-rose-50/20 focus:ring-2 focus:ring-rose-500/20'
                        : 'border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20'
                    }`}
                  />
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-rose-600 mt-1">{errors.password}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Confirmer mot de passe <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Répétez le mot de passe"
                    className={`w-full pl-9 pr-10 py-2.5 bg-white border rounded-xl text-sm focus:outline-none transition-all ${
                      errors.confirmPassword
                        ? 'border-rose-400 bg-rose-50/20 focus:ring-2 focus:ring-rose-500/20'
                        : 'border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20'
                    }`}
                  />
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-xs text-rose-600 mt-1">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            {/* Bouton S'inscrire */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading || registrationSuccess}
                className="w-full py-3.5 px-4 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-bold rounded-xl shadow-lg shadow-blue-700/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>S'inscrire</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Lien retour vers la connexion */}
          <div className="mt-6 text-center text-sm text-slate-600">
            Déjà un compte ?{' '}
            <Link
              to="/connexion"
              className="font-bold text-blue-600 hover:text-blue-800 hover:underline"
            >
              Se connecter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
