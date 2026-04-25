// import Link from 'next/link';
// import { ArrowRight, Zap, Users, TrendingUp, CheckCircle, Lightbulb, MapPin } from 'lucide-react';

// export default function Home() {
//   return (
//     <div className="bg-white">
//       {/* Hero Section - Google Style */}
//       <section className="relative overflow-hidden pt-20 pb-24">
//         {/* Gradient background with subtle Google colors */}
//         <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 -z-10"></div>
        
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <div className="inline-block mb-6 px-4 py-2 bg-blue-100 rounded-full">
//               <span className="text-blue-700 text-sm font-semibold">🚀 Powered by Google AI</span>
//             </div>
            
//             <h1 className="text-6xl sm:text-7xl font-bold mb-8 tracking-tight">
//               <span className="text-gray-900">AI-Powered</span>
//               <br />
//               <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-600 bg-clip-text text-transparent">
//                 Volunteer Matching
//               </span>
//             </h1>
            
//             <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
//               Connect skilled volunteers with urgent community needs in real-time. 
//               Smart urgency scoring, AI matching, and instant mobilization for crisis response.
//             </p>
            
//             <div className="flex gap-4 justify-center flex-wrap">
//               <Link href="/dashboard" className="btn-primary inline-flex items-center gap-3">
//                 <span>Explore Platform</span>
//                 <ArrowRight size={20} />
//               </Link>
//               <Link href="/needs" className="btn-secondary inline-flex items-center gap-2">
//                 <span>View Open Needs</span>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Section - Material Design Grid */}
//       <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
//         <div className="mb-16">
//           <h2 className="text-5xl font-bold text-gray-900 mb-4">
//             How It Works
//           </h2>
//           <p className="text-xl text-gray-600">
//             Intelligent matching powered by Gemini AI and Google Cloud
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {/* Feature 1 - Urgency Scoring */}
//           <div className="card group cursor-pointer">
//             <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-orange-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
//               <Zap className="text-red-600" size={32} />
//             </div>
//             <h3 className="text-xl font-bold text-gray-900 mb-3">Urgency Scoring</h3>
//             <p className="text-gray-600 mb-4 leading-relaxed">
//               Gemini AI instantly calculates urgency (1-100) using recency, population impact, and geographic concentration.
//             </p>
//             <div className="flex items-center text-blue-600 font-semibold text-sm">
//               <CheckCircle size={18} className="mr-2" />
//               Real-time updates
//             </div>
//           </div>

//           {/* Feature 2 - Smart Matching */}
//           <div className="card group cursor-pointer">
//             <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
//               <Users className="text-blue-600" size={32} />
//             </div>
//             <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Matching</h3>
//             <p className="text-gray-600 mb-4 leading-relaxed">
//               Volunteer skills, availability, and location matched with needs using advanced Gemini AI algorithms.
//             </p>
//             <div className="flex items-center text-blue-600 font-semibold text-sm">
//               <CheckCircle size={18} className="mr-2" />
//               Optimized results
//             </div>
//           </div>

//           {/* Feature 3 - Impact Analytics */}
//           <div className="card group cursor-pointer">
//             <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
//               <TrendingUp className="text-green-600" size={32} />
//             </div>
//             <h3 className="text-xl font-bold text-gray-900 mb-3">Impact Analytics</h3>
//             <p className="text-gray-600 mb-4 leading-relaxed">
//               Real-time dashboards and auto-generated reports for stakeholders, donors, and community impact tracking.
//             </p>
//             <div className="flex items-center text-blue-600 font-semibold text-sm">
//               <CheckCircle size={18} className="mr-2" />
//               Live metrics
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Capabilities Section */}
//       <section className="bg-gray-50 py-24">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h2 className="text-5xl font-bold text-gray-900 mb-16 text-center">
//             Powered by Google Services
//           </h2>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {/* Gemini AI */}
//             <div className="bg-white rounded-2xl p-8 shadow-elevation-2">
//               <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
//                 <Lightbulb className="text-blue-600" size={28} />
//               </div>
//               <h3 className="text-lg font-bold text-gray-900 mb-2">Gemini 1.5 Flash</h3>
//               <p className="text-gray-600">AI-powered matching and urgency scoring</p>
//             </div>

