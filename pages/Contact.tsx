
import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <span className="text-rose-500 font-semibold tracking-widest text-xs uppercase block">Get in Touch</span>
          <h1 className="text-5xl md:text-6xl font-serif text-gray-900">Contact the Studio</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Questions about our services or need a custom quote for your wedding party? Fill out the form below and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 bg-rose-50 rounded-3xl border border-rose-100">
                <div className="w-12 h-12 bg-white text-rose-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <Mail size={24} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Email Us</h3>
                <p className="text-sm text-gray-600">hello@luxenail.com</p>
                <p className="text-sm text-gray-600">bookings@luxenail.com</p>
              </div>
              <div className="p-8 bg-rose-50 rounded-3xl border border-rose-100">
                <div className="w-12 h-12 bg-white text-rose-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <Phone size={24} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Call/WhatsApp</h3>
                <p className="text-sm text-gray-600">+39 02 123 4567</p>
                <p className="text-sm text-gray-600">+39 345 678 910</p>
              </div>
            </div>

            <div className="p-8 bg-rose-50 rounded-3xl border border-rose-100">
                <div className="w-12 h-12 bg-white text-rose-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <MapPin size={24} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Find the Studio</h3>
                <p className="text-sm text-gray-600 mb-6">123 Luxury Avenue, Fashion District<br />20121 Milan, Italy</p>
                <div className="h-[300px] w-full bg-gray-200 rounded-2xl overflow-hidden shadow-inner">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2797.9472658866!2d9.190333!3d45.471!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4786c6ae335c05c3%3A0xc392a83307567087!2sDuomo%20di%20Milano!5e0!3m2!1sen!2sit!4v1700000000000!5m2!1sen!2sit" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0 }} 
                        allowFullScreen 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-rose-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-full -translate-y-1/2 translate-x-1/2 -z-10" />
            <h2 className="text-3xl font-serif text-gray-900 mb-8">Send a Message</h2>
            <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Your Name</label>
                        <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                        <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none transition-all" placeholder="john@example.com" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Subject</label>
                    <select className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none transition-all">
                        <option>General Inquiry</option>
                        <option>Bridal Wedding Party</option>
                        <option>Custom Nail Art Quote</option>
                        <option>Feedback & Reviews</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Message</label>
                    <textarea rows={5} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none transition-all" placeholder="Tell us what you're dreaming of..."></textarea>
                </div>
                <button className="w-full bg-rose-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-rose-700 transition-all shadow-xl hover:shadow-rose-100">
                    Send Inquiry
                </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
