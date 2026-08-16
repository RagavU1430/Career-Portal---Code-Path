import React from 'react';
import { ChevronDown } from 'lucide-react';

interface RoadmapConnectorProps {
  fromOrder: number;
  toOrder: number;
  isUnlocked?: boolean;
}

export const RoadmapConnector: React.FC<RoadmapConnectorProps> = ({
  fromOrder,
  toOrder,
  isUnlocked = false,
}) => {
  return (
    <div className="flex flex-col items-center justify-center my-2 relative z-0 py-1">
      {/* Visual vertical glowing line */}
      <div className="relative flex flex-col items-center">
        {/* Top connector dot */}
        <div
          className={`w-2.5 h-2.5 rounded-full border ${
            isUnlocked
              ? 'bg-primary border-primary'
              : 'bg-slate-800 border-slate-700'
          }`}
        />

        {/* Vertical Line */}
        <div
          className={`w-0.5 h-10 sm:h-12 transition-all ${
            isUnlocked
              ? 'bg-primary'
              : 'bg-slate-800'
          }`}
        />

        {/* Down Arrow / Flow Indicator */}
        <div
          className={`w-6 h-6 rounded-full flex items-center justify-center -my-3 z-10 border transition-all ${
            isUnlocked
              ? 'bg-slate-950 border-primary text-primary shadow-md shadow-black/25 animate-bounce'
              : 'bg-slate-950 border-slate-800 text-slate-600'
          }`}
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </div>

        {/* Bottom vertical section */}
        <div
          className={`w-0.5 h-8 sm:h-10 transition-all ${
            isUnlocked
              ? 'bg-primary'
              : 'bg-slate-800'
          }`}
        />

        {/* Bottom connector dot */}
        <div
          className={`w-2.5 h-2.5 rounded-full border ${
            isUnlocked
              ? 'bg-primary border-primary'
              : 'bg-slate-800 border-slate-700'
          }`}
        />
      </div>
    </div>
  );
};
