import React, { useState, useEffect } from 'react';
import { IronRule } from '../types';
import { Shield, Plus, Trash2, ScrollText } from 'lucide-react';

const RulesView: React.FC = () => {
  const [rules, setRules] = useState<IronRule[]>([]);
  const [newRule, setNewRule] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem('mindtrade_rules');
    if (saved) setRules(JSON.parse(saved));
  }, []);

  const addRule = () => {
    if (!newRule.trim()) return;
    const rule: IronRule = {
      id: Date.now().toString(),
      text: newRule,
      createdAt: new Date().toLocaleDateString()
    };
    const updated = [...rules, rule];
    setRules(updated);
    localStorage.setItem('mindtrade_rules', JSON.stringify(updated));
    setNewRule("");
  };

  const removeRule = (id: string) => {
    const updated = rules.filter(r => r.id !== id);
    setRules(updated);
    localStorage.setItem('mindtrade_rules', JSON.stringify(updated));
  };

  return (
    <div className="max-w-3xl mx-auto p-4 pb-32">
      <div className="text-center mb-8">
        <Shield className="w-16 h-16 text-trading-gold mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-white font-serif">Konstitusi Trader</h2>
        <p className="text-slate-400 mt-2">
          Ini adalah hukum besi Anda. Melanggarnya adalah pengkhianatan terhadap diri sendiri.
        </p>
      </div>

      {/* Input */}
      <div className="flex gap-2 mb-8">
        <input 
          type="text" 
          value={newRule}
          onChange={(e) => setNewRule(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addRule()}
          placeholder="Cth: Maksimal rugi per hari $50 (Stop Trading)"
          className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 text-white focus:border-trading-gold focus:outline-none"
        />
        <button 
          onClick={addRule}
          className="bg-trading-gold text-slate-900 font-bold px-6 py-3 rounded-xl hover:bg-yellow-500"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Rules List */}
      <div className="space-y-4 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-slate-900/50 p-6 rounded-2xl border border-slate-700 min-h-[400px] relative">
         {/* Decoration */}
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-trading-gold/50 rounded-b-lg"></div>

         {rules.length === 0 && (
           <div className="text-center text-slate-600 mt-20 flex flex-col items-center">
             <ScrollText className="w-12 h-12 mb-2 opacity-50" />
             <p>Belum ada hukum yang ditetapkan.</p>
           </div>
         )}

         {rules.map((rule, index) => (
           <div key={rule.id} className="flex items-center gap-4 group">
             <span className="font-serif text-4xl text-slate-700 font-bold w-12 text-right">#{index + 1}</span>
             <div className="flex-1 p-4 bg-slate-800 border-l-4 border-trading-gold rounded-r-lg shadow-sm">
               <p className="text-xl text-slate-200 font-serif">{rule.text}</p>
             </div>
             <button 
                onClick={() => removeRule(rule.id)}
                className="p-2 text-slate-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
             >
               <Trash2 className="w-5 h-5" />
             </button>
           </div>
         ))}
      </div>
      
      <div className="mt-8 text-center">
         <p className="font-handwriting text-2xl text-slate-500 italic font-serif">"Signed by, The Future Profitable Trader"</p>
      </div>
    </div>
  );
};

export default RulesView;