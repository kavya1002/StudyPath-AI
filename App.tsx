
import React, { useState, useCallback, useRef } from 'react';
import { 
  BookOpen, 
  Send, 
  Sparkles, 
  ChevronRight, 
  GraduationCap, 
  FileText, 
  Layers, 
  HelpCircle,
  Loader2,
  Trash2,
  Copy
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { EducationalLevel } from './types';
import { GeminiService } from './services/geminiService';
import Flashcard from './components/Flashcard';
import QuizCard from './components/QuizCard';

const App: React.FC = () => {
  const [inputContent, setInputContent] = useState('');
  const [level, setLevel] = useState<EducationalLevel>(EducationalLevel.UNDERGRADUATE);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const geminiService = useRef(new GeminiService());

  const handleGenerate = async () => {
    if (!inputContent.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const markdown = await geminiService.current.generateStudySuite(inputContent, level);
      setResult(markdown);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setInputContent('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <BookOpen className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              StudyPath AI
            </h1>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <span className="text-sm text-slate-500 font-medium italic">Educational Architect</span>
            <div className="h-4 w-[1px] bg-slate-300" />
            <a 
              href="https://ai.google.dev" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs font-semibold px-2 py-1 bg-slate-100 rounded text-slate-600 hover:bg-slate-200 transition-colors"
            >
              Powered by Gemini
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-8">
        {!result ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Hero Section */}
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Master Any Topic in Minutes.
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Paste your messy lecture notes or textbook fragments. Our elite educational architect transforms them into a high-retention study suite.
              </p>
            </div>

            {/* Input Controls */}
            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-indigo-600">
                  <GraduationCap className="w-5 h-5" />
                  <label htmlFor="level" className="font-semibold text-sm uppercase tracking-wider">Target Level</label>
                </div>
                <select 
                  id="level"
                  value={level}
                  onChange={(e) => setLevel(e.target.value as EducationalLevel)}
                  className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
                >
                  {Object.values(EducationalLevel).map((lvl) => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
              </div>

              <div className="p-6">
                <textarea
                  value={inputContent}
                  onChange={(e) => setInputContent(e.target.value)}
                  placeholder="Paste your notes, PDF text, or complex study material here..."
                  className="w-full h-64 p-4 text-slate-700 bg-slate-50/30 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none transition-all placeholder:text-slate-400"
                />
                
                <div className="mt-6 flex items-center justify-between gap-4">
                  <div className="text-xs text-slate-400">
                    Tips: Add diagrams descriptions or messy brainstorms for best results.
                  </div>
                  <button
                    onClick={handleGenerate}
                    disabled={!inputContent.trim() || isLoading}
                    className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all shadow-lg ${
                      !inputContent.trim() || isLoading
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-200 active:scale-95'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Architecting...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Generate Suite
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 flex items-center gap-3">
                <HelpCircle className="w-5 h-5" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Action Bar */}
            <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm sticky top-20 z-20">
              <button 
                onClick={handleReset}
                className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-medium transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                New Study Session
              </button>
              <div className="flex items-center gap-3">
                 <div className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2 py-1 bg-slate-100 rounded">
                    Level: {level}
                 </div>
                 <button 
                  onClick={() => {
                    navigator.clipboard.writeText(result);
                    alert('Copied to clipboard!');
                  }}
                  className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors text-sm font-semibold"
                >
                  <Copy className="w-4 h-4" />
                  Copy Markdown
                </button>
              </div>
            </div>

            {/* Markdown Display */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 markdown-content">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {result}
              </ReactMarkdown>
            </div>

            {/* Dynamic UI Components could be parsed here, but for this demo, we use the Markdown's output */}
            {/* The prompt already asks for specific formats. For a full app, we'd regex parse sections */}
            
            <footer className="text-center pt-8 pb-4 text-slate-400 text-sm italic">
              "True intelligence is not the amount of information you hold, but how efficiently you can retrieve and apply it."
            </footer>
          </div>
        )}
      </main>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center space-y-6 animate-in zoom-in-95 duration-300">
            <div className="relative inline-block">
              <div className="w-20 h-20 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mx-auto" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-indigo-600 animate-pulse" />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-800">Architecting Your Suite</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Applying Cognitive Load Theory to your content. Structuring knowledge gaps and creating active recall pathways...
              </p>
            </div>
            <div className="pt-4 flex flex-col gap-2">
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 animate-progress w-full" />
              </div>
              <span className="text-[10px] text-slate-400 font-mono tracking-tighter">ESTIMATED TIME: 5-10 SECONDS</span>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(0%); }
        }
        .animate-progress {
          animation: progress 8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
