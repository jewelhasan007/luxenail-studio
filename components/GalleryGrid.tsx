
import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../constants';
import { X, ZoomIn } from 'lucide-react';

const categories = ['All', 'Bridal', 'Acrylic', 'Gel', 'Minimal', 'Custom'] as const;

const GalleryGrid: React.FC = () => {
  const [filter, setFilter] = useState<typeof categories[number]>('All');
  const [selectedImage, setSelectedImage] = useState<typeof GALLERY_ITEMS[0] | null>(null);

  const filteredItems = filter === 'All' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === filter);

  return (
    <div className="py-12">
      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-12 px-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              filter === cat 
                ? 'bg-rose-600 text-white shadow-md' 
                : 'bg-rose-50 text-rose-800 hover:bg-rose-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gray-100"
            onClick={() => setSelectedImage(item)}
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-rose-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
              <ZoomIn size={32} className="mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300" />
              <span className="font-serif text-lg tracking-wide">{item.title}</span>
              <span className="text-xs uppercase tracking-widest mt-1 opacity-80">{item.category}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-10 backdrop-blur-sm animate-in fade-in duration-300">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white hover:text-rose-400 transition-colors"
          >
            <X size={40} />
          </button>
          
          <div className="max-w-5xl w-full grid md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-2xl">
            <div className="h-[300px] md:h-auto overflow-hidden">
                <img
                    src={selectedImage.imageUrl}
                    alt={selectedImage.title}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center bg-[#FFFBFB]">
                <span className="text-rose-500 font-semibold tracking-widest text-xs uppercase mb-2">{selectedImage.category}</span>
                <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6">{selectedImage.title}</h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  {selectedImage.description}
                </p>
                <div className="pt-6 border-t border-rose-100">
                    <button 
                        className="bg-rose-600 text-white px-8 py-3 rounded-full hover:bg-rose-700 transition-all font-medium"
                        onClick={() => {
                            setSelectedImage(null);
                            window.location.hash = '#/book';
                        }}
                    >
                        Inspiration: Book this Look
                    </button>
                </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryGrid;
