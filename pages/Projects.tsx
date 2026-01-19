
import React from 'react';
import GalleryGrid from '../components/GalleryGrid';

const Projects: React.FC = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <span className="text-rose-500 font-semibold tracking-widest text-xs uppercase block">The Portfolio</span>
          <h1 className="text-5xl md:text-6xl font-serif text-gray-900">Nail Artistry</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            A curated collection of my latest works, ranging from minimalist elegance to intricate 3D designs. Each set is crafted with precision and passion.
          </p>
        </div>
        
        <GalleryGrid />
      </div>
    </div>
  );
};

export default Projects;
