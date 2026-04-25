// 'use client';

// import { useEffect, useState } from 'react';
// import NeedCard from '@/components/NeedCard';
// import UrgencyBadge from '@/components/UrgencyBadge';
// import { apiClient } from '@/lib/api';
// import { Activity, AlertCircle, Users, TrendingUp } from 'lucide-react';

// interface Need {
//   id: string;
//   title: string;
//   description: string;
//   urgency: number;
//   location: string;
//   volunteers?: number;
// }

// export default function Dashboard() {
//   const [needs, setNeeds] = useState<Need[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchNeeds = async () => {
//       try {
//         const response = await apiClient.getNeeds();
//         setNeeds(response.data);
//       } catch (error) {
//         console.error('Error fetching needs:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchNeeds();
//   }, []);

//   const urgentNeeds = needs.filter((n) => n.urgency >= 80);
//   const totalNeeds = needs.length;
//   const topNeed = needs.sort((a, b) => b.urgency - a.urgency)[0];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header Section */}
//       <div className="bg-white border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-5xl font-bold text-gray-900 mb-2">Dashboard</h1>
//               <p className="text-xl text-gray-600">Real-time community needs & volunteer metrics</p>
//             </div>
//             <div className="hidden md:block">
//               <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center">
//                 <Activity className="text-blue-600" size={32} />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Stats Section - Material Design Cards */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//           {/* Total Needs */}
//           <div className="card">
//             <div className="flex items-start justify-between mb-4">
//               <div>
//                 <p className="text-gray-600 text-sm font-medium mb-1">Total Needs</p>
//                 <p className="text-4xl font-bold text-gray-900">{totalNeeds}</p>
//               </div>
//               <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
//                 <TrendingUp className="text-blue-600" size={24} />
//               </div>
//             </div>
//             <p className="text-xs text-gray-600">Active in system</p>
//           </div>

//           {/* Urgent Needs */}
//           <div className="card border-2 border-red-100">
//             <div className="flex items-start justify-between mb-4">
//               <div>
//                 <p className="text-gray-600 text-sm font-medium mb-1">Urgent (80+)</p>
//                 <p className="text-4xl font-bold text-red-600">{urgentNeeds.length}</p>
//               </div>
//               <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
//                 <AlertCircle className="text-red-600" size={24} />
//               </div>
//             </div>
//             <p className="text-xs text-gray-600">Requiring immediate action</p>
//           </div>

//           {/* Highest Urgency */}
//           <div className="card">
//             <div className="flex items-start justify-between mb-4">
//               <div>
//                 <p className="text-gray-600 text-sm font-medium mb-1">Max Urgency</p>
//                 <p className="text-4xl font-bold text-blue-600">
//                   {topNeed?.urgency ?? 0}%
//                 </p>
//               </div>
//               <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
//                 <AlertCircle className="text-orange-600" size={24} />
//               </div>
//             </div>
//             <p className="text-xs text-gray-600">Priority level</p>
//           </div>

//           {/* Active Volunteers */}
//           <div className="card">
//             <div className="flex items-start justify-between mb-4">
//               <div>
//                 <p className="text-gray-600 text-sm font-medium mb-1">Active Volunteers</p>
//                 <p className="text-4xl font-bold text-green-600">234</p>
//               </div>
//               <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
//                 <Users className="text-green-600" size={24} />
//               </div>
//             </div>
//             <p className="text-xs text-gray-600">Ready to respond</p>
//           </div>
//         </div>

//         {/* Main Content Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Urgent Needs - Main Column */}
//           <div className="lg:col-span-2">
//             <div className="mb-8">
//               <h2 className="text-2xl font-bold text-gray-900 mb-2">Most Urgent Needs</h2>
//               <p className="text-gray-600">Prioritized by AI urgency scoring</p>
//             </div>

//             {loading ? (
//               <div className="text-center py-12">
//                 <div className="inline-block">
//                   <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//                 </div>
//                 <p className="text-gray-600 mt-4">Loading needs...</p>
//               </div>
//             ) : urgentNeeds.length > 0 ? (
//               <div className="space-y-4">
//                 {urgentNeeds.slice(0, 5).map((need) => (
//                   <div key={need.id} className="card hover:shadow-elevation-3 transition-shadow">
//                     <div className="flex items-start gap-4">
//                       <div className="flex-1">
//                         <div className="flex items-center gap-3 mb-2">
//                           <h3 className="text-lg font-bold text-gray-900">{need.title}</h3>
//                           <UrgencyBadge score={need.urgency} />
//                         </div>
//                         <p className="text-gray-600 text-sm mb-3">{need.description}</p>
//                         <div className="flex items-center gap-4 text-sm text-gray-600">
//                           <span>📍 {need.location}</span>
//                           {need.volunteers && <span>👥 {need.volunteers} volunteers</span>}
//                         </div>
//                       </div>
//                       <div className="text-right">
//                         <p className="text-3xl font-bold text-blue-600">{need.urgency}</p>
//                         <p className="text-xs text-gray-600">urgency score</p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="card text-center py-12">
//                 <p className="text-gray-600 text-lg">No urgent needs at the moment</p>
//                 <p className="text-gray-500 text-sm mt-2">Great news! Check back soon for updates.</p>
//               </div>
//             )}
//           </div>

