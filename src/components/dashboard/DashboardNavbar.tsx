import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Code2, Menu, X, LogOut, LayoutDashboard, Compass, BookOpen, Code, FolderGit2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface DashboardNavbarProps {
  onOpenNotice: (title: string, targetStep: string, description: string) => void;
  activeRoute?: string;
}

export const DashboardNavbar: React.FC<DashboardNavbarProps> = ({
  onOpenNotice,
  activeRoute = '/app',
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (err) {
      console.error('[DashboardNavbar] Logout error:', err);
    } finally {
      navigate('/login', { replace: true });
    }
  };

  const navLinks = [
    { name: 'Dashboard', path: '/app', step: 'Step 3: Dashboard', desc: 'Central learning and progress cockpit' },
    { name: 'Learn', path: '/courses/programming-fundamentals', step: 'Step 5: Course Modules', desc: 'Structured curriculum, video lessons and tutorials' },
    { name: 'Practice', path: '/practice', step: 'Step 8: Coding Problems', desc: 'Structured coding problem library and self-tracked practice' },
    { name: 'Projects', step: 'Step 7+: Real Projects', desc: 'Full-stack and AI project workspace' },
    { name: 'Roadmap', path: '/roadmap', step: 'Step 4: Interactive Roadmap', desc: 'Visual progression tree and topic mastery' },
  ];

  const handleNavClick = (link: typeof navLinks[0]) => {
    setMobileMenuOpen(false);
    if (link.path) {
      navigate(link.path);
      return;
    }
    onOpenNotice(
      `${link.name} Page`,
      link.step,
      `The ${link.name} section is part of ${link.step}. ${link.desc}`
    );
  };

  // Derive user display information
  const fullName = user?.user_metadata?.full_name || '';
  const email = user?.email || 'learner@codepath.local';
  const displayName = fullName || email.split('@')[0];

  const getInitials = (name: string) => {
    if (!name) return 'CP';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const initials = getInitials(displayName);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/85 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Left: Brand Logo & Links */}
          <div className="flex items-center space-x-8">
            <Link to="/app" className="flex items-center space-x-3 cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-primary p-[1px] shadow-[0_4px_20px_rgba(0,0,0,0.25)] group-hover:-translate-y-0.5 transition-transform">
                <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-slate-100 flex items-center gap-1.5 font-mono">
                  CODE<span className="text-primary">PATH</span>
                </span>
                <span className="text-[10px] font-mono tracking-widest text-success uppercase -mt-1 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></span>
                  DASHBOARD
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link) => {
                const isActive = link.path === activeRoute;
                return (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link)}
                    className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all flex items-center space-x-1.5 ${
                      isActive
                        ? 'bg-primary/20 text-primary border border-primary/40 shadow-sm shadow-black/25'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive ? (
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    ) : (
                      <span className="text-[10px] font-mono text-slate-600 bg-slate-900 px-1.5 py-0.2 rounded border border-slate-800">
                        {link.step.split(':')[0]}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: User Profile + Logout */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-3 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800/80">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-xs font-bold text-surface font-mono">
                {initials}
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-slate-100 max-w-[130px] truncate">
                  {displayName}
                </span>
                <span className="text-[10px] font-mono text-slate-400 max-w-[130px] truncate">
                  {email}
                </span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-error bg-slate-900 hover:bg-error/10 border border-slate-800 hover:border-error/30 transition-all"
              title="Sign Out"
              aria-label="Logout"
            >
              <LogOut className="w-3.5 h-3.5 text-error" />
              <span>Logout</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-slate-950/98 backdrop-blur px-4 pt-3 pb-6 space-y-4 animate-fade-in">
          {/* User badge */}
          <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-xs font-bold text-surface font-mono">
              {initials}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-100">{displayName}</span>
              <span className="text-xs font-mono text-slate-400">{email}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-1 py-1">
            {navLinks.map((link) => {
              const isActive = link.path === activeRoute;
              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-primary/20 text-primary border border-primary/40'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                    {link.step.split(':')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Action buttons */}
          <div className="pt-2 border-t border-slate-800 space-y-2">
            <Link
              to="/"
              className="block w-full py-2.5 px-4 text-center font-medium text-slate-300 hover:text-slate-100 bg-slate-900 rounded-xl border border-slate-800 text-sm"
            >
              View Landing Page
            </Link>
            <button
              onClick={handleLogout}
              className="w-full py-2.5 px-4 text-center font-medium text-error hover:text-slate-100 bg-error/10 hover:bg-error/20 border border-error/30 rounded-xl text-sm flex items-center justify-center space-x-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
