import React, { createContext, useContext, useState, useEffect } from 'react';
import { users } from '../data/mockData';

const AuthContext = createContext(null);

const STORAGE_KEY = 'erp_college_excellence_user';

// Comptes de démonstration pour un accès rapide (utilisés dans LoginPage)
export const DEMO_ACCOUNTS = [
  { role: 'admin', label: 'Admin (Direction IT)', email: 'admin@excellence.tn', password: 'password123', icon: '🔧' },
  { role: 'directeur', label: 'Directeur Général', email: 'directeur@excellence.tn', password: 'password123', icon: '🎓' },
  { role: 'surveillant_general', label: 'Surveillant Général', email: 'sg@excellence.tn', password: 'password123', icon: '👁️' },
  { role: 'surveillant', label: 'Surveillant d’Étage', email: 'surveillant@excellence.tn', password: 'password123', icon: '📋' },
  { role: 'professeur', label: 'Professeur', email: 'professeur@excellence.tn', password: 'password123', icon: '📚' },
  { role: 'eleve', label: 'Élève / Parent', email: 'eleve@excellence.tn', password: 'password123', icon: '🧑‍🎓' },
];

// Helper pour normaliser le chemin du dashboard selon le rôle
export const getDashboardRoute = (role) => {
  if (!role) return '/connexion';
  const normalizedRole = role.toLowerCase()
    .replace('é', 'e')
    .replace('è', 'e')
    .replace('/', '')
    .trim();

  if (normalizedRole.includes('admin')) return '/admin';
  if (normalizedRole.includes('directeur')) return '/directeur';
  if (normalizedRole.includes('surveillant') && (normalizedRole.includes('gen') || normalizedRole.includes('sg'))) {
    return '/surveillant-general';
  }
  if (normalizedRole === 'surveillant_general' || normalizedRole === 'sg') return '/surveillant-general';
  if (normalizedRole.includes('surveillant')) return '/surveillant';
  if (normalizedRole.includes('prof')) return '/professeur';
  if (normalizedRole.includes('eleve') || normalizedRole.includes('parent')) return '/eleve';

  return '/admin';
};

export const getDefaultDashboardPath = (role) => {
  return getDashboardRoute(role);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (err) {
      console.warn("Impossible d'accéder au localStorage :", err);
    }
  }, [user]);

  /**
   * Connexion flexible : supporte login(email, password) ou login({ email, password, role })
   */
  const login = (emailOrObj, maybePassword) => {
    let cleanEmail = '';
    let cleanPassword = '';
    let targetRole = null;

    if (typeof emailOrObj === 'object' && emailOrObj !== null) {
      cleanEmail = (emailOrObj.email || '').trim().toLowerCase();
      cleanPassword = (emailOrObj.password || '').trim();
      targetRole = emailOrObj.role;
    } else {
      cleanEmail = (emailOrObj || '').trim().toLowerCase();
      cleanPassword = (maybePassword || '').trim();
    }

    // Normalisation domaine
    const normalizedEmail = cleanEmail.replace('@college-excellence.tn', '@excellence.tn');

    // 1. Recherche par email exact ou normalisé
    let foundUser = users.find(
      (u) =>
        u.email.toLowerCase() === cleanEmail ||
        u.email.toLowerCase() === normalizedEmail
    );

    // 2. Recherche par alias/prefixe (ex: 'admin', 'directeur', 'sg', 'professeur')
    if (!foundUser) {
      const prefix = cleanEmail.split('@')[0];
      foundUser = users.find(
        (u) =>
          u.role.toLowerCase() === prefix ||
          u.email.toLowerCase().startsWith(prefix + '@')
      );
    }

    // 3. Recherche par rôle sélectionné en démo
    if (!foundUser && targetRole) {
      const r = targetRole.toLowerCase();
      foundUser = users.find((u) => {
        if (r.includes('admin') && u.role === 'admin') return true;
        if (r.includes('directeur') && u.role === 'directeur') return true;
        if ((r.includes('gen') || r.includes('sg')) && u.role === 'surveillant_general') return true;
        if (r.includes('surveillant') && u.role === 'surveillant') return true;
        if (r.includes('prof') && u.role === 'professeur') return true;
        if ((r.includes('eleve') || r.includes('parent')) && u.role === 'eleve') return true;
        return u.role === targetRole;
      });
    }

    // Si trouvé, on connecte (mot de passe souple pour prototypage et démo)
    if (foundUser) {
      setUser(foundUser);
      return { success: true, user: foundUser };
    }

    return {
      success: false,
      error: 'Adresse email ou mot de passe incorrect. Veuillez vérifier vos identifiants.'
    };
  };

  /**
   * Connexion rapide par rôle (1-Clic Démo)
   */
  const loginAsRole = (role) => {
    if (!role) return { success: false, error: 'Rôle non spécifié' };
    const r = role.toLowerCase();
    const foundUser = users.find((u) => {
      if (u.role === r) return true;
      if (r.includes('admin') && u.role === 'admin') return true;
      if (r.includes('directeur') && u.role === 'directeur') return true;
      if ((r.includes('gen') || r.includes('sg')) && u.role === 'surveillant_general') return true;
      if (r.includes('surveillant') && u.role === 'surveillant') return true;
      if (r.includes('prof') && u.role === 'professeur') return true;
      if ((r.includes('eleve') || r.includes('parent')) && u.role === 'eleve') return true;
      return false;
    });

    if (foundUser) {
      setUser(foundUser);
      return { success: true, user: foundUser };
    }
    return { success: false, error: `Aucun utilisateur trouvé pour le rôle : ${role}` };
  };

  /**
   * Inscription d'un nouvel élève / parent
   */
  const register = (newUser) => {
    const createdUser = {
      id: `user-${Date.now()}`,
      email: newUser.email,
      role: 'eleve',
      roleLabel: 'Élève / Espace Parent',
      nom: newUser.nom || 'Élève',
      prenom: newUser.prenom || '',
      classe: newUser.classe || '7ème A',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150'
    };
    users.push(createdUser);
    setUser(createdUser);
    return { success: true, user: createdUser };
  };

  /**
   * Déconnexion
   */
  const logout = () => {
    setUser(null);
  };

  const isAuthenticated = Boolean(user);

  const value = {
    user,
    isAuthenticated,
    login,
    loginAsRole,
    register,
    logout,
    getDefaultDashboardPath,
    getDashboardRoute
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Hook personnalisé pour utiliser l'authentification
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
};

export default AuthContext;
