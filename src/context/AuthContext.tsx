import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User, Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { authService } from '../services/authService';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: typeof authService.signIn;
  signUp: typeof authService.signUp;
  signInWithGoogle: typeof authService.signInWithGoogle;
  signInWithGitHub: typeof authService.signInWithGitHub;
  signOut: () => Promise<void>;
  sendPasswordReset: typeof authService.sendPasswordReset;
  updatePassword: typeof authService.updatePassword;
  loginAsDeveloper: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEV_USER_STORAGE_KEY = 'codepath_dev_user';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // 1. Initial Session Check
    const initializeAuth = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (data.session) {
          setSession(data.session);
          setUser(data.session.user);
        } else {
          // Check for developer bypass session in local storage
          const storedDevUser = localStorage.getItem(DEV_USER_STORAGE_KEY);
          if (storedDevUser) {
            try {
              const parsedUser = JSON.parse(storedDevUser);
              setUser(parsedUser);
            } catch {
              localStorage.removeItem(DEV_USER_STORAGE_KEY);
            }
          }
        }
      } catch (err) {
        console.error('[AuthContext] Error retrieving session:', err);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

    // 2. Listen to Auth State Changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      if (currentSession) {
        setSession(currentSession);
        setUser(currentSession.user);
        localStorage.removeItem(DEV_USER_STORAGE_KEY);
      }
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const loginAsDeveloper = () => {
    const devUser = {
      id: 'dev-master-001',
      app_metadata: { provider: 'developer_mode' },
      user_metadata: { full_name: 'Lead Developer', role: 'developer' },
      aud: 'authenticated',
      created_at: new Date().toISOString(),
      email: 'developer@codepath.dev',
      role: 'authenticated',
    } as unknown as User;

    localStorage.setItem(DEV_USER_STORAGE_KEY, JSON.stringify(devUser));
    setUser(devUser);
  };

  const handleSignOut = async () => {
    localStorage.removeItem(DEV_USER_STORAGE_KEY);
    setUser(null);
    setSession(null);
    try {
      await authService.signOut();
    } catch {
      // Ignore if session was local dev mock
    }
  };

  const value: AuthContextType = {
    user,
    session,
    loading,
    signIn: authService.signIn,
    signUp: authService.signUp,
    signInWithGoogle: authService.signInWithGoogle,
    signInWithGitHub: authService.signInWithGitHub,
    signOut: handleSignOut,
    sendPasswordReset: authService.sendPasswordReset,
    updatePassword: authService.updatePassword,
    loginAsDeveloper,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
