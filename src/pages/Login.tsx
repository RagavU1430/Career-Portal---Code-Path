import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Mail, Loader2, ArrowRight, Terminal } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { AuthLayout } from '../components/auth/AuthLayout';
import { AuthInput } from '../components/auth/AuthInput';
import { PasswordInput } from '../components/auth/PasswordInput';
import { SocialAuthButtons } from '../components/auth/SocialAuthButtons';
import { AuthMessage } from '../components/auth/AuthMessage';
import { formatAuthError } from '../services/authService';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const {
    user,
    loading: authLoading,
    signIn,
    loginAsDeveloper,
    signInWithGoogle,
    signInWithGitHub,
  } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<'google' | 'github' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const validateForm = () => {
    let isValid = true;
    setEmailError(null);
    setPasswordError(null);
    setError(null);

    if (!email.trim()) {
      setEmailError('Email address is required.');
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Please enter a valid email address.');
      isValid = false;
    }

    if (!password) {
      setPasswordError('Password is required.');
      isValid = false;
    }

    return isValid;
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError(null);

    try {
      await signIn(email, password);
      navigate('/app');
    } catch (err: any) {
      setError(formatAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleDevLogin = () => {
    setError(null);
    loginAsDeveloper();
    navigate('/app');
  };

  const handleGoogleSignIn = async () => {
    setSocialLoading('google');
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err: any) {
      setError(formatAuthError(err));
      setSocialLoading(null);
    }
  };

  const handleGitHubSignIn = async () => {
    setSocialLoading('github');
    setError(null);
    try {
      await signInWithGitHub();
    } catch (err: any) {
      setError(formatAuthError(err));
      setSocialLoading(null);
    }
  };

  if (!authLoading && user) {
    return <Navigate to="/app" replace />;
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Continue your learning journey.">
      <div className="space-y-6">
        {/* Temporary Developer Local Bypass */}
        <div className="rounded-xl border border-primary/40 bg-slate-950/80 p-3 shadow-sm">
          <div className="flex items-center justify-between pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-primary">
              <Terminal className="h-3.5 w-3.5" /> Dev Mode (Offline / Local)
            </span>
            <span className="rounded bg-primary/20 px-1.5 py-0.5 text-[10px] font-mono text-primary">
              No Supabase Registration
            </span>
          </div>
          <button
            type="button"
            onClick={handleDevLogin}
            disabled={loading || socialLoading !== null}
            className="flex w-full cursor-pointer items-center justify-center space-x-2 rounded-lg bg-primary py-2.5 px-3 text-xs font-mono font-bold text-surface transition-all hover:bg-primaryHover disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Terminal className="h-4 w-4 text-surface" />
            <span>Developer Quick Login (Local Bypass)</span>
          </button>
          <p className="mt-1.5 text-center text-[10px] font-mono text-slate-500">
            Instant local session — zero data sent to Supabase dashboard
          </p>
        </div>

        {/* Social Authentication */}
        <SocialAuthButtons
          onGoogleClick={handleGoogleSignIn}
          onGitHubClick={handleGitHubSignIn}
          loadingProvider={socialLoading}
          disabled={loading}
        />

        {/* Separator */}
        <div className="relative my-4 flex items-center justify-center">
          <div className="w-full border-t border-slate-800"></div>
          <span className="absolute bg-slate-900 px-3 text-xs font-mono uppercase tracking-wider text-slate-500">
            OR
          </span>
        </div>

        {/* Top level error message */}
        {error && <AuthMessage type="error" message={error} />}

        {/* Email & Password Form */}
        <form onSubmit={handleEmailSignIn} className="space-y-4">
          <AuthInput
            id="login-email"
            type="email"
            label="Email"
            placeholder="you@example.com"
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={emailError || undefined}
            disabled={loading || socialLoading !== null}
          />

          <PasswordInput
            id="login-password"
            label="Password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={passwordError || undefined}
            disabled={loading || socialLoading !== null}
          />

          <div className="flex items-center justify-end">
            <Link
              to="/forgot-password"
              className="text-xs font-medium text-primary transition-colors hover:text-primaryHover hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading || socialLoading !== null}
            className="flex w-full items-center justify-center space-x-2 rounded-xl bg-slate-800 py-3 px-4 font-semibold text-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50 hover:scale-[1.01]"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin text-slate-100" />
            ) : (
              <>
                <span>Sign In with Password</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        {/* Register Navigation Link */}
        <div className="border-t border-slate-800/60 pt-2 text-center">
          <p className="text-xs text-slate-400">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-primary transition-colors hover:text-primaryHover hover:underline"
            >
              Create account
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;
