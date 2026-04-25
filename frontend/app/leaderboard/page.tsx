// 'use client';

// import { useEffect, useState } from 'react';
// import { apiClient } from '@/lib/api';
// import { Trophy, Star, Award, TrendingUp, Users, Zap } from 'lucide-react';

// const BADGE_ICONS: Record<string, string> = {
//   'Helper 🌱': '🌱',
//   'Hero ⭐': '⭐',
//   'Legend 🏆': '🏆',
//   'Champion 🎖️': '🎖️',
// };

// const RANK_STYLES = [
//   'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white',
//   'bg-gradient-to-r from-gray-300 to-gray-400 text-gray-800',
//   'bg-gradient-to-r from-orange-400 to-orange-500 text-white',
// ];

// const RANK_ICONS = ['🥇', '🥈', '🥉'];

// export default function LeaderboardPage() {
//   const [volunteers, setVolunteers] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [stats, setStats] = useState({ total: 0, totalXP: 0, avgXP: 0 });

//   useEffect(() => {
//     apiClient.getLeaderboard(50).then(r => {
//       const data = r.data || [];
//       setVolunteers(data);
//       const totalXP = data.reduce((s: number, v: any) => s + (v.xp_points || 0), 0);
//       setStats({ total: data.length, totalXP, avgXP: Math.round(totalXP / Math.max(1, data.length)) });
//     }).catch(() => setVolunteers([])).finally(() => setLoading(false));
//   }, []);

//   const getXPBarWidth = (xp: number) => {
//     const max = volunteers[0]?.xp_points || 1;
//     return Math.max(5, (xp / max) * 100);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Hero */}
//       <div className="bg-gradient-to-br from-yellow-500 via-orange-500 to-red-500 text-white">
//         <div className="max-w-5xl mx-auto px-4 py-12 text-center">
//           <Trophy size={48} className="mx-auto mb-4 drop-shadow-lg" />
//           <h1 className="text-4xl font-bold mb-2">🏆 Volunteer Leaderboard</h1>
//           <p className="text-orange-100 text-lg">Top volunteers making the biggest impact in their communities</p>

//           {/* Global Stats */}
//           <div className="mt-8 grid grid-cols-3 gap-4 max-w-md mx-auto">
//             {[
//               { label: 'Volunteers', value: stats.total, icon: '👥' },
//               { label: 'Total XP', value: stats.totalXP.toLocaleString(), icon: '⚡' },
//               { label: 'Avg XP', value: stats.avgXP, icon: '📊' },
//             ].map(s => (
//               <div key={s.label} className="bg-white/20 backdrop-blur rounded-xl p-4">
//                 <p className="text-2xl font-bold">{s.icon} {s.value}</p>
//                 <p className="text-orange-100 text-sm">{s.label}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="max-w-4xl mx-auto px-4 py-10">
//         {/* Top 3 Podium */}
//         {!loading && volunteers.length >= 3 && (
//           <div className="mb-10">
//             <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">🏅 Top Champions</h2>
//             <div className="flex items-end justify-center gap-4">
//               {/* 2nd place */}
//               <div className="flex flex-col items-center flex-1 max-w-[150px]">
//                 <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-2xl mb-2 border-4 border-gray-400 shadow">
//                   🥈
//                 </div>
//                 <div className="bg-gray-200 rounded-t-xl p-4 w-full text-center" style={{ height: '100px' }}>
//                   <p className="font-bold text-gray-800 text-sm truncate">{volunteers[1]?.name || 'Volunteer'}</p>
//                   <p className="text-gray-600 font-bold">{volunteers[1]?.xp_points || 0} XP</p>
//                 </div>
//               </div>

//               {/* 1st place */}
//               <div className="flex flex-col items-center flex-1 max-w-[170px]">
//                 <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center text-3xl mb-2 border-4 border-yellow-500 shadow-lg">
//                   🥇
//                 </div>
//                 <div className="bg-yellow-400 rounded-t-xl p-4 w-full text-center" style={{ height: '130px' }}>
//                   <p className="font-bold text-yellow-900 truncate">{volunteers[0]?.name || 'Volunteer'}</p>
//                   <p className="text-yellow-800 font-bold text-lg">{volunteers[0]?.xp_points || 0} XP</p>
//                   <div className="flex flex-wrap justify-center gap-1 mt-1">
//                     {(volunteers[0]?.badges || []).map((b: string, i: number) => (
//                       <span key={i} className="text-sm">{BADGE_ICONS[b] || '🏅'}</span>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* 3rd place */}
//               <div className="flex flex-col items-center flex-1 max-w-[150px]">
//                 <div className="w-16 h-16 bg-orange-300 rounded-full flex items-center justify-center text-2xl mb-2 border-4 border-orange-500 shadow">
//                   🥉
//                 </div>
//                 <div className="bg-orange-200 rounded-t-xl p-4 w-full text-center" style={{ height: '80px' }}>
//                   <p className="font-bold text-orange-900 text-sm truncate">{volunteers[2]?.name || 'Volunteer'}</p>
//                   <p className="text-orange-800 font-bold">{volunteers[2]?.xp_points || 0} XP</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Full Leaderboard */}
//         <div className="card">
//           <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
//             <TrendingUp size={20} className="text-blue-600" />
//             Full Rankings
//           </h2>

