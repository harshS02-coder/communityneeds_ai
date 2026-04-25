// 'use client';

// import { useState } from 'react';

// export default function Volunteers() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     skills: '',
//     availability: 'flexible',
//   });

//   const handleChange = (e: any) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e: any) => {
//     e.preventDefault();
//     console.log('Volunteer signup:', formData);
//     alert('Thank you for volunteering! We will contact you soon.');
//     setFormData({
//       name: '',
//       email: '',
//       phone: '',
//       skills: '',
//       availability: 'flexible',
//     });
//   };

//   return (
//     <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//       <div className="card">
//         <h1 className="text-3xl font-bold text-gray-900 mb-2">Volunteer Registration</h1>
//         <p className="text-gray-600 mb-8">
//           Join our network and help make a difference in your community.
//         </p>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Full Name
//             </label>
//             <input
//               type="text"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               required
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
//               placeholder="John Doe"
//             />
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
//                 placeholder="john@example.com"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Phone
//               </label>
//               <input
//                 type="tel"
//                 name="phone"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
//                 placeholder="+91 XXXXX XXXXX"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Skills (comma-separated)
//             </label>
//             <input
//               type="text"
//               name="skills"
//               value={formData.skills}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
//               placeholder="e.g., Medical, Logistics, Communication"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Availability
//             </label>
//             <select
//               name="availability"
//               value={formData.availability}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
//             >
//               <option value="flexible">Flexible Schedule</option>
//               <option value="weekends">Weekends Only</option>
//               <option value="evenings">Evenings Only</option>
//               <option value="fulltime">Full-time</option>
//             </select>
//           </div>

//           <button type="submit" className="w-full btn-primary">
//             Register as Volunteer
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }


// 'use client';

// import { useState } from 'react';
// import { 
//   CheckCircle2, 
//   Heart, 
//   Globe, 
//   Zap, 
//   Users, 
//   ArrowRight, 
//   ShieldCheck, 
//   Award 
// } from 'lucide-react';

// export default function Volunteers() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     skills: '',
//     availability: 'flexible',
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     alert('Welcome to the team! Your profile is being processed by Gemini.');
//     setFormData({ name: '', email: '', phone: '', skills: '', availability: 'flexible' });
//   };

