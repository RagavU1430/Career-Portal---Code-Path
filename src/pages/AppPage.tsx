import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { CheckCircle2, LogOut, Code2, User, Mail, Shield, Sparkles } from 'lucide-react';

export const AppPage: React.FC = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (err) {
      console.error('[AppPage] Logout error:', err);
    }
  };

  const fullName = user?.user_metadata?.full_name || 'Developer';
  const email = user?.email || 'No email associated';
  const provider =
    user?.app_metadata?.provider ||
    user?.identities?.[0]?.provider ||
    'email';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-indigo-500/30 selection:text-indigo-200 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Authenticated Navbar Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-cyan-500 to-emerald-500 p-[1px] shadow-lg shadow-indigo-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white font-mono">
                CODE<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">PATH</span>
              </span>
            </Link>

            <div className="flex items-center space-x-4">
              <span className="hidden sm:inline-flex items-center space-x-1.5 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Authenticated</span>
              </span>

              <button
                onClick={handleLogout}
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all"
              >
                <LogOut className="w-4 h-4 text-rose-400" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Authenticated Destination */}
      <main className="flex-grow max-w-4xl mx-auto w-full px-4 py-16 flex flex-col items-center justify-center relative z-10">
        <div className="w-full bg-slate-900/80 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-xl text-center space-y-8">
          
          {/* Status Badge */}
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-4 py-2 rounded-full text-sm font-semibold">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>You're signed in</span>
          </div>

          {/* Heading */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 font-mono">CODEPATH</span>
            </h1>
            <p className="text-slate-400 text-base max-w-xl mx-auto">
              Your learning dashboard will be available in the next step. Step 2 (Authentication) has been successfully verified.
            </p>
          </div>

          {/* User Details Box */}
          <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-6 text-left max-w-md mx-auto space-y-4">
            <div className="text-xs font-mono text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-2 flex items-center justify-between">
              <span>Account Metadata</span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3 text-slate-300">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Full Name</div>
                  <div className="font-semibold text-white">{fullName}</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-slate-300">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Email Address</div>
                  <div className="font-semibold text-white font-mono">{email}</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-slate-300">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Auth Provider</div>
                  <div className="font-semibold text-white capitalize font-mono">{provider}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action button */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold transition-colors text-sm"
            >
              View Landing Page
            </Link>
            <button
              onClick={handleLogout}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 font-semibold transition-colors text-sm flex items-center justify-center space-x-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-slate-800/80 py-6 text-center text-xs font-mono text-slate-500">
        CODEPATH Step 2 • Supabase Authentication Engine Verified
      </footer>
    </div>
  );
};

export default AppPage;
