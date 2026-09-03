import React, { useState } from 'react';
import { Routes, Route, Navigate, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth, getDefaultDashboardPath } from './context/AuthContext';
import LandingPageImported from './pages/LandingPage';
import LoginPageImported from './pages/LoginPage';
import RegisterPageImported from './pages/RegisterPage';
import {
  users,
  eleves,
  professeurs,
  classes,
  matieres,
  notes,
  absences,
  finances,
  remarques,
  statistiques,
  evenements,
  sanctions,
  getBulletinEleve,
  emploisDuTemps
} from './data/mockData';
import {
  GraduationCap,
  Users,
  BookOpen,
  Calendar,
  Clock,
  CreditCard,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  LogOut,
  LogIn,
  UserPlus,
  ShieldCheck,
  FileText,
  Award,
  ArrowRight,
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  Sparkles,
  ChevronRight,
  ClipboardList,
  LayoutDashboard,
  Percent,
  Check,
  XCircle,
  HelpCircle,
  ArrowUpRight
} from 'lucide-react';

// =============================================================================
// COMPOSANT DE PROTECTION DE ROUTE (ProtectedRoute)
// =============================================================================
export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated, getDefaultDashboardPath } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/connexion" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Si l'utilisateur est authentifié mais n'a pas le bon rôle,
    // on le redirige automatiquement vers son propre tableau de bord
    return <Navigate to={getDefaultDashboardPath(user.role)} replace />;
  }

  return children;
};

