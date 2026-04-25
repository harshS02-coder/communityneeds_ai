// export default function Impact() {
//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//       <h1 className="text-4xl font-bold text-gray-900 mb-8">Impact Report</h1>

//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
//         <div className="card text-center">
//           <div className="text-4xl font-bold text-blue-600 mb-2">2,456</div>
//           <div className="text-gray-600">People Helped</div>
//         </div>
//         <div className="card text-center">
//           <div className="text-4xl font-bold text-green-600 mb-2">892</div>
//           <div className="text-gray-600">Tasks Completed</div>
//         </div>
//         <div className="card text-center">
//           <div className="text-4xl font-bold text-purple-600 mb-2">1,234</div>
//           <div className="text-gray-600">Volunteer Hours</div>
//         </div>
//         <div className="card text-center">
//           <div className="text-4xl font-bold text-pink-600 mb-2">45</div>
//           <div className="text-gray-600">Communities</div>
//         </div>
//       </div>

//       {/* Charts & Analytics */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//         <div className="card">
//           <h2 className="text-xl font-bold text-gray-900 mb-6">Tasks by Category</h2>
//           <div className="space-y-4">
//             {[
//               { label: 'Medical Assistance', count: 245, color: 'bg-red-500' },
//               { label: 'Food Distribution', count: 189, color: 'bg-orange-500' },
//               { label: 'Shelter & Housing', count: 156, color: 'bg-yellow-500' },
//               { label: 'Education', count: 98, color: 'bg-blue-500' },
//               { label: 'Other Support', count: 204, color: 'bg-purple-500' },
//             ].map((item) => (
//               <div key={item.label}>
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="font-medium text-gray-700">{item.label}</span>
//                   <span className="text-gray-600">{item.count}</span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2">
//                   <div
//                     className={`${item.color} h-2 rounded-full`}
//                     style={{ width: `${(item.count / 245) * 100}%` }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="card">
//           <h2 className="text-xl font-bold text-gray-900 mb-6">Impact Timeline</h2>
//           <div className="space-y-6">
//             {[
//               { month: 'January', tasks: 45, volunteers: 12 },
//               { month: 'February', tasks: 67, volunteers: 18 },
//               { month: 'March', tasks: 92, volunteers: 24 },
//               { month: 'April', tasks: 110, volunteers: 31 },
//             ].map((item, idx) => (
//               <div key={item.month} className="flex items-center gap-4">
//                 <span className="font-medium text-gray-700 w-20">{item.month}</span>
//                 <div className="flex-1">
//                   <div className="flex gap-2">
//                     <div className="bg-blue-500 px-3 py-1 rounded text-white text-xs font-semibold">
//                       {item.tasks} tasks
//                     </div>
//                     <div className="bg-purple-500 px-3 py-1 rounded text-white text-xs font-semibold">
//                       {item.volunteers} volunteers
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Download Report */}
//       <div className="card text-center">
//         <h2 className="text-2xl font-bold text-gray-900 mb-4">Download Full Report</h2>
//         <p className="text-gray-600 mb-6">
//           Generate and download comprehensive impact reports for stakeholders and funders.
//         </p>
//         <div className="flex gap-4 justify-center flex-wrap">
//           <button className="btn-primary">📄 Download PDF</button>
//           <button className="btn-secondary">📊 Download Excel</button>
//           <button className="btn-secondary">🔗 Share Link</button>
//         </div>
//       </div>
//     </div>
//   );
// }


//gemini ui

'use client';

import { 
  BarChart3, 
  Download, 
  Share2, 
  FileText, 
  Table as TableIcon, 
  Users, 
  Clock, 
  Map, 
  Heart,
  ChevronRight,
  TrendingUp,
  RefreshCw
} from 'lucide-react';

const impactCategories = [
  { label: 'Medical Assistance', count: 245, color: 'bg-[#EA4335]', percent: 100 },
  { label: 'Food Distribution', count: 189, color: 'bg-[#FBBC05]', percent: 77 },
  { label: 'Shelter & Housing', count: 156, color: 'bg-[#34A853]', percent: 63 },
  { label: 'Education', count: 98, color: 'bg-[#4285F4]', percent: 40 },
  { label: 'Other Support', count: 204, color: 'bg-[#673AB7]', percent: 83 },
];

const timelineData = [
  { month: 'Jan', tasks: 45, volunteers: 12 },
  { month: 'Feb', tasks: 67, volunteers: 18 },
  { month: 'Mar', tasks: 92, volunteers: 24 },
  { month: 'Apr', tasks: 110, volunteers: 31 },
];

