// 'use client';

// import Link from 'next/link';
// import { Menu, X, AlertTriangle } from 'lucide-react';
// import { useState } from 'react';

// const navLinks = [
//   { href: '/', label: 'Home' },
//   { href: '/dashboard', label: 'Dashboard' },
//   { href: '/needs', label: 'Needs' },
//   { href: '/volunteers', label: 'Volunteers' },
//   { href: '/leaderboard', label: 'Leaderboard' },
//   { href: '/intake', label: 'Report Need' },
//   { href: '/impact', label: 'Impact' },
// ];

// export default function Header() {
//   const [open, setOpen] = useState(false);

//   return (
//     <header className="sticky top-0 bg-white z-50 border-b border-gray-200 shadow-sm">
//       <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
//         {/* Logo */}
//         <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition">
//           <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
//             <span className="text-white font-bold text-lg">C</span>
//           </div>
//           <div className="hidden sm:block">
//             <p className="font-bold text-lg text-gray-900">Community Needs</p>
//             <p className="text-xs text-gray-600 -mt-1">AI-Powered Volunteer Platform</p>
//           </div>
//         </Link>

//         {/* Desktop Navigation */}
//         <div className="hidden md:flex gap-1 items-center">
//           {navLinks.map((link) => (
//             <Link
//               key={link.href}
//               href={link.href}
//               className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition rounded-lg hover:bg-gray-50"
//             >
//               {link.label}
//             </Link>
//           ))}
//           {/* SOS Button — always visible */}
//           <Link
//             href="/sos"
//             className="ml-2 flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full transition shadow-md hover:shadow-lg"
//           >
//             <AlertTriangle size={16} />
//             SOS
//           </Link>
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           onClick={() => setOpen(!open)}
//           className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition"
//         >
//           {open ? <X size={24} /> : <Menu size={24} />}
//         </button>
//       </nav>

//       {/* Mobile Menu */}
//       {open && (
//         <div className="md:hidden border-t border-gray-200 bg-white">
//           <div className="px-4 py-4 space-y-2">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 onClick={() => setOpen(false)}
//                 className="block px-4 py-2 text-gray-700 hover:text-blue-600 font-medium hover:bg-gray-50 rounded-lg transition"
//               >
//                 {link.label}
//               </Link>
//             ))}
//             <Link
//               href="/sos"
//               onClick={() => setOpen(false)}
//               className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg transition"
//             >
//               <AlertTriangle size={16} />
//               🆘 SOS / Disaster Mode
//             </Link>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// }


///gemini ui----//

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, AlertTriangle, Search, Bell, Settings } from 'lucide-react';
import { useState } from 'react';

const navLinks = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/needs', label: 'Needs' },
  { href: '/volunteers', label: 'Volunteers' },
  { href: '/leaderboard', label: 'Leaderboard' },
  { href: '/impact', label: 'Impact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 w-full bg-white/80 backdrop-blur-md z-[100] border-b border-[#dadce0]">
      <nav className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
        
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group transition-transform active:scale-95">
            <div className="relative w-8 h-8 flex items-center justify-center">
               {/* Minimalist Google-style Icon */}
               <div className="absolute inset-0 bg-[#4285F4] rounded-lg rotate-3 group-hover:rotate-6 transition-transform"></div>
               <div className="absolute inset-0 bg-white border-2 border-[#4285F4] rounded-lg -rotate-3 group-hover:-rotate-0 transition-transform flex items-center justify-center">
                 <span className="text-[#4285F4] font-bold text-lg leading-none">V</span>
               </div>
            </div>
            <div className="flex flex-col">
              <span className="text-[18px] font-medium text-[#3c4043] tracking-tight leading-tight">
                Volunteer<span className="text-[#4285F4]">AI</span>
              </span>
              <span className="text-[10px] text-[#70757a] font-medium uppercase tracking-[0.05em]">
                Solution Challenge
              </span>
            </div>
          </Link>

          {/* Desktop Links - Minimalist & Spaced */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? 'bg-[#e8f0fe] text-[#1a73e8]' 
                      : 'text-[#5f6368] hover:bg-[#f1f3f4] hover:text-[#202124]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Utility Icons (Hidden on mobile) */}
          <div className="hidden sm:flex items-center gap-1 text-[#5f6368]">
            <button className="p-2 hover:bg-[#f1f3f4] rounded-full transition-colors">
              <Search size={20} />
            </button>
            <button className="p-2 hover:bg-[#f1f3f4] rounded-full transition-colors">
              <Bell size={20} />
            </button>
          </div>

          {/* Primary Action: Report Need */}
          <Link
            href="/intake"
            className="hidden sm:flex px-5 py-2 text-sm font-medium text-[#1a73e8] border border-[#dadce0] rounded-full hover:bg-[#f8f9fa] transition-all"
          >
            Report a Need
          </Link>

          {/* SOS - Distinctive but High-Class */}
          <Link
            href="/sos"
            className="flex items-center gap-2 px-4 py-2 bg-[#d93025] hover:bg-[#b22a22] text-white text-sm font-semibold rounded-full transition-shadow hover:shadow-lg active:shadow-inner"
          >
            <AlertTriangle size={16} fill="white" className="text-[#d93025]" />
            <span className="hidden xs:inline">SOS</span>
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-[#5f6368] hover:bg-[#f1f3f4] rounded-full transition-colors"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div className={`
        lg:hidden absolute top-full left-0 w-full bg-white border-b border-[#dadce0] transition-all duration-300 ease-in-out overflow-hidden
        ${open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}
      `}>
        <div className="px-4 py-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 text-base font-medium text-[#3c4043] hover:bg-[#f1f3f4] rounded-xl transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 mt-4 border-t border-[#f1f3f4] grid grid-cols-2 gap-3">
             <Link
              href="/intake"
              onClick={() => setOpen(false)}
              className="flex justify-center items-center px-4 py-3 border border-[#dadce0] text-[#1a73e8] font-medium rounded-xl"
            >
              Report Need
            </Link>
             <Link
              href="/sos"
              onClick={() => setOpen(false)}
              className="flex justify-center items-center gap-2 px-4 py-3 bg-[#d93025] text-white font-bold rounded-xl"
            >
              <AlertTriangle size={18} />
              SOS EMERGENCY
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}