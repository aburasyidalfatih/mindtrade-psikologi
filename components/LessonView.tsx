import React, { useState, useEffect } from 'react';
import { DayModule, LessonContent } from '../types';
import { STATIC_COURSE_CONTENT } from '../constants';
import { ArrowLeft, BookOpen, AlertCircle, Check, X, Loader2, Quote, Lightbulb } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface LessonViewProps {
  dayModule: DayModule;
  onBack: () => void;
  onComplete: (day: number) => void;
}

const LessonView: React.FC<LessonViewProps> = ({ dayModule, onBack, onComplete }) => {
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState<LessonContent | null>(null);
  const [quizState, setQuizState] = useState<'IDLE' | 'CORRECT' | 'WRONG'>('IDLE');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  useEffect(() => {
    // Simulasi loading sangat singkat untuk transisi yang halus, tapi data diambil dari variabel lokal (Hardcoded)
    const loadContent = () => {
      setLoading(true);
      setTimeout(() => {
        const staticData = STATIC_COURSE_CONTENT[dayModule.day];
        if (staticData) {
          setContent(staticData);
        } else {
          // Fallback jika data hari tersebut belum diisi di constants.ts
          setContent({
            title: dayModule.title,
            content: "Materi untuk hari ini belum tersedia di database statis.",
            keyTakeaways: ["Konten belum dimuat"],
            quiz: {
                question: "Silakan kembali nanti.",
                options: ["Kembali"],
                correctAnswer: 0
            }
          });
        }
        setLoading(false);
      }, 300); // Delay kosmetik 300ms
    };
    loadContent();
  }, [dayModule]);

  const handleQuizSubmit = (optionIndex: number) => {
    if (!content) return;
    setSelectedOption(optionIndex);
    if (optionIndex === content.quiz.correctAnswer) {
      setQuizState('CORRECT');
      setTimeout(() => {
         onComplete(dayModule.day);
      }, 1500); 
    } else {
      setQuizState('WRONG');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
        <Loader2 className="w-12 h-12 animate-spin mb-4 text-trading-accent" />
        <p className="font-serif italic text-lg animate-pulse">Membuka lembaran hikmah...</p>
      </div>
    );
  }

  if (!content) return <div>Error loading content.</div>;

  return (
    <div className="max-w-3xl mx-auto p-4 pb-32">
      <button 
        onClick={onBack}
        className="flex items-center text-slate-500 hover:text-white mb-8 transition-colors text-sm font-medium tracking-wide uppercase"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Kembali ke Daftar Isi
      </button>

      {/* Header Section */}
      <div className="mb-10 relative">
        <div className="absolute -left-4 -top-4 w-20 h-20 bg-trading-accent/10 rounded-full blur-2xl"></div>
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-xs font-bold text-trading-accent tracking-widest uppercase shadow-sm">
              Hari Ke-{dayModule.day}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight font-serif tracking-tight">
            {content.title}
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-trading-accent to-transparent rounded-full"></div>
        </div>
      </div>

      {/* Story Content */}
      <div className="prose prose-invert prose-lg max-w-none mb-16">
        <ReactMarkdown
          components={{
            // Custom H3 for section breaks
            h3: ({node, ...props}) => (
              <div className="mt-12 mb-6 group">
                 <h3 className="text-2xl font-sans font-bold text-indigo-200 flex items-center gap-3" {...props} />
                 <div className="h-px w-full bg-slate-800 mt-4 group-hover:bg-slate-700 transition-colors"></div>
              </div>
            ),
            // Custom Paragraph using Serif font for storytelling vibe
            p: ({node, ...props}) => (
              <p className="font-serif text-slate-300 leading-8 mb-6 text-[1.05rem] md:text-lg tracking-wide opacity-90" {...props} />
            ),
            // Custom Bold - Highlighting keywords
            strong: ({node, ...props}) => (
              <strong className="font-bold text-white bg-gradient-to-r from-indigo-500/20 to-transparent px-1 rounded mx-0.5 border-b border-indigo-500/50" {...props} />
            ),
            // Custom Italic - Inner voice/Whispers
            em: ({node, ...props}) => (
              <em className="text-slate-400 font-serif italic border-l-2 border-slate-600 pl-2 pr-1 py-0.5 block md:inline my-2 md:my-0" {...props} />
            ),
            // Custom Blockquote - Philosophical impact
            blockquote: ({node, ...props}) => (
              <blockquote className="my-8 pl-6 border-l-4 border-trading-gold bg-slate-900/50 py-4 pr-4 rounded-r-lg italic text-slate-300 font-serif relative overflow-hidden">
                <Quote className="absolute top-2 right-2 w-10 h-10 text-slate-800 -z-10 opacity-50" />
                <div {...props} />
              </blockquote>
            ),
            // Lists
            ul: ({node, ...props}) => (
              <ul className="space-y-3 my-6 list-none pl-2" {...props} />
            ),
            li: ({node, ...props}) => (
              <li className="flex items-start gap-3 text-slate-300">
                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-trading-accent shrink-0 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                <div className="flex-1 leading-relaxed" {...props} />
              </li>
            ),
          }}
        >
          {content.content}
        </ReactMarkdown>
      </div>

      {/* Key Takeaways - "The Grimoire" style */}
      <div className="relative overflow-hidden bg-slate-900 border border-slate-700 rounded-xl p-8 mb-16 shadow-2xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-trading-gold/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
        <div className="flex items-center gap-3 mb-6 relative z-10">
           <div className="p-2 bg-trading-gold/10 rounded-lg">
             <Lightbulb className="w-6 h-6 text-trading-gold" />
           </div>
           <h3 className="text-xl font-bold text-white tracking-wide">Intisari Jiwa</h3>
        </div>
        <div className="grid gap-4 relative z-10">
          {content.keyTakeaways.map((point, idx) => (
            <div key={idx} className="flex gap-4 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-trading-gold/30 transition-all duration-300">
              <span className="font-serif text-4xl text-slate-600 font-bold leading-none opacity-30 select-none">{idx + 1}</span>
              <p className="text-slate-300 italic">{point}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quiz Section - "The Gatekeeper" */}
      <div className="bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-1">
        <div className="bg-slate-950/30 p-6 md:p-8 rounded-xl backdrop-blur-sm">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2 font-serif">Gerbang Pemahaman</h3>
            <p className="text-slate-400 text-sm uppercase tracking-widest">Buktikan kebijaksanaan Anda</p>
          </div>
          
          <p className="text-lg text-slate-200 mb-8 font-serif leading-relaxed text-center px-4">
            "{content.quiz.question}"
          </p>
          
          <div className="space-y-4 max-w-xl mx-auto">
            {content.quiz.options.map((option, idx) => {
              let btnClass = "w-full text-left p-5 rounded-xl border transition-all duration-300 flex justify-between items-center group relative overflow-hidden ";
              
              if (quizState === 'IDLE') {
                btnClass += "bg-slate-800 border-slate-700 hover:bg-slate-750 hover:border-trading-accent hover:shadow-lg hover:shadow-trading-accent/10 hover:-translate-y-0.5";
              } else if (idx === content.quiz.correctAnswer) {
                btnClass += "bg-trading-up/10 border-trading-up text-trading-up shadow-[0_0_20px_rgba(16,185,129,0.2)]";
              } else if (idx === selectedOption && quizState === 'WRONG') {
                btnClass += "bg-trading-down/10 border-trading-down text-trading-down";
              } else {
                btnClass += "bg-slate-900 border-slate-800 opacity-40 grayscale";
              }

              return (
                <button
                  key={idx}
                  disabled={quizState !== 'IDLE'}
                  onClick={() => handleQuizSubmit(idx)}
                  className={btnClass}
                >
                  <span className="font-medium relative z-10">{option}</span>
                  {quizState !== 'IDLE' && idx === content.quiz.correctAnswer && <Check className="w-5 h-5 relative z-10" />}
                  {quizState === 'WRONG' && idx === selectedOption && <X className="w-5 h-5 relative z-10" />}
                  
                  {/* Hover effect background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>
                </button>
              );
            })}
          </div>

          {quizState === 'CORRECT' && (
            <div className="mt-8 text-center animate-bounce">
              <span className="inline-block px-4 py-2 bg-trading-up text-slate-900 font-bold rounded-full text-sm shadow-lg shadow-trading-up/50">
                PINTU TERBUKA
              </span>
              <p className="text-slate-400 text-xs mt-2">Melanjutkan ke hari berikutnya...</p>
            </div>
          )}
           {quizState === 'WRONG' && (
            <div className="mt-8 text-center">
              <p className="text-trading-down mb-2 font-serif italic">"Ilusi masih menutupi pandanganmu."</p>
              <button 
                onClick={() => { setQuizState('IDLE'); setSelectedOption(null); }} 
                className="text-sm text-slate-400 hover:text-white underline underline-offset-4 decoration-slate-600 hover:decoration-white transition-all"
              >
                Renungkan Kembali (Ulangi Kuis)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LessonView;