//             {/* Firestore */}
//             <div className="bg-white rounded-2xl p-8 shadow-elevation-2">
//               <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
//                 <MapPin className="text-orange-600" size={28} />
//               </div>
//               <h3 className="text-lg font-bold text-gray-900 mb-2">Firestore</h3>
//               <p className="text-gray-600">Real-time database for needs and volunteers</p>
//             </div>

//             {/* Cloud Vision */}
//             <div className="bg-white rounded-2xl p-8 shadow-elevation-2">
//               <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
//                 <Zap className="text-red-600" size={28} />
//               </div>
//               <h3 className="text-lg font-bold text-gray-900 mb-2">Cloud Vision</h3>
//               <p className="text-gray-600">OCR for handwritten survey forms</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section - Google Style */}
//       <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h2 className="text-4xl font-bold text-white mb-6">
//             Ready to Make an Impact?
//           </h2>
//           <p className="text-xl text-blue-100 mb-10">
//             Join our community of skilled volunteers and help respond to crises in real-time.
//           </p>
//           <div className="flex gap-4 justify-center flex-wrap">
//             <Link href="/volunteers" className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-full hover:bg-blue-50 transition-all shadow-elevation-2">
//               Register as Volunteer
//             </Link>
//             <Link href="/intake" className="bg-blue-500 text-white font-semibold py-3 px-8 rounded-full hover:bg-blue-400 transition-all shadow-elevation-2">
//               Report a Need
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
//           <div>
//             <p className="text-5xl font-bold text-blue-600 mb-2">1000+</p>
//             <p className="text-gray-600 text-lg">Volunteers Connected</p>
//           </div>
//           <div>
//             <p className="text-5xl font-bold text-blue-600 mb-2">500+</p>
//             <p className="text-gray-600 text-lg">Needs Fulfilled</p>
//           </div>
//           <div>
//             <p className="text-5xl font-bold text-blue-600 mb-2">50K+</p>
//             <p className="text-gray-600 text-lg">People Helped</p>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }




