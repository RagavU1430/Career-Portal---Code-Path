import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Loader2, Code2 } from 'lucide-react';

interface ProtectedRouteProps {
  children?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-xl bg-primary p-[1px] shadow-[0_4px_20px_rgba(0,0,0,0.25)] animate-pulse">
          <div className="w-full h-full bg-slate-950 rounded-[15px] flex items-center justify-center">
            <Code2 className="w-6 h-6 text-primary" />
          </div>
        </div>
        <div className="flex items-center space-x-2 text-slate-400 text-sm font-mono">
          <Loader2 className="w-4 h-4 animate-spin text-primary" />
          <span>Verifying authentication session...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};
