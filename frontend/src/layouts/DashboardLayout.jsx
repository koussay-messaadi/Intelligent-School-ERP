import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  School,
  BookOpen,
  Calendar,
  Settings,
  ShieldCheck,
  BarChart3,
  CreditCard,
  UserCheck,
  FileText,
  Clock,
  ShieldAlert,
  Ticket,
  CheckSquare,
  AlertCircle,
  Award,
  FileEdit,
  MessageSquare,
  LogOut,
  Bell,
  Search,
  Menu,
  X,
  ChevronDown,
  GraduationCap,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { useAuth, DEMO_ACCOUNTS } from '../context/AuthContext';

/**
 * Configuration des menus par rôle pour le Collège Privé Excellence
 */
const ROLE_MENUS = {
  Admin: [
    { label: 'Tableau de bord', path: '/admin', icon: LayoutDashboard },
    { label: 'Utilisateurs & Accès', path: '/admin/utilisateurs', icon: Users },
    { label: 'Classes & Niveaux', path: '/admin/classes', icon: School },
    { label: 'Matières & Coeffs', path: '/admin/matieres', icon: BookOpen },
    { label: 'Emplois du temps', path: '/admin/emplois-du-temps', icon: Calendar },
    { label: 'Journal d\'audit', path: '/admin/audit', icon: ShieldCheck },
    { label: 'Paramètres ERP', path: '/admin/parametres', icon: Settings }
  ],
  Directeur: [
    { label: 'Vue d\'ensemble', path: '/directeur', icon: LayoutDashboard },
    { label: 'Statistiques & Bilan', path: '/directeur/statistiques', icon: BarChart3 },
    { label: 'Gestion Financière', path: '/directeur/finances', icon: CreditCard },
    { label: 'Corps Enseignant', path: '/directeur/enseignants', icon: UserCheck },
    { label: 'Classes & Effectifs', path: '/directeur/classes', icon: School },
    { label: 'Rapports & Bulletins', path: '/directeur/rapports', icon: FileText }
  ],
  'Surveillant Général': [
    { label: 'Tableau de bord', path: '/surveillant-general', icon: LayoutDashboard },
    { label: 'Gestion des Absences', path: '/surveillant-general/absences', icon: Clock },
    { label: 'Discipline & Sanctions', path: '/surveillant-general/discipline', icon: ShieldAlert },
    { label: 'Billets d\'entrée & Retards', path: '/surveillant-general/billets', icon: Ticket },
    { label: 'Emplois du temps', path: '/surveillant-general/emplois', icon: Calendar },
    { label: 'Rapports d\'incident', path: '/surveillant-general/rapports', icon: FileText }
  ],
  Surveillant: [
    { label: 'Tableau de bord', path: '/surveillant', icon: LayoutDashboard },
    { label: 'Appel journalier', path: '/surveillant/appel', icon: CheckSquare },
    { label: 'Absences du jour', path: '/surveillant/absences', icon: Clock },
    { label: 'Retards constatés', path: '/surveillant/retards', icon: AlertCircle },
    { label: 'Classes assignées', path: '/surveillant/classes', icon: School }
  ],
  Professeur: [
    { label: 'Tableau de bord', path: '/professeur', icon: LayoutDashboard },
    { label: 'Saisie des Notes', path: '/professeur/notes', icon: Award },
    { label: 'Faire l\'Appel', path: '/professeur/appel', icon: CheckSquare },
    { label: 'Cahier de texte', path: '/professeur/cahier-de-texte', icon: BookOpen },
    { label: 'Mon Emploi du temps', path: '/professeur/emploi-du-temps', icon: Calendar },
    { label: 'Mes Classes', path: '/professeur/classes', icon: Users },
    { label: 'Appréciations Trimestre', path: '/professeur/appreciations', icon: FileEdit }
  ],
  'Élève/Parent': [
    { label: 'Tableau de bord', path: '/eleve', icon: LayoutDashboard },
    { label: 'Notes & Bulletin', path: '/eleve/bulletin', icon: Award },
    { label: 'Suivi des Absences', path: '/eleve/absences', icon: Clock },
    { label: 'Emploi du temps', path: '/eleve/emploi-du-temps', icon: Calendar },
    { label: 'Devoirs & Leçons', path: '/eleve/devoirs', icon: BookOpen },
    { label: 'Messagerie & Contact', path: '/eleve/messagerie', icon: MessageSquare }
  ]
};

