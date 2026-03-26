import React from 'react';
import { DayModule } from '../types';
import { Lock, CheckCircle, PlayCircle } from 'lucide-react';

interface CourseViewProps {
  days: DayModule[];
  onSelectDay: (day: DayModule) => void;
}

const CourseView: React.FC<CourseViewProps> = ({ days, onSelectDay }) => {
  return (
    <div className="max-w-4xl mx-auto p-4 pb-24">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-2">30 Hari Menguasai Psikologi</h2>
        <p className="text-slate-400">Perjalanan mentransformasi mindset trading Anda.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {days.map((module) => (
          <div 
            key={module.day}
            onClick={() => !module.isLocked && onSelectDay(module)}
            className={`
              relative p-6 rounded-xl border transition-all duration-300
              ${module.isLocked 
                ? 'bg-slate-900/50 border-slate-800 opacity-70 cursor-not-allowed' 
                : 'bg-slate-800 border-slate-700 hover:border-trading-accent hover:shadow-lg hover:shadow-trading-accent/10 cursor-pointer group'}
            `}
          >
            <div className="flex justify-between items-start mb-4">
              <span className={`
                text-xs font-bold px-2 py-1 rounded
                ${module.isCompleted ? 'bg-trading-up/20 text-trading-up' : 'bg-slate-700 text-slate-300'}
              `}>
                Hari {module.day}
              </span>
              {module.isCompleted ? (
                <CheckCircle className="w-5 h-5 text-trading-up" />
              ) : module.isLocked ? (
                <Lock className="w-5 h-5 text-slate-600" />
              ) : (
                <PlayCircle className="w-5 h-5 text-trading-accent group-hover:scale-110 transition-transform" />
              )}
            </div>
            
            <h3 className={`font-semibold text-lg mb-2 ${module.isLocked ? 'text-slate-500' : 'text-slate-100'}`}>
              {module.title}
            </h3>
            
            <div className="w-full bg-slate-700 h-1 rounded-full mt-4 overflow-hidden">
              <div 
                className={`h-full bg-trading-up transition-all duration-500`} 
                style={{ width: module.isCompleted ? '100%' : '0%' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseView;