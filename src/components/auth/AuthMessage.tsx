import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface AuthMessageProps {
  type: 'error' | 'success';
  message: string;
}

export const AuthMessage: React.FC<AuthMessageProps> = ({ type, message }) => {
  if (!message) return null;

  const isError = type === 'error';

  return (
    <div
      className={`p-3.5 rounded-xl text-xs sm:text-sm font-medium flex items-start space-x-2.5 ${
        isError
          ? 'bg-error/10 border border-error/30 text-error'
          : 'bg-success/10 border border-success/30 text-success'
      }`}
      role="alert"
    >
      {isError ? (
        <AlertCircle className="w-4 h-4 text-error flex-shrink-0 mt-0.5" />
      ) : (
        <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
      )}
      <span className="leading-relaxed">{message}</span>
    </div>
  );
};
