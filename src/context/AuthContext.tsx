import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User, Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { authService } from '../services/authService';

const DEV_USER_STORAGE_KEY = 'codepath_dev_mode_user';

export const DEV_MOCK_USER: User = {
  id: '00000000-0000-0000-0000-000000000001',
  app_metadata: { provider: 'developer', providers: ['developer'] },
  user_metadata: { full_name: 'Lead Developer', role: 'developer' },
  aud: 'authenticated',
  confirmation_sent_at: '',
  recovery_sent_at: '',
  email_change_sent_at: '',
  new_email: '',
  invited_at: '',
  action_link: '',
  email: 'developer@codepath.local',
  phone: '',
  created_at: new Date().toISOString(),
  confirmed_at: new Date().toISOString(),
  email_confirmed_at: new Date().toISOString(),
  phone_confirmed_at: '',
  last_sign_in_at: new Date().toISOString(),
  role: 'authenticated',
  updated_at: new Date().toISOString(),
  identities: [],
  is_anonymous: false,
};

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isAdmin: boolean;
  signIn: typeof authService.signIn;
  signUp: typeof authService.signUp;
  loginAsDeveloper: () => void;
  signInWithGoogle: typeof authService.signInWithGoogle;
  signInWithGitHub: typeof authService.signInWithGitHub;
  signOut: () => Promise<void>;
  sendPasswordReset: typeof authService.sendPasswordReset;
  updatePassword: typeof authService.updatePassword;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // 1. Initial Session Check: Check local dev bypass first, then Supabase session
    const initializeAuth = async () => {
      try {
        const storedDevUser = localStorage.getItem(DEV_USER_STORAGE_KEY);
        if (storedDevUser) {
          const parsed = JSON.parse(storedDevUser);
          setUser(parsed);
          setSession({
            access_token: 'dev-token',
            token_type: 'bearer',
            expires_in: 3600,
            expires_at: Date.now() + 3600000,
            refresh_token: 'dev-refresh-token',
            user: parsed,
          });
          setLoading(false);
          return;
        }

        const { data } = await supabase.auth.getSession();
        if (data.session) {
          setSession(data.session);
          setUser(data.session.user);
        }
      } catch (err) {
        console.error('[AuthContext] Error retrieving session:', err);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

    // 2. Listen to Supabase Auth State Changes (for real accounts)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      const storedDevUser = localStorage.getItem(DEV_USER_STORAGE_KEY);
      if (storedDevUser) return; // Keep dev bypass active if enabled

      if (currentSession) {
        setSession(currentSession);
        setUser(currentSession.user);
      } else {
        setSession(null);
        setUser(null);
      }
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const loginAsDeveloper = () => {
    // Reset all developer progress, quiz, and video watch caches so developer always starts fresh
    try {
      localStorage.removeItem('codepath_dev_lesson_progress');
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith('codepath_lesson_watch_') || key.startsWith('codepath_lesson_quiz_')) {
          localStorage.removeItem(key);
        }
      });
    } catch {
      // Ignore
    }

    localStorage.setItem(DEV_USER_STORAGE_KEY, JSON.stringify(DEV_MOCK_USER));
    setUser(DEV_MOCK_USER);
    setSession({
      access_token: 'dev-token',
      token_type: 'bearer',
      expires_in: 3600,
      expires_at: Date.now() + 3600000,
      refresh_token: 'dev-refresh-token',
      user: DEV_MOCK_USER,
    });
  };

  const handleSignOut = async () => {
    localStorage.removeItem(DEV_USER_STORAGE_KEY);
    setUser(null);
    setSession(null);
    try {
      await authService.signOut();
    } catch (err) {
      console.warn('[AuthContext] Sign out error:', err);
    }
  };

  const isAdmin = Boolean(
    user &&
      (user.id === DEV_MOCK_USER.id ||
        user.email === DEV_MOCK_USER.email ||
        user.app_metadata?.role === 'admin' ||
        user.app_metadata?.role === 'developer')
  );

  const value: AuthContextType = {
    user,
    session,
    loading,
    isAdmin,
    signIn: authService.signIn,
    signUp: authService.signUp,
    loginAsDeveloper,
    signInWithGoogle: authService.signInWithGoogle,
    signInWithGitHub: authService.signInWithGitHub,
    signOut: handleSignOut,
    sendPasswordReset: authService.sendPasswordReset,
    updatePassword: authService.updatePassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
