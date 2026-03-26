import React, { useState, useEffect } from 'react';
import { CheckSquare, Battery, Wifi, Brain, Coffee } from 'lucide-react';

const RITUALS = [
  { id: 1, icon: Battery, text: "Fisik: Apakah saya sudah tidur cukup dan tidak lapar?" },
  { id: 2, icon: Brain, text: "Mental: Apakah saya tenang dan tidak sedang ada masalah pribadi?" },
  { id: 3, icon: Wifi, text: "Teknis: Apakah koneksi internet dan laptop aman?" },
  { id: 4, icon: Coffee, text: "Lingkungan: Apakah meja bersih dan bebas gangguan?" },
  { id: 5, icon: CheckSquare, text: "Rencana: Apakah saya SUDAH punya Trading Plan hari ini?" },
];

const RitualView: React.FC = () => {
  const [checked, setChecked] = useState<number[]>([]);
  const [isReady, setIsReady] = useState(false);

  const toggleCheck = (id: number) => {
    if (checked.includes(id)) {
      setChecked(checked.filter(c => c !== id));
    } else {
      setChecked([...checked, id]);
    }
  };

  useEffect(() => {
    const ready = checked.length === RITUALS.length;
    setIsReady(ready);

    if (ready) {
      // Catat history, tapi cegah spamming (cek jika entri terakhir < 1 menit yang lalu)
      const history = JSON.parse(localStorage.getItem('mindtrade_ritual_history') || '[]');
      const lastEntry = history.length > 0 ? new Date(history[history.length - 1]).getTime() : 0;
      const now = new Date().getTime();

      if (now - lastEntry > 60000) { // Hanya catat jika sudah lebih dari 1 menit dari catatan terakhir
         history.push(new Date().toISOString());
         localStorage.setItem('mindtrade_ritual_history', JSON.stringify(history));
      }
    }
  }, [checked]);

  return (
    <div className="max-w-2xl mx-auto p-4 flex flex-col items-center justify-center min-h-[70vh]">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white mb-2 font-serif">Ritual Kesiapan</h2>
        <p className="text-slate-400">Jangan masuk medan perang tanpa memeriksa senjatamu.</p>
      </div>

      <div className="w-full space-y-4 mb-8">
        {RITUALS.map((ritual) => {
          const Icon = ritual.icon;
          const isChecked = checked.includes(ritual.id);
          return (
            <div 
              key={ritual.id}
              onClick={() => toggleCheck(ritual.id)}
              className={`
                p-4 rounded-xl border flex items-center gap-4 cursor-pointer transition-all duration-300
                ${isChecked 
                  ? 'bg-emerald-900/20 border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.1)]' 
                  : 'bg-slate-800 border-slate-700 hover:bg-slate-750'}
              `}
            >
              <div className={`
                w-6 h-6 rounded border flex items-center justify-center shrink-0 transition-colors
                ${isChecked ? 'bg-emerald-500 border-emerald-500' : 'border-slate-500'}
              `}>
                {isChecked && <CheckSquare className="w-4 h-4 text-white" />}
              </div>
              <Icon className={`w-6 h-6 ${isChecked ? 'text-emerald-400' : 'text-slate-500'}`} />
              <span className={`text-lg ${isChecked ? 'text-emerald-100' : 'text-slate-400'}`}>
                {ritual.text}
              </span>
            </div>
          );
        })}
      </div>

      <div className={`
        transition-all duration-1000 overflow-hidden text-center
        ${isReady ? 'opacity-100 max-h-40 translate-y-0' : 'opacity-0 max-h-0 translate-y-10'}
      `}>
        <div className="p-6 bg-gradient-to-r from-trading-accent to-blue-600 rounded-2xl shadow-2xl shadow-blue-500/30">
          <h3 className="text-2xl font-bold text-white mb-1">ANDA SIAP TRADING</h3>
          <p className="text-blue-100 text-sm">Data kesiapan telah dicatat. Good luck.</p>
        </div>
      </div>
    </div>
  );
};

export default RitualView;