//           {/* Sidebar - Quick Stats */}
//           <div>
//             <div className="card sticky top-24">
//               <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Stats</h3>
              
//               <div className="space-y-6">
//                 {/* Response Rate */}
//                 <div>
//                   <div className="flex justify-between items-center mb-2">
//                     <p className="text-gray-600 text-sm font-medium">Response Rate</p>
//                     <p className="text-xl font-bold text-green-600">92%</p>
//                   </div>
//                   <div className="w-full bg-gray-200 rounded-full h-2">
//                     <div className="bg-green-600 h-2 rounded-full" style={{width: '92%'}}></div>
//                   </div>
//                 </div>

//                 {/* Match Time */}
//                 <div>
//                   <div className="flex justify-between items-center mb-2">
//                     <p className="text-gray-600 text-sm font-medium">Avg Match Time</p>
//                     <p className="text-xl font-bold text-blue-600">12 min</p>
//                   </div>
//                   <p className="text-xs text-gray-500">From report to assignment</p>
//                 </div>

//                 {/* Completion Rate */}
//                 <div>
//                   <div className="flex justify-between items-center mb-2">
//                     <p className="text-gray-600 text-sm font-medium">Completion Rate</p>
//                     <p className="text-xl font-bold text-blue-600">88%</p>
//                   </div>
//                   <div className="w-full bg-gray-200 rounded-full h-2">
//                     <div className="bg-blue-600 h-2 rounded-full" style={{width: '88%'}}></div>
//                   </div>
//                 </div>

//                 <hr className="my-4 border-gray-200" />

//                 {/* CTA Buttons */}
//                 <div className="space-y-3">
//                   <button className="w-full btn-primary text-sm py-2.5">
//                     View Full Report
//                   </button>
//                   <button className="w-full btn-secondary text-sm py-2.5">
//                     Export Data
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// --gemini ui---//

'use client';

import { useEffect, useState } from 'react';
import UrgencyBadge from '@/components/UrgencyBadge';
import { apiClient } from '@/lib/api';
import { 
  Activity, 
  AlertCircle, 
  Users, 
  TrendingUp, 
  Clock, 
  MapPin, 
  ChevronRight,
  MoreVertical,
  LayoutDashboard
} from 'lucide-react';

interface Need {
  id: string;
  title: string;
  description: string;
  urgency: number;
  location: string;
  volunteers?: number;
}

// Minimalist Shimmer/Skeleton for "Attentive" Loading
const SkeletonRow = () => (
  <div className="p-6 space-y-3 animate-pulse">
    <div className="flex items-center gap-3">
      <div className="h-5 w-48 bg-gray-100 rounded-md" />
      <div className="h-5 w-16 bg-gray-50 rounded-full" />
    </div>
    <div className="h-4 w-full bg-gray-50 rounded-md" />
    <div className="flex gap-4">
      <div className="h-3 w-24 bg-gray-50 rounded-md" />
      <div className="h-3 w-24 bg-gray-50 rounded-md" />
    </div>
  </div>
);

