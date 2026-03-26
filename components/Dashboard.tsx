import React, { useEffect, useState } from 'react';
import { DayModule } from '../types';
import { Trophy, Flame, Target, BarChart2, Shield, AlertTriangle, CheckSquare, Dices, Hourglass } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

interface DashboardProps {
  days: DayModule[];
}

const Dashboard: React.FC<DashboardProps> = ({ days }) => {
  const [utilityStats, setUtilityStats] = useState({
    rulesCount: 0,
    sosUsage: 0,
    ritualCount: 0,
    simCount: 0,
    capsuleCount: 0
  });

  useEffect(() => {
    // Load statistics from localStorage
    const rules = JSON.parse(localStorage.getItem('mindtrade_rules') || '[]');
    const sosHistory = JSON.parse(localStorage.getItem('mindtrade_sos_history') || '[]');
    const ritualHistory = JSON.parse(localStorage.getItem('mindtrade_ritual_history') || '[]');
    const simCount = parseInt(localStorage.getItem('mindtrade_sim_count') || '0');
    const capsules = JSON.parse(localStorage.getItem('mindtrade_capsules') || '[]');

    setUtilityStats({
      rulesCount: rules.length,
      sosUsage: sosHistory.length,
      ritualCount: ritualHistory.length,
      simCount: simCount,
      capsuleCount: capsules.length
    });
  }, []);

  const completedCount = days.filter(d => d.isCompleted).length;
  const progress = Math.round((completedCount / days.length) * 100);
  
  let streak = 0;
  for (let i = 0; i < days.length; i++) {
    if (days[i].isCompleted) streak++;
    else break;
  }

  const pieData = [
    { name: 'Selesai', value: completedCount },
    { name: 'Belum', value: days.length - completedCount },
  ];
  const PIE_COLORS = ['#10b981', '#334155'];

  const barData = [
    { name: 'Rules', value: utilityStats.rulesCount, fill: '#fbbf24' },
    { name: 'Ritual', value: utilityStats.ritualCount, fill: '#34d399' },
    { name: 'SOS', value: utilityStats.sosUsage, fill: '#ef4444' },
    { name: 'Simulasi', value: utilityStats.simCount, fill: '#a855f7' },
    { name: 'Kapsul', value: utilityStats.capsuleCount, fill: '#2dd4bf' },
  ];

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-8 pb-32">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-900 to-slate-900 p-8 rounded-3xl border border-indigo-500/30 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold text-white mb-2">Selamat Datang, Trader.</h1>
          <p className="text-indigo-200">Disiplin adalah jembatan antara tujuan dan pencapaian.</p>
        </div>
        <div className="absolute right-0 top-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
      </div>

      {/* Main Course Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-500/20 rounded-lg">
              <Trophy className="w-5 h-5 text-emerald-500" />
            </div>
            <span className="text-slate-400 text-sm">Progress</span>
          </div>
          <p className="text-2xl font-bold text-white">{progress}%</p>
        </div>

        <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-orange-500/20 rounded-lg">
              <Flame className="w-5 h-5 text-orange-500" />
            </div>
            <span className="text-slate-400 text-sm">Streak</span>
          </div>
          <p className="text-2xl font-bold text-white">{streak} Hari</p>
        </div>

        <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Target className="w-5 h-5 text-blue-500" />
            </div>
            <span className="text-slate-400 text-sm">Target</span>
          </div>
          <p className="text-2xl font-bold text-white">Stoic</p>
        </div>
        
        <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
           <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <BarChart2 className="w-5 h-5 text-purple-500" />
            </div>
            <span className="text-slate-400 text-sm">Level</span>
          </div>
          <p className="text-2xl font-bold text-white">
             {completedCount < 5 ? 'Novice' : completedCount < 15 ? 'Apprentice' : 'Master'}
          </p>
        </div>
      </div>

      {/* Utility Stats Section */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
           <Shield className="w-5 h-5 text-trading-gold" />
           Statistik Mental Gym
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
           <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex flex-col items-center">
              <Shield className="w-6 h-6 text-yellow-400 mb-2" />
              <span className="text-2xl font-bold text-white">{utilityStats.rulesCount}</span>
              <span className="text-xs text-slate-500">Aturan Besi</span>
           </div>
           <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex flex-col items-center">
              <CheckSquare className="w-6 h-6 text-emerald-400 mb-2" />
              <span className="text-2xl font-bold text-white">{utilityStats.ritualCount}</span>
              <span className="text-xs text-slate-500">Ritual Selesai</span>
           </div>
           <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex flex-col items-center">
              <AlertTriangle className="w-6 h-6 text-red-400 mb-2" />
              <span className="text-2xl font-bold text-white">{utilityStats.sosUsage}</span>
              <span className="text-xs text-slate-500">SOS Dipanggil</span>
           </div>
           <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex flex-col items-center">
              <Dices className="w-6 h-6 text-purple-400 mb-2" />
              <span className="text-2xl font-bold text-white">{utilityStats.simCount}</span>
              <span className="text-xs text-slate-500">Simulasi Realita</span>
           </div>
           <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex flex-col items-center">
              <Hourglass className="w-6 h-6 text-teal-400 mb-2" />
              <span className="text-2xl font-bold text-white">{utilityStats.capsuleCount}</span>
              <span className="text-xs text-slate-500">Pesan Masa Depan</span>
           </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Course Progress Pie */}
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Penyelesaian Materi</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity Bar Chart */}
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Aktivitas Tools</h3>
          <div className="h-64 w-full">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                   <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                   <XAxis dataKey="name" stroke="#64748b" tick={{fontSize: 12}} />
                   <YAxis stroke="#64748b" allowDecimals={false} />
                   <Tooltip 
                      cursor={{fill: '#334155', opacity: 0.2}}
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }}
                   />
                   <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {barData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                   </Bar>
                </BarChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex flex-col justify-center items-center text-center mt-6">
            <h3 className="text-lg font-semibold text-white mb-2">Quote Hari Ini</h3>
            <p className="italic text-slate-400">
            "The goal of a successful trader is to make the best trades. Money is secondary."
            </p>
            <span className="text-sm text-slate-500 mt-2">— Alexander Elder</span>
      </div>
    </div>
  );
};

export default Dashboard;