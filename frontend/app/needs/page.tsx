// 'use client';

// import { useState } from 'react';
// import NeedCard from '@/components/NeedCard';
// import UrgencyBadge from '@/components/UrgencyBadge';
// import { Search, Filter, MapPin, Users } from 'lucide-react';

// export default function Needs() {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filterUrgency, setFilterUrgency] = useState('all');

//   // Mock data - will be replaced with API calls
//   const mockNeeds = [
//     {
//       id: '1',
//       title: 'Medical Supplies Needed',
//       description: 'Urgent medical supplies required for community health center',
//       urgency: 95,
//       location: 'Downtown District',
//       volunteers: 12,
//     },
//     {
//       id: '2',
//       title: 'Food Distribution Drive',
//       description: 'Help distribute food packages to affected families',
//       urgency: 78,
//       location: 'North Zone',
//       volunteers: 8,
//     },
//     {
//       id: '3',
//       title: 'Shelter Setup',
//       description: 'Assistance needed in setting up temporary shelters',
//       urgency: 65,
//       location: 'East Area',
//       volunteers: 15,
//     },
//     {
//       id: '4',
//       title: 'Clean Water Distribution',
//       description: 'Deliver clean water to flood-affected communities',
//       urgency: 88,
//       location: 'South Valley',
//       volunteers: 24,
//     },
//     {
//       id: '5',
//       title: 'Medical Camp Setup',
//       description: 'Set up mobile medical camp for health checkups',
//       urgency: 72,
//       location: 'West District',
//       volunteers: 6,
//     },
//     {
//       id: '6',
//       title: 'Education Support',
//       description: 'Provide educational materials to school children',
//       urgency: 45,
//       location: 'Central Hub',
//       volunteers: 18,
//     },
//   ];

//   const filteredNeeds = mockNeeds.filter((need) => {
//     const matchesSearch =
//       need.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       need.description.toLowerCase().includes(searchTerm.toLowerCase());

//     const matchesFilter =
//       filterUrgency === 'all' ||
//       (filterUrgency === 'urgent' && need.urgency >= 80) ||
//       (filterUrgency === 'high' && need.urgency >= 60 && need.urgency < 80) ||
//       (filterUrgency === 'medium' && need.urgency >= 40 && need.urgency < 60) ||
//       (filterUrgency === 'low' && need.urgency < 40);

//     return matchesSearch && matchesFilter;
//   });

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <div className="bg-white border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//           <h1 className="text-5xl font-bold text-gray-900 mb-3">Community Needs</h1>
//           <p className="text-xl text-gray-600">
//             Browse and help fulfill urgent community needs. Total: <span className="font-bold text-blue-600">{filteredNeeds.length}</span> needs
//           </p>
//         </div>
//       </div>

//       {/* Content */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         {/* Search & Filter Section */}
//         <div className="bg-white rounded-2xl shadow-elevation-2 p-6 mb-12">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {/* Search Input */}
//             <div className="relative">
//               <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
//               <input
//                 type="text"
//                 placeholder="Search needs by title or description..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
//               />
//             </div>

//             {/* Filter Dropdown */}
//             <div className="relative">
//               <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
//               <select
//                 value={filterUrgency}
//                 onChange={(e) => setFilterUrgency(e.target.value)}
//                 className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition appearance-none bg-white cursor-pointer"
//               >
//                 <option value="all">All Urgency Levels</option>
//                 <option value="urgent">🔴 Urgent (80+)</option>
//                 <option value="high">🟠 High (60-79)</option>
//                 <option value="medium">🟡 Medium (40-59)</option>
//                 <option value="low">🟢 Low (0-39)</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* Results Info */}
//         <div className="mb-8">
//           <p className="text-gray-600">
//             Showing <span className="font-bold text-gray-900">{filteredNeeds.length}</span> result{filteredNeeds.length !== 1 ? 's' : ''}
//           </p>
//         </div>

