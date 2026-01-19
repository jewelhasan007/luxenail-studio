
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import { ArrowLeft, Calendar, User, Share2 } from 'lucide-react';

const BlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = BLOG_POSTS.find(p => p.id === id);

  if (!post) return <div className="pt-40 text-center">Post not found</div>;

  return (
    <div className="pt-32 pb-20">
      <article className="max-w-4xl mx-auto px-4">
        <Link to="/blogs" className="inline-flex items-center gap-2 text-rose-600 font-medium mb-12 hover:-translate-x-1 transition-transform">
          <ArrowLeft size={18} /> Back to Blogs
        </Link>

        <header className="mb-12">
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                <span className="bg-rose-100 text-rose-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Nail Health</span>
                <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif text-gray-900 leading-tight mb-8">
              {post.title}
            </h1>
            <div className="relative rounded-[2.5rem] overflow-hidden h-[400px] md:h-[600px] shadow-2xl">
                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
            </div>
        </header>

        <div className="prose prose-rose max-w-none text-gray-600 text-lg leading-relaxed">
            <p className="font-medium text-gray-900 text-xl mb-8">
                {post.excerpt}
            </p>
            <div className="space-y-6">
                <p>{post.content}</p>
                <p>Curating a perfect manicure isn't just about the color choice; it's about the health of the underlying nail bed. Many clients ask how we achieve such long-lasting results in the studio. It always starts with cuticle maintenance and high-quality pH-balancing primers.</p>
                <h3 className="text-3xl font-serif text-gray-900 pt-6">The Secret to Longevity</h3>
                <p>Using oils like Jojoba or Vitamin E daily can significantly increase the flexibility of your natural nail, which prevents the gel from lifting when you accidentally bump your hand. We always recommend applying oil at least twice a day.</p>
            </div>
        </div>

        <footer className="mt-16 pt-8 border-t border-rose-100 flex justify-between items-center">
            <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-rose-200 rounded-full" />
                <div>
                    <p className="font-bold text-gray-900">Elena Rossi</p>
                    <p className="text-xs text-gray-400">Master Nail Artist & Founder</p>
                </div>
            </div>
            <button className="flex items-center gap-2 text-gray-500 hover:text-rose-600 transition-colors">
                <Share2 size={20} /> Share Article
            </button>
        </footer>
      </article>
    </div>
  );
};

export default BlogDetail;