//           {loading ? (
//             <div className="text-center py-12">
//               <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500 mx-auto mb-4" />
//               <p className="text-gray-500">Loading rankings...</p>
//             </div>
//           ) : volunteers.length === 0 ? (
//             <div className="text-center py-12">
//               <Users size={48} className="mx-auto text-gray-300 mb-4" />
//               <p className="text-gray-500 text-lg">No volunteers registered yet.</p>
//               <a href="/volunteers" className="mt-4 inline-block btn-primary text-sm">
//                 Register as Volunteer
//               </a>
//             </div>
//           ) : (
//             <div className="space-y-3">
//               {volunteers.map((vol, i) => (
//                 <div
//                   key={vol.id || i}
//                   className={`flex items-center gap-4 p-4 rounded-xl border-2 transition hover:shadow-md ${
//                     i === 0 ? 'border-yellow-300 bg-yellow-50' :
//                     i === 1 ? 'border-gray-300 bg-gray-50' :
//                     i === 2 ? 'border-orange-300 bg-orange-50' :
//                     'border-gray-100 bg-white'
//                   }`}
//                 >
//                   {/* Rank */}
//                   <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0 ${
//                     i < 3 ? RANK_STYLES[i] : 'bg-gray-100 text-gray-600'
//                   }`}>
//                     {i < 3 ? RANK_ICONS[i] : i + 1}
//                   </div>

//                   {/* Avatar */}
//                   <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
//                     {(vol.name || 'V')[0].toUpperCase()}
//                   </div>

//                   {/* Info */}
//                   <div className="flex-1 min-w-0">
//                     <div className="flex items-center gap-2">
//                       <p className="font-bold text-gray-900 truncate">{vol.name}</p>
//                       <div className="flex gap-1">
//                         {(vol.badges || []).map((b: string, j: number) => (
//                           <span key={j} className="text-sm" title={b}>{BADGE_ICONS[b] || '🏅'}</span>
//                         ))}
//                       </div>
//                     </div>
//                     <p className="text-sm text-gray-500">{vol.location || 'Unknown location'}</p>
//                     {/* XP Bar */}
//                     <div className="mt-1.5 w-full bg-gray-200 rounded-full h-1.5">
//                       <div
//                         className="h-1.5 rounded-full bg-gradient-to-r from-orange-400 to-yellow-400 transition-all duration-700"
//                         style={{ width: `${getXPBarWidth(vol.xp_points || 0)}%` }}
//                       />
//                     </div>
//                   </div>

//                   {/* XP Score */}
//                   <div className="text-right flex-shrink-0">
//                     <p className="text-xl font-bold text-orange-600 flex items-center gap-1">
//                       <Zap size={16} />{vol.xp_points || 0}
//                     </p>
//                     <p className="text-xs text-gray-500">XP Points</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Badge Legend */}
//         <div className="mt-6 card">
//           <h3 className="font-bold text-gray-900 mb-4">🏅 Badge System</h3>
//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//             {[
//               { badge: '🌱 Helper', xp: 10, color: 'bg-green-50 border-green-200' },
//               { badge: '⭐ Hero', xp: 100, color: 'bg-yellow-50 border-yellow-200' },
//               { badge: '🏆 Legend', xp: 250, color: 'bg-purple-50 border-purple-200' },
//               { badge: '🎖️ Champion', xp: 500, color: 'bg-orange-50 border-orange-200' },
//             ].map(b => (
//               <div key={b.badge} className={`${b.color} border rounded-xl p-3 text-center`}>
//                 <p className="text-2xl mb-1">{b.badge.split(' ')[0]}</p>
//                 <p className="font-semibold text-sm">{b.badge.split(' ')[1]}</p>
//                 <p className="text-xs text-gray-500">{b.xp}+ XP</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


//gemini ui --//

'use client';

import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/api';
import { 
  Trophy, 
  Star, 
  Award, 
  TrendingUp, 
  Users, 
  Zap, 
  ChevronRight, 
  Target, 
  Medal,
  Calendar
} from 'lucide-react';

