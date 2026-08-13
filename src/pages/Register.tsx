import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, User as UserIcon, Loader2, ArrowRight, Terminal } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { AuthLayout } from '../components/auth/AuthLayout';
import { AuthInput } from '../components/auth/AuthInput';
import { PasswordInput } from '../components/auth/PasswordInput';
import { SocialAuthButtons } from '../components/auth/SocialAuthButtons';
import { AuthMessage } from '../components/auth/AuthMessage';
import { formatAuthError } from '../services/authService';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const { signUp, signInWithGoogle, signInWithGitHub, loginAsDeveloper } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<'google' | 'github' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [fullNameError, setFullNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmPasswordError, setConfirmPasswordError] = useState<string | null>(null);

  const validateForm = () => {
    let isValid = true;
    setFullNameError(null);
    setEmailError(null);
    setPasswordError(null);
    setConfirmPasswordError(null);
    setError(null);

    if (!fullName.trim()) {
      setFullNameError('Full name is required.');
      isValid = false;
    }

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
    } else if (password.length < 8) {
      setPasswordError('Password must be at least 8 characters long.');
      isValid = false;
    }

    if (!confirmPassword) {
      setConfirmPasswordError('Please confirm your password.');
      isValid = false;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match.');
      isValid = false;
    }

    return isValid;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const data = await signUp(email, password, fullName);

      // Check if email confirmation is required (session is null & user exists)
      if (data.user && !data.session) {
        setSuccessMessage('Account created successfully. Please check your email to confirm your account.');
      } else {
        // Authenticated session created
        navigate('/app');
      }
    } catch (err: any) {
      setError(formatAuthError(err));
    } finally {
      setLoading(false);
    }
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

  const handleDeveloperLogin = () => {
    loginAsDeveloper();
    navigate('/app');
  };

  return (
    <AuthLayout title="Start your journey" subtitle="Create your account and start learning.">
      <div className="space-y-6">
        {/* Social Authentication */}
        <SocialAuthButtons
          onGoogleClick={handleGoogleSignIn}
          onGitHubClick={handleGitHubSignIn}
          loadingProvider={socialLoading}
          disabled={loading}
        />

        {/* Separator */}
        <div className="relative flex items-center justify-center my-4">
          <div className="border-t border-slate-800 w-full"></div>
          <span className="bg-slate-900 px-3 text-xs font-mono text-slate-500 uppercase tracking-wider absolute">
            OR
          </span>
        </div>

        {/* Top level status messages */}
        {error && <AuthMessage type="error" message={error} />}
        {successMessage && <AuthMessage type="success" message={successMessage} />}

        {/* Registration Form */}
        {!successMessage && (
          <form onSubmit={handleRegister} className="space-y-4">
            <AuthInput
              id="register-fullname"
              type="text"
              label="Full Name"
              placeholder="John Doe"
              icon={UserIcon}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              error={fullNameError || undefined}
              disabled={loading || socialLoading !== null}
            />

            <AuthInput
              id="register-email"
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
              id="register-password"
              label="Password"
              placeholder="Minimum 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={passwordError || undefined}
              disabled={loading || socialLoading !== null}
            />

            <PasswordInput
              id="register-confirm-password"
              label="Confirm Password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={confirmPasswordError || undefined}
              disabled={loading || socialLoading !== null}
            />

            <button
              type="submit"
              disabled={loading || socialLoading !== null}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-semibold shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01]"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin text-white" />
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        {/* Login Navigation Link */}
        <div className="text-center pt-2 border-t border-slate-800/60">
          <p className="text-xs text-slate-400">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-cyan-400 hover:text-cyan-300 hover:underline transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>

        {/* Developer Quick Login Mode */}
        <div className="pt-2 border-t border-slate-800/40">
          <button
            type="button"
            onClick={handleDeveloperLogin}
            className="w-full py-2.5 px-3 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-dashed border-indigo-500/40 hover:border-indigo-400/80 text-indigo-300 hover:text-cyan-300 text-xs font-mono font-medium transition-all flex items-center justify-center space-x-2 group shadow-sm"
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-400 group-hover:rotate-6 transition-transform" />
            <span>⚡ Login as Developer (Instant Access)</span>
          </button>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Register;
