import React, { useState, useEffect } from 'react';
import { JournalEntry } from '../types';
import { analyzeJournalEntries } from '../services/geminiService';
import { Plus, BrainCircuit, Trash2, TrendingUp, TrendingDown, Minus, Activity, Save, Loader2 } from 'lucide-react';

const MOODS = ['Tenang', 'Cemas', 'Marah', 'Serakah', 'Takut', 'Percaya Diri', 'Bosan'] as const;
const RESULTS = ['Big Win', 'Small Win', 'Breakeven', 'Small Loss', 'Big Loss', 'No Trade'] as const;

const JournalView: React.FC = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  // Form State
  const [mood, setMood] = useState<typeof MOODS[number]>('Tenang');
  const [result, setResult] = useState<typeof RESULTS[number]>('No Trade');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('mindtrade_journal');
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  const saveEntry = () => {
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
      mood,
      tradeResult: result,
      notes
    };
    
    const updated = [newEntry, ...entries];
    setEntries(updated);
    localStorage.setItem('mindtrade_journal', JSON.stringify(updated));
    setShowForm(false);
    setNotes('');
    setAnalysis(null); // Reset analysis on new data
  };

  const deleteEntry = (id: string) => {
    const updated = entries.filter(e => e.id !== id);
    setEntries(updated);
    localStorage.setItem('mindtrade_journal', JSON.stringify(updated));
  };

  const runAnalysis = async () => {
    if (entries.length < 3) {
      setAnalysis("Catat minimal 3 jurnal agar saya bisa melihat pola jiwa Anda.");
      return;
    }
    setAnalyzing(true);
    const result = await analyzeJournalEntries(entries);
    setAnalysis(result);
    setAnalyzing(false);
  };

  const getResultColor = (res: string) => {
    if (res.includes('Win')) return 'text-trading-up border-trading-up/30 bg-trading-up/10';
    if (res.includes('Loss')) return 'text-trading-down border-trading-down/30 bg-trading-down/10';
    return 'text-slate-400 border-slate-700 bg-slate-800';
  };

  return (
    <div className="max-w-4xl mx-auto p-4 pb-32">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2 font-serif">Jurnal Jiwa</h2>
          <p className="text-slate-400">Rekam jejak emosi dan hasil. Kenali musuh dalam selimut.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-trading-accent hover:bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-blue-500/20"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden md:inline">Catat Hari Ini</span>
        </button>
      </div>

      {/* Analysis Section */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-slate-900 to-indigo-950/30 border border-indigo-500/30 rounded-2xl p-6 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
           <div className="relative z-10">
             <div className="flex items-center gap-3 mb-4">
               <BrainCircuit className="w-6 h-6 text-indigo-400" />
               <h3 className="text-lg font-bold text-indigo-100">Diagnosis Dr. Candle</h3>
             </div>
             
             {analysis ? (
               <div className="prose prose-invert">
                 <p className="text-slate-300 italic whitespace-pre-line border-l-2 border-indigo-500 pl-4">{analysis}</p>
               </div>
             ) : (
               <p className="text-slate-500 text-sm">Belum ada analisis terbaru. Klik tombol di bawah untuk mencari pola tersembunyi.</p>
             )}

             <button 
               onClick={runAnalysis} 
               disabled={analyzing}
               className="mt-4 text-sm font-medium text-indigo-400 hover:text-white flex items-center gap-2 transition-colors"
             >
               {analyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Activity className="w-4 h-4" />}
               {analyzing ? "Sedang Mendiagnosis..." : "Analisis Pola Saya"}
             </button>
           </div>
        </div>
      </div>

      {/* Entry Form */}
      {showForm && (
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-8 fade-in-up">
           <h3 className="font-bold text-white mb-4">Catatan Baru</h3>
           
           <div className="grid md:grid-cols-2 gap-6 mb-4">
             <div>
               <label className="block text-xs text-slate-400 uppercase tracking-wider mb-2">Dominan Mood</label>
               <div className="flex flex-wrap gap-2">
                 {MOODS.map(m => (
                   <button
                     key={m}
                     onClick={() => setMood(m)}
                     className={`px-3 py-1 rounded-full text-sm border transition-all ${mood === m ? 'bg-white text-slate-900 border-white font-bold' : 'bg-transparent text-slate-400 border-slate-700 hover:border-slate-500'}`}
                   >
                     {m}
                   </button>
                 ))}
               </div>
             </div>
             <div>
               <label className="block text-xs text-slate-400 uppercase tracking-wider mb-2">Hasil Trading</label>
               <div className="grid grid-cols-3 gap-2">
                 {RESULTS.map(r => (
                   <button
                     key={r}
                     onClick={() => setResult(r)}
                     className={`px-2 py-1 rounded-lg text-xs border transition-all truncate ${result === r ? 'bg-slate-700 border-trading-accent text-white shadow-[0_0_10px_rgba(59,130,246,0.3)]' : 'bg-transparent text-slate-500 border-slate-700'}`}
                   >
                     {r}
                   </button>
                 ))}
               </div>
             </div>
           </div>

           <div className="mb-4">
             <label className="block text-xs text-slate-400 uppercase tracking-wider mb-2">Refleksi / Kejadian Penting</label>
             <textarea 
               value={notes}
               onChange={(e) => setNotes(e.target.value)}
               className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-slate-200 focus:border-trading-accent focus:outline-none h-24 text-sm"
               placeholder="Contoh: Saya entry karena balas dendam setelah loss pagi..."
             />
           </div>

           <div className="flex justify-end gap-3">
             <button onClick={() => setShowForm(false)} className="px-4 py-2 text-slate-400 hover:text-white">Batal</button>
             <button onClick={saveEntry} className="px-6 py-2 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-200 flex items-center gap-2">
               <Save className="w-4 h-4" /> Simpan
             </button>
           </div>
        </div>
      )}

      {/* List Entries */}
      <div className="space-y-4">
        {entries.length === 0 && (
          <div className="text-center py-12 text-slate-600">
            <p>Jurnal masih kosong.</p>
            <p className="text-sm mt-2">"Apa yang tidak diukur, tidak bisa diperbaiki."</p>
          </div>
        )}

        {entries.map((entry) => (
          <div key={entry.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors group relative">
             <div className="flex justify-between items-start mb-3">
               <div>
                 <span className="text-xs font-mono text-slate-500 block mb-1">{entry.date}</span>
                 <div className="flex items-center gap-3">
                    <span className="font-bold text-white text-lg font-serif">{entry.mood}</span>
                    <span className={`text-xs px-2 py-0.5 rounded border ${getResultColor(entry.tradeResult)}`}>
                      {entry.tradeResult}
                    </span>
                 </div>
               </div>
               <button onClick={() => deleteEntry(entry.id)} className="text-slate-700 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                 <Trash2 className="w-4 h-4" />
               </button>
             </div>
             <p className="text-slate-400 text-sm leading-relaxed">{entry.notes}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JournalView;