export default function Dashboard() {
  const [needs, setNeeds] = useState<Need[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNeeds = async () => {
      try {
        const response = await apiClient.getNeeds();
        setNeeds(response.data);
      } catch (error) {
        console.error('Error fetching needs:', error);
      } finally {
        // Keeping a slight timeout for that "premium" smooth transition
        setTimeout(() => setLoading(false), 600);
      }
    };
    fetchNeeds();
  }, []);

  const urgentNeeds = needs.filter((n) => n.urgency >= 80);
  const totalNeeds = needs.length;
  const topNeed = [...needs].sort((a, b) => b.urgency - a.urgency)[0];

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#3c4043]">
      {/* Refined Page Header */}
      <header className="bg-white border-b border-[#dadce0]">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-[#5f6368] text-sm mb-4">
                <LayoutDashboard size={16} />
                <span>Platform</span>
                <ChevronRight size={14} />
                <span className="text-[#1a73e8] font-medium">Dashboard</span>
              </div>
              <h1 className="text-4xl font-normal text-[#202124] tracking-tight">Community Needs <span className="text-[#5f6368]">Overview</span></h1>
              <p className="mt-2 text-[#5f6368]">Real-time mobilization and Gemini-powered urgency scoring.</p>
            </div>
            
            {/* Quick Stats Summary */}
            <div className="flex items-center gap-8 border-l border-[#dadce0] pl-8 hidden lg:flex">
              <div>
                <p className="text-[11px] font-bold text-[#70757a] uppercase tracking-widest mb-1">Response Rate</p>
                <p className="text-2xl font-semibold text-[#34a853]">92%</p>
              </div>
              <div>
                <p className="text-[11px] font-bold text-[#70757a] uppercase tracking-widest mb-1">Avg Match Time</p>
                <p className="text-2xl font-semibold text-[#1a73e8]">12m</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Needs', value: totalNeeds, icon: <Activity />, color: 'blue' },
            { label: 'Urgent (80+)', value: urgentNeeds.length, icon: <AlertCircle />, color: 'red' },
            { label: 'Max Urgency', value: `${topNeed?.urgency ?? 0}%`, icon: <TrendingUp />, color: 'orange' },
            { label: 'Active Personnel', value: '234', icon: <Users />, color: 'green' }
          ].map((stat, i) => (
            <div key={i} className="bg-white border border-[#dadce0] rounded-2xl p-6 hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[12px] font-bold text-[#70757a] uppercase tracking-wider">{stat.label}</span>
                <div className={`p-2 rounded-lg bg-gray-50 text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors`}>
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl font-semibold text-[#202124]">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content: Urgent Needs List */}
          <div className="lg:col-span-8">
            <div className="bg-white border border-[#dadce0] rounded-[28px] overflow-hidden shadow-sm">
              <div className="px-8 py-6 border-b border-[#dadce0] flex justify-between items-center">
                <h2 className="text-lg font-medium text-[#202124]">High-Priority Reports</h2>
                <span className="text-xs font-medium text-[#5f6368] px-2 py-1 bg-gray-100 rounded-md">Live Updates</span>
              </div>

              <div className="divide-y divide-[#dadce0]">
                {loading ? (
                  <>
                    <SkeletonRow />
                    <SkeletonRow />
                    <SkeletonRow />
                  </>
                ) : urgentNeeds.length > 0 ? (
                  urgentNeeds.map((need) => (
                    <div key={need.id} className="group p-8 hover:bg-[#f8f9fa] transition-all cursor-pointer flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-[17px] font-medium text-[#202124] group-hover:text-[#1a73e8] transition-colors">{need.title}</h3>
                          <UrgencyBadge score={need.urgency} />
                        </div>
                        <p className="text-[#5f6368] text-[14px] leading-relaxed mb-4 line-clamp-2 max-w-2xl">{need.description}</p>
                        <div className="flex items-center gap-6 text-[12px] text-[#70757a] font-medium">
                          <span className="flex items-center gap-1.5"><MapPin size={14} /> {need.location}</span>
                          <span className="flex items-center gap-1.5"><Users size={14} /> {need.volunteers || 0} Volunteers needed</span>
                          <span className="flex items-center gap-1.5"><Clock size={14} /> Reported 14m ago</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className={`text-2xl font-bold ${need.urgency > 90 ? 'text-[#d93025]' : 'text-[#1a73e8]'}`}>
                            {need.urgency}
                          </p>
                          <p className="text-[10px] font-bold text-[#70757a] uppercase tracking-tighter">Score</p>
                        </div>
                        <MoreVertical size={20} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-24 text-center">
                    <p className="text-[#5f6368] text-lg italic">No critical needs require immediate attention.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar: Analytics & Actions */}
          <div className="lg:col-span-4 space-y-6">
            {/* Quick Metrics Card */}
            <div className="bg-white border border-[#dadce0] rounded-[28px] p-8 shadow-sm">
              <h3 className="font-medium text-[#202124] mb-8">Match Efficiency</h3>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between text-sm mb-3">
                    <span className="text-[#5f6368] font-medium">Fulfillment Rate</span>
                    <span className="text-[#202124] font-bold">88%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#1a73e8] rounded-full transition-all duration-700" style={{ width: loading ? '0%' : '88%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-3">
                    <span className="text-[#5f6368] font-medium">Personnel Retention</span>
                    <span className="text-[#202124] font-bold">74%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#34a853] rounded-full transition-all duration-700" style={{ width: loading ? '0%' : '74%' }} />
                  </div>
                </div>
              </div>
              <button className="w-full mt-10 py-3 border border-[#dadce0] text-[#1a73e8] font-medium rounded-xl hover:bg-blue-50 transition-colors">
                Export Platform Logs
              </button>
            </div>

            {/* Impact Banner */}
            <div className="bg-[#1a73e8] rounded-[28px] p-8 text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <TrendingUp size={120} />
               </div>
               <h4 className="text-xl font-medium mb-3">Community Growth</h4>
               <p className="text-blue-100 text-sm leading-relaxed mb-6">
                 Your platform has successfully mobilized 500+ specialized volunteers this month.
               </p>
               <button className="px-6 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium border border-white/20 transition-colors">
                 View Impact Map
               </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}