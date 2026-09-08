import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserCheck,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  BookOpen,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { useAuth, DEMO_ACCOUNTS, getDashboardRoute } from '../context/AuthContext';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('admin@excellence.tn');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState('admin');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);

  // Rôles disponibles dans le collège
  const availableRoles = [
    { value: 'admin', label: 'Admin (Direction IT)' },
    { value: 'directeur', label: 'Directeur Général' },
    { value: 'surveillant_general', label: 'Surveillant Général' },
    { value: 'surveillant', label: 'Surveillant d’Étage' },
    { value: 'professeur', label: 'Professeur' },
    { value: 'eleve', label: 'Élève / Parent' }
  ];

  // Remplissage rapide d'un compte de démonstration
  const handleQuickDemoSelect = async (demoAccount, autoConnect = false) => {
    setEmail(demoAccount.email);
    setPassword(demoAccount.password);
    setRole(demoAccount.role);
    setErrorMessage('');
    if (autoConnect) {
      try {
        setIsLoading(true);
        const res = await login({ email: demoAccount.email, password: demoAccount.password, role: demoAccount.role });
        if (res && res.success) {
          navigate(getDashboardRoute(res.user?.role || demoAccount.role));
        }
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setErrorMessage('');

    if (!email.trim() && !role) {
      setErrorMessage('Veuillez renseigner votre adresse e-mail ou choisir un compte démo.');
      return;
    }

    try {
      setIsLoading(true);
      const res = await login({ email, password, role });
      if (res && res.success) {
        const targetPath = getDashboardRoute(res.user?.role || role);
        navigate(targetPath);
      } else {
        setErrorMessage(res?.error || 'Identifiants incorrects. Veuillez réessayer.');
      }
    } catch {
      setErrorMessage('Une erreur est survenue lors de la connexion.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (forgotEmail) {
      setForgotSuccess(true);
      setTimeout(() => {
        setForgotSuccess(false);
        setShowForgotModal(false);
        setForgotEmail('');
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-slate-50">
      {/* ========================================================= */}
      {/* SECTION GAUCHE : ILLUSTRATION & BRANDING (BLEU EXCELLENCE) */}
      {/* ========================================================= */}
      <div className="lg:w-1/2 bg-gradient-to-br from-[#0a1128] via-[#102a71] to-[#1e40af] text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden">
        {/* Cercles décoratifs en arrière-plan */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none" />

        {/* En-tête marque */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-500 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
              <GraduationCap className="h-7 w-7" />
            </div>
            <div>
              <span className="font-extrabold text-2xl tracking-tight text-white block">
                Collège Privé Excellence
              </span>
              <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold">
                Tunis • Enseignement de Base
              </span>
            </div>
          </div>
        </div>

        {/* Message central & Avantages */}
        <div className="relative z-10 my-10 lg:my-0 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-amber-300 text-xs font-semibold mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            ERP Scolaire Conforme au Programme Tunisien
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
            La gestion moderne de votre collège en toute simplicité.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-blue-100/90 leading-relaxed">
            Plateforme intégrée pour les cycles 7<sup>ème</sup>, 8<sup>ème</sup> et 9<sup>ème</sup> année.
            Notes sur 20, gestion des 3 trimestres, appels en temps réel et portail parents-élèves.
          </p>

          {/* 3 Piliers */}
          <div className="mt-8 space-y-3.5">
            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-xs p-3 rounded-xl border border-white/10">
              <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0" />
              <span className="text-sm font-medium text-slate-200">
                Suivi académique complet & Bulletins trimestriels officiels
              </span>
            </div>

            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-xs p-3 rounded-xl border border-white/10">
              <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0" />
              <span className="text-sm font-medium text-slate-200">
                Pointage des absences & Billets d'entrée par la vie scolaire
              </span>
            </div>

            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-xs p-3 rounded-xl border border-white/10">
              <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0" />
              <span className="text-sm font-medium text-slate-200">
                Espace partagé pour la Direction, Enseignants et Familles
              </span>
            </div>
          </div>
        </div>

        {/* Citation en bas */}
        <div className="relative z-10 pt-6 border-t border-white/15 text-xs text-blue-200/80 flex items-center justify-between">
          <p>« L'excellence est un art que l'on n'atteint que par l'exercice constant. »</p>
          <span className="text-amber-400/90 font-semibold hidden sm:inline">Année 2025/2026</span>
        </div>
      </div>

      {/* ========================================================= */}
      {/* SECTION DROITE : FORMULAIRE DE CONNEXION                  */}
      {/* ========================================================= */}
      <div className="lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-16">
        <div className="w-full max-w-md">
          {/* Titre & Sous-titre */}
          <div className="mb-8">
            <div className="inline-block p-2 rounded-xl bg-blue-50 text-blue-700 font-semibold text-xs mb-3 border border-blue-100">
              Portail d'authentification
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Connexion
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Sélectionnez votre rôle et accédez à vos outils de gestion scolaire.
            </p>
          </div>

          {/* Alerte Erreur */}
          {errorMessage && (
            <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-start gap-3">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 1. Sélecteur de rôle */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Rôle utilisateur
              </label>
              <div className="relative">
                <select
                  value={role}
                  onChange={(e) => {
                    const selected = e.target.value;
                    setRole(selected);
                    // Remplir automatiquement le compte démo correspondant
                    const match = DEMO_ACCOUNTS.find((a) => a.role === selected);
                    if (match) {
                      setEmail(match.email);
                      setPassword(match.password);
                    }
                  }}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all appearance-none cursor-pointer"
                >
                  {availableRoles.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                  <UserCheck className="h-4 w-4" />
                </div>
              </div>
            </div>

            {/* 2. Champ Email */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Adresse e-mail
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nom@college-excellence.tn"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                />
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
            </div>

            {/* 3. Champ Mot de passe */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Mot de passe
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                >
                  Mot de passe oublié ?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-11 py-3 bg-white border border-slate-300 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                />
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label="Afficher/masquer le mot de passe"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Bouton Se connecter */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-4 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-bold rounded-xl shadow-lg shadow-blue-700/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Se connecter</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Lien Inscription */}
          <div className="mt-6 text-center text-sm text-slate-600">
            Pas encore de compte ?{' '}
            <Link
              to="/inscription"
              className="font-bold text-blue-600 hover:text-blue-800 hover:underline"
            >
              S'inscrire
            </Link>
          </div>

          {/* ========================================================= */}
          {/* BOÎTE DES COMPTES DE DÉMONSTRATION (TEST RAPIDE)           */}
          {/* ========================================================= */}
          <div className="mt-8 p-4 rounded-2xl bg-slate-100/90 border border-slate-200">
            <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-slate-700">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <span>Comptes de démonstration (1-Clic)</span>
            </div>
            <p className="text-xs text-slate-500 mb-3">
              Cliquez sur un profil pour tester instantanément ses permissions et son tableau de bord :
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {DEMO_ACCOUNTS.map((acc) => {
                const isSelected = role === acc.role;
                return (
                  <button
                    key={acc.role}
                    type="button"
                    onClick={() => handleQuickDemoSelect(acc)}
                    onDoubleClick={() => handleQuickDemoSelect(acc, true)}
                    title="Cliquez pour sélectionner ce compte (double-cliquez pour connexion directe)"
                    className={`p-2.5 rounded-xl text-left border text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm font-semibold'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:bg-blue-50/50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold truncate">
                      <span>{acc.icon}</span>
                      <span className="truncate">{acc.label}</span>
                    </div>
                    <div
                      className={`text-[10px] truncate mt-0.5 ${
                        isSelected ? 'text-blue-100' : 'text-slate-500'
                      }`}
                    >
                      {acc.email}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 pt-2 border-t border-slate-200/70 text-[11px] text-slate-500 flex items-center justify-between">
              <span>Mot de passe universel démo :</span>
              <code className="bg-slate-200 px-2 py-0.5 rounded text-slate-800 font-mono text-[11px] font-bold">
                password123
              </code>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Mot de passe oublié */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-100">
            <h3 className="text-lg font-bold text-slate-900">Réinitialisation du mot de passe</h3>
            <p className="text-sm text-slate-500 mt-1">
              Entrez votre adresse email scolaire. Un lien de réinitialisation vous sera envoyé.
            </p>

            {forgotSuccess ? (
              <div className="mt-4 p-4 rounded-xl bg-emerald-50 text-emerald-800 text-sm font-medium">
                ✓ Un lien a été envoyé à {forgotEmail}.
              </div>
            ) : (
              <form onSubmit={handleForgotPassword} className="mt-4 space-y-4">
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="votre.email@college-excellence.tn"
                  required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700"
                  >
                    Envoyer
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
