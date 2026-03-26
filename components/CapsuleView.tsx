import React, { useState, useEffect } from 'react';
import { TimeCapsule } from '../types';
import { Hourglass, Lock, Unlock, Send } from 'lucide-react';

const CapsuleView: React.FC = () => {
  const [capsules, setCapsules] = useState<TimeCapsule[]>([]);
  const [message, setMessage] = useState("");
  const [context, setContext] = useState<'Profit' | 'Loss'>('Profit');
  const [duration, setDuration] = useState(1); // Days

  useEffect(() => {
    const saved = localStorage.getItem('mindtrade_capsules');
    if (saved) {
      const parsed: TimeCapsule[] = JSON.parse(saved);
      // Check unlock status
      const updated = parsed.map(c => ({
        ...c,
        isLocked: new Date(c.unlockDate) > new Date()
      }));
      setCapsules(updated);
    }
  }, []);

  const createCapsule = () => {
    if (!message.trim()) return;
    
    const unlockDate = new Date();
    unlockDate.setDate(unlockDate.getDate() + duration);

    const newCapsule: TimeCapsule = {
      id: Date.now().toString(),
      message,
      createdDate: new Date().toLocaleDateString(),
      unlockDate: unlockDate.toISOString(),
      isLocked: true,
      context
    };

    const updated = [newCapsule, ...capsules];
    setCapsules(updated);
    localStorage.setItem('mindtrade_capsules', JSON.stringify(updated));
    setMessage("");
  };

  return (
    <div className="max-w-3xl mx-auto p-4 pb-32">
      <div className="text-center mb-10">
        <Hourglass className="w-12 h-12 text-teal-400 mx-auto mb-4 animate-pulse" />
        <h2 className="text-3xl font-bold text-white font-serif">Kapsul Waktu</h2>
        <p className="text-slate-400">
          Kirim pesan ke dirimu di masa depan. Ingatkan dia agar tidak sombong saat profit, atau beri semangat saat loss.
        </p>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-10">
         <div className="flex gap-4 mb-4">
           <button 
             onClick={() => setContext('Profit')}
             className={`flex-1 py-2 rounded-lg font-bold transition-all ${context === 'Profit' ? 'bg-trading-up text-slate-900' : 'bg-slate-700 text-slate-400'}`}
           >
             Saat Profit Besar 🤑
           </button>
           <button 
             onClick={() => setContext('Loss')}
             className={`flex-1 py-2 rounded-lg font-bold transition-all ${context === 'Loss' ? 'bg-trading-down text-white' : 'bg-slate-700 text-slate-400'}`}
           >
             Saat Loss Besar 😭
           </button>
         </div>

         <textarea 
           value={message}
           onChange={(e) => setMessage(e.target.value)}
           className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white focus:outline-none focus:border-teal-500 h-32 mb-4"
           placeholder={context === 'Profit' ? "Tulis: 'Jangan sombong, ini cuma keberuntungan. Tetap pakai Stop Loss besok!'" : "Tulis: 'Jangan menyerah. Uang bisa dicari lagi. Istirahat dulu.'"}
         />

         <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
               <span>Buka dalam:</span>
               <select 
                 value={duration} 
                 onChange={(e) => setDuration(Number(e.target.value))}
                 className="bg-slate-900 border border-slate-700 rounded p-1 text-white"
               >
                 <option value={1}>1 Hari</option>
                 <option value={3}>3 Hari</option>
                 <option value={7}>1 Minggu</option>
                 <option value={30}>1 Bulan</option>
               </select>
            </div>
            <button 
              onClick={createCapsule}
              className="bg-teal-500 hover:bg-teal-600 text-slate-900 font-bold px-6 py-2 rounded-xl flex items-center gap-2"
            >
              <Lock className="w-4 h-4" /> Kunci Pesan
            </button>
         </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
         {capsules.map(c => (
           <div key={c.id} className={`p-6 rounded-xl border relative overflow-hidden ${c.isLocked ? 'bg-slate-900 border-slate-800' : 'bg-slate-800 border-teal-500/50'}`}>
              <div className="flex justify-between items-start mb-4">
                 <span className={`text-xs font-bold px-2 py-1 rounded ${c.context === 'Profit' ? 'bg-trading-up/20 text-trading-up' : 'bg-trading-down/20 text-trading-down'}`}>
                   Pesan {c.context}
                 </span>
                 {c.isLocked ? <Lock className="w-5 h-5 text-slate-600" /> : <Unlock className="w-5 h-5 text-teal-400" />}
              </div>
              
              {c.isLocked ? (
                <div className="text-center py-4">
                  <p className="text-slate-500 text-sm font-serif italic">"Terkunci sampai..."</p>
                  <p className="text-slate-300 font-mono mt-1">{new Date(c.unlockDate).toLocaleDateString()}</p>
                </div>
              ) : (
                <p className="text-white font-serif italic text-lg leading-relaxed">"{c.message}"</p>
              )}
           </div>
         ))}
      </div>
    </div>
  );
};

export default CapsuleView;