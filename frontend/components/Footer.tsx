// export default function Footer() {
//   return (
//     <footer className="bg-white border-t border-gray-200 mt-20">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
//           {/* Brand Column */}
//           <div>
//             <div className="flex items-center gap-2 mb-4">
//               <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
//                 <span className="text-white font-bold text-sm">C</span>
//               </div>
//               <span className="font-bold text-gray-900">Community Needs</span>
//             </div>
//             <p className="text-gray-600 text-sm leading-relaxed">
//               AI-powered volunteer matching platform for crisis response and community support.
//             </p>
//           </div>

//           {/* Platform Links */}
//           <div>
//             <h4 className="font-semibold text-gray-900 mb-4 text-sm">Platform</h4>
//             <ul className="space-y-3 text-sm">
//               <li><a href="/dashboard" className="text-gray-600 hover:text-blue-600 transition">Dashboard</a></li>
//               <li><a href="/volunteers" className="text-gray-600 hover:text-blue-600 transition">Volunteers</a></li>
//               <li><a href="/intake" className="text-gray-600 hover:text-blue-600 transition">Report Need</a></li>
//               <li><a href="/impact" className="text-gray-600 hover:text-blue-600 transition">Impact</a></li>
//             </ul>
//           </div>

//           {/* Resources */}
//           <div>
//             <h4 className="font-semibold text-gray-900 mb-4 text-sm">Resources</h4>
//             <ul className="space-y-3 text-sm">
//               <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Documentation</a></li>
//               <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">API Reference</a></li>
//               <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">FAQ</a></li>
//               <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Support</a></li>
//             </ul>
//           </div>

//           {/* Legal */}
//           <div>
//             <h4 className="font-semibold text-gray-900 mb-4 text-sm">Legal</h4>
//             <ul className="space-y-3 text-sm">
//               <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Privacy</a></li>
//               <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Terms</a></li>
//               <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Cookies</a></li>
//               <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Contact</a></li>
//             </ul>
//           </div>

//           {/* Social Links */}
//           <div>
//             <h4 className="font-semibold text-gray-900 mb-4 text-sm">Connect</h4>
//             <ul className="space-y-3 text-sm">
//               <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Twitter</a></li>
//               <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">LinkedIn</a></li>
//               <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">GitHub</a></li>
//               <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Email</a></li>
//             </ul>
//           </div>
//         </div>

//         {/* Bottom Section */}
//         <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
//           <p className="text-gray-600 text-sm">
//             &copy; 2026 Community Needs. Built with Google Cloud for good.
//           </p>
//           <div className="flex gap-6 mt-4 md:mt-0">
//             <a href="#" className="text-gray-600 hover:text-blue-600 transition text-sm">Privacy Policy</a>
//             <a href="#" className="text-gray-600 hover:text-blue-600 transition text-sm">Terms of Service</a>
//             <a href="#" className="text-gray-600 hover:text-blue-600 transition text-sm">Site Map</a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }


///---gemini ui--///

import Link from 'next/link';
import { Github, Twitter, Linkedin, Mail, Globe, ExternalLink } from 'lucide-react';

const footerLinks = {
  platform: [
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Open Needs', href: '/needs' },
    { label: 'Volunteer Directory', href: '/volunteers' },
    { label: 'Impact Analytics', href: '/impact' },
    { label: 'Leaderboard', href: '/leaderboard' },
  ],
  resources: [
    { label: 'Documentation', href: '#' },
    { label: 'Gemini AI Implementation', href: '#' },
    { label: 'Developer Guide', href: '#' },
    { label: 'Community Forum', href: '#' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ]
};

export default function Footer() {
  return (
    <footer className="bg-[#f8f9fa] border-t border-[#dadce0] mt-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-16">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand & Mission - Takes 4/12 cols */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-7 h-7 bg-[#4285F4] rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">V</span>
              </div>
              <span className="text-xl font-medium text-[#3c4043] tracking-tight">
                Volunteer<span className="text-[#4285F4]">AI</span>
              </span>
            </div>
            <p className="text-[#5f6368] text-[15px] leading-relaxed mb-6 max-w-sm">
              An official submission for the Google Solution Challenge 2026. Leveraging Gemini 1.5 Flash to create a resilient infrastructure for global community support.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white border border-[#dadce0] rounded-full text-[#5f6368] hover:text-[#1a73e8] hover:border-[#1a73e8] transition-all shadow-sm">
                <Github size={18} />
              </a>
              <a href="#" className="p-2 bg-white border border-[#dadce0] rounded-full text-[#5f6368] hover:text-[#1a73e8] hover:border-[#1a73e8] transition-all shadow-sm">
                <Linkedin size={18} />
              </a>
              <a href="#" className="p-2 bg-white border border-[#dadce0] rounded-full text-[#5f6368] hover:text-[#1a73e8] hover:border-[#1a73e8] transition-all shadow-sm">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Links Sections - Takes 6/12 cols */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-[14px] font-semibold text-[#3c4043] uppercase tracking-wider mb-6">Platform</h4>
              <ul className="space-y-4">
                {footerLinks.platform.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[14px] text-[#5f6368] hover:text-[#202124] hover:underline decoration-[#1a73e8] underline-offset-4 transition-all">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[14px] font-semibold text-[#3c4043] uppercase tracking-wider mb-6">Resources</h4>
              <ul className="space-y-4">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[14px] text-[#5f6368] hover:text-[#202124] hover:underline decoration-[#1a73e8] underline-offset-4 transition-all">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[14px] font-semibold text-[#3c4043] uppercase tracking-wider mb-6">Legal</h4>
              <ul className="space-y-4">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[14px] text-[#5f6368] hover:text-[#202124] hover:underline decoration-[#1a73e8] underline-offset-4 transition-all">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Support/Cloud Badge - Takes 2/12 cols */}
          <div className="lg:col-span-2 flex flex-col items-start lg:items-end">
            <div className="bg-white border border-[#dadce0] rounded-2xl p-4 shadow-sm w-full">
              <p className="text-[10px] font-bold text-[#70757a] uppercase mb-3">Powered By</p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-[#3c4043]">
                   <div className="w-2 h-2 rounded-full bg-[#4285F4]"></div>
                   Gemini 1.5 Flash
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#3c4043]">
                   <div className="w-2 h-2 rounded-full bg-[#FBBC05]"></div>
                   Firebase Auth
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#3c4043]">
                   <div className="w-2 h-2 rounded-full bg-[#34A853]"></div>
                   Google Cloud
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="border-t border-[#dadce0] pt-10 flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-8 text-[13px] text-[#5f6368]">
            <span className="flex items-center gap-2 hover:text-[#202124] cursor-pointer">
              <Globe size={16} />
              English (United States)
            </span>
            <Link href="#" className="hover:text-[#202124]">About VolunteerAI</Link>
            <Link href="#" className="hover:text-[#202124]">Google Solution Challenge</Link>
          </div>

          <div className="flex items-center gap-6">
            <p className="text-[13px] text-[#70757a]">
              &copy; 2026 VolunteerAI Platform. Not an official Google product.
            </p>
            <div className="hidden sm:flex items-center gap-4 border-l border-[#dadce0] pl-6">
               <Mail size={18} className="text-[#5f6368] hover:text-[#1a73e8] cursor-pointer" />
               <span className="text-[13px] font-medium text-[#1a73e8] cursor-pointer flex items-center gap-1">
                 Help Center <ExternalLink size={14} />
               </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}