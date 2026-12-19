import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const refreshUser = useCallback(async () => {
    try {
      const data = await api.me();
      setUser(data.user || null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (credentials) => {
    const data = await api.login(credentials);
    setUser(data.user);
    setAuthModalOpen(false);
    return data.user;
  };

  const register = async (payload) => {
    const data = await api.register(payload);
    setUser(data.user);
    setAuthModalOpen(false);
    return data.user;
  };

  const logout = async () => {
    await api.logout();
    setUser(null);
  };

  const toggleBucketList = async (destinationId, listType = 'bucketList') => {
    if (!user) {
      setAuthModalOpen(true);
      return null;
    }
    const data = await api.toggleBucketList(destinationId, listType);
    setUser((prev) =>
      prev
        ? {
            ...prev,
            bucketList: data.bucketList,
            visitedDestinations: data.visitedDestinations,
          }
        : prev
    );
    return data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authModalOpen,
        setAuthModalOpen,
        login,
        register,
        logout,
        refreshUser,
        toggleBucketList,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