////------gemini ui-----///
import Link from 'next/link';
import { ArrowRight, Zap, Users, TrendingUp, CheckCircle, Lightbulb, MapPin, Globe, Shield } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] selection:bg-blue-100 selection:text-blue-700">
      {/* Top Brand Bar */}
      <div className="h-1.5 w-full flex">
        <div className="h-full w-1/4 bg-[#4285F4]"></div>
        <div className="h-full w-1/4 bg-[#EA4335]"></div>
        <div className="h-full w-1/4 bg-[#FBBC05]"></div>
        <div className="h-full w-1/4 bg-[#34A853]"></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden bg-white">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-50/50 blur-[120px]"></div>
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-green-50/50 blur-[100px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-8 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <span className="text-blue-700 text-xs font-medium uppercase tracking-wider">Built for Google Solution Challenge 2026</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-semibold text-[#202124] tracking-tight mb-8 max-w-4xl leading-[1.1]">
              Connecting skills to <span className="text-[#1a73e8]">community needs</span> with Google AI.
            </h1>

            <p className="text-lg md:text-xl text-[#5f6368] mb-12 max-w-2xl leading-relaxed">
              An intelligent ecosystem utilizing Gemini 1.5 Flash to mobilize specialized volunteers for real-time crisis response and community growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <Link href="/dashboard" 
                className="group px-8 py-3.5 bg-[#1a73e8] text-white rounded-full font-medium transition-all hover:bg-[#1765cc] hover:shadow-lg hover:shadow-blue-200 flex items-center gap-2">
                Launch Platform
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/needs" 
                className="px-8 py-3.5 text-[#1a73e8] border border-gray-200 rounded-full font-medium hover:bg-gray-50 transition-colors">
                View Live Needs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-semibold text-[#202124] mb-4">Intelligence at the core</h2>
            <p className="text-[#5f6368] text-lg">Leveraging Google's most capable models to ensure every volunteer hour makes a measurable impact.</p>
          </div>
          <div className="hidden md:block h-[1px] flex-grow mx-8 bg-gray-200"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Main Feature - Gemini Matching */}
          <div className="md:col-span-8 bg-white border border-gray-100 rounded-[2.5rem] p-10 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Zap size={120} className="text-blue-600" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <Zap size={24} />
                </div>
                <h3 className="text-2xl font-semibold text-[#202124] mb-4">Gemini-Driven Urgency Scoring</h3>
                <p className="text-[#5f6368] text-lg leading-relaxed max-w-md">
                  Our custom RAG pipeline analyzes incoming reports to calculate a dynamic Urgency Score (1-100) based on location density and severity.
                </p>
              </div>
              <div className="mt-8 flex gap-3">
                <span className="px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">Real-time Analysis</span>
                <span className="px-4 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-medium">98% Accuracy</span>
              </div>
            </div>
          </div>

          {/* Secondary Feature - Verification */}
          <div className="md:col-span-4 bg-[#202124] rounded-[2.5rem] p-10 text-white shadow-xl flex flex-col justify-between">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
              <Shield size={24} className="text-blue-400" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-white">Trust & Safety</h3>
              <p className="text-gray-400 leading-relaxed">
                Automated volunteer vetting using Cloud Vision OCR for credential verification.
              </p>
            </div>
          </div>

          {/* Third Feature - Impact */}
          <div className="md:col-span-4 bg-white border border-gray-100 rounded-[2.5rem] p-10 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6">
              <TrendingUp size={24} />
            </div>
            <h3 className="text-xl font-semibold text-[#202124] mb-3">Impact Metrics</h3>
            <p className="text-[#5f6368] leading-relaxed">
              Visualize community growth through Looker-integrated dashboards.
            </p>
          </div>

          {/* Fourth Feature - Scalability */}
          <div className="md:col-span-8 bg-[#E8F0FE] rounded-[2.5rem] p-10 border border-blue-100 flex items-center gap-8">
            <div className="hidden sm:flex shrink-0 w-24 h-24 bg-white rounded-[2rem] items-center justify-center shadow-sm">
              <Globe size={40} className="text-[#1a73e8]" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#1a73e8] mb-2">Global Scale, Local Reach</h3>
              <p className="text-blue-800/70 leading-relaxed">
                Deployed on Google Cloud with multi-region availability, ensuring the platform remains online during regional disasters when it's needed most.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Horizontal Scroll (Simplified) */}
      <section className="bg-white py-20 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-medium text-[#5f6368] uppercase tracking-[0.2em] mb-12">Powered by the Google Ecosystem</p>
          <div className="flex flex-wrap justify-center gap-x-16 gap-y-10 opacity-60 grayscale hover:grayscale-0 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-md"></div>
              <span className="font-semibold text-gray-700">Google Cloud</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-500 rounded-md"></div>
              <span className="font-semibold text-gray-700">Firebase</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-cyan-400 rounded-md"></div>
              <span className="font-semibold text-gray-700">Gemini AI</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-md"></div>
              <span className="font-semibold text-gray-700">Flutter</span>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="bg-[#1a73e8] rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl shadow-blue-200">
           {/* Abstract Circle Decoration */}
           <div className="absolute top-[-50%] right-[-10%] w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
           
           <h2 className="text-4xl md:text-5xl font-semibold mb-6">Ready to make an impact?</h2>
           <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto">
             Join thousands of volunteers using technology to build a more resilient future.
           </p>
           <div className="flex flex-wrap gap-4 justify-center">
             <Link href="/register" className="px-10 py-4 bg-white text-[#1a73e8] rounded-full font-bold hover:bg-blue-50 transition-all transform hover:scale-105">
               Get Started for Free
             </Link>
             <Link href="/docs" className="px-10 py-4 bg-blue-600/50 text-white border border-white/20 rounded-full font-medium hover:bg-blue-600/70 transition-all">
               Read Whitepaper
             </Link>
           </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#1a73e8] rounded-full"></div>
            <span className="font-medium text-[#202124]">VolunteerAI</span>
          </div>
          <p className="text-sm text-[#5f6368]">© 2026 Google Solution Challenge Entry. Designed for social impact.</p>
        </div>
      </footer>
    </div>
  );
}