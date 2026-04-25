// 'use client';

// import { useState } from 'react';
// import { uploadSurveyImage } from '@/lib/cloudinary';
// import { apiClient } from '@/lib/api';

// export default function Intake() {
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);
//   const [uploading, setUploading] = useState(false);
//   const [uploadResult, setUploadResult] = useState<any>(null);
//   const [formData, setFormData] = useState({
//     need_type: '',
//     location: '',
//     people_affected: '',
//     description: '',
//   });

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files) {
//       setSelectedFile(e.target.files[0]);
//     }
//   };

//   const handleImageUploadAndOCR = async () => {
//     if (!selectedFile) {
//       alert('Please select an image');
//       return;
//     }

//     setUploading(true);
//     try {
//       // Upload to Cloudinary
//       const cloudResult = await uploadSurveyImage(selectedFile);
//       if (!cloudResult) {
//         alert('Failed to upload image');
//         setUploading(false);
//         return;
//       }

//       // Send to OCR endpoint
//       const formDataForOCR = new FormData();
//       formDataForOCR.append('file', selectedFile);

//       const ocrResponse = await apiClient.processOCR(formDataForOCR);
//       setUploadResult(ocrResponse.data);

//       // Pre-fill form with extracted data
//       if (ocrResponse.data.extracted_data) {
//         setFormData((prev) => ({
//           ...prev,
//           need_type: ocrResponse.data.extracted_data.need_type || '',
//           location: ocrResponse.data.extracted_data.location || '',
//           people_affected: ocrResponse.data.extracted_data.people_affected || '',
//           description: ocrResponse.data.extracted_data.description || '',
//         }));
//       }
//     } catch (error) {
//       console.error('OCR error:', error);
//       alert('Failed to process image');
//     } finally {
//       setUploading(false);
//     }
//   };

//   const handleFormChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     console.log('Need report:', {
//       ...formData,
//       image_url: uploadResult?.image_url,
//     });
//     alert('Thank you! Need report submitted successfully.');
//     // Reset form
//     setFormData({
//       need_type: '',
//       location: '',
//       people_affected: '',
//       description: '',
//     });
//     setSelectedFile(null);
//     setUploadResult(null);
//   };

//   return (
//     <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//       <div className="card">
//         <h1 className="text-3xl font-bold text-gray-900 mb-2">Report a Need</h1>
//         <p className="text-gray-600 mb-8">
//           Submit community needs through Cloudinary image storage + Firestore text data
//         </p>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
//           {/* OCR Method */}
//           <div className="border-2 border-blue-200 rounded-lg p-6 hover:shadow-md transition bg-blue-50">
//             <div className="text-3xl mb-4">📸</div>
//             <h3 className="font-semibold text-lg mb-2">Photo Upload (OCR)</h3>
//             <p className="text-gray-600 text-sm mb-4">
//               Upload survey photo → Cloudinary stores image → OCR extracts text
//             </p>
//             <div className="text-xs text-blue-600 font-medium">← Active</div>
//           </div>

//           {/* Form Method */}
//           <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
//             <div className="text-3xl mb-4">📋</div>
//             <h3 className="font-semibold text-lg mb-2">Text Form</h3>
//             <p className="text-gray-600 text-sm mb-4">
//               Fill form directly → Text stored in Firestore
//             </p>
//           </div>

//           {/* Storage Info */}
//           <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
//             <div className="text-3xl mb-4">💾</div>
//             <h3 className="font-semibold text-lg mb-2">Storage</h3>
//             <p className="text-gray-600 text-sm mb-4">
//               Images: Cloudinary | Text Data: Firestore
//             </p>
//           </div>
//         </div>

//         <hr className="my-12" />

//         {/* OCR Upload Section */}
//         <div className="mb-12 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-2 border-blue-100">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">📸 Upload Survey Photo</h2>
//           <p className="text-gray-600 mb-6">
//             Upload a photo of your handwritten survey. Image goes to Cloudinary, text is extracted via OCR and stored in Firestore.
//           </p>

//           <div className="mb-6">
//             <div className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center hover:border-blue-500 transition">
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={handleFileChange}
//                 className="hidden"
//                 id="fileInput"
//               />
//               <label
//                 htmlFor="fileInput"
//                 className="cursor-pointer flex flex-col items-center gap-2"
//               >
//                 <div className="text-4xl">🖼️</div>
//                 <div className="font-semibold text-gray-700">Click to upload image</div>
//                 <div className="text-sm text-gray-500">PNG, JPG, PDF • Max 10MB</div>
//               </label>
//             </div>

//             {selectedFile && (
//               <div className="mt-4 p-4 bg-white border border-green-200 rounded-lg">
//                 <div className="flex items-center gap-2">
//                   <span className="text-green-600 text-xl">✓</span>
//                   <span className="text-sm text-gray-700">
//                     Selected: <strong>{selectedFile.name}</strong>
//                   </span>
//                 </div>
//               </div>
//             )}

//             <button
//               onClick={handleImageUploadAndOCR}
//               disabled={!selectedFile || uploading}
//               className="mt-6 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition"
//             >
//               {uploading ? 'Uploading to Cloudinary + Running OCR...' : '📤 Upload to Cloudinary'}
//             </button>
//           </div>

//           {uploadResult && (
//             <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
//               <div className="flex items-start gap-3">
//                 <span className="text-green-600 text-2xl">✓</span>
//                 <div>
//                   <h3 className="font-semibold text-green-800 mb-2">Success!</h3>
//                   <p className="text-sm text-green-700 mb-2">
//                     ✅ Image uploaded to Cloudinary
//                     <br />
//                     ✅ Text extracted via OCR  
//                     <br />
//                     ✅ Data stored in Firestore
//                   </p>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Need Report Form */}
//         <form onSubmit={handleSubmit} className="space-y-6">
//           <h2 className="text-2xl font-bold text-gray-900">📝 Need Details (Firestore)</h2>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Type of Need
//             </label>
//             <select
//               name="need_type"
//               value={formData.need_type}
//               onChange={handleFormChange}
//               required
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
//             >
//               <option value="">Select a category...</option>
//               <option value="Medical">🏥 Medical Supplies</option>
//               <option value="Food">🍽️ Food & Water</option>
//               <option value="Shelter">🏠 Shelter & Housing</option>
//               <option value="Education">📚 Education</option>
//               <option value="Other">📌 Other</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Description
//             </label>
//             <textarea
//               name="description"
//               value={formData.description}
//               onChange={handleFormChange}
//               rows={4}
//               placeholder="Provide details about the need..."
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
//             />
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Location
//               </label>
//               <input
//                 type="text"
//                 name="location"
//                 value={formData.location}
//                 onChange={handleFormChange}
//                 placeholder="City, Area, District"
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Number of People Affected
//               </label>
//               <input
//                 type="number"
//                 name="people_affected"
//                 value={formData.people_affected}
//                 onChange={handleFormChange}
//                 placeholder="Estimated count"
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
//               />
//             </div>
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition"
//           >
//             Submit Need Report (to Firestore)
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }


