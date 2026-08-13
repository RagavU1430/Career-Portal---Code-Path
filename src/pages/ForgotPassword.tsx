import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Loader2, ArrowRight } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { AuthLayout } from '../components/auth/AuthLayout';
import { AuthInput } from '../components/auth/AuthInput';
import { AuthMessage } from '../components/auth/AuthMessage';
import { formatAuthError } from '../services/authService';

export const ForgotPassword: React.FC = () => {
  const { sendPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError(null);
    setError(null);
    setSuccessMessage(null);

    if (!email.trim()) {
      setEmailError('Email address is required.');
      return;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setLoading(true);

    try {
      await sendPasswordReset(email);
      // Privacy Requirement: Generic success message whether account exists or not
      setSuccessMessage('Check your email for a password reset link.');
    } catch (err: any) {
      // Even on error, show generic success unless it's rate limit or network error
      const formatted = formatAuthError(err);
      if (formatted.includes('network') || formatted.includes('attempts')) {
        setError(formatted);
      } else {
        setSuccessMessage('Check your email for a password reset link.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Reset your password" subtitle="Enter your email to receive a recovery link.">
      <div className="space-y-6">
        {error && <AuthMessage type="error" message={error} />}
        {successMessage && <AuthMessage type="success" message={successMessage} />}

        {!successMessage ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <AuthInput
              id="forgot-email"
              type="email"
              label="Email"
              placeholder="you@example.com"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailError || undefined}
              disabled={loading}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-semibold shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 hover:scale-[1.01]"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin text-white" />
              ) : (
                <>
                  <span>Send reset link</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          <div className="pt-2">
            <Link
              to="/login"
              className="w-full py-3 px-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 font-semibold hover:bg-slate-800 transition-all flex items-center justify-center space-x-2"
            >
              <span>Return to Login</span>
            </Link>
          </div>
        )}

        <div className="text-center pt-2 border-t border-slate-800/60">
          <p className="text-xs text-slate-400">
            Remembered your password?{' '}
            <Link
              to="/login"
              className="font-semibold text-cyan-400 hover:text-cyan-300 hover:underline transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;