// =============================================================================
// COMPOSANT NAVIGATION COMMUNE POUR DASHBOARDS
// =============================================================================
const DashboardShell = ({ title, subtitle, roleBadge, menuItems, activeTab, setActiveTab, children }) => {
  const { user, logout, loginAsRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/connexion');
  };

  const roleColors = {
    admin: 'bg-purple-100 text-purple-800 border-purple-200',
    directeur: 'bg-blue-100 text-blue-800 border-blue-200',
    surveillant_general: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    surveillant: 'bg-teal-100 text-teal-800 border-teal-200',
    professeur: 'bg-amber-100 text-amber-800 border-amber-200',
    eleve: 'bg-indigo-100 text-indigo-800 border-indigo-200'
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row text-slate-900">
      {/* Barre latérale (Sidebar) */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-100 flex flex-col shrink-0 shadow-xl border-r border-slate-800">
        {/* En-tête Collège */}
        <div className="p-5 border-b border-slate-800 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/30">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-base leading-tight text-white tracking-wide">Collège Excellence</h1>
            <p className="text-xs text-blue-300 font-medium">Tunis • ERP Scolaire</p>
          </div>
        </div>

        {/* Profil de l'utilisateur connecté */}
        <div className="p-4 mx-3 my-3 bg-slate-800/80 rounded-xl border border-slate-700/60 flex items-center space-x-3">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
            alt={user?.nom}
            className="w-11 h-11 rounded-full object-cover ring-2 ring-blue-500/50"
          />
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-white truncate">
              {user?.prenom} {user?.nom}
            </p>
            <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium border ${roleColors[user?.role] || 'bg-slate-700 text-slate-200'}`}>
              {user?.roleLabel || user?.role}
            </span>
          </div>
        </div>

        {/* Navigation / Onglets */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === item.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
              {item.badge && (
                <span className="ml-auto px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-400 text-slate-900">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Sélecteur rapide de rôle (Démonstration) */}
        <div className="p-3 border-t border-slate-800 text-xs">
          <p className="text-slate-400 mb-2 font-medium flex items-center justify-between">
            <span>Changer de rôle (Démo) :</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { role: 'admin', label: 'Admin' },
              { role: 'directeur', label: 'Directeur' },
              { role: 'surveillant_general', label: 'Surv. Gén.' },
              { role: 'surveillant', label: 'Surveillant' },
              { role: 'professeur', label: 'Professeur' },
              { role: 'eleve', label: 'Élève/Parent' }
            ].map((btn) => (
              <button
                key={btn.role}
                onClick={() => {
                  loginAsRole(btn.role);
                  navigate(getDefaultDashboardPath(btn.role));
                }}
                className={`py-1 px-1.5 rounded text-[11px] truncate text-center transition-all ${
                  user?.role === btn.role
                    ? 'bg-amber-400 text-slate-900 font-bold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bouton de déconnexion */}
        <div className="p-3 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors font-medium"
          >
            <LogOut className="w-4 h-4" />
            <span>Se déconnecter</span>
          </button>
        </div>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Barre supérieure (Header) */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sticky top-0 z-10 shadow-xs">
          <div>
            <div className="flex items-center space-x-3">
              <h2 className="text-xl font-bold text-slate-900">{title}</h2>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${roleColors[user?.role] || 'bg-slate-100'}`}>
                {roleBadge}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
          </div>

          <div className="flex items-center space-x-3 text-xs text-slate-500">
            <div className="flex items-center space-x-1.5 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-slate-700">Année Scolaire 2026 - 2027</span>
            </div>
            <Link
              to="/"
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center space-x-1 transition-colors"
            >
              <span>Site vitrine</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        {/* Corps de la page */}
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
};

// =============================================================================
// 1. DASHBOARD ADMIN (/admin/*)
// =============================================================================
const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const menu = [
    { id: 'overview', label: 'Vue Globale', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'users', label: 'Gestion Utilisateurs', icon: <Users className="w-4 h-4" />, badge: users.length },
    { id: 'classes', label: 'Classes & Effectifs', icon: <BookOpen className="w-4 h-4" />, badge: classes.length },
    { id: 'calendar', label: 'Calendrier & Événements', icon: <Calendar className="w-4 h-4" /> }
  ];

  return (
    <DashboardShell
      title="Administration Système"
      subtitle="Gestion globale des utilisateurs, classes, matières et configuration générale"
      roleBadge="Administrateur"
      menuItems={menu}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Cartes KPI */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">Élèves Inscrits</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{statistiques.totalEleves}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
              </div>
              <p className="text-[11px] text-emerald-600 font-medium mt-2 flex items-center">
                <span>+4.2% par rapport à l'an passé</span>
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">Professeurs Actifs</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{statistiques.totalProfesseurs}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">12 matières du programme</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">Classes Actives</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{statistiques.totalClasses}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">7ème, 8ème et 9ème de base</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">Taux de Réussite</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{statistiques.tauxReussite}%</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
              </div>
              <p className="text-[11px] text-emerald-600 font-medium mt-2">Objectif Brevet 100%</p>
            </div>
          </div>

          {/* Table des derniers utilisateurs enregistrés */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-semibold text-slate-900">Comptes Utilisateurs Réseau</h3>
              <button
                onClick={() => setActiveTab('users')}
                className="text-xs text-blue-600 font-semibold hover:underline"
              >
                Voir tous les utilisateurs
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase border-b border-slate-100">
                  <tr>
                    <th className="px-5 py-3">Utilisateur</th>
                    <th className="px-5 py-3">Rôle</th>
                    <th className="px-5 py-3">Email</th>
                    <th className="px-5 py-3">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/50">
                      <td className="px-5 py-3 flex items-center space-x-3">
                        <img src={u.avatar} alt={u.nom} className="w-8 h-8 rounded-full object-cover" />
                        <span className="font-medium text-slate-800">
                          {u.prenom} {u.nom}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-700">
                          {u.roleLabel || u.role}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-slate-500 font-mono text-xs">{u.email}</td>
                      <td className="px-5 py-3">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                          <Check className="w-3 h-3 mr-1" /> Actif
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <h3 className="font-semibold text-slate-900 text-lg">Annuaire des Utilisateurs Système</h3>
            <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-medium">
              Total : {users.length} comptes simulés
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {users.map((u) => (
              <div key={u.id} className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 transition-all bg-slate-50/50">
                <div className="flex items-center space-x-3">
                  <img src={u.avatar} alt={u.nom} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-slate-900">{u.prenom} {u.nom}</h4>
                    <p className="text-xs text-blue-600 font-medium">{u.roleLabel}</p>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">{u.email}</p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-500 flex justify-between">
                  <span>Mot de passe :</span>
                  <span className="font-mono font-medium text-slate-700">{u.password}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'classes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {classes.map((cls) => (
            <div key={cls.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-semibold px-2 py-0.5 bg-blue-100 text-blue-800 rounded">
                    Niveau {cls.niveau}
                  </span>
                  <h4 className="text-xl font-bold text-slate-900 mt-2">{cls.nom}</h4>
                  <p className="text-xs text-slate-500 mt-1">{cls.sallePrincipale}</p>
                </div>
                <span className="text-2xl font-black text-slate-800">{cls.effectif}</span>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 flex justify-between items-center">
                <span>Capacité : 30 élèves</span>
                <span className="text-emerald-600 font-medium">Ouverte</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'calendar' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h3 className="font-semibold text-slate-900 text-lg">Calendrier Scolaire Officiel</h3>
          <div className="space-y-3">
            {evenements.map((evt) => (
              <div key={evt.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-100 text-blue-700">
                    {evt.type}
                  </span>
                  <h4 className="font-bold text-slate-900">{evt.titre}</h4>
                  <p className="text-xs text-slate-600">{evt.description}</p>
                </div>
                <div className="text-right text-xs shrink-0">
                  <p className="font-semibold text-slate-800">{evt.date} {evt.dateFin ? `au ${evt.dateFin}` : ''}</p>
                  <p className="text-slate-500">{evt.lieu}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardShell>
  );
};

// =============================================================================
// 2. DASHBOARD DIRECTEUR (/directeur/*)
// =============================================================================
const DirecteurDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const menu = [
    { id: 'overview', label: 'Bilan de Direction', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'finance', label: 'Suivi Financier', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'pedagogy', label: 'Performance Pédagogique', icon: <TrendingUp className="w-4 h-4" /> }
  ];

  return (
    <DashboardShell
      title="Direction Générale"
      subtitle="Supervision stratégique, finances, résultats académiques et pilotage global"
      roleBadge="Directeur"
      menuItems={menu}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <p className="text-xs font-medium text-slate-500">Moyenne Générale Collège</p>
              <p className="text-3xl font-extrabold text-blue-600 mt-2">{statistiques.moyenneGeneraleEcole} / 20</p>
              <p className="text-xs text-emerald-600 mt-1 font-medium">Niveau d'excellence maintenu</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <p className="text-xs font-medium text-slate-500">Recouvrement Scolarité</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-2">{statistiques.tauxRecouvrement}%</p>
              <p className="text-xs text-slate-500 mt-1">{statistiques.fraisRecouvres.toLocaleString()} DT collectés</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <p className="text-xs font-medium text-slate-500">Taux de Présence Global</p>
              <p className="text-3xl font-extrabold text-emerald-600 mt-2">{statistiques.tauxPresence}%</p>
              <p className="text-xs text-slate-500 mt-1">Assiduité exemplaire</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <p className="text-xs font-medium text-slate-500">Mentions d'Honneur</p>
              <p className="text-3xl font-extrabold text-amber-500 mt-2">67.4%</p>
              <p className="text-xs text-slate-500 mt-1">Élèves avec moyenne ≥ 14</p>
            </div>
          </div>

          {/* Répartition par niveau */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
            <h3 className="font-semibold text-slate-900 mb-4">Indicateurs Pédagogiques par Niveau</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {statistiques.repartitionParNiveau.map((niv) => (
                <div key={niv.niveau} className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <h4 className="font-bold text-slate-900">{niv.niveau}</h4>
                  <div className="mt-3 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Effectif total :</span>
                      <span className="font-semibold text-slate-800">{niv.eleves} élèves</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Garçons / Filles :</span>
                      <span className="font-semibold text-slate-800">{niv.garcons} G / {niv.filles} F</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-slate-200">
                      <span className="text-slate-700 font-medium">Moyenne générale :</span>
                      <span className="font-bold text-blue-600">{niv.moyenne} / 20</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'finance' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-semibold text-slate-900 text-lg">Situation Financière des Élèves</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Élève</th>
                  <th className="px-4 py-3">Frais Annuels</th>
                  <th className="px-4 py-3">Payé</th>
                  <th className="px-4 py-3">Reste</th>
                  <th className="px-4 py-3">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {finances.map((f) => {
                  const eleve = eleves.find((e) => e.id === f.eleveId);
                  return (
                    <tr key={f.eleveId} className="hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-medium text-slate-800">
                        {eleve ? `${eleve.prenom} ${eleve.nom} (${eleve.classe})` : f.eleveId}
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-900">{f.fraisScolarite} DT</td>
                      <td className="px-4 py-3 text-emerald-600 font-semibold">{f.montantPaye} DT</td>
                      <td className="px-4 py-3 text-red-600 font-semibold">{f.reste} DT</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                          f.statut === 'Soldé' ? 'bg-emerald-100 text-emerald-800' :
                          f.statut === 'Partiel' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {f.statut}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'pedagogy' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-semibold text-slate-900 text-lg">Distribution des Mentions Scolaires</h3>
          <div className="space-y-3">
            {statistiques.distributionMentions.map((m) => (
              <div key={m.mention} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-700">{m.mention}</span>
                  <span className="text-slate-900 font-bold">{m.count} élèves ({m.percentage}%)</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${m.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardShell>
  );
};

// =============================================================================
// 3. DASHBOARD SURVEILLANT GÉNÉRAL (/surveillant-general/*)
// =============================================================================
const SurveillantGeneralDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const menu = [
    { id: 'overview', label: 'Discipline & Vie Scolaire', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'absences', label: 'Registre des Absences', icon: <Clock className="w-4 h-4" />, badge: absences.length },
    { id: 'sanctions', label: 'Dossiers Disciplinaires', icon: <AlertTriangle className="w-4 h-4" />, badge: sanctions.length }
  ];

  return (
    <DashboardShell
      title="Surveillance Générale"
      subtitle="Gestion de l'assiduité, retards, billets d'entrée et discipline globale de l'établissement"
      roleBadge="Surveillant Général"
      menuItems={menu}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <p className="text-xs font-medium text-slate-500">Taux d'Assiduité Global</p>
              <p className="text-3xl font-extrabold text-emerald-600 mt-2">{statistiques.tauxPresence}%</p>
              <p className="text-xs text-slate-500 mt-1">Collège Excellence</p>
            </div>
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <p className="text-xs font-medium text-slate-500">Absences Injustifiées</p>
              <p className="text-3xl font-extrabold text-red-600 mt-2">{statistiques.absencesNonJustifiees}</p>
              <p className="text-xs text-red-500 mt-1">Convocations en cours</p>
            </div>
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <p className="text-xs font-medium text-slate-500">Sanctions Actives</p>
              <p className="text-3xl font-extrabold text-amber-500 mt-2">{sanctions.length}</p>
              <p className="text-xs text-slate-500 mt-1">Ce mois-ci</p>
            </div>
          </div>

          {/* Dernières absences */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900">Dernières Absences Signalées</h3>
              <button onClick={() => setActiveTab('absences')} className="text-xs text-blue-600 font-semibold hover:underline">
                Voir toutes les absences
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase border-b border-slate-100">
                  <tr>
                    <th className="px-4 py-3">Élève</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Séance</th>
                    <th className="px-4 py-3">Justifiée</th>
                    <th className="px-4 py-3">Motif</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {absences.slice(0, 5).map((abs) => {
                    const eleve = eleves.find((e) => e.id === abs.eleveId);
                    return (
                      <tr key={abs.id} className="hover:bg-slate-50/50">
                        <td className="px-4 py-3 font-medium text-slate-800">
                          {eleve ? `${eleve.prenom} ${eleve.nom} (${eleve.classe})` : abs.eleveId}
                        </td>
                        <td className="px-4 py-3 text-xs">{abs.date}</td>
                        <td className="px-4 py-3 text-xs font-mono">{abs.seance}</td>
                        <td className="px-4 py-3">
                          {abs.justifiee ? (
                            <span className="inline-flex items-center text-xs font-semibold text-emerald-600">
                              <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Oui
                            </span>
                          ) : (
                            <span className="inline-flex items-center text-xs font-semibold text-red-600">
                              <XCircle className="w-3.5 h-3.5 mr-1" /> Non
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600">{abs.motif}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'absences' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-semibold text-slate-900 text-lg">Registre Complet des Absences</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Élève</th>
                  <th className="px-4 py-3">Classe</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Séance</th>
                  <th className="px-4 py-3">État</th>
                  <th className="px-4 py-3">Motif</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {absences.map((abs) => {
                  const eleve = eleves.find((e) => e.id === abs.eleveId);
                  return (
                    <tr key={abs.id} className="hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-semibold text-slate-800">
                        {eleve ? `${eleve.prenom} ${eleve.nom}` : abs.eleveId}
                      </td>
                      <td className="px-4 py-3 text-xs">{eleve?.classe || '-'}</td>
                      <td className="px-4 py-3 text-xs">{abs.date}</td>
                      <td className="px-4 py-3 text-xs font-mono">{abs.seance}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                          abs.justifiee ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {abs.justifiee ? 'Justifiée' : 'Non justifiée'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">{abs.motif}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'sanctions' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-semibold text-slate-900 text-lg">Dossiers Disciplinaires & Sanctions</h3>
          <div className="space-y-4">
            {sanctions.map((s) => {
              const eleve = eleves.find((e) => e.id === s.eleveId);
              return (
                <div key={s.id} className="p-4 rounded-xl border border-red-200 bg-red-50/40 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">
                      {eleve ? `${eleve.prenom} ${eleve.nom} (${eleve.classe})` : s.eleveId}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{s.date}</span>
                  </div>
                  <p className="text-xs font-semibold text-red-700">Motif : {s.type}</p>
                  <p className="text-xs text-slate-700">{s.description}</p>
                  <div className="mt-2 pt-2 border-t border-red-200/60 text-xs flex items-center space-x-2 text-slate-800 font-medium">
                    <span className="text-red-800 font-bold">Sanction appliquée :</span>
                    <span>{s.sanction}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </DashboardShell>
  );
};

// =============================================================================
// 4. DASHBOARD SURVEILLANT (/surveillant/*)
// =============================================================================
const SurveillantDashboard = () => {
  const [activeTab, setActiveTab] = useState('attendance');
  const [selectedClass, setSelectedClass] = useState('7ème A');

  const menu = [
    { id: 'attendance', label: 'Appel Quotidien', icon: <ClipboardList className="w-4 h-4" /> },
    { id: 'schedule', label: 'Emploi du Temps', icon: <Clock className="w-4 h-4" /> }
  ];

  const studentsInClass = eleves.filter((e) => e.classe === selectedClass);

  return (
    <DashboardShell
      title="Espace Surveillant"
      subtitle="Pointage journalier de présence par classe et gestion de proximité"
      roleBadge="Surveillante"
      menuItems={menu}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {activeTab === 'attendance' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="font-semibold text-slate-900 text-lg">Feuille de Présence Interactive</h3>
              <p className="text-xs text-slate-500">Sélectionnez la classe pour procéder au contrôle d'appel</p>
            </div>

            <div className="flex items-center space-x-2">
              <label className="text-xs font-medium text-slate-600">Classe :</label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="text-xs font-semibold border border-slate-300 rounded-lg px-3 py-1.5 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {classes.map((cls) => (
                  <option key={cls.id} value={cls.nom}>
                    {cls.nom}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Photo</th>
                  <th className="px-4 py-3">Nom & Prénom</th>
                  <th className="px-4 py-3">Contact Parent</th>
                  <th className="px-4 py-3 text-center">Présence Séance 1</th>
                  <th className="px-4 py-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {studentsInClass.map((st) => (
                  <tr key={st.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3">
                      <img src={st.photo} alt={st.nom} className="w-9 h-9 rounded-full object-cover" />
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-800">
                      {st.prenom} {st.nom}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 font-mono">
                      {st.parent.telephone}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                        <Check className="w-3.5 h-3.5 mr-1" /> Présent
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button className="text-xs px-2.5 py-1 rounded border border-slate-200 hover:bg-slate-100 font-medium text-slate-700">
                        Marquer Absence
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'schedule' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-semibold text-slate-900 text-lg">Emploi du Temps Hebdomadaire (9ème A)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {emploisDuTemps.slice(0, 6).map((journee, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
                <h4 className="font-bold text-blue-700 border-b border-slate-200 pb-1">{journee.jour}</h4>
                <div className="space-y-1.5">
                  {journee.creneaux.map((c, i) => (
                    <div key={i} className="text-xs p-1.5 rounded bg-white border border-slate-100">
                      <p className="font-semibold text-slate-800">{c.heure} : {c.matiere}</p>
                      <p className="text-slate-500 text-[11px]">{c.professeur} • {c.salle}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardShell>
  );
};

// =============================================================================
// 5. DASHBOARD PROFESSEUR (/professeur/*)
// =============================================================================
const ProfesseurDashboard = () => {
  const [activeTab, setActiveTab] = useState('grades');
  const [selectedTrimestre, setSelectedTrimestre] = useState(1);
  const [selectedMatiere, setSelectedMatiere] = useState('mat-maths');

  const menu = [
    { id: 'grades', label: 'Saisie & Suivi des Notes', icon: <FileText className="w-4 h-4" /> },
    { id: 'classes', label: 'Mes Classes', icon: <Users className="w-4 h-4" /> },
    { id: 'remarks', label: 'Appréciations & Remarques', icon: <Award className="w-4 h-4" /> }
  ];

  const filteredGrades = notes.filter(
    (n) => n.trimestre === Number(selectedTrimestre) && n.matiereId === selectedMatiere
  );

  return (
    <DashboardShell
      title="Espace Enseignant"
      subtitle="Évaluations formatives, devoirs de contrôle & de synthèse selon les coefficients officiels"
      roleBadge="Professeur"
      menuItems={menu}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {activeTab === 'grades' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="font-semibold text-slate-900 text-lg">Cahier de Notes & Moyennes</h3>
              <p className="text-xs text-slate-500">Moyenne = (Devoir 1 + Devoir 2 + 2 × Examen) / 4</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="text-xs font-medium text-slate-600 mr-2">Trimestre :</label>
                <select
                  value={selectedTrimestre}
                  onChange={(e) => setSelectedTrimestre(Number(e.target.value))}
                  className="text-xs font-semibold border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-slate-800"
                >
                  <option value={1}>1er Trimestre</option>
                  <option value={2}>2ème Trimestre</option>
                  <option value={3}>3ème Trimestre</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600 mr-2">Matière :</label>
                <select
                  value={selectedMatiere}
                  onChange={(e) => setSelectedMatiere(e.target.value)}
                  className="text-xs font-semibold border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-slate-800"
                >
                  {matieres.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.nom} (Coef {m.coefficient})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Élève</th>
                  <th className="px-4 py-3 text-center">Devoir Contrôle 1</th>
                  <th className="px-4 py-3 text-center">Devoir Contrôle 2</th>
                  <th className="px-4 py-3 text-center">Devoir Synthèse (Examen)</th>
                  <th className="px-4 py-3 text-center">Moyenne / 20</th>
                  <th className="px-4 py-3 text-center">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredGrades.map((g, idx) => {
                  const el = eleves.find((e) => e.id === g.eleveId);
                  return (
                    <tr key={idx} className="hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-semibold text-slate-800">
                        {el ? `${el.prenom} ${el.nom} (${el.classe})` : g.eleveId}
                      </td>
                      <td className="px-4 py-3 text-center font-mono font-medium">{g.devoir1}</td>
                      <td className="px-4 py-3 text-center font-mono font-medium">{g.devoir2}</td>
                      <td className="px-4 py-3 text-center font-mono font-medium">{g.examen}</td>
                      <td className="px-4 py-3 text-center font-mono font-bold text-blue-600">{g.moyenne}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                          g.moyenne >= 16 ? 'bg-emerald-100 text-emerald-800' :
                          g.moyenne >= 12 ? 'bg-blue-100 text-blue-800' :
                          g.moyenne >= 10 ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {g.moyenne >= 16 ? 'Très Bien' : g.moyenne >= 12 ? 'Bien' : g.moyenne >= 10 ? 'Moyen' : 'Insuffisant'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'classes' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {classes.slice(0, 3).map((cls) => (
            <div key={cls.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
              <h4 className="font-bold text-slate-900 text-lg">{cls.nom}</h4>
              <p className="text-xs text-slate-500">Effectif : {cls.effectif} élèves</p>
              <p className="text-xs text-slate-500">Salle attitrée : {cls.sallePrincipale}</p>
              <div className="pt-2 border-t border-slate-100 flex justify-end">
                <button className="text-xs text-blue-600 font-semibold hover:underline">
                  Voir la liste des élèves
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'remarks' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-semibold text-slate-900 text-lg">Remarques & Avis Pédagogiques Transmis</h3>
          <div className="space-y-3">
            {remarques.map((rem) => {
              const eleve = eleves.find((e) => e.id === rem.eleveId);
              return (
                <div key={rem.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-900">
                      {eleve ? `${eleve.prenom} ${eleve.nom} (${eleve.classe})` : rem.eleveId}
                    </span>
                    <span className="text-slate-500">{rem.date}</span>
                  </div>
                  <p className="text-xs text-slate-700 italic">"{rem.contenu}"</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </DashboardShell>
  );
};

// =============================================================================
// 6. DASHBOARD ÉLÈVE & PARENT (/eleve/*)
// =============================================================================
const EleveDashboard = () => {
  const [activeTab, setActiveTab] = useState('bulletin');
  const [selectedTrimestre, setSelectedTrimestre] = useState(1);

  const menu = [
    { id: 'bulletin', label: 'Bulletin de Notes', icon: <Award className="w-4 h-4" /> },
    { id: 'absences', label: 'Mes Absences', icon: <Clock className="w-4 h-4" /> },
    { id: 'schedule', label: 'Emploi du Temps', icon: <Calendar className="w-4 h-4" /> },
    { id: 'fees', label: 'Frais de Scolarité', icon: <CreditCard className="w-4 h-4" /> }
  ];

  // Élève simulé par défaut : Yassine Ben Ahmed
  const eleveId = 'eleve-1';
  const bulletin = getBulletinEleve(eleveId, selectedTrimestre);
  const eleveAbsences = absences.filter((a) => a.eleveId === eleveId);
  const eleveFinance = finances.find((f) => f.eleveId === eleveId);

  return (
    <DashboardShell
      title="Espace Élève & Parent"
      subtitle="Consultation en direct des résultats scolaires, bulletins officiels, assiduité et finances"
      roleBadge="Élève / Parent"
      menuItems={menu}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {activeTab === 'bulletin' && bulletin && (
        <div className="space-y-6">
          {/* Entête du bulletin */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-blue-100 text-blue-800">
                Programme Officiel Tunisien
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-2">
                Bulletin Scolaire • {bulletin.eleve.prenom} {bulletin.eleve.nom}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Classe : <span className="font-bold text-slate-700">{bulletin.eleve.classe}</span> • Année 2026-2027
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <label className="text-xs font-medium text-slate-600">Trimestre :</label>
              <select
                value={selectedTrimestre}
                onChange={(e) => setSelectedTrimestre(Number(e.target.value))}
                className="text-xs font-semibold border border-slate-300 rounded-lg px-3 py-1.5 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={1}>1er Trimestre</option>
                <option value={2}>2ème Trimestre</option>
                <option value={3}>3ème Trimestre</option>
              </select>
            </div>
          </div>

          {/* Synthèse générale */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs text-center">
              <p className="text-xs font-medium text-slate-500">Moyenne Générale</p>
              <p className="text-3xl font-extrabold text-blue-600 mt-2">{bulletin.moyenneGenerale} / 20</p>
            </div>
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs text-center">
              <p className="text-xs font-medium text-slate-500">Mention Obtenue</p>
              <p className="text-2xl font-bold text-emerald-600 mt-2">{bulletin.mention}</p>
            </div>
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs text-center">
              <p className="text-xs font-medium text-slate-500">Total Points & Coefs</p>
              <p className="text-xl font-bold text-slate-800 mt-2">{bulletin.totalPoints} pts / {bulletin.totalCoefficients} coefs</p>
            </div>
          </div>

          {/* Tableau détaillé du bulletin */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-100">
              <h4 className="font-semibold text-slate-900 text-sm">Détail des Matières</h4>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Matière</th>
                    <th className="px-4 py-3 text-center">Coef</th>
                    <th className="px-4 py-3 text-center">D. Contrôle 1</th>
                    <th className="px-4 py-3 text-center">D. Contrôle 2</th>
                    <th className="px-4 py-3 text-center">Examen</th>
                    <th className="px-4 py-3 text-center font-bold text-slate-800">Moyenne</th>
                    <th className="px-4 py-3 text-center font-bold text-blue-600">Total Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bulletin.lignes.map((l, i) => (
                    <tr key={i} className="hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-semibold text-slate-800">
                        {l.matiere}
                      </td>
                      <td className="px-4 py-3 text-center font-medium text-slate-500">{l.coefficient}</td>
                      <td className="px-4 py-3 text-center font-mono">{l.devoir1 ?? '-'}</td>
                      <td className="px-4 py-3 text-center font-mono">{l.devoir2 ?? '-'}</td>
                      <td className="px-4 py-3 text-center font-mono">{l.examen ?? '-'}</td>
                      <td className="px-4 py-3 text-center font-mono font-bold text-slate-900">{l.moyenne ?? '-'}</td>
                      <td className="px-4 py-3 text-center font-mono font-bold text-blue-600">{l.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'absences' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-semibold text-slate-900 text-lg">Historique des Absences & Retards</h3>
          {eleveAbsences.length === 0 ? (
            <p className="text-xs text-emerald-600 font-medium">Aucune absence enregistrée. Assiduité parfaite !</p>
          ) : (
            <div className="space-y-3">
              {eleveAbsences.map((a) => (
                <div key={a.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex justify-between items-center text-xs">
                  <div>
                    <p className="font-semibold text-slate-800">Date : {a.date} ({a.seance})</p>
                    <p className="text-slate-500 mt-0.5">Motif : {a.motif}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded font-semibold ${a.justifiee ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                    {a.justifiee ? 'Justifiée' : 'Non justifiée'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'schedule' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-semibold text-slate-900 text-lg">Mon Emploi du Temps Hebdomadaire (9ème A)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {emploisDuTemps.slice(0, 6).map((journee, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
                <h4 className="font-bold text-blue-700 border-b border-slate-200 pb-1">{journee.jour}</h4>
                <div className="space-y-1.5">
                  {journee.creneaux.map((c, i) => (
                    <div key={i} className="text-xs p-1.5 rounded bg-white border border-slate-100">
                      <p className="font-semibold text-slate-800">{c.heure} : {c.matiere}</p>
                      <p className="text-slate-500 text-[11px]">{c.professeur} • {c.salle}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'fees' && eleveFinance && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-5">
          <h3 className="font-semibold text-slate-900 text-lg">Situation Financière & Règlements</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500">Frais Annuels</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{eleveFinance.fraisScolarite} DT</p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
              <p className="text-xs text-emerald-700 font-medium">Montant Versé</p>
              <p className="text-2xl font-bold text-emerald-700 mt-1">{eleveFinance.montantPaye} DT</p>
            </div>
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
              <p className="text-xs text-blue-700 font-medium">Reste à Payer</p>
              <p className="text-2xl font-bold text-blue-700 mt-1">{eleveFinance.reste} DT</p>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-bold uppercase text-slate-500">Paiements Effectués</h4>
            <div className="space-y-2">
              {eleveFinance.paiements.map((p, idx) => (
                <div key={idx} className="p-3 rounded-lg border border-slate-200 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-semibold text-slate-800">{p.methode}</span>
                    <span className="text-slate-400 ml-2 font-mono">{p.reference}</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">{p.date}</p>
                  </div>
                  <span className="font-bold text-emerald-600 font-mono text-sm">+{p.montant} DT</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
};

// =============================================================================
// 7. PAGE DE CONNEXION (/connexion)
// =============================================================================
const LoginPage = () => {
  const { login, loginAsRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = login(email, password);
    setLoading(false);

    if (result.success) {
      const destination = from || getDefaultDashboardPath(result.user.role);
      navigate(destination, { replace: true });
    } else {
      setError(result.error);
    }
  };

  const handleQuickLogin = (role) => {
    const result = loginAsRole(role);
    if (result.success) {
      navigate(getDefaultDashboardPath(role), { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-900 via-blue-800 to-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-slate-900">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center space-x-3 group">
          <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-900 flex items-center justify-center shadow-lg shadow-amber-400/20 group-hover:scale-105 transition-transform">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div className="text-left">
            <h1 className="text-xl font-black text-white tracking-wide">Collège Privé Excellence</h1>
            <p className="text-xs text-blue-200">Plateforme Pédagogique • Tunis</p>
          </div>
        </Link>
        <h2 className="mt-6 text-2xl font-bold text-white tracking-tight">Accédez à votre espace</h2>
        <p className="mt-1 text-xs text-blue-200">
          Connectez-vous avec vos identifiants académiques
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl px-4">
        <div className="bg-white py-8 px-6 shadow-2xl rounded-2xl border border-slate-100 sm:px-10 space-y-6">
          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start space-x-3 text-xs text-red-700">
              <AlertTriangle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Adresse Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  placeholder="nom@excellence.tn"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 bg-slate-50/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Mot de passe
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 bg-slate-50/50"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 px-4 rounded-xl font-semibold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/30 transition-all flex items-center justify-center space-x-2"
            >
              <LogIn className="w-4 h-4" />
              <span>{loading ? 'Connexion en cours...' : 'Se connecter'}</span>
            </button>
          </form>

          {/* Section Accès Rapide pour la Démonstration */}
          <div className="pt-4 border-t border-slate-200">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider text-center mb-3">
              ⚡ Démonstration : Connexion directe en 1 clic
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { role: 'admin', label: 'Admin', desc: 'Gestion totale' },
                { role: 'directeur', label: 'Directeur', desc: 'Finance & stats' },
                { role: 'surveillant_general', label: 'Surv. Général', desc: 'Discipline' },
                { role: 'surveillant', label: 'Surveillant', desc: 'Appel journalier' },
                { role: 'professeur', label: 'Professeur', desc: 'Notes & devoirs' },
                { role: 'eleve', label: 'Élève/Parent', desc: 'Bulletins' }
              ].map((b) => (
                <button
                  key={b.role}
                  type="button"
                  onClick={() => handleQuickLogin(b.role)}
                  className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 transition-all text-left flex flex-col justify-between group"
                >
                  <span className="text-xs font-bold text-slate-800 group-hover:text-blue-700">
                    {b.label}
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5">{b.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 text-center text-xs text-slate-500">
            <span>Nouvelle admission ? </span>
            <Link to="/inscription" className="font-semibold text-blue-600 hover:underline">
              Déposer une pré-inscription en ligne
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// 8. PAGE D'INSCRIPTION (/inscription)
// =============================================================================
const RegisterPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    dateNaissance: '',
    classe: '7ème A',
    nomParent: '',
    telephone: '+216 ',
    email: '',
    etablissementOrigine: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 text-slate-900">
      <div className="sm:mx-auto sm:w-full sm:max-w-xl text-center">
        <Link to="/" className="inline-flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="font-bold text-lg text-slate-900">Collège Privé Excellence</span>
        </Link>
        <h2 className="text-2xl font-black text-slate-900">Dossier de Pré-inscription 2026-2027</h2>
        <p className="text-xs text-slate-500 mt-1">
          Candidature d'admission pour la 7ème, 8ème ou 9ème année de base
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="bg-white py-8 px-6 shadow-xl rounded-2xl border border-slate-200">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Dossier Enregistré avec Succès !</h3>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                Merci, le dossier de candidature pour <strong>{formData.prenom} {formData.nom}</strong> a bien été transmis à la direction pédagogique.
                Un email de confirmation a été envoyé à <strong>{formData.email}</strong>.
              </p>
              <div className="pt-4">
                <Link
                  to="/connexion"
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Retour à la page de connexion</span>
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 border-b border-slate-100 pb-1">
                Informations de l'Élève
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Nom de famille</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Trabelsi"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Prénom</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Yasmine"
                    value={formData.prenom}
                    onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                    className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Date de naissance</label>
                  <input
                    type="date"
                    required
                    value={formData.dateNaissance}
                    onChange={(e) => setFormData({ ...formData, dateNaissance: e.target.value })}
                    className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Niveau & Classe Souhaitée</label>
                  <select
                    value={formData.classe}
                    onChange={(e) => setFormData({ ...formData, classe: e.target.value })}
                    className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="7ème A">7ème Année de base</option>
                    <option value="8ème A">8ème Année de base</option>
                    <option value="9ème A">9ème Année de base (Préparation Brevet)</option>
                  </select>
                </div>
              </div>

              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 border-b border-slate-100 pb-1 pt-3">
                Coordonnées du Tuteur Légal
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Nom & Prénom du Parent</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Mohamed Trabelsi"
                    value={formData.nomParent}
                    onChange={(e) => setFormData({ ...formData, nomParent: e.target.value })}
                    className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Téléphone de contact</label>
                  <input
                    type="text"
                    required
                    value={formData.telephone}
                    onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                    className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Email pour le suivi</label>
                <input
                  type="email"
                  required
                  placeholder="parent@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/30 transition-all mt-4"
              >
                Valider la demande de pré-inscription
              </button>

              <div className="text-center pt-2 text-xs text-slate-500">
                <Link to="/connexion" className="text-blue-600 hover:underline">
                  Déjà inscrit ? Aller à la connexion
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// 9. PAGE D'ACCUEIL (Landing Page /)
// =============================================================================
const LandingPage = () => {
  const { user, isAuthenticated, loginAsRole, getDefaultDashboardPath } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Barre de navigation */}
      <header className="bg-white/95 backdrop-blur-md sticky top-0 z-30 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-xl bg-blue-700 text-amber-400 flex items-center justify-center shadow-lg shadow-blue-700/20">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-900 tracking-tight leading-none">
                Collège Privé Excellence
              </h1>
              <p className="text-[11px] font-semibold text-blue-700 tracking-wider uppercase mt-1">
                Tunis • Enseignement de Base
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {isAuthenticated ? (
              <Link
                to={getDefaultDashboardPath(user.role)}
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/20 transition-all"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Mon Espace ({user.roleLabel || user.role})</span>
              </Link>
            ) : (
              <>
                <Link
                  to="/inscription"
                  className="hidden sm:inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Pré-inscription</span>
                </Link>
                <Link
                  to="/connexion"
                  className="inline-flex items-center space-x-1.5 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold shadow-md shadow-blue-700/25 transition-all"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Se connecter</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-b from-blue-900 via-blue-800 to-slate-900 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-700/50 border border-blue-400/30 text-amber-300 text-xs font-semibold backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            <span>Système Conforme au Ministère de l'Éducation Tunisien</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            L'Excellence Académique pour la Nouvelle Génération
          </h2>

          <p className="text-sm sm:text-lg text-blue-100 max-w-2xl mx-auto font-normal leading-relaxed">
            Plateforme numérique intégrée du Collège Privé Excellence à Tunis. Suivi des notes sur 20, coefficients officiels, assiduité en temps réel et portail connecté pour parents, enseignants et direction.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <Link
              to="/connexion"
              className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-xl shadow-amber-400/20 flex items-center space-x-2 transition-all"
            >
              <span>Accéder à l'ERP Scolaire</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/inscription"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 backdrop-blur-sm transition-all"
            >
              Candidature en ligne
            </Link>
          </div>
        </div>

        {/* Bannière de test rapide */}
        <div className="max-w-4xl mx-auto mt-14 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-3">
            Accès Démo Immédiat sans saisie de mot de passe :
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {[
              { role: 'admin', label: 'Admin' },
              { role: 'directeur', label: 'Directeur' },
              { role: 'surveillant_general', label: 'Surv. Général' },
              { role: 'surveillant', label: 'Surveillant' },
              { role: 'professeur', label: 'Professeur' },
              { role: 'eleve', label: 'Élève/Parent' }
            ].map((b) => (
              <button
                key={b.role}
                onClick={() => {
                  loginAsRole(b.role);
                  navigate(getDefaultDashboardPath(b.role));
                }}
                className="py-2 px-3 rounded-lg bg-white/10 hover:bg-amber-400 hover:text-slate-900 text-white font-semibold text-xs transition-colors border border-white/10"
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Chiffres Clés */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-blue-700">163</p>
            <p className="text-xs font-medium text-slate-500 mt-1">Élèves encadrés</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-amber-500">24</p>
            <p className="text-xs font-medium text-slate-500 mt-1">Professeurs qualifiés</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-emerald-600">98.2%</p>
            <p className="text-xs font-medium text-slate-500 mt-1">Taux de réussite</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-purple-600">12</p>
            <p className="text-xs font-medium text-slate-500 mt-1">Matières enseignées</p>
          </div>
        </div>
      </section>

      {/* Modules de l'ERP */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
            Une Solution Conçue pour Chaque Acteur
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
            Découvrez les 6 espaces dédiés assurant une fluidité totale de la vie scolaire
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900">Direction & Administration</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Supervision financière, recouvrement des frais en dinars tunisiens, pilotage pédagogique et gestion des effectifs.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900">Vie Scolaire & Surveillance</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Feuille d'appel interactive, gestion des billets d'entrée, justifications médicales et suivi disciplinaire rigoureux.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900">Enseignants & Évaluations</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Calcul automatique des moyennes trimestrielles avec coefficients officiels (Maths 4, Arabe 3, Français 3...).
            </p>
          </div>
        </div>
      </section>

      {/* Pied de page */}
      <footer className="mt-auto bg-slate-900 text-slate-400 py-10 px-4 sm:px-6 lg:px-8 border-t border-slate-800 text-xs">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-2">
            <GraduationCap className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-white">Collège Privé Excellence - Tunis</span>
          </div>
          <p className="text-slate-500">
            Avenue Habib Bourguiba, Tunis • contact@college-excellence.tn • +216 71 888 999
          </p>
          <p className="text-slate-500">© 2026 Collège Privé Excellence. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};

// =============================================================================
// COMPOSANT PRINCIPAL APP AVEC ROUTAGE REACT ROUTER
// =============================================================================
export default function App() {
  return (
    <Routes>
      {/* Routes Publiques - Utilisation des composants séparés */}
      <Route path="/" element={<LandingPageImported />} />
      <Route path="/connexion" element={<LoginPageImported />} />
      <Route path="/inscription" element={<RegisterPageImported />} />

      {/* Routes Protégées par Rôle */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/directeur/*"
        element={
          <ProtectedRoute allowedRoles={['directeur', 'admin']}>
            <DirecteurDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/surveillant-general/*"
        element={
          <ProtectedRoute allowedRoles={['surveillant_general', 'admin']}>
            <SurveillantGeneralDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/surveillant/*"
        element={
          <ProtectedRoute allowedRoles={['surveillant', 'surveillant_general', 'admin']}>
            <SurveillantDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/professeur/*"
        element={
          <ProtectedRoute allowedRoles={['professeur', 'admin']}>
            <ProfesseurDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/eleve/*"
        element={
          <ProtectedRoute allowedRoles={['eleve', 'admin']}>
            <EleveDashboard />
          </ProtectedRoute>
        }
      />

      {/* Redirection par défaut vers la page d'accueil */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