//         {/* Needs Grid - Material Design Cards */}
//         {filteredNeeds.length > 0 ? (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredNeeds.map((need) => (
//               <div key={need.id} className="card hover:shadow-elevation-3 transition-all group cursor-pointer">
//                 {/* Header */}
//                 <div className="flex items-start justify-between mb-4">
//                   <h3 className="text-lg font-bold text-gray-900 flex-1 group-hover:text-blue-600 transition">
//                     {need.title}
//                   </h3>
//                 </div>

//                 {/* Description */}
//                 <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-2">
//                   {need.description}
//                 </p>

//                 {/* Meta Info */}
//                 <div className="space-y-3 mb-4 pb-4 border-t border-gray-200">
//                   {/* Location */}
//                   <div className="flex items-center gap-2 text-sm">
//                     <MapPin size={16} className="text-gray-400" />
//                     <span className="text-gray-600">{need.location}</span>
//                   </div>

//                   {/* Volunteers */}
//                   <div className="flex items-center gap-2 text-sm">
//                     <Users size={16} className="text-gray-400" />
//                     <span className="text-gray-600">{need.volunteers} volunteers helping</span>
//                   </div>
//                 </div>

//                 {/* Footer - Urgency Score */}
//                 <div className="flex items-end justify-between">
//                   <div>
//                     <p className="text-xs text-gray-600 mb-1">Urgency Score</p>
//                     <p className="text-3xl font-bold text-blue-600">{need.urgency}</p>
//                   </div>
//                   <div>
//                     <UrgencyBadge score={need.urgency} />
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="text-center py-16">
//             <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
//               <Search className="text-gray-400" size={32} />
//             </div>
//             <h3 className="text-xl font-bold text-gray-900 mb-2">No needs found</h3>
//             <p className="text-gray-600">Try adjusting your search or filter criteria</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


//gemini ui 
'use client';

import { useState } from 'react';
import UrgencyBadge from '@/components/UrgencyBadge';
import { 
  Search, 
  Filter, 
  MapPin, 
  Users, 
  ChevronRight, 
  LayoutGrid, 
  Info,
  Calendar
} from 'lucide-react';

const mockNeeds = [
  { id: '1', title: 'Medical Supplies Needed', description: 'Urgent medical supplies required for community health center', urgency: 95, location: 'Downtown District', volunteers: 12 },
  { id: '2', title: 'Food Distribution Drive', description: 'Help distribute food packages to affected families', urgency: 78, location: 'North Zone', volunteers: 8 },
  { id: '3', title: 'Shelter Setup', description: 'Assistance needed in setting up temporary shelters', urgency: 65, location: 'East Area', volunteers: 15 },
  { id: '4', title: 'Clean Water Distribution', description: 'Deliver clean water to flood-affected communities', urgency: 88, location: 'South Valley', volunteers: 24 },
  { id: '5', title: 'Medical Camp Setup', description: 'Set up mobile medical camp for health checkups', urgency: 72, location: 'West District', volunteers: 6 },
  { id: '6', title: 'Education Support', description: 'Provide educational materials to school children', urgency: 45, location: 'Central Hub', volunteers: 18 },
];