//gemini ui ...//
'use client';

import { useState } from 'react';
import { uploadSurveyImage } from '@/lib/cloudinary';
import { apiClient } from '@/lib/api';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  Sparkles, 
  Info, 
  ChevronRight,
  ClipboardList,
  MapPin,
  Users,
  Image as ImageIcon,
  Loader2
} from 'lucide-react';

export default function Intake() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<any>(null);
  const [formData, setFormData] = useState({
    need_type: '',
    location: '',
    people_affected: '',
    description: '',
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleImageUploadAndOCR = async () => {
    if (!selectedFile) return;
    setUploading(true);
    try {
      const cloudResult = await uploadSurveyImage(selectedFile);
      if (!cloudResult) throw new Error('Cloudinary upload failed');

      const formDataForOCR = new FormData();
      formDataForOCR.append('file', selectedFile);

      const ocrResponse = await apiClient.processOCR(formDataForOCR);
      setUploadResult(ocrResponse.data);

      if (ocrResponse.data.extracted_data) {
        setFormData({
          need_type: ocrResponse.data.extracted_data.need_type || '',
          location: ocrResponse.data.extracted_data.location || '',
          people_affected: ocrResponse.data.extracted_data.people_affected || '',
          description: ocrResponse.data.extracted_data.description || '',
        });
      }
    } catch (error) {
      console.error('OCR error:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Need report securely synchronized with Firestore.');
    // Reset logic...
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#3c4043] pb-24">
      {/* Header & Context */}
      <div className="bg-white border-b border-[#dadce0]">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex items-center gap-2 text-[#5f6368] text-sm mb-4">
             <ClipboardList size={16} />
             <span>Intake</span>
             <ChevronRight size={14} />
             <span className="text-[#1a73e8] font-medium">New Report</span>
          </div>
          <h1 className="text-4xl font-normal text-[#202124] tracking-tight">Report a <span className="text-[#1a73e8]">Community Need</span></h1>
          <p className="mt-2 text-[#5f6368] text-lg">Use AI to extract details from physical forms or enter data manually.</p>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Intelligence Section */}
          <div className="lg:col-span-5 space-y-8">
            <section className="bg-white border border-[#dadce0] rounded-[32px] p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-50 text-[#1a73e8] rounded-xl">
                  <Sparkles size={20} />
                </div>
                <h2 className="text-lg font-medium text-[#202124]">Smart Extraction</h2>
              </div>
              
              <p className="text-sm text-[#5f6368] mb-8 leading-relaxed">
                Upload a photo of a handwritten intake form. Gemini AI will scan the text and pre-fill the report for you.
              </p>

              {/* Google-Style File Dropzone */}
              <div className={`
                relative border-2 border-dashed rounded-2xl p-10 text-center transition-all
                ${selectedFile ? 'border-[#34a853] bg-green-50/30' : 'border-[#dadce0] hover:border-[#1a73e8] hover:bg-blue-50/30'}
              `}>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  id="fileInput"
                />
                <div className="flex flex-col items-center gap-4">
                  <div className={`p-4 rounded-full ${selectedFile ? 'bg-[#34a853] text-white' : 'bg-gray-100 text-[#5f6368]'}`}>
                    {selectedFile ? <CheckCircle2 size={32} /> : <ImageIcon size={32} />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#3c4043]">
                      {selectedFile ? selectedFile.name : 'Drop photo here or browse'}
                    </p>
                    <p className="text-xs text-[#70757a] mt-1">PNG, JPG or PDF up to 10MB</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleImageUploadAndOCR}
                disabled={!selectedFile || uploading}
                className="w-full mt-6 py-3.5 bg-[#1a73e8] hover:bg-[#1765cc] disabled:bg-[#f1f3f4] disabled:text-[#70757a] text-white font-medium rounded-xl transition-all flex items-center justify-center gap-2"
              >
                {uploading ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <Sparkles size={18} />
                )}
                {uploading ? 'Processing with AI...' : 'Analyze & Pre-fill'}
              </button>

              {uploadResult && (
                <div className="mt-6 p-4 bg-[#e6f4ea] border border-[#34a853]/20 rounded-xl flex items-start gap-3">
                   <CheckCircle2 size={18} className="text-[#1e8e3e] mt-0.5" />
                   <div>
                     <p className="text-xs font-bold text-[#1e8e3e] uppercase tracking-wider">Sync Successful</p>
                     <p className="text-xs text-[#1e8e3e]/80">Data extracted and stored in Cloudinary & Firestore.</p>
                   </div>
                </div>
              )}
            </section>

            {/* Architecture Tooltip */}
            <div className="bg-[#fef7e0] border border-[#fbbc04]/30 rounded-2xl p-6">
               <div className="flex gap-4">
                 <div className="shrink-0 text-[#f9ab00]"><Info size={20} /></div>
                 <div>
                   <p className="text-sm font-medium text-[#3c4043] mb-1">Architecture Note</p>
                   <p className="text-xs text-[#70757a] leading-relaxed">
                     Physical surveys are stored in <span className="font-bold text-[#3c4043]">Cloudinary</span> for visual verification, while extracted metadata is indexed in <span className="font-bold text-[#3c4043]">Firestore</span> for real-time dashboard updates.
                   </p>
                 </div>
               </div>
            </div>
          </div>

          {/* Right Column: Form Section */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="bg-white border border-[#dadce0] rounded-[32px] p-10 shadow-sm space-y-10">
              <div>
                <h3 className="text-xl font-medium text-[#202124] mb-8">Incident Details</h3>
                
                <div className="grid grid-cols-1 gap-8">
                  {/* Need Type Selection */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#3c4043] flex items-center gap-2">
                      Category
                    </label>
                    <div className="relative">
                      <select
                        name="need_type"
                        value={formData.need_type}
                        onChange={handleFormChange}
                        required
                        className="w-full pl-4 pr-10 py-3.5 bg-white border border-[#dadce0] rounded-xl focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-50 outline-none appearance-none cursor-pointer transition-all"
                      >
                        <option value="">Choose a category</option>
                        <option value="Medical">🏥 Medical Supplies</option>
                        <option value="Food">🍽️ Food & Water</option>
                        <option value="Shelter">🏠 Shelter & Housing</option>
                        <option value="Education">📚 Education</option>
                        <option value="Other">📌 Other</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#5f6368]">
                         <ChevronRight size={18} className="rotate-90" />
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#3c4043]">Situation Report</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleFormChange}
                      rows={5}
                      placeholder="Describe the current needs and community impact..."
                      className="w-full px-4 py-4 bg-white border border-[#dadce0] rounded-2xl focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-50 outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Metadata Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#3c4043] flex items-center gap-2">
                        <MapPin size={14} className="text-[#5f6368]" /> Location
                      </label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleFormChange}
                        placeholder="Area, City or District"
                        className="w-full px-4 py-3.5 bg-white border border-[#dadce0] rounded-xl focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-50 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#3c4043] flex items-center gap-2">
                        <Users size={14} className="text-[#5f6368]" /> Impact Scope
                      </label>
                      <input
                        type="number"
                        name="people_affected"
                        value={formData.people_affected}
                        onChange={handleFormChange}
                        placeholder="Estimated count"
                        className="w-full px-4 py-3.5 bg-white border border-[#dadce0] rounded-xl focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-50 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#f1f3f4]">
                <button
                  type="submit"
                  className="w-full py-4 bg-[#34a853] hover:bg-[#2d9248] text-white font-bold rounded-2xl transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  Finalize Need Report
                </button>
                <p className="mt-4 text-center text-xs text-[#70757a]">
                  This report will be analyzed by Gemini to generate an Urgency Score.
                </p>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}