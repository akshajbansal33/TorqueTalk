import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

/*
  AuthContext (Academic Demo Authentication & Role-Based Access Control)
  - Stores customer accounts and active sessions in localStorage.
  - Note: Production apps should use a secure backend API instead of localStorage.
*/

const AuthContext = createContext(null);

const USERS_KEY = 'torque_registered_users';
const SESSION_KEY = 'torque_auth_session';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ADMIN_EMAIL = (import.meta.env.VITE_ADMIN_EMAIL || 'admin@torquetalk.com').toLowerCase();
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'TorqueAdmin@2026';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function getSavedSession() {
  const user = readJson(SESSION_KEY, null);
  const validRole = user?.role === 'admin' || user?.role === 'customer';
  return user?.email && validRole ? user : null;
}

function validateSignupFields({ fullName, email, password, confirmPassword }, existingUsers) {
  const name = (fullName || '').trim();
  const cleanEmail = (email || '').trim().toLowerCase();

  if (!name || !cleanEmail || !password || !confirmPassword) {
    return 'Please complete all required fields.';
  }
  if (name.length < 2) {
    return 'Full name must be at least 2 characters long.';
  }
  if (!EMAIL_PATTERN.test(cleanEmail)) {
    return 'Please enter a valid email address.';
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters long.';
  }
  if (password !== confirmPassword) {
    return 'Password and confirm password do not match.';
  }
  if (cleanEmail === ADMIN_EMAIL) {
    return 'This email address is reserved and cannot be registered.';
  }
  if (existingUsers.some((u) => u.email.toLowerCase() === cleanEmail)) {
    return 'An account with this email address already exists.';
  }
  return null;
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(getSavedSession);

  const saveSession = useCallback((user) => {
    setCurrentUser(user);
    try {
      if (user) {
        const json = JSON.stringify(user);
        localStorage.setItem(SESSION_KEY, json);
        localStorage.setItem('currentUser', json);
      } else {
        localStorage.removeItem(SESSION_KEY);
        localStorage.removeItem('currentUser');
      }
    } catch (err) {
      console.error('Failed to save auth session:', err);
    }
  }, []);

  const signupCustomer = useCallback(
    (formValues) => {
      const existingUsers = readJson(USERS_KEY, []);
      const safeUsers = Array.isArray(existingUsers) ? existingUsers : [];

      const error = validateSignupFields(formValues, safeUsers);
      if (error) return { ok: false, error };

      const newUser = {
        id: `cust-${Date.now()}`,
        name: formValues.fullName.trim(),
        email: formValues.email.trim().toLowerCase(),
        password: formValues.password,
        role: 'customer',
        createdAt: new Date().toISOString()
      };

      try {
        localStorage.setItem(USERS_KEY, JSON.stringify([...safeUsers, newUser]));
      } catch (err) {
        console.error('Failed to save user:', err);
        return { ok: false, error: 'Unable to save registration. Please try again.' };
      }

      const sessionUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: 'customer'
      };
      saveSession(sessionUser);

      return { ok: true, user: sessionUser };
    },
    [saveSession]
  );

  const loginAdmin = useCallback(
    ({ email, password }) => {
      const cleanEmail = (email || '').trim().toLowerCase();

      if (!cleanEmail || !password) {
        return { ok: false, error: 'Please enter both admin email and password.' };
      }
      if (!EMAIL_PATTERN.test(cleanEmail)) {
        return { ok: false, error: 'Please enter a valid admin email address.' };
      }
      if (cleanEmail !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
        return { ok: false, error: 'Invalid admin credentials. Access denied.' };
      }

      const adminUser = {
        id: 'admin-torque-talk',
        name: 'Torque Talk Admin',
        email: ADMIN_EMAIL,
        role: 'admin',
        loggedInAt: new Date().toISOString()
      };
      saveSession(adminUser);

      return { ok: true, user: adminUser };
    },
    [saveSession]
  );

  const logout = useCallback(() => saveSession(null), [saveSession]);

  const value = useMemo(
    () => ({
      currentUser,
      isAuthenticated: Boolean(currentUser),
      isAdmin: currentUser?.role === 'admin',
      isCustomer: currentUser?.role === 'customer',
      signupCustomer,
      loginAdmin,
      logout
    }),
    [currentUser, signupCustomer, loginAdmin, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
