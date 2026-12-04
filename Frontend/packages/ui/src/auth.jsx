import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, onSessionExpired, refreshSession, setAccessToken } from './api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    refreshSession()
      .then((d) => setUser(d.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
    return onSessionExpired(() => setUser(null));
  }, []);

  const applySession = useCallback((d) => {
    setAccessToken(d.accessToken);
    setUser(d.user);
    return d.user;
  }, []);

  const value = useMemo(() => ({
    user,
    loading,
    login: async (email, password) => applySession(await api.post('/api/auth/login', { email, password })),
    loginWithGoogle: async (credential) => applySession(await api.post('/api/auth/google', { credential })),
    register: async (data) => applySession(await api.post('/api/auth/register', data)),
    logout: async () => {
      await api.post('/api/auth/logout').catch(() => {});
      setAccessToken(null);
      setUser(null);
    },
    reloadUser: async () => {
      const me = await api.get('/api/me');
      setUser(me);
      return me;
    },
  }), [user, loading, applySession]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
