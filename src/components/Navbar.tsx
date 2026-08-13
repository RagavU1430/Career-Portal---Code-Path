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
    { name: 'Learn', step: 'Step 5: Course Modules', desc: 'Interactive structured curriculum modules' },
    { name: 'Practice', step: 'Step 6+: Coding System', desc: 'Hands-on problem sets and test runner' },
    { name: 'Projects', step: 'Step 7+: Real Projects', desc: 'Portfolio-ready full stack and ML projects' },
    { name: 'Roadmap', step: 'Step 4: Interactive Roadmap', desc: 'Visual progression trees and topic mastery' },
  ];

  const handleNavClick = (link: { name: string; step: string; desc: string }) => {
    setMobileMenuOpen(false);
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
      navigate('/login');
    } catch (err) {
      console.error('[Navbar] Sign out error:', err);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand / Logo */}
          <Link to="/" className="flex items-center space-x-3 cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-cyan-500 to-emerald-500 p-[1px] shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                <Code2 className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-white flex items-center gap-1.5 font-mono">
                CODE<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">PATH</span>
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
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all flex items-center space-x-1.5"
              >
                <span>{link.name}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-cyan-400 transition-colors"></span>
              </button>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <>
                <Link
                  to="/app"
                  className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors flex items-center space-x-2"
                >
                  <LayoutDashboard className="w-4 h-4 text-cyan-400" />
                  <span>Open App</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all flex items-center space-x-1.5"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-400" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium rounded-xl group bg-gradient-to-br from-indigo-500 via-cyan-500 to-emerald-500 group-hover:from-indigo-600 group-hover:to-cyan-600 hover:text-white text-white shadow-lg shadow-indigo-500/20 transition-all hover:scale-[1.02]"
                >
                  <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-slate-950 rounded-[10px] group-hover:bg-opacity-0 flex items-center space-x-2">
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:text-white transition-colors" />
                  </span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-slate-950/95 backdrop-blur-2xl px-4 pt-2 pb-6 space-y-3 animate-fade-in">
          <div className="space-y-1 py-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link)}
                className="w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-800/80 hover:text-cyan-400 flex items-center justify-between"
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
                  className="w-full py-2.5 px-4 text-center font-medium text-white bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-600 rounded-xl shadow-lg flex items-center justify-center space-x-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Open App</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full py-2.5 px-4 text-center font-medium text-rose-300 hover:text-white bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-center space-x-2"
                >
                  <LogOut className="w-4 h-4 text-rose-400" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full py-2.5 px-4 text-center font-medium text-slate-300 hover:text-white bg-slate-900 rounded-xl border border-slate-800"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full py-2.5 px-4 text-center font-medium text-white bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-600 rounded-xl shadow-lg"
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
