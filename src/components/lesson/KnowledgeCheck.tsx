import React, { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

export interface KnowledgeCheckOption {
  id: string;
  label: string;
}

interface KnowledgeCheckProps {
  question: string;
  options: KnowledgeCheckOption[];
  correctOptionId: string;
  correctFeedback: string;
  incorrectFeedback: string;
  selectedOptionId?: string | null;
  onSelectOption?: (optionId: string, isCorrect: boolean) => void;
}

export const KnowledgeCheck: React.FC<KnowledgeCheckProps> = ({
  question,
  options,
  correctOptionId,
  correctFeedback,
  incorrectFeedback,
  selectedOptionId: controlledSelectedId,
  onSelectOption,
}) => {
  const [internalSelectedId, setInternalSelectedId] = useState<string | null>(null);

  const selectedOptionId = controlledSelectedId !== undefined ? controlledSelectedId : internalSelectedId;
  const isAnswered = Boolean(selectedOptionId);
  const isCorrect = selectedOptionId === correctOptionId;

  const handleSelect = (optionId: string) => {
    const isNowCorrect = optionId === correctOptionId;
    if (onSelectOption) {
      onSelectOption(optionId, isNowCorrect);
    } else {
      setInternalSelectedId(optionId);
    }
  };

  return (
    <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-4">
      <h3 className="text-base font-bold text-slate-100">{question}</h3>
      <div className="grid gap-2" role="radiogroup" aria-label={question}>
        {options.map((option) => {
          const isSelected = selectedOptionId === option.id;
          const showCorrect = isAnswered && option.id === correctOptionId;
          const showIncorrect = isSelected && !isCorrect;

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => handleSelect(option.id)}
              className={`w-full text-left rounded-xl border px-4 py-3 text-sm font-medium transition-all cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                showCorrect
                  ? 'bg-success/15 border-success/50 text-success'
                  : showIncorrect
                    ? 'bg-error/15 border-error/50 text-error'
                    : isSelected
                      ? 'bg-primary/15 border-primary/50 text-primary'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{option.label}</span>
                {showCorrect && <CheckCircle2 className="w-4 h-4 text-success shrink-0" />}
                {showIncorrect && <XCircle className="w-4 h-4 text-error shrink-0" />}
              </div>
            </button>
          );
        })}
      </div>
      {isAnswered && (
        <div
          className={`flex items-start gap-2 rounded-xl border p-3 text-sm ${
            isCorrect
              ? 'bg-success/10 border-success/30 text-success'
              : 'bg-error/10 border-error/30 text-error'
          }`}
          role="status"
        >
          {isCorrect ? (
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
          ) : (
            <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
          )}
          <span>{isCorrect ? correctFeedback : incorrectFeedback}</span>
        </div>
      )}
    </div>
  );
};