export default function Impact() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#3c4043]">
      {/* Header Section */}
      <div className="bg-white border-b border-[#dadce0]">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center gap-2 text-[#5f6368] text-sm mb-4">
             <BarChart3 size={16} />
             <span>Analytics</span>
             <ChevronRight size={14} />
             <span className="text-[#1a73e8] font-medium">Impact Report</span>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-4xl font-normal text-[#202124] tracking-tight mb-2">Social Impact <span className="text-[#5f6368]">Metrics</span></h1>
              <p className="text-[#5f6368] text-lg">Measuring the real-world reach of AI-powered volunteer mobilization.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-[#70757a] flex items-center gap-1">
                <RefreshCw size={12} /> Last updated: April 2026
              </span>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Top-Level High Contrast Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'People Helped', value: '2,456', icon: <Heart size={20} />, color: 'text-[#EA4335]', bg: 'bg-red-50' },
            { label: 'Tasks Completed', value: '892', icon: <TrendingUp size={20} />, color: 'text-[#34A853]', bg: 'bg-green-50' },
            { label: 'Volunteer Hours', value: '1,234', icon: <Clock size={20} />, color: 'text-[#4285F4]', bg: 'bg-blue-50' },
            { label: 'Communities', value: '45', icon: <Map size={20} />, color: 'text-[#FBBC05]', bg: 'bg-yellow-50' },
          ].map((item, i) => (
            <div key={i} className="bg-white border border-[#dadce0] rounded-2xl p-6 flex items-center gap-5">
              <div className={`w-12 h-12 ${item.bg} ${item.color} rounded-xl flex items-center justify-center shrink-0`}>
                {item.icon}
              </div>
              <div>
                <p className="text-[11px] font-bold text-[#70757a] uppercase tracking-wider mb-0.5">{item.label}</p>
                <p className="text-2xl font-semibold text-[#202124]">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Analytics Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Categories Chart */}
          <div className="bg-white border border-[#dadce0] rounded-[32px] p-8 shadow-sm">
            <h3 className="text-lg font-medium text-[#202124] mb-8 flex items-center gap-2">
              <Users size={18} className="text-[#1a73e8]" />
              Distribution by Sector
            </h3>
            <div className="space-y-7">
              {impactCategories.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between items-center mb-3 text-sm">
                    <span className="font-medium text-[#3c4043]">{item.label}</span>
                    <span className="text-[#5f6368] font-semibold">{item.count}</span>
                  </div>
                  <div className="w-full bg-[#f1f3f4] rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`${item.color} h-full rounded-full transition-all duration-1000 ease-out`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Visualizer */}
          <div className="bg-[#202124] border border-[#3c4043] rounded-[32px] p-8 text-white shadow-xl">
            <h3 className="text-lg font-medium mb-8 flex items-center gap-2">
              <TrendingUp size={18} className="text-[#4285F4]" />
              Growth Velocity
            </h3>
            <div className="space-y-8">
              {timelineData.map((item) => (
                <div key={item.month} className="flex items-center gap-6">
                  <span className="text-[13px] font-bold text-gray-400 w-8 uppercase">{item.month}</span>
                  <div className="flex-1 flex gap-3">
                    <div 
                      className="bg-[#4285F4] h-8 rounded-lg flex items-center px-3 min-w-[60px] transition-all duration-1000" 
                      style={{ width: `${(item.tasks / 110) * 100}%` }}
                    >
                      <span className="text-[10px] font-bold leading-none">{item.tasks} Tasks</span>
                    </div>
                    <div 
                      className="bg-white/10 h-8 rounded-lg flex items-center px-3 border border-white/10"
                      style={{ width: `${(item.volunteers / 31) * 100}%` }}
                    >
                      <span className="text-[10px] font-medium text-blue-200 leading-none">{item.volunteers} Vol.</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 pt-6 border-t border-white/10 flex justify-between text-xs text-gray-400">
               <span className="flex items-center gap-2"><div className="w-2 h-2 bg-[#4285F4] rounded-full"></div> Total Fulfillment</span>
               <span className="flex items-center gap-2"><div className="w-2 h-2 bg-white/20 rounded-full"></div> Active Recruitment</span>
            </div>
          </div>
        </div>

        {/* Download & Export Section */}
        <section className="bg-white border border-[#dadce0] rounded-[32px] p-10 overflow-hidden relative group">
          <div className="relative z-10">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-medium text-[#202124] mb-4">Export Platform Data</h2>
              <p className="text-[#5f6368] mb-10 leading-relaxed">
                Generate localized reports for stakeholders, NGO partners, or community organizers. 
                Reports are cryptographically verified and signed by VolunteerAI.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* PDF Export */}
              <button className="flex flex-col items-start p-6 bg-[#f8f9fa] border border-[#dadce0] rounded-2xl hover:border-[#1a73e8] hover:bg-blue-50 transition-all group/btn">
                <FileText className="text-[#EA4335] mb-4 group-hover/btn:scale-110 transition-transform" size={28} />
                <span className="font-semibold text-[#202124] text-sm">Impact Report</span>
                <span className="text-[#5f6368] text-xs mt-1">Full Summary (PDF)</span>
                <Download size={14} className="mt-4 text-[#1a73e8]" />
              </button>

              {/* Data Export */}
              <button className="flex flex-col items-start p-6 bg-[#f8f9fa] border border-[#dadce0] rounded-2xl hover:border-[#34a853] hover:bg-green-50 transition-all group/btn">
                <TableIcon className="text-[#34a853] mb-4 group-hover/btn:scale-110 transition-transform" size={28} />
                <span className="font-semibold text-[#202124] text-sm">Raw Datasets</span>
                <span className="text-[#5f6368] text-xs mt-1">Analytics (CSV/XLSX)</span>
                <Download size={14} className="mt-4 text-[#34a853]" />
              </button>

              {/* Share Export */}
              <button className="flex flex-col items-start p-6 bg-[#f8f9fa] border border-[#dadce0] rounded-2xl hover:border-[#1a73e8] hover:bg-blue-50 transition-all group/btn">
                <Share2 className="text-[#1a73e8] mb-4 group-hover/btn:scale-110 transition-transform" size={28} />
                <span className="font-semibold text-[#202124] text-sm">Public Link</span>
                <span className="text-[#5f6368] text-xs mt-1">Live View Access</span>
                <ExternalLinkIcon size={14} className="mt-4 text-[#1a73e8]" />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

// Utility icon needed for the last button
function ExternalLinkIcon({ size, className }: { size: number, className: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
      <polyline points="15 3 21 3 21 9"></polyline>
      <line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>
  );
}