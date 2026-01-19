
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Navigate } from 'react-router-dom';
import { Calendar, Users, Star, Layout, Check, X, Eye, FileText, Image as ImageIcon } from 'lucide-react';
import { GALLERY_ITEMS } from '../constants';

const Admin: React.FC = () => {
  const { user, appointments, reviews, setReviews, setAppointments } = useAppContext();
  const [tab, setTab] = useState<'bookings' | 'reviews' | 'portfolio'>('bookings');

  if (!user || user.role !== 'admin') return <Navigate to="/" />;

  const handleReviewAction = (id: string, approve: boolean) => {
    if (approve) {
        setReviews(prev => prev.map(r => r.id === id ? { ...r, status: 'approved' } : r));
    } else {
        setReviews(prev => prev.filter(r => r.id !== id));
    }
  };

  const handleAppointmentAction = (id: string, status: 'confirmed' | 'cancelled') => {
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  return (
    <div className="pt-32 pb-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
                <h1 className="text-4xl font-serif text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-500">Welcome back, {user.name}. Here's what's happening today.</p>
            </div>
            <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-rose-100 overflow-x-auto scrollbar-hide">
                <button 
                    onClick={() => setTab('bookings')}
                    className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${tab === 'bookings' ? 'bg-rose-600 text-white shadow-md' : 'text-gray-400 hover:text-rose-600'}`}
                >
                    Bookings
                </button>
                <button 
                    onClick={() => setTab('reviews')}
                    className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${tab === 'reviews' ? 'bg-rose-600 text-white shadow-md' : 'text-gray-400 hover:text-rose-600'}`}
                >
                    Review Queue
                </button>
                <button 
                    onClick={() => setTab('portfolio')}
                    className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${tab === 'portfolio' ? 'bg-rose-600 text-white shadow-md' : 'text-gray-400 hover:text-rose-600'}`}
                >
                    Portfolio
                </button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
                { icon: Calendar, label: "Daily Appointments", val: appointments.filter(a => a.status === 'confirmed').length.toString(), color: "text-blue-600", bg: "bg-blue-50" },
                { icon: Users, label: "Active Users", val: "842", color: "text-purple-600", bg: "bg-purple-50" },
                { icon: Star, label: "New Reviews", val: reviews.filter(r => r.status === 'pending').length.toString(), color: "text-rose-600", bg: "bg-rose-50" },
                { icon: Layout, label: "Portfolio Items", val: GALLERY_ITEMS.length.toString(), color: "text-amber-600", bg: "bg-amber-50" },
            ].map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-rose-50 shadow-sm">
                    <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
                        <stat.icon size={24} />
                    </div>
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">{stat.label}</p>
                    <p className="text-3xl font-serif text-gray-900 mt-1">{stat.val}</p>
                </div>
            ))}
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-xl border border-rose-50 overflow-hidden">
            {tab === 'bookings' && (
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-rose-50 text-rose-900 uppercase text-[10px] font-bold tracking-widest">
                            <tr>
                                <th className="px-8 py-5">Customer</th>
                                <th className="px-8 py-5">Service</th>
                                <th className="px-8 py-5">Date & Time</th>
                                <th className="px-8 py-5">Status</th>
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-rose-50">
                            {appointments.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-8 py-20 text-center text-gray-400 italic">No bookings found in the system.</td>
                                </tr>
                            ) : (
                                appointments.map(app => (
                                    <tr key={app.id} className="hover:bg-rose-50/30 transition-colors">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 text-xs font-bold">{app.userName.charAt(0)}</div>
                                                <span className="font-medium text-gray-900">{app.userName}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-gray-600 font-medium">{app.service}</td>
                                        <td className="px-8 py-6">
                                            <p className="text-gray-900 font-medium">{app.date}</p>
                                            <p className="text-xs text-gray-400">{app.time}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                                                app.status === 'confirmed' ? 'bg-green-100 text-green-700' : 
                                                app.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                                            }`}>
                                                {app.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button 
                                                    onClick={() => handleAppointmentAction(app.id, 'confirmed')}
                                                    className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-all"
                                                >
                                                    <Check size={18} />
                                                </button>
                                                <button 
                                                    onClick={() => handleAppointmentAction(app.id, 'cancelled')}
                                                    className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all"
                                                >
                                                    <X size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {tab === 'reviews' && (
                <div className="p-8">
                    <h3 className="text-xl font-serif text-gray-900 mb-8">Pending Customer Reviews & Photos</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {reviews.filter(r => r.status === 'pending').length === 0 ? (
                            <div className="col-span-full py-20 text-center text-gray-400 italic">All reviews have been processed.</div>
                        ) : (
                            reviews.filter(r => r.status === 'pending').map(review => (
                                <div key={review.id} className="bg-white border border-rose-100 rounded-3xl overflow-hidden shadow-md flex flex-col">
                                    {review.imageUrl && (
                                        <div className="h-48 overflow-hidden relative">
                                            <img src={review.imageUrl} className="w-full h-full object-cover" />
                                            <div className="absolute top-4 right-4 bg-white/90 p-1.5 rounded-full text-rose-600">
                                                <Eye size={16} />
                                            </div>
                                        </div>
                                    )}
                                    <div className="p-6 flex-grow">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 font-bold text-xs">{review.userName.charAt(0)}</div>
                                            <div>
                                                <p className="font-bold text-gray-900 text-sm">{review.userName}</p>
                                                <p className="text-[10px] text-gray-400 uppercase">{review.date}</p>
                                            </div>
                                        </div>
                                        <p className="text-gray-600 text-sm italic mb-6">"{review.comment}"</p>
                                        <div className="flex gap-3">
                                            <button 
                                                onClick={() => handleReviewAction(review.id, true)}
                                                className="flex-1 bg-green-600 text-white py-2.5 rounded-xl font-bold text-sm hover:bg-green-700 transition-all flex items-center justify-center gap-2"
                                            >
                                                <Check size={18} /> Approve
                                            </button>
                                            <button 
                                                onClick={() => handleReviewAction(review.id, false)}
                                                className="flex-1 bg-white border border-red-100 text-red-600 py-2.5 rounded-xl font-bold text-sm hover:bg-red-50 transition-all flex items-center justify-center gap-2"
                                            >
                                                <X size={18} /> Reject
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}

            {tab === 'portfolio' && (
                <div className="p-8">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-serif text-gray-900">Manage Portfolio Gallery</h3>
                        <button className="bg-rose-600 text-white px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2">
                            <ImageIcon size={16} /> Add New Work
                        </button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {GALLERY_ITEMS.map(item => (
                            <div key={item.id} className="relative group rounded-xl overflow-hidden aspect-square shadow-sm">
                                <img src={item.imageUrl} className="w-full h-full object-cover" alt={item.title} />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <button className="p-2 bg-white text-gray-900 rounded-lg"><FileText size={16} /></button>
                                    <button className="p-2 bg-red-500 text-white rounded-lg"><X size={16} /></button>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-2 bg-white/80 backdrop-blur-sm">
                                    <p className="text-[10px] font-bold text-gray-800 truncate">{item.title}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
