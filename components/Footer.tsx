
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, MessageSquare, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-rose-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex flex-col items-start">
              <span className="text-2xl font-serif font-bold tracking-tighter text-rose-900">LUXENAIL</span>
              <span className="text-[10px] tracking-[0.2em] font-medium text-rose-500 -mt-1 uppercase">Studio d'Art</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              Exquisite nail artistry and personalized beauty experiences in the heart of the city. We believe your nails are the canvas for your personality.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-rose-50 text-rose-600 rounded-full hover:bg-rose-600 hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 bg-rose-50 text-rose-600 rounded-full hover:bg-rose-600 hover:text-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-rose-50 text-rose-600 rounded-full hover:bg-rose-600 hover:text-white transition-all">
                <MessageSquare size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/" className="hover:text-rose-600 transition-colors">Home</Link></li>
              <li><Link to="/projects" className="hover:text-rose-600 transition-colors">Portfolio</Link></li>
              <li><Link to="/blogs" className="hover:text-rose-600 transition-colors">Beauty Blog</Link></li>
              <li><Link to="/book" className="hover:text-rose-600 transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/book" className="hover:text-rose-600 transition-colors">Signature Manicures</Link></li>
              <li><Link to="/book" className="hover:text-rose-600 transition-colors">Luxe Gel Sets</Link></li>
              <li><Link to="/book" className="hover:text-rose-600 transition-colors">Bridal Styling</Link></li>
              <li><Link to="/book" className="hover:text-rose-600 transition-colors">Custom Nail Art</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Studio Hours</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex justify-between"><span>Mon - Fri:</span> <span>9am - 7pm</span></li>
              <li className="flex justify-between"><span>Saturday:</span> <span>10am - 5pm</span></li>
              <li className="flex justify-between"><span>Sunday:</span> <span className="text-rose-400 font-medium italic">Closed</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-rose-50 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            &copy; 2024 LuxeNail Studio. All rights reserved.
          </p>
          <p className="text-xs text-gray-400 flex items-center gap-1">
            Made with <Heart size={12} className="text-rose-400 fill-rose-400" /> for beauty enthusiasts.
          </p>
          <div className="flex gap-4">
              <Link to="/admin" className="text-[10px] text-gray-300 hover:text-rose-200 uppercase tracking-tighter">Admin Panel</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