// Notifications réalistes pour le collège
const SAMPLE_NOTIFICATIONS = [
  {
    id: 1,
    title: 'Nouvelle absence enregistrée',
    desc: '3 élèves absents en 9ème B (Mathématiques - Séance 8h-10h)',
    time: 'Il y a 15 min',
    unread: true,
    type: 'warning'
  },
  {
    id: 2,
    title: 'Conseils de classe Trimestre 2',
    desc: 'Calendrier des conseils validé par la Direction',
    time: 'Il y a 2 heures',
    unread: true,
    type: 'info'
  },
  {
    id: 3,
    title: 'Bulletins disponibles',
    desc: 'Génération automatique des bulletins du 1er Trimestre terminée',
    time: 'Hier à 16:30',
    unread: false,
    type: 'success'
  }
];

export const DashboardLayout = ({
  children,
  title,
  subtitle,
  menuItems: propMenuItems,
  role: propRole
}) => {
  const { user, logout, switchRole } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(SAMPLE_NOTIFICATIONS);

  const userMenuRef = useRef(null);
  const notifMenuRef = useRef(null);

  // Déterminer le rôle actuel
  const currentRole = propRole || user?.role || 'Directeur';

  // Obtenir les éléments de navigation
  const menuItems = propMenuItems || ROLE_MENUS[currentRole] || ROLE_MENUS['Directeur'];

  // Fermer les dropdowns en cliquant ailleurs
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
      if (notifMenuRef.current && !notifMenuRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fermer le menu mobile lors d'un changement de route
  useEffect(() => {
    setMobileSidebarOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Trouver le titre actif si non spécifié
  const activeMenuItem = menuItems.find(
    (item) => location.pathname === item.path || location.pathname.startsWith(`${item.path}/`)
  );
  const pageTitle = title || activeMenuItem?.label || 'Tableau de Bord';

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* ========================================================= */}
      {/* 1. SIDEBAR (Dark Blue #0f172a)                             */}
      {/* ========================================================= */}

      {/* Overlay Mobile */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/70 backdrop-blur-xs md:hidden transition-opacity"
        />
      )}

      {/* Barre latérale principale */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#0f172a] text-slate-100 flex flex-col transition-transform duration-300 ease-in-out md:static md:translate-x-0 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } border-r border-slate-800/80 shadow-2xl md:shadow-none`}
      >
        {/* En-tête Sidebar : Logo & Nom de l'établissement */}
        <div className="h-20 px-6 flex items-center justify-between border-b border-slate-800/80 bg-[#0f172a]">
          <Link to={menuItems[0]?.path || '/'} className="flex items-center gap-3 group">
            <div className="h-11 w-11 rounded-xl bg-gradient-to-tr from-blue-700 via-blue-600 to-amber-500 p-0.5 shadow-md shadow-blue-900/30">
              <div className="h-full w-full bg-[#0f172a] rounded-[10px] flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-amber-400 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-lg text-white tracking-tight flex items-center gap-1.5">
                Excellence <span className="text-amber-400 font-bold">ERP</span>
              </span>
              <p className="text-[11px] font-medium text-slate-400 tracking-wider uppercase">
                Collège Privé Tunis
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Badge Rôle Actif */}
        <div className="px-6 py-3.5 bg-slate-900/50 border-b border-slate-800/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold text-slate-300">Espace {currentRole}</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-950/80 text-blue-300 border border-blue-800/50 font-medium">
            2025 - 2026
          </span>
        </div>

        {/* Liens de navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5 scrollbar-thin scrollbar-thumb-slate-800">
          <p className="px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase mb-2">
            Menu Principal
          </p>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              location.pathname === item.path ||
              (item.path !== '/' && location.pathname.startsWith(`${item.path}/`));

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`group flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 font-semibold'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                {Icon && (
                  <Icon
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-400 group-hover:text-amber-400 group-hover:scale-110'
                    }`}
                  />
                )}
                <span className="truncate">{item.label}</span>
                {isActive && (
                  <ChevronRight className="h-4 w-4 ml-auto text-blue-200" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Sélecteur de rôle Démo rapide (Bas de sidebar) */}
        <div className="px-4 py-2 border-t border-slate-800/60 bg-slate-900/30">
          <div className="p-2.5 rounded-xl bg-slate-800/40 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span className="text-xs text-slate-300 font-medium">Rôle démo :</span>
            </div>
            <select
              value={currentRole}
              onChange={(e) => {
                if (switchRole) switchRole(e.target.value);
              }}
              className="text-xs bg-slate-800 text-amber-300 rounded-lg px-2 py-1 border border-slate-700 focus:outline-none focus:ring-1 focus:ring-amber-400 cursor-pointer font-medium"
            >
              {DEMO_ACCOUNTS.map((acc) => (
                <option key={acc.role} value={acc.role}>
                  {acc.role}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Informations utilisateur & Déconnexion */}
        <div className="p-4 border-t border-slate-800 bg-[#0c1322]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center font-bold text-white text-sm shrink-0 shadow-inner">
                {user?.avatar || 'CP'}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white truncate">
                  {user?.name || 'Utilisateur'}
                </p>
                <p className="text-xs text-slate-400 truncate">
                  {user?.title || user?.role || 'Membre'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title="Se déconnecter"
              className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </aside>

      {/* ========================================================= */}
      {/* 2. ZONE PRINCIPALE (Header & Contenu)                       */}
      {/* ========================================================= */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header supérieur */}
        <header className="h-20 bg-white border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30 shadow-xs">
          {/* Gauche : Bouton menu mobile + Titre */}
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 md:hidden"
              aria-label="Ouvrir le menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight truncate">
                {pageTitle}
              </h1>
              {subtitle && (
                <p className="text-xs text-slate-500 truncate hidden sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {/* Droite : Recherche + Notifications + Menu Profil */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Barre de recherche rapide */}
            <div className="relative hidden md:block w-56 lg:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Rechercher élève, classe..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all text-slate-800 placeholder-slate-400"
              />
            </div>

            {/* Menu Notifications */}
            <div className="relative" ref={notifMenuRef}>
              <button
                type="button"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Popover notifications */}
              {notificationsOpen && (
                <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl bg-white shadow-xl border border-slate-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-slate-900">Notifications</h4>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-semibold">
                        {unreadCount} nouvelles
                      </span>
                    </div>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setNotifications((prev) =>
                            prev.map((n) => ({ ...n, unread: false }))
                          )
                        }
                        className="text-xs font-medium text-blue-600 hover:underline"
                      >
                        Tout marquer comme lu
                      </button>
                    )}
                  </div>

                  <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-4 transition-colors hover:bg-slate-50 cursor-pointer ${
                          notif.unread ? 'bg-blue-50/30' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-bold text-slate-800">{notif.title}</p>
                          <span className="text-[10px] text-slate-400 whitespace-nowrap">
                            {notif.time}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {notif.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 border-t border-slate-100 bg-slate-50 text-center">
                    <span className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer">
                      Voir toutes les alertes du collège
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Menu Utilisateur Dropdown */}
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2.5 p-1.5 sm:px-3 sm:py-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-blue-700 to-blue-500 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                  {user?.avatar || 'US'}
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-bold text-slate-800 leading-tight">
                    {user?.name?.split(' ')?.[0] || 'Utilisateur'}
                  </p>
                  <p className="text-[10px] font-medium text-slate-500">
                    {user?.role || 'Membre'}
                  </p>
                </div>
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </button>

              {/* Menu Profil Déroulant */}
              {userMenuOpen && (
                <div className="absolute right-0 mt-3 w-64 rounded-2xl bg-white shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="p-3 border-b border-slate-100 bg-slate-50/60 rounded-xl mb-1">
                    <p className="text-sm font-bold text-slate-900 truncate">{user?.name}</p>
                    <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                    <span className="mt-2 inline-block text-[11px] font-semibold px-2 py-0.5 rounded-md bg-blue-100 text-blue-800">
                      {user?.role}
                    </span>
                  </div>

                  <Link
                    to="/profil"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    <UserCheck className="h-4 w-4 text-slate-400" />
                    Mon profil
                  </Link>

                  <Link
                    to="/parametres"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    <Settings className="h-4 w-4 text-slate-400" />
                    Paramètres
                  </Link>

                  <div className="my-1 border-t border-slate-100" />

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Se déconnecter
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Zone de contenu principale */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