const BADGE_DATA = [
  { id: 'helper', label: 'Helper', icon: '🌱', xp: 10, color: 'bg-green-50 text-green-700 border-green-100' },
  { id: 'hero', label: 'Hero', icon: '⭐', xp: 100, color: 'bg-blue-50 text-blue-700 border-blue-100' },
  { id: 'legend', label: 'Legend', icon: '🏆', xp: 250, color: 'bg-purple-50 text-purple-700 border-purple-100' },
  { id: 'champion', label: 'Champion', icon: '🎖️', xp: 500, color: 'bg-orange-50 text-orange-700 border-orange-100' },
];

export default function LeaderboardPage() {
  const [volunteers, setVolunteers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState('weekly');

  useEffect(() => {
    // Simulating a fetching state with a nice delay
    apiClient.getLeaderboard(50).then(r => {
      setVolunteers(r.data || []);
    }).catch(() => setVolunteers([])).finally(() => {
      setTimeout(() => setLoading(false), 500);
    });
  }, [timeframe]);

  const topThree = volunteers.slice(0, 3);
  const remaining = volunteers.slice(3);

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#3c4043] pb-20">
      {/* Page Header */}
      <div className="bg-white border-b border-[#dadce0]">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-2 text-[#5f6368] text-sm mb-4">
                 <Trophy size={16} />
                 <span>Community</span>
                 <ChevronRight size={14} />
                 <span className="text-[#1a73e8] font-medium">Honor Roll</span>
              </div>
              <h1 className="text-4xl font-normal text-[#202124] tracking-tight">Volunteer <span className="text-[#1a73e8]">Champions</span></h1>
              <p className="mt-2 text-[#5f6368]">Recognizing those who go above and beyond for their neighbors.</p>
            </div>

            {/* Segmented Control - Interactive Gamification */}
            <div className="bg-[#f1f3f4] p-1 rounded-full flex items-center">
              {['daily', 'weekly', 'all-time'].map((t) => (
                <button
                  key={t}
                  onClick={() => setTimeframe(t)}
                  className={`px-6 py-2 rounded-full text-sm font-medium capitalize transition-all ${
                    timeframe === t ? 'bg-white text-[#1a73e8] shadow-sm' : 'text-[#5f6368] hover:text-[#202124]'
                  }`}
                >
                  {t.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* User's Personal Status Card (Engagement Trigger) */}
        <div className="bg-[#E8F0FE] border border-[#1a73e8]/20 rounded-[32px] p-8 mb-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 opacity-5">
             <Target size={180} className="text-[#1a73e8]" />
           </div>
           <div className="flex items-center gap-6 relative z-10">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center border-4 border-white shadow-xl">
                 <span className="text-3xl font-bold text-[#1a73e8]">14</span>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[#1a73e8] mb-1">You're in the top 5%</h2>
                <p className="text-blue-800/70 text-sm">Earn 85 more XP to reach <span className="font-bold">Legend</span> status</p>
              </div>
           </div>
           <div className="w-full md:w-64 relative z-10">
              <div className="flex justify-between text-xs font-bold text-[#1a73e8] uppercase mb-2">
                 <span>Level 3</span>
                 <span>165 / 250 XP</span>
              </div>
              <div className="h-2 w-full bg-white/50 rounded-full overflow-hidden">
                 <div className="h-full bg-[#1a73e8] rounded-full" style={{ width: '66%' }} />
              </div>
           </div>
        </div>

        {/* The Top 3 Podium (Sleek Material Style) */}
        {!loading && topThree.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 items-end">
            {/* 2nd Place */}
            <div className="order-2 md:order-1 bg-white border border-[#dadce0] rounded-[24px] p-8 text-center hover:shadow-lg transition-all transform hover:-translate-y-1">
              <div className="relative inline-block mb-4">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-3xl border-2 border-gray-200">🥈</div>
                <div className="absolute -bottom-2 -right-2 bg-gray-400 text-white w-8 h-8 rounded-full border-4 border-white flex items-center justify-center text-xs font-bold">2</div>
              </div>
              <h3 className="font-medium text-[#202124] text-lg mb-1">{topThree[1]?.name}</h3>
              <p className="text-[#1a73e8] font-bold mb-4">{topThree[1]?.xp_points} XP</p>
              <div className="flex justify-center gap-1">
                {topThree[1]?.badges?.map((b: any, i: number) => <span key={i} className="text-lg">⭐</span>)}
              </div>
            </div>

            {/* 1st Place */}
            <div className="order-1 md:order-2 bg-white border-2 border-[#f9ab00] rounded-[32px] p-10 text-center shadow-xl shadow-yellow-900/5 transform hover:-translate-y-2 transition-all relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#f9ab00] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Global Leader</div>
              <div className="relative inline-block mb-6">
                <div className="w-28 h-28 bg-[#fff8e1] rounded-full flex items-center justify-center text-5xl border-4 border-[#f9ab00]">🥇</div>
                <div className="absolute -bottom-2 -right-2 bg-[#f9ab00] text-white w-10 h-10 rounded-full border-4 border-white flex items-center justify-center text-sm font-bold">1</div>
              </div>
              <h3 className="font-bold text-[#202124] text-2xl mb-1">{topThree[0]?.name}</h3>
              <p className="text-[#f9ab00] font-black text-xl mb-6">{topThree[0]?.xp_points} XP</p>
              <div className="flex justify-center gap-2">
                <span className="p-2 bg-yellow-50 rounded-lg">🏆</span>
                <span className="p-2 bg-yellow-50 rounded-lg">🎖️</span>
                <span className="p-2 bg-yellow-50 rounded-lg">⭐</span>
              </div>
            </div>

            {/* 3rd Place */}
            <div className="order-3 bg-white border border-[#dadce0] rounded-[24px] p-8 text-center hover:shadow-lg transition-all transform hover:-translate-y-1">
              <div className="relative inline-block mb-4">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center text-3xl border-2 border-orange-100">🥉</div>
                <div className="absolute -bottom-2 -right-2 bg-orange-400 text-white w-8 h-8 rounded-full border-4 border-white flex items-center justify-center text-xs font-bold">3</div>
              </div>
              <h3 className="font-medium text-[#202124] text-lg mb-1">{topThree[2]?.name}</h3>
              <p className="text-[#1a73e8] font-bold mb-4">{topThree[2]?.xp_points} XP</p>
              <div className="flex justify-center gap-1">
                {topThree[2]?.badges?.map((b: any, i: number) => <span key={i} className="text-lg">🌱</span>)}
              </div>
            </div>
          </div>
        )}

        {/* Remaining Rankings List */}
        <div className="bg-white border border-[#dadce0] rounded-[32px] overflow-hidden mb-12">
           <div className="px-8 py-6 border-b border-[#dadce0] flex justify-between items-center">
             <h2 className="font-medium text-[#202124]">Rising Contributors</h2>
             <TrendingUp size={18} className="text-[#34a853]" />
           </div>

           <div className="divide-y divide-[#f1f3f4]">
              {loading ? (
                [1,2,3,4,5].map(i => <div key={i} className="h-20 animate-pulse bg-gray-50/50" />)
              ) : (
                remaining.map((vol, i) => (
                  <div key={vol.id} className="group px-8 py-5 flex items-center gap-6 hover:bg-[#f8f9fa] transition-colors">
                    <span className="w-8 text-[#70757a] font-bold text-sm">{(i + 4).toString().padStart(2, '0')}</span>
                    <div className="w-10 h-10 rounded-full bg-[#E8F0FE] flex items-center justify-center text-[#1a73e8] font-bold text-xs shrink-0">
                      {(vol.name || 'V')[0]}
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-[#202124] group-hover:text-[#1a73e8] transition-colors">{vol.name}</span>
                        <span className="text-[10px] uppercase font-bold text-[#70757a] bg-gray-100 px-2 py-0.5 rounded-md">Lvl {Math.floor(vol.xp_points / 100) + 1}</span>
                      </div>
                      <p className="text-xs text-[#5f6368]">{vol.location || 'Active Community Member'}</p>
                    </div>
                    <div className="flex items-center gap-8">
                       <div className="hidden sm:flex gap-1">
                          {vol.badges?.slice(0, 3).map((b: any, j: number) => (
                            <span key={j} className="grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-default text-lg">
                              {BADGE_DATA.find(d => d.id === b)?.icon || '🏅'}
                            </span>
                          ))}
                       </div>
                       <div className="text-right min-w-[80px]">
                          <p className="text-[#1a73e8] font-bold flex items-center justify-end gap-1"><Zap size={14} fill="#1a73e8" /> {vol.xp_points}</p>
                          <p className="text-[10px] text-[#70757a] font-bold uppercase tracking-tighter">Total XP</p>
                       </div>
                    </div>
                  </div>
                ))
              )}
           </div>
        </div>

        {/* Badge Legend Cabinet - Bento Style */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
           {BADGE_DATA.map((badge) => (
             <div key={badge.id} className={`p-6 rounded-[24px] border ${badge.color} flex flex-col items-center text-center transition-transform hover:scale-[1.02]`}>
                <span className="text-4xl mb-4">{badge.icon}</span>
                <h4 className="font-bold text-sm uppercase tracking-wider mb-1">{badge.label}</h4>
                <p className="text-xs opacity-70 font-medium">Earned at {badge.xp} XP</p>
             </div>
           ))}
        </div>
      </main>
    </div>
  );
}