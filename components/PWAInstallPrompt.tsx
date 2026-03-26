import React, { useState, useEffect } from 'react';
import { Download, X, Smartphone } from 'lucide-react';

const PWAInstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      // Mencegah Chrome 67 dan sebelumnya memunculkan prompt otomatis
      e.preventDefault();
      // Simpan event untuk dipicu nanti
      setDeferredPrompt(e);
      // Tampilkan UI promosi instalasi
      setIsVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    // Tampilkan prompt asli browser
    deferredPrompt.prompt();

    // Tunggu respon user
    const { outcome } = await deferredPrompt.userChoice;
    
    // Kita tidak butuh prompt lagi
    setDeferredPrompt(null);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 md:bottom-4 left-4 right-4 md:left-auto md:right-4 z-[60] animate-fade-in-up">
      <div className="bg-slate-800 border border-trading-gold/50 rounded-xl p-4 shadow-2xl flex items-center justify-between gap-4 max-w-md mx-auto relative overflow-hidden">
        {/* Shine effect */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
        
        <div className="flex items-center gap-3 relative z-10">
          <div className="p-3 bg-trading-gold/20 rounded-lg">
            <Smartphone className="w-6 h-6 text-trading-gold" />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm">Install App MindTrade</h4>
            <p className="text-xs text-slate-400">Akses lebih cepat & tanpa browser.</p>
          </div>
        </div>

        <div className="flex items-center gap-2 relative z-10">
          <button 
            onClick={handleInstallClick}
            className="bg-trading-gold hover:bg-yellow-500 text-slate-900 px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors"
          >
            <Download className="w-4 h-4" /> Install
          </button>
          <button 
            onClick={() => setIsVisible(false)}
            className="p-2 text-slate-500 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PWAInstallPrompt;