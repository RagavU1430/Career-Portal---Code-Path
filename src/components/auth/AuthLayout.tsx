import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, ArrowLeft } from 'lucide-react';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  showBackLink?: boolean;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  title,
  subtitle,
  children,
  showBackLink = true,
}) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden selection:bg-primary/25 selection:text-slate-100">
      {/* Navigation link back to home */}
      {showBackLink && (
        <div className="absolute top-6 left-6 z-20">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-sm font-medium text-slate-400 hover:text-slate-100 transition-colors bg-slate-900 border border-slate-800 hover:border-slate-700 px-3.5 py-2 rounded-lg"
          >
            <ArrowLeft className="w-4 h-4 text-primary" />
            <span>Back to Home</span>
          </Link>
        </div>
      )}

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        {/* Brand Header */}
        <div className="flex flex-col items-center justify-center text-center">
          <Link to="/" className="inline-flex items-center space-x-3 group mb-4">
            <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-primary transition-colors">
              <Code2 className="w-6 h-6 text-primary" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-100 font-mono">
              CODE<span className="text-primary">PATH</span>
            </span>
          </Link>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
            {title}
          </h2>
          <p className="mt-2 text-sm text-slate-400 max-w-sm">
            {subtitle}
          </p>
        </div>

        {/* Auth Box Container */}
        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-slate-900 border border-slate-800 py-8 px-4 sm:px-10 shadow-[0_4px_20px_rgba(0,0,0,0.25)] rounded-xl">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
