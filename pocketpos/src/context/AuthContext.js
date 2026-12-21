import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import { DEMO_ACCOUNTS } from '../utils/constants';
import { loadStoredSession, saveStoredSession } from '../utils/storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const init = async () => {
      const stored = await loadStoredSession();
      if (active) {
        setUser(stored);
        setAuthLoading(false);
      }
    };
    init();
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (username, password) => {
    const cleanUser = String(username || '').trim().toLowerCase();
    const cleanPass = String(password || '');

    if (!cleanUser || !cleanPass) {
      return { ok: false, error: 'Username dan password wajib diisi.' };
    }

    const found = DEMO_ACCOUNTS.find(
      (acc) => acc.username.toLowerCase() === cleanUser && acc.password === cleanPass
    );

    if (!found) {
      return { ok: false, error: 'Username atau password salah.' };
    }

    const session = {
      username: found.username,
      name: found.name,
      role: found.role,
      roleLabel: found.roleLabel,
      loggedInAt: new Date().toISOString(),
    };

    setUser(session);
    await saveStoredSession(session);
    return { ok: true, user: session };
  }, []);

  const logout = useCallback(async () => {
    setUser(null);
    await saveStoredSession(null);
  }, []);

  const isAdmin = user?.role === 'admin';
  const isKasir = user?.role === 'kasir';

  return (
    <AuthContext.Provider
      value={{
        user,
        authLoading,
        isAuthenticated: Boolean(user),
        isAdmin,
        isKasir,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
