
import React, { useState } from 'react';

interface FlashcardProps {
  front: string;
  back: string;
}

const Flashcard: React.FC<FlashcardProps> = ({ front, back }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="group perspective w-full h-48 cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`relative w-full h-full transition-all duration-500 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        {/* Front */}
        <div className="absolute inset-0 bg-white rounded-xl shadow-md border-2 border-indigo-100 flex items-center justify-center p-6 backface-hidden text-center">
          <div>
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2 block">Question</span>
            <p className="text-slate-800 font-medium text-lg leading-snug">{front}</p>
          </div>
        </div>
        
        {/* Back */}
        <div className="absolute inset-0 bg-indigo-600 rounded-xl shadow-md flex items-center justify-center p-6 backface-hidden rotate-y-180 text-center text-white overflow-y-auto">
          <div>
            <span className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-2 block">Answer</span>
            <p className="text-white font-normal text-base">{back}</p>
          </div>
        </div>
      </div>
      <style>{`
        .perspective { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

export default Flashcard;
