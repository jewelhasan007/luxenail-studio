
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=1920',
    title: 'Luxury Nail Art',
    subtitle: 'Personalized Beauty for Every Occasion',
  },
  {
    image: 'https://images.unsplash.com/photo-1604654894610-df49ff668781?auto=format&fit=crop&q=80&w=1920',
    title: 'Bridal Perfection',
    subtitle: 'Elegant Designs for Your Special Day',
  },
  {
    image: 'https://images.unsplash.com/photo-1628151016061-0736f1c4df2f?auto=format&fit=crop&q=80&w=1920',
    title: 'Creative Expressions',
    subtitle: 'Bespoke Custom Designs for Your Unique Style',
  }
];

const HeroSlider: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  const prev = () => setCurrent((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-black/30 z-10" />
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover transform scale-105"
          />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 drop-shadow-lg transform transition-all duration-700 translate-y-0 opacity-100">
              {slide.title}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-10 font-light tracking-wide max-w-2xl drop-shadow-md">
              {slide.subtitle}
            </p>
            <div className="flex gap-4">
              <Link
                to="/book"
                className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-3.5 rounded-full text-lg font-medium transition-all shadow-xl hover:-translate-y-1"
              >
                Book Appointment
              </Link>
              <Link
                to="/projects"
                className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/50 px-8 py-3.5 rounded-full text-lg font-medium transition-all"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === current ? 'bg-white w-8' : 'bg-white/40'
            }`}
          />
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-2 text-white/70 hover:text-white transition-colors hidden md:block"
      >
        <ChevronLeft size={48} />
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-2 text-white/70 hover:text-white transition-colors hidden md:block"
      >
        <ChevronRight size={48} />
      </button>
    </div>
  );
};

export default HeroSlider;