//   return (
//     <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      
//       {/* Left Section: The Registration Form */}
//       <section className="lg:w-1/2 flex items-center justify-center p-8 lg:p-24 bg-white">
//         <div className="max-w-md w-full">
//           <div className="mb-10">
//             <h1 className="text-3xl font-semibold text-[#202124] mb-3 tracking-tight">Join the Mission</h1>
//             <p className="text-[#5f6368]">Fill out your details to start contributing to community resilience.</p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div className="space-y-2">
//               <label className="text-sm font-medium text-[#3c4043]">Full Name</label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-4 py-3 border border-[#dadce0] rounded-lg focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-50 outline-none transition-all placeholder:text-gray-300"
//                 placeholder="Enter your name"
//               />
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-[#3c4043]">Email Address</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-3 border border-[#dadce0] rounded-lg focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-50 outline-none transition-all"
//                   placeholder="name@gmail.com"
//                 />
//               </div>
//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-[#3c4043]">Phone</label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 border border-[#dadce0] rounded-lg focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-50 outline-none transition-all"
//                   placeholder="+91"
//                 />
//               </div>
//             </div>

//             <div className="space-y-2">
//               <label className="text-sm font-medium text-[#3c4043]">Primary Skills</label>
//               <input
//                 type="text"
//                 name="skills"
//                 value={formData.skills}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-[#dadce0] rounded-lg focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-50 outline-none transition-all"
//                 placeholder="e.g. Medical, Tech, Logistics"
//               />
//             </div>

//             <div className="space-y-2">
//               <label className="text-sm font-medium text-[#3c4043]">Availability</label>
//               <select
//                 name="availability"
//                 value={formData.availability}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-[#dadce0] bg-white rounded-lg focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-50 outline-none transition-all appearance-none cursor-pointer"
//               >
//                 <option value="flexible">Flexible</option>
//                 <option value="weekends">Weekends</option>
//                 <option value="evenings">Evenings</option>
//                 <option value="fulltime">Full-time</option>
//               </select>
//             </div>

//             <button 
//               type="submit" 
//               className="w-full py-4 bg-[#1a73e8] text-white font-semibold rounded-full hover:bg-[#1765cc] transition-all flex items-center justify-center gap-2 group shadow-lg shadow-blue-100"
//             >
//               Complete Registration
//               <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
//             </button>
//           </form>
          
//           <p className="mt-8 text-center text-xs text-[#70757a]">
//             By registering, you agree to our Community Guidelines and Privacy Policy.
//           </p>
//         </div>
//       </section>

//       {/* Right Section: Branding & Motivation (Light Positive Color) */}
//       <section className="lg:w-1/2 bg-[#E8F0FE] flex items-center justify-center p-8 lg:p-24 relative overflow-hidden">
//         {/* Decorative background shapes */}
//         <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-white/40 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-[-5%] left-[-5%] w-48 h-48 bg-blue-200/30 rounded-full blur-2xl"></div>

//         <div className="max-w-lg relative z-10">
//           {/* Logo Branding */}
//           <div className="flex items-center gap-3 mb-16">
//             <div className="w-12 h-12 bg-[#1a73e8] rounded-2xl flex items-center justify-center shadow-md">
//               <span className="text-white font-bold text-2xl">V</span>
//             </div>
//             <div>
//               <h2 className="text-xl font-semibold text-[#1a73e8]">VolunteerAI</h2>
//               <p className="text-[10px] font-bold text-[#1a73e8]/70 uppercase tracking-widest">Powered by Google Cloud</p>
//             </div>
//           </div>

//           {/* What will they do? */}
//           <div className="mb-12">
//             <h3 className="text-sm font-bold text-[#1a73e8] uppercase tracking-wider mb-6">What you'll do</h3>
//             <div className="space-y-6">
//               {[
//                 { icon: <Zap size={20} />, text: "Respond to real-time community alerts" },
//                 { icon: <Globe size={20} />, text: "Use specialized skills for social impact" },
//                 { icon: <Users size={20} />, text: "Collaborate with local relief organizations" },
//               ].map((item, i) => (
//                 <div key={i} className="flex items-start gap-4">
//                   <div className="mt-1 text-[#1a73e8] bg-white p-2 rounded-lg shadow-sm">{item.icon}</div>
//                   <p className="text-lg text-[#3c4043] leading-tight">{item.text}</p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Benefits Section */}
//           <div className="bg-white/60 backdrop-blur-md rounded-[32px] p-10 border border-white/50">
//             <h3 className="text-sm font-bold text-[#1a73e8] uppercase tracking-wider mb-6">Why Join Us?</h3>
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//               {[
//                 { icon: <Heart className="text-red-500" />, title: "Make Impact", desc: "See direct results" },
//                 { icon: <Award className="text-yellow-600" />, title: "Earn XP", desc: "Unlock exclusive badges" },
//                 { icon: <ShieldCheck className="text-green-600" />, title: "Vetted", desc: "Safe, verified platform" },
//                 { icon: <Users className="text-blue-600" />, title: "Network", desc: "Meet fellow heroes" },
//               ].map((benefit, i) => (
//                 <div key={i} className="flex flex-col gap-1">
//                   <div className="mb-1">{benefit.icon}</div>
//                   <h4 className="font-semibold text-[#202124] text-[15px]">{benefit.title}</h4>
//                   <p className="text-[#5f6368] text-xs">{benefit.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }


//gemini ui --//
'use client';

import { useState } from 'react';
import { 
  Heart, 
  Globe, 
  Zap, 
  Users, 
  ArrowRight, 
  ShieldCheck, 
  Award,
  Sparkles
} from 'lucide-react';

export default function Volunteers() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skills: '',
    availability: 'flexible',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Profile submitted to Gemini for verification!');
  };

  return (
    /* Parent Container: Centers everything and provides a background color to contrast the floating card */
    <div className="min-h-screen bg-[#f1f3f4] flex items-center justify-center p-4 md:p-10">
      
      {/* The Floating Card: Combined Registration and Motivation */}
      <div className="w-full max-w-6xl bg-white rounded-[40px] shadow-[0_24px_80px_rgba(0,0,0,0.07)] overflow-hidden flex flex-col lg:flex-row border border-[#dadce0]">
        
        {/* Section 1: Registration Form (White Side) */}
        <section className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
          <div className="max-w-sm mx-auto w-full">
            <div className="mb-10">
              <div className="flex items-center gap-2 text-[#1a73e8] font-bold text-xs uppercase tracking-widest mb-4">
                <Sparkles size={16} />
                <span>Impact Awaits</span>
              </div>
              <h1 className="text-3xl font-semibold text-[#202124] tracking-tight">Become a Hero</h1>
              <p className="mt-2 text-[#5f6368] text-sm">Join a global network of skilled responders.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#70757a] uppercase ml-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#dadce0] rounded-xl focus:border-[#1a73e8] focus:bg-white focus:ring-4 focus:ring-blue-50 outline-none transition-all"
                  placeholder="e.g. John Doe"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#70757a] uppercase ml-1">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#dadce0] rounded-xl focus:border-[#1a73e8] focus:bg-white focus:ring-4 focus:ring-blue-50 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#70757a] uppercase ml-1">Key Expertise</label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#dadce0] rounded-xl focus:border-[#1a73e8] focus:bg-white focus:ring-4 focus:ring-blue-50 outline-none transition-all"
                  placeholder="Medical, Logistics, etc."
                />
              </div>

              <div className="space-y-1.5 pb-2">
                <label className="text-xs font-bold text-[#70757a] uppercase ml-1">Availability</label>
                <select
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#dadce0] rounded-xl focus:border-[#1a73e8] focus:bg-white focus:ring-4 focus:ring-blue-50 outline-none transition-all appearance-none cursor-pointer"
                >
                  <option value="flexible">Flexible</option>
                  <option value="weekends">Weekends</option>
                  <option value="fulltime">Full-time</option>
                </select>
              </div>

              <button 
                type="submit" 
                className="w-full py-4 bg-[#1a73e8] text-white font-bold rounded-2xl hover:bg-[#1765cc] transition-all flex items-center justify-center gap-2 group shadow-xl shadow-blue-100 active:scale-[0.98]"
              >
                Launch Application
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </section>

        {/* Section 2: Branding & Motivation (Floating Blue Side) */}
        <section className="lg:w-1/2 bg-[#E8F0FE] p-8 md:p-16 flex items-center relative overflow-hidden">
          {/* Subtle Background Blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10 w-full max-w-md mx-auto">
            {/* Logo */}
            <div className="flex items-center gap-4 mb-12">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-blue-100">
                <div className="w-8 h-8 bg-[#1a73e8] rounded-lg flex items-center justify-center">
                  <span className="text-white font-black text-xl">V</span>
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-[#1a73e8] leading-none">VolunteerAI</h2>
                <p className="text-[10px] font-black text-[#1a73e8]/60 uppercase tracking-[0.2em] mt-1">Solution Challenge 2026</p>
              </div>
            </div>

            {/* Motivation points */}
            <div className="space-y-8 mb-12">
              <div className="flex gap-4">
                 <div className="p-2 bg-white rounded-xl shadow-sm h-fit text-[#1a73e8]"><Zap size={20} /></div>
                 <div>
                   <h4 className="font-bold text-[#202124] text-sm mb-1">Real-time Response</h4>
                   <p className="text-sm text-[#5f6368] leading-snug">Gemini AI instantly matches your skills to local crises for immediate action.</p>
                 </div>
              </div>
              <div className="flex gap-4">
                 <div className="p-2 bg-white rounded-xl shadow-sm h-fit text-[#1a73e8]"><Users size={20} /></div>
                 <div>
                   <h4 className="font-bold text-[#202124] text-sm mb-1">Global Community</h4>
                   <p className="text-sm text-[#5f6368] leading-snug">Join 2,000+ volunteers verified through secure Google Cloud protocols.</p>
                 </div>
              </div>
            </div>

            {/* Benefits Bento Box */}
            <div className="bg-white/40 backdrop-blur-lg rounded-[32px] p-8 border border-white/60">
              <h3 className="text-xs font-black text-[#1a73e8] uppercase tracking-widest mb-6 text-center">Exclusive Member Benefits</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm text-red-500">
                    <Heart size={18} fill="currentColor" />
                  </div>
                  <p className="text-[11px] font-bold text-[#3c4043]">Direct Impact</p>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm text-yellow-500">
                    <Award size={18} fill="currentColor" />
                  </div>
                  <p className="text-[11px] font-bold text-[#3c4043]">Official Badges</p>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm text-green-500">
                    <ShieldCheck size={18} />
                  </div>
                  <p className="text-[11px] font-bold text-[#3c4043]">Safe & Vetted</p>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm text-blue-500">
                    <Globe size={18} />
                  </div>
                  <p className="text-[11px] font-bold text-[#3c4043]">Global Reach</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}