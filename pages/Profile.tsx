
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Navigate } from 'react-router-dom';
import { Calendar, Clock, Image, Camera, Plus, Trash2 } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, appointments, setAppointments, setReviews } = useAppContext();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);

  if (!user) return <Navigate to="/" />;

  const cancelAppointment = (id: string) => {
    setAppointments(prev => prev.filter(app => app.id !== id));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setUploadPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadPreview) return;
    
    const newReview = {
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id,
        userName: user.name,
        rating: 5,
        comment: "Just got my nails done! Loving the results.",
        date: new Date().toLocaleDateString(),
        imageUrl: uploadPreview,
        status: 'pending' as const
    };
    
    setReviews(prev => [...prev, newReview]);
    setIsUploading(false);
    setUploadPreview(null);
    alert("Photo submitted for approval! It will appear in our gallery once reviewed.");
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Profile Sidebar */}
          <div className="md:w-1/3 lg:w-1/4 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-rose-50 text-center">
              <div className="w-24 h-24 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 text-3xl font-bold mx-auto mb-4 border-4 border-white shadow-md">
                {user.name.charAt(0)}
              </div>
              <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-sm text-gray-400 mb-6">{user.email}</p>
              <div className="pt-6 border-t border-rose-50 flex justify-center gap-4">
                  <div className="text-center">
                      <p className="text-xl font-bold text-rose-600">{appointments.length}</p>
                      <p className="text-[10px] uppercase font-bold text-gray-400">Visits</p>
                  </div>
                  <div className="w-px bg-rose-50 h-10" />
                  <div className="text-center">
                      <p className="text-xl font-bold text-rose-600">Luxe</p>
                      <p className="text-[10px] uppercase font-bold text-gray-400">Status</p>
                  </div>
              </div>
            </div>

            <button 
                onClick={() => setIsUploading(true)}
                className="w-full flex items-center justify-center gap-2 bg-rose-600 text-white py-4 rounded-2xl font-bold hover:bg-rose-700 transition-all shadow-lg hover:shadow-rose-100"
            >
                <Camera size={20} />
                Share Your Nails
            </button>
          </div>

          {/* Main Content */}
          <div className="md:w-2/3 lg:w-3/4 space-y-12">
            {/* Upcoming Appointments */}
            <div>
              <h3 className="text-2xl font-serif text-gray-900 mb-6 flex items-center gap-3">
                <Calendar className="text-rose-500" /> My Appointments
              </h3>
              <div className="space-y-4">
                {appointments.length === 0 ? (
                  <div className="bg-rose-50/50 p-12 rounded-3xl border border-dashed border-rose-200 text-center">
                    <p className="text-gray-500 mb-6">You have no upcoming appointments.</p>
                    <a href="#/book" className="text-rose-600 font-bold hover:underline">Book your first session now →</a>
                  </div>
                ) : (
                  appointments.map(app => (
                    <div key={app.id} className="bg-white p-6 rounded-3xl border border-rose-50 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl">
                          <Clock size={24} />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{app.service}</p>
                          <p className="text-sm text-gray-500">{app.date} • {app.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-xs font-bold uppercase tracking-widest">
                          {app.status}
                        </span>
                        <button 
                          onClick={() => cancelAppointment(app.id)}
                          className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                          title="Cancel Appointment"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Photo Upload Modal (Overlay-style in profile) */}
            {isUploading && (
                <div className="fixed inset-0 z-[110] bg-black/60 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in duration-300">
                        <div className="p-8">
                            <div className="flex justify-between items-center mb-6">
                                <h4 className="text-2xl font-serif text-rose-900">Upload Your Results</h4>
                                <button onClick={() => setIsUploading(false)} className="text-gray-400 hover:text-gray-600"><Plus className="rotate-45" /></button>
                            </div>
                            
                            <form onSubmit={handleReviewSubmit} className="space-y-6">
                                <div 
                                    className="border-2 border-dashed border-rose-100 rounded-2xl h-64 flex flex-col items-center justify-center cursor-pointer hover:bg-rose-50 transition-all overflow-hidden relative"
                                    onClick={() => document.getElementById('photo-upload')?.click()}
                                >
                                    {uploadPreview ? (
                                        <img src={uploadPreview} className="w-full h-full object-cover" />
                                    ) : (
                                        <>
                                            <Image size={48} className="text-rose-200 mb-4" />
                                            <p className="text-gray-400 text-sm">Click to select photo</p>
                                        </>
                                    )}
                                    <input id="photo-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                                </div>
                                
                                <textarea 
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none transition-all"
                                    placeholder="Add a comment about your experience..."
                                    rows={3}
                                />
                                
                                <button type="submit" disabled={!uploadPreview} className="w-full bg-rose-600 text-white py-4 rounded-xl font-bold disabled:opacity-50">
                                    Submit for Approval
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
