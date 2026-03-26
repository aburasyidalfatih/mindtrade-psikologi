import React, { useState, useEffect } from 'react';
import { AppView, DayModule } from './types';
import { INITIAL_DAYS } from './constants';
import Dashboard from './components/Dashboard';
import CourseView from './components/CourseView';
import LessonView from './components/LessonView';
import TherapistChat from './components/TherapistChat';
import JournalView from './components/JournalView';
import SOSView from './components/SOSView';
import RulesView from './components/RulesView';
import RitualView from './components/RitualView';
import SimulatorView from './components/SimulatorView';
import CapsuleView from './components/CapsuleView';
import LandingPage from './components/LandingPage';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import { 
  LayoutDashboard, BookOpen, MessageSquareMore, BrainCircuit, Menu, X, BookText, 
  AlertTriangle, Shield, CheckSquare, Dices, Hourglass, Home
} from 'lucide-react';

const App: React.FC = () => {
  // Routing State
  const [isMemberArea, setIsMemberArea] = useState(false);

  // App State
  const [view, setView] = useState<AppView>(AppView.DASHBOARD);
  const [days, setDays] = useState<DayModule[]>(INITIAL_DAYS);
  const [selectedDay, setSelectedDay] = useState<DayModule | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // 1. Check Routing based on URL Hash
    const checkRoute = () => {
      const hash = window.location.hash;
      if (hash === '#/member-mindtrade') {
        setIsMemberArea(true);
      } else {
        setIsMemberArea(false);
      }
    };

    checkRoute(); // Initial check
    window.addEventListener('hashchange', checkRoute); // Listener

    // 2. Load User Progress
    const saved = localStorage.getItem('mindtrade_progress');
    if (saved) {
      const savedCompleted = JSON.parse(saved) as number[];
      setDays(prev => prev.map(d => ({
        ...d,
        isCompleted: savedCompleted.includes(d.day),
        isLocked: d.day === 1 ? false : !savedCompleted.includes(d.day - 1)
      })));
    }

    return () => window.removeEventListener('hashchange', checkRoute);
  }, []);

  const enterMemberArea = () => {
    // Update Hash, which triggers the useEffect to set isMemberArea to true
    window.location.hash = '#/member-mindtrade';
  };

  const handleCompleteDay = (dayNumber: number) => {
    const updatedDays = days.map(d => {
      if (d.day === dayNumber) return { ...d, isCompleted: true };
      if (d.day === dayNumber + 1) return { ...d, isLocked: false };
      return d;
    });
    
    setDays(updatedDays);
    const completedIds = updatedDays.filter(d => d.isCompleted).map(d => d.day);
    localStorage.setItem('mindtrade_progress', JSON.stringify(completedIds));
    setView(AppView.COURSE);
    setSelectedDay(null);
  };

  const handleSelectDay = (day: DayModule) => {
    setSelectedDay(day);
    setView(AppView.LESSON);
  };

  const NavItem = ({ targetView, icon: Icon, label, urgent = false }: { targetView: AppView, icon: any, label: string, urgent?: boolean }) => (
    <button
      onClick={() => {
        setView(targetView);
        setSelectedDay(null);
        setMobileMenuOpen(false);
      }}
      className={`
        flex items-center gap-3 px-4 py-3 rounded-xl transition-all w-full text-left
        ${view === targetView || (view === AppView.LESSON && targetView === AppView.COURSE)
          ? 'bg-trading-accent text-white shadow-lg shadow-blue-500/20' 
          : urgent 
            ? 'text-red-400 hover:bg-red-900/20 hover:text-red-300' 
            : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}
      `}
    >
      <Icon className={`w-5 h-5 shrink-0 ${urgent ? 'text-red-500' : ''}`} />
      <span className="font-medium">{label}</span>
    </button>
  );

  const MobileNavItem = ({ targetView, icon: Icon, label, isActive }: { targetView?: AppView, icon: any, label: string, isActive: boolean }) => (
    <button
      onClick={() => {
        if (targetView) {
          setView(targetView);
          setSelectedDay(null);
          setMobileMenuOpen(false);
        } else {
          setMobileMenuOpen(!mobileMenuOpen);
        }
      }}
      className={`flex flex-col items-center justify-center w-full py-1 transition-colors duration-200 ${isActive ? 'text-trading-accent' : 'text-slate-500 hover:text-slate-300'}`}
    >
      <div className={`p-1 rounded-full ${isActive ? 'bg-trading-accent/10' : ''} transition-all`}>
        <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
      </div>
      <span className="text-[10px] font-medium mt-1">{label}</span>
    </button>
  );

  // --- RENDER LOGIC ---

  if (!isMemberArea) {
    return <LandingPage onEnter={enterMemberArea} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col md:flex-row font-sans">
      
      {/* PWA Install Prompt (Only visible if browser supports it and user hasn't installed) */}
      <PWAInstallPrompt />

      {/* Sidebar Navigation (Desktop Fixed / Mobile Slide-over) */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 border-r border-slate-800 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:h-screen flex flex-col overflow-y-auto shadow-2xl md:shadow-none
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.hash = ''}>
              <BrainCircuit className="w-8 h-8 text-trading-accent" />
              <span className="font-bold text-xl text-white">MindTrade</span>
            </div>
            {/* Close button only visible on mobile inside drawer */}
            <button onClick={() => setMobileMenuOpen(false)} className="md:hidden p-2 text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="space-y-6">
            <nav className="space-y-1">
              <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Utama</p>
              <NavItem targetView={AppView.DASHBOARD} icon={LayoutDashboard} label="Dashboard" />
              <NavItem targetView={AppView.COURSE} icon={BookOpen} label="Kurikulum" />
              <NavItem targetView={AppView.JOURNAL} icon={BookText} label="Jurnal" />
              <NavItem targetView={AppView.THERAPIST} icon={MessageSquareMore} label="Dr. Candle" />
            </nav>

            <nav className="space-y-1">
              <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Toolkit Jaga Kewarasan</p>
              <NavItem targetView={AppView.SOS} icon={AlertTriangle} label="SOS Panic Button" urgent />
              <NavItem targetView={AppView.RITUAL} icon={CheckSquare} label="Ritual Pre-Trade" />
              <NavItem targetView={AppView.RULES} icon={Shield} label="Iron Rules" />
              <NavItem targetView={AppView.SIMULATOR} icon={Dices} label="Simulator Koin" />
              <NavItem targetView={AppView.CAPSULE} icon={Hourglass} label="Kapsul Waktu" />
            </nav>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-slate-950 relative h-screen">
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
           <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl"></div>
           <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 py-6 md:py-8 px-4 md:px-8 pb-28 md:pb-8">
          {view === AppView.DASHBOARD && <Dashboard days={days} />}
          {view === AppView.COURSE && <CourseView days={days} onSelectDay={handleSelectDay} />}
          {view === AppView.JOURNAL && <JournalView />}
          {view === AppView.LESSON && selectedDay && (
            <LessonView 
              dayModule={selectedDay} 
              onBack={() => { setView(AppView.COURSE); setSelectedDay(null); }}
              onComplete={handleCompleteDay}
            />
          )}
          {view === AppView.THERAPIST && <TherapistChat />}
          
          {/* Toolkit Views */}
          {view === AppView.SOS && <SOSView />}
          {view === AppView.RULES && <RulesView />}
          {view === AppView.RITUAL && <RitualView />}
          {view === AppView.SIMULATOR && <SimulatorView />}
          {view === AppView.CAPSULE && <CapsuleView />}
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar - Professional Style */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-lg border-t border-slate-800 z-40 pb-safe">
        <div className="flex justify-around items-center h-16 px-2">
          <MobileNavItem 
            targetView={AppView.DASHBOARD} 
            icon={Home} 
            label="Home" 
            isActive={view === AppView.DASHBOARD} 
          />
          <MobileNavItem 
            targetView={AppView.COURSE} 
            icon={BookOpen} 
            label="Belajar" 
            isActive={view === AppView.COURSE || view === AppView.LESSON} 
          />
          <MobileNavItem 
            targetView={AppView.JOURNAL} 
            icon={BookText} 
            label="Jurnal" 
            isActive={view === AppView.JOURNAL} 
          />
          <MobileNavItem 
            targetView={AppView.THERAPIST} 
            icon={MessageSquareMore} 
            label="Curhat" 
            isActive={view === AppView.THERAPIST} 
          />
          <MobileNavItem 
            icon={Menu} 
            label="Alat" 
            isActive={mobileMenuOpen} 
          />
        </div>
      </div>

      {/* Mobile Overlay for Sidebar */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default App;