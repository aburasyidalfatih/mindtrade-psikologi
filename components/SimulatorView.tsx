import React, { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { RefreshCw, Dices } from 'lucide-react';

const SimulatorView: React.FC = () => {
  const [data, setData] = useState<{trade: number, equity: number}[]>([]);
  const [winRate, setWinRate] = useState(50);
  const [simulating, setSimulating] = useState(false);

  const runSimulation = () => {
    setSimulating(true);
    
    // Log statistik simulasi
    const count = parseInt(localStorage.getItem('mindtrade_sim_count') || '0');
    localStorage.setItem('mindtrade_sim_count', (count + 1).toString());

    const newData = [{ trade: 0, equity: 1000 }];
    let currentEquity = 1000;
    const riskPerTrade = 20; // Risk $20
    const rewardPerTrade = 40; // Reward $40 (1:2 RR)

    // Simulate 50 trades
    for (let i = 1; i <= 50; i++) {
      const isWin = Math.random() * 100 < winRate;
      if (isWin) {
        currentEquity += rewardPerTrade;
      } else {
        currentEquity -= riskPerTrade;
      }
      newData.push({ trade: i, equity: currentEquity });
    }

    setData(newData);
    setSimulating(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 pb-32">
      <div className="text-center mb-8">
        <Dices className="w-12 h-12 text-purple-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-white mb-2">Simulator Realita</h2>
        <p className="text-slate-400 max-w-lg mx-auto">
          Lihatlah bahwa dengan strategi yang bagus sekalipun, losing streak (grafik turun) adalah hal yang <strong>pasti</strong> terjadi secara matematika. Jangan baper.
        </p>
      </div>

      <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 mb-8">
         <div className="flex justify-center items-center gap-6 mb-6">
            <div className="text-center">
              <label className="block text-xs text-slate-500 uppercase mb-1">Win Rate Strategi</label>
              <div className="flex items-center gap-4">
                <input 
                  type="range" min="30" max="80" value={winRate} 
                  onChange={(e) => setWinRate(Number(e.target.value))}
                  className="w-32 accent-purple-500"
                />
                <span className="font-bold text-purple-400 text-xl">{winRate}%</span>
              </div>
            </div>
            
            <button 
              onClick={runSimulation}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-purple-500/20"
            >
              <RefreshCw className={`w-5 h-5 ${simulating ? 'animate-spin' : ''}`} />
              Simulasi 50 Trade
            </button>
         </div>

         {data.length > 0 ? (
           <div className="h-[300px] w-full">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={data}>
                 <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                 <XAxis dataKey="trade" stroke="#64748b" />
                 <YAxis domain={['auto', 'auto']} stroke="#64748b" />
                 <Tooltip 
                   contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }}
                 />
                 <Line 
                    type="monotone" 
                    dataKey="equity" 
                    stroke="#a855f7" 
                    strokeWidth={3} 
                    dot={false}
                    animationDuration={1500} 
                 />
               </LineChart>
             </ResponsiveContainer>
             <p className="text-center text-xs text-slate-500 mt-4">
               Simulasi: Risk $20 vs Reward $40 (1:2 Risk/Reward Ratio)
             </p>
           </div>
         ) : (
           <div className="h-[300px] flex items-center justify-center text-slate-600 border-2 border-dashed border-slate-700 rounded-xl">
             <p>Klik tombol Simulasi untuk melihat masa depan alternatif.</p>
           </div>
         )}
      </div>
    </div>
  );
};

export default SimulatorView;