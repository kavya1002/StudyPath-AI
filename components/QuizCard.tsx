
import React, { useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

interface QuizCardProps {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QuizCard: React.FC<QuizCardProps> = ({ question, options, correctIndex, explanation }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected !== null) {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-4">
      <h3 className="text-slate-800 font-semibold text-lg mb-4">{question}</h3>
      <div className="space-y-3">
        {options.map((option, idx) => (
          <button
            key={idx}
            disabled={isSubmitted}
            onClick={() => setSelected(idx)}
            className={`w-full text-left px-4 py-3 rounded-lg border transition-all ${
              selected === idx 
                ? isSubmitted 
                  ? idx === correctIndex 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-red-500 bg-red-50'
                  : 'border-indigo-500 bg-indigo-50'
                : isSubmitted && idx === correctIndex
                  ? 'border-green-500 bg-green-50'
                  : 'border-slate-200 hover:border-indigo-200 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-slate-700">{option}</span>
              {isSubmitted && idx === correctIndex && <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />}
              {isSubmitted && selected === idx && idx !== correctIndex && <XCircle className="w-5 h-5 text-red-500 shrink-0" />}
            </div>
          </button>
        ))}
      </div>

      {!isSubmitted ? (
        <button
          onClick={handleSubmit}
          disabled={selected === null}
          className="mt-6 w-full py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
        >
          Check Answer
        </button>
      ) : (
        <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
          <p className="text-sm font-bold text-slate-500 uppercase tracking-tighter mb-1">Feedback</p>
          <p className="text-slate-600 leading-relaxed">{explanation}</p>
        </div>
      )}
    </div>
  );
};

export default QuizCard;
