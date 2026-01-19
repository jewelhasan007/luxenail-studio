
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User as UserIcon, Calendar } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, setAuthModalOpen } = useAppContext();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/80 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex flex-col items-start">
            <span className="text-2xl font-serif font-bold tracking-tighter text-rose-900">LUXENAIL</span>
            <span className="text-[10px] tracking-[0.2em] font-medium text-rose-500 -mt-1 uppercase">Studio d'Art</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-rose-500 ${
                  location.pathname === link.path ? 'text-rose-600 border-b-2 border-rose-300' : 'text-gray-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <Link to="/profile" className="p-2 hover:bg-rose-50 rounded-full transition-colors text-rose-800">
                <UserIcon size={20} />
              </Link>
            ) : (
              <button 
                onClick={() => setAuthModalOpen(true)}
                className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors"
              >
                Login
              </button>
            )}
            <Link
              to="/book"
              className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all transform hover:scale-105 shadow-md flex items-center gap-2"
            >
              <Calendar size={16} />
              Book Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
             <Link to="/book" className="bg-rose-600 p-2 rounded-full text-white">
                <Calendar size={18} />
             </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-rose-600 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute w-full bg-white transition-all duration-300 ease-in-out ${
        isOpen ? 'max-h-screen opacity-100 border-b border-rose-100' : 'max-h-0 opacity-0 overflow-hidden'
      }`}>
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-medium text-gray-700 hover:text-rose-600 border-b border-rose-50"
            >
              {link.name}
            </Link>
          ))}
          {user ? (
             <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-medium text-gray-700 hover:text-rose-600"
              >
                My Profile
              </Link>
          ) : (
            <button
              onClick={() => {
                setIsOpen(false);
                setAuthModalOpen(true);
              }}
              className="block w-full text-left px-3 py-4 text-base font-medium text-gray-700 hover:text-rose-600"
            >
              Login / Sign Up
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