export default function Needs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterUrgency, setFilterUrgency] = useState('all');

  const filteredNeeds = mockNeeds.filter((need) => {
    const matchesSearch = need.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          need.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filterUrgency === 'all' ||
      (filterUrgency === 'urgent' && need.urgency >= 80) ||
      (filterUrgency === 'high' && need.urgency >= 60 && need.urgency < 80) ||
      (filterUrgency === 'medium' && need.urgency >= 40 && need.urgency < 60) ||
      (filterUrgency === 'low' && need.urgency < 40);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Search Header Section */}
      <div className="bg-white border-b border-[#dadce0]">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center gap-2 text-[#5f6368] text-sm mb-4">
             <LayoutGrid size={16} />
             <span>Resources</span>
             <ChevronRight size={14} />
             <span className="text-[#1a73e8] font-medium">Directory</span>
          </div>
          <h1 className="text-4xl font-normal text-[#202124] tracking-tight mb-4">
            Explore <span className="text-[#1a73e8]">Community Needs</span>
          </h1>
          <p className="text-[#5f6368] text-lg max-w-2xl">
            Real-time directory of community requests matched by Gemini AI algorithms.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Unified Search & Filter Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5f6368]" size={20} />
            <input
              type="text"
              placeholder="Search needs, locations, or requirements..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-[#dadce0] rounded-full text-[#3c4043] focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-[#1a73e8] transition-all shadow-sm"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5f6368]" size={18} />
              <select
                value={filterUrgency}
                onChange={(e) => setFilterUrgency(e.target.value)}
                className="pl-11 pr-10 py-3 bg-white border border-[#dadce0] rounded-full text-sm font-medium text-[#3c4043] appearance-none focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all cursor-pointer shadow-sm hover:bg-gray-50"
              >
                <option value="all">All Priority Levels</option>
                <option value="urgent">Urgent (80-100)</option>
                <option value="high">High (60-79)</option>
                <option value="medium">Medium (40-59)</option>
                <option value="low">Low (0-39)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Metadata */}
        <div className="flex items-center justify-between mb-8 px-2">
          <p className="text-sm text-[#70757a]">
            About <span className="font-bold text-[#202124]">{filteredNeeds.length}</span> active needs found
          </p>
          <div className="flex items-center gap-1 text-[12px] text-[#5f6368] font-medium bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            <Info size={14} className="text-[#1a73e8]" />
            AI Ranking Active
          </div>
        </div>

        {/* Needs Grid */}
        {filteredNeeds.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNeeds.map((need) => (
              <div key={need.id} className="bg-white border border-[#dadce0] rounded-[24px] p-8 hover:shadow-xl hover:shadow-blue-900/5 transition-all group cursor-pointer flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-xl font-medium text-[#202124] group-hover:text-[#1a73e8] transition-colors leading-tight pr-4">
                      {need.title}
                    </h3>
                    <div className="shrink-0">
                      <UrgencyBadge score={need.urgency} />
                    </div>
                  </div>
                  
                  <p className="text-[#5f6368] text-[14px] leading-relaxed mb-8 line-clamp-3">
                    {need.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-[#f1f3f4]">
                    <div className="flex items-center gap-2 text-[#70757a]">
                      <MapPin size={16} className="shrink-0" />
                      <span className="text-xs font-medium truncate">{need.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#70757a]">
                      <Users size={16} className="shrink-0" />
                      <span className="text-xs font-medium">{need.volunteers} Active</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                     <div className="flex flex-col">
                       <span className="text-[10px] uppercase font-bold text-[#70757a] tracking-wider">Urgency Score</span>
                       <span className={`text-2xl font-bold ${need.urgency > 85 ? 'text-[#d93025]' : 'text-[#1a73e8]'}`}>
                         {need.urgency}
                       </span>
                     </div>
                     <button className="px-5 py-2 bg-[#f8f9fa] hover:bg-[#e8f0fe] text-[#1a73e8] text-sm font-medium rounded-full transition-colors border border-[#dadce0]">
                       Details
                     </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-32 text-center bg-white border border-dashed border-[#dadce0] rounded-[32px]">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="text-[#dadce0]" size={40} />
            </div>
            <h3 className="text-2xl font-medium text-[#202124] mb-2">No results matching filters</h3>
            <p className="text-[#5f6368] max-w-xs mx-auto">
              Try adjusting your search terms or priority levels to see more community needs.
            </p>
            <button 
              onClick={() => {setSearchTerm(''); setFilterUrgency('all');}}
              className="mt-8 text-[#1a73e8] font-medium hover:underline underline-offset-4"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}