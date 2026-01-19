
import React from 'react';
import { BLOG_POSTS } from '../constants';
import { Link } from 'react-router-dom';
import { Calendar, User } from 'lucide-react';

const Blogs: React.FC = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <span className="text-rose-500 font-semibold tracking-widest text-xs uppercase block">Beauty Insights</span>
          <h1 className="text-5xl md:text-6xl font-serif text-gray-900">The Studio Blog</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Your daily dose of nail care tips, trend reports, and behind-the-scenes stories from the studio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-rose-50">
              <Link to={`/blogs/${post.id}`} className="block relative overflow-hidden h-64">
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-rose-600">
                    Nail Care
                </div>
              </Link>
              <div className="p-8">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                  <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                </div>
                <h2 className="text-2xl font-serif text-gray-900 mb-4 group-hover:text-rose-600 transition-colors">
                  <Link to={`/blogs/${post.id}`}>{post.title}</Link>
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                <Link to={`/blogs/${post.id}`} className="inline-flex items-center gap-2 text-rose-600 font-bold text-sm hover:gap-3 transition-all">
                  Read Full Article <span>&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs;
