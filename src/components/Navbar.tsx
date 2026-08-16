import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Code2, Menu, X, ArrowRight, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface NavbarProps {
  onOpenNotice: (title: string, targetStep: string, description: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenNotice }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Learn', path: '/courses/programming-fundamentals', step: 'Step 5: Course Modules', desc: 'Interactive structured curriculum modules' },
    { name: 'Practice', path: '/practice', step: 'Step 8: Coding Problems', desc: 'Structured coding problem library and self-tracked practice' },
    { name: 'Projects', step: 'Step 7+: Real Projects', desc: 'Portfolio-ready full stack and ML projects' },
    { name: 'Roadmap', path: '/roadmap', step: 'Step 4: Interactive Roadmap', desc: 'Visual progression trees and topic mastery' },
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

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    try {
      await signOut();
    } catch (err) {
      console.error('[Navbar] Sign out error:', err);
    } finally {
      navigate('/login', { replace: true });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand / Logo */}
          <Link to="/" className="flex items-center space-x-3 cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center">
              <Code2 className="w-5 h-5 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-slate-100 flex items-center gap-1.5 font-mono">
                CODE<span className="text-primary">PATH</span>
              </span>
              <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase -mt-1">
                DEV LEARNING PLATFORM
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link)}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-slate-100 hover:bg-slate-800/60 transition-all flex items-center space-x-1.5"
              >
                <span>{link.name}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-primaryHover transition-colors"></span>
              </button>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <>
                <Link
                  to="/app"
                  className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-slate-100 transition-colors flex items-center space-x-2"
                >
                  <LayoutDashboard className="w-4 h-4 text-primary" />
                  <span>Open App</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-slate-100 bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all flex items-center space-x-1.5"
                >
                  <LogOut className="w-3.5 h-3.5 text-error" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-slate-100 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center text-sm font-medium rounded-lg bg-primary hover:bg-primaryHover text-surface transition-colors"
                >
                  <span className="px-4 py-2 flex items-center space-x-2">
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu trigger */}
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
        <div className="md:hidden border-b border-slate-800 bg-slate-950/95 backdrop-blur px-4 pt-2 pb-6 space-y-3 animate-fade-in">
          <div className="space-y-1 py-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link)}
                className="w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-800/80 hover:text-primaryHover flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                  {link.step.split(':')[0]}
                </span>
              </button>
            ))}
          </div>
          <div className="pt-4 border-t border-slate-800 space-y-2">
            {user ? (
              <>
                <Link
                  to="/app"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 px-4 text-center font-medium text-slate-100 bg-primary hover:bg-primaryHover rounded-lg flex items-center justify-center space-x-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Open App</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full py-2.5 px-4 text-center font-medium text-error hover:text-slate-100 bg-slate-900 rounded-lg border border-slate-800 flex items-center justify-center space-x-2"
                >
                  <LogOut className="w-4 h-4 text-error" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full py-2.5 px-4 text-center font-medium text-slate-300 hover:text-slate-100 bg-slate-900 rounded-lg border border-slate-800"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full py-2.5 px-4 text-center font-medium text-slate-100 bg-primary hover:bg-primaryHover rounded-lg"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
