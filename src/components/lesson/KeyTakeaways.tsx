import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface KeyTakeawaysProps {
  takeaways: string[];
}

export const KeyTakeaways: React.FC<KeyTakeawaysProps> = ({ takeaways }) => {
  return (
    <ul className="grid sm:grid-cols-2 gap-3">
      {takeaways.map((takeaway) => (
        <li
          key={takeaway}
          className="flex gap-3 rounded-xl bg-slate-950/70 border border-slate-800 p-4 text-sm text-slate-300 leading-relaxed"
        >
          <CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" />
          <span>{takeaway}</span>
        </li>
      ))}
    </ul>
  );
};
