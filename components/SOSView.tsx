import React, { useState, useEffect } from 'react';
import { XCircle, Wind, AlertTriangle } from 'lucide-react';

const SOSView: React.FC = () => {
  const [step, setStep] = useState<'PANIC' | 'BREATHE' | 'REALITY'>('PANIC');
  const [breathText, setBreathText] = useState("Tarik Napas...");
  const [scale, setScale] = useState(1);

  useEffect(() => {
    let interval: any;
    if (step === 'BREATHE') {
      let phase = 0; // 0: Inhale, 1: Hold, 2: Exhale, 3: Hold
      const breatheCycle = () => {
        if (phase === 0) {
          setBreathText("Tarik Napas Dalam... (4s)");
          setScale(1.5);
          phase = 1;
          setTimeout(breatheCycle, 4000);
        } else if (phase === 1) {
          setBreathText("Tahan... (4s)");
          setScale(1.5);
          phase = 2;
          setTimeout(breatheCycle, 4000);
        } else if (phase === 2) {
          setBreathText("Hembuskan Perlahan... (4s)");
          setScale(1);
          phase = 3;
          setTimeout(breatheCycle, 4000);
        } else {
          setBreathText("Rasakan Kekosongan... (4s)");
          setScale(1);
          phase = 0;
          setTimeout(breatheCycle, 4000);
        }
      };
      breatheCycle();
    }
    return () => clearTimeout(interval);
  }, [step]);

  // Fungsi untuk mencatat penggunaan SOS
  const logUsage = () => {
     const history = JSON.parse(localStorage.getItem('mindtrade_sos_history') || '[]');
     history.push(new Date().toISOString());
     localStorage.setItem('mindtrade_sos_history', JSON.stringify(history));
  };

  return (
    <div className="max-w-4xl mx-auto h-[80vh] flex flex-col items-center justify-center p-4 text-center">
      
      {step === 'PANIC' && (
        <div className="animate-pulse space-y-8">
          <AlertTriangle className="w-24 h-24 text-red-500 mx-auto" />
          <h2 className="text-4xl font-bold text-white font-serif">BERHENTI SEKARANG.</h2>
          <p className="text-xl text-slate-300">
            Lepaskan tangan dari mouse. Jauhkan HP.<br/>
            Pasar tidak akan lari. Uangmu yang akan lari jika kau lanjut.
          </p>
          <button 
            onClick={() => setStep('BREATHE')}
            className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-full text-xl font-bold shadow-[0_0_30px_rgba(220,38,38,0.5)] transition-all transform hover:scale-105"
          >
            Saya Siap Menenangkan Diri
          </button>
        </div>
      )}

      {step === 'BREATHE' && (
        <div className="relative">
          <div 
            className="w-64 h-64 rounded-full bg-indigo-500/20 border-4 border-indigo-400 flex items-center justify-center transition-all duration-[4000ms] ease-in-out mx-auto mb-8"
            style={{ transform: `scale(${scale})` }}
          >
            <Wind className="w-16 h-16 text-indigo-300 opacity-50" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-8">{breathText}</h2>
          <button 
             onClick={() => {
               setStep('REALITY');
               logUsage(); // Catat penggunaan saat user berhasil menenangkan diri
             }}
             className="text-slate-500 hover:text-white underline"
          >
            Saya Sudah Tenang
          </button>
        </div>
      )}

      {step === 'REALITY' && (
        <div className="space-y-6 max-w-lg bg-slate-900 p-8 rounded-2xl border border-slate-700">
          <h3 className="text-2xl font-bold text-white font-serif">Cek Realita</h3>
          <ul className="text-left space-y-4 text-slate-300">
            <li className="flex gap-3">
              <XCircle className="w-6 h-6 text-red-500 shrink-0" />
              <span>Apakah Anda ingin *revenge trade* (balas dendam) karena baru saja loss?</span>
            </li>
            <li className="flex gap-3">
              <XCircle className="w-6 h-6 text-red-500 shrink-0" />
              <span>Apakah Anda menaikkan Lot lebih besar dari rencana awal?</span>
            </li>
            <li className="flex gap-3">
              <XCircle className="w-6 h-6 text-red-500 shrink-0" />
              <span>Apakah setup ini ada di Trading Plan, atau hanya "feeling"?</span>
            </li>
          </ul>
          <div className="pt-4 border-t border-slate-700">
             <p className="italic text-slate-400 mb-6">"Lebih baik kehilangan peluang daripada kehilangan modal."</p>
             <button 
                onClick={() => setStep('PANIC')}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-medium"
             >
                Kembali ke Menu Utama
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SOSView;