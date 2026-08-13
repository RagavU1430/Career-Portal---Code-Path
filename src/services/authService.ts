import { supabase } from '../lib/supabase';

export interface AuthErrorResponse {
  message: string;
}

/**
 * Maps raw Supabase / OAuth technical errors into clear, friendly, user-facing error messages.
 */
export function formatAuthError(error: any): string {
  if (!error) return 'An unexpected error occurred. Please try again.';

  const message = typeof error === 'string' ? error : error.message || '';
  const status = error.status || error.code;

  if (message.includes('Invalid login credentials') || message.includes('invalid_credentials')) {
    return 'Email or password is incorrect.';
  }
  if (message.includes('User already registered') || message.includes('already_exists')) {
    return 'An account with this email address already exists.';
  }
  if (message.includes('Password should be at least') || message.includes('weak_password')) {
    return 'Password must be at least 8 characters long.';
  }
  if (message.includes('Unable to validate email address') || message.includes('invalid_email')) {
    return 'Please enter a valid email address.';
  }
  if (message.includes('Email rate limit exceeded') || status === 429) {
    return 'Too many attempts. Please wait a few minutes before trying again.';
  }
  if (message.includes('access_denied') || message.includes('cancelled') || message.includes('canceled')) {
    return 'Social sign-in was cancelled.';
  }
  if (message.includes('popup_closed_by_user')) {
    return 'Sign-in window was closed before completing.';
  }
  if (message.includes('NetworkError') || message.includes('Failed to fetch')) {
    return 'Network connection issue. Please check your internet connection.';
  }

  return message || 'Authentication failed. Please check your inputs and try again.';
}

/**
 * Returns the current application origin URL formatted for OAuth redirects.
 * Redirects to /app upon authentication.
 */
const getOAuthRedirectUrl = (): string => {
  const origin = window.location.origin;
  return `${origin}/app`;
};

export const authService = {
  /**
   * Sign in with Email and Password
   */
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      throw new Error(formatAuthError(error));
    }
    return data;
  },

  /**
   * Register with Email, Password, and Full Name in user metadata
   */
  async signUp(email: string, password: string, fullName: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) {
      throw new Error(formatAuthError(error));
    }

    return data;
  },

  /**
   * Initiate Google OAuth flow via Supabase
   */
  async signInWithGoogle() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: getOAuthRedirectUrl(),
        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
        },
      },
    });

    if (error) {
      throw new Error(formatAuthError(error));
    }

    return data;
  },

  /**
   * Initiate GitHub OAuth flow via Supabase
   */
  async signInWithGitHub() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo: getOAuthRedirectUrl(),
      },
    });

    if (error) {
      throw new Error(formatAuthError(error));
    }

    return data;
  },

  /**
   * Sign out current user
   */
  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new Error(formatAuthError(error));
    }
  },

  /**
   * Send Password Reset Email (Privacy generic handling)
   */
  async sendPasswordReset(email: string) {
    const redirectTo = `${window.location.origin}/reset-password`;
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo,
    });

    if (error) {
      throw new Error(formatAuthError(error));
    }
  },

  /**
   * Update password for an authenticated session or recovery session
   */
  async updatePassword(newPassword: string) {
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      throw new Error(formatAuthError(error));
    }

    return data;
  },
};
