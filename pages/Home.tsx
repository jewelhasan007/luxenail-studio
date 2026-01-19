
import React, { useState } from 'react';
import HeroSlider from '../components/HeroSlider';
import { Star, Sparkles, ShieldCheck, Heart, Wand2, Loader2 } from 'lucide-react';
import { REVIEWS } from '../constants';
import { Link } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";

const Home: React.FC = () => {
  const [aiInput, setAiInput] = useState('');
  const [aiRecommendation, setAiRecommendation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const getAiRecommendation = async () => {
    if (!aiInput.trim()) return;
    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-lite-latest',
        contents: `As a luxury nail artist, suggest a specific nail art style for a client who says: "${aiInput}". 
        Be concise, elegant, and provide a recommendation that sounds premium. Mention colors, finish, and specific art details.`
      });
      setAiRecommendation(response.text || "I recommend a classic French tip with a modern chrome twist to match your elegant vibe.");
    } catch (error) {
      console.error("AI Error:", error);
      setAiRecommendation("How about a soft 'Rose Quartz' marble effect? It's timeless and versatile.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <HeroSlider />
      
      {/* AI Style Consultant Section */}
      <section className="py-20 bg-white relative">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-rose-50/50 rounded-[3rem] p-8 md:p-12 border border-rose-100 shadow-xl text-center space-y-8 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 text-rose-100 opacity-50">
                <Wand2 size={200} />
            </div>
            
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 bg-rose-600 text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4">
                <Sparkles size={12} /> AI Style Consultant
              </span>
              <h2 className="text-4xl font-serif text-gray-900 mb-4">Not sure which style to choose?</h2>
              <p className="text-gray-500 mb-8 max-w-xl mx-auto">
                Describe your outfit, the occasion, or your mood, and our AI artist will curate the perfect design for you.
              </p>

              <div className="relative max-w-2xl mx-auto">
                <input 
                  type="text" 
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="e.g. I'm wearing a silk emerald dress for a gala..."
                  className="w-full pl-6 pr-32 py-5 bg-white border border-rose-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-rose-500 outline-none transition-all text-gray-700"
                />
                <button 
                  onClick={getAiRecommendation}
                  disabled={isLoading}
                  className="absolute right-2 top-2 bottom-2 bg-rose-600 text-white px-6 rounded-xl font-bold hover:bg-rose-700 transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Wand2 size={20} />}
                  <span className="hidden sm:inline">Inspire Me</span>
                </button>
              </div>

              {aiRecommendation && (
                <div className="mt-8 p-6 bg-white rounded-2xl border-l-4 border-rose-600 shadow-md text-left animate-in fade-in slide-in-from-top duration-500">
                  <p className="text-rose-900 font-serif text-xl italic leading-relaxed">
                    "{aiRecommendation}"
                  </p>
                  <div className="mt-4 flex gap-4">
                      <Link to="/book" className="text-rose-600 font-bold text-sm hover:underline">Book this look</Link>
                      <button onClick={() => setAiRecommendation(null)} className="text-gray-400 text-sm hover:text-gray-600">Clear</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-rose-50 rounded-full -z-10 blur-2xl" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-rose-100/50 rounded-full -z-10 blur-3xl" />
            <img 
              src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800" 
              alt="Elena Rossi" 
              className="rounded-3xl shadow-2xl relative z-10 w-full object-cover h-[500px]"
            />
          </div>
          <div className="md:w-1/2 space-y-6">
            <span className="text-rose-500 font-semibold tracking-widest text-xs uppercase block">The Artist Behind the Brush</span>
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 leading-tight">Crafting Elegance, One Nail at a Time</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Welcome to LuxeNail Studio. I'm Elena, and I believe that nail art is more than just beauty—it's a form of self-expression. With over 8 years of experience in high-end salons across Milan and Paris, I bring a touch of European sophistication to every client.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-6">
                <div>
                    <h4 className="font-serif text-3xl text-rose-600 mb-1">8+</h4>
                    <p className="text-sm text-gray-500 uppercase tracking-tighter">Years of Expertise</p>
                </div>
                <div>
                    <h4 className="font-serif text-3xl text-rose-600 mb-1">2k+</h4>
                    <p className="text-sm text-gray-500 uppercase tracking-tighter">Happy Clients</p>
                </div>
            </div>
            <Link to="/contact" className="inline-block pt-4 text-rose-600 font-semibold border-b-2 border-rose-200 hover:border-rose-600 transition-all">
              Learn More About My Process →
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-rose-50/30">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
            {[
                { icon: Sparkles, title: "Premium Products", desc: "We use only the highest quality, toxin-free polishes and gels." },
                { icon: ShieldCheck, title: "Strict Hygiene", desc: "Medical-grade sterilization for your safety and peace of mind." },
                { icon: Heart, title: "Custom Art", desc: "Every design is unique and tailored specifically to your taste." },
                { icon: Star, title: "Luxe Comfort", desc: "Enjoy a relaxing, private studio experience with premium amenities." },
            ].map((feature, idx) => (
                <div key={idx} className="space-y-4 p-6 rounded-3xl bg-white/50 hover:bg-white transition-all shadow-sm hover:shadow-md">
                    <div className="w-14 h-14 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <feature.icon size={28} />
                    </div>
                    <h3 className="font-serif text-xl text-gray-900">{feature.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                </div>
            ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16 space-y-4">
                <span className="text-rose-500 font-semibold tracking-widest text-xs uppercase">Kind Words</span>
                <h2 className="text-4xl md:text-5xl font-serif text-gray-900">What Our Clients Say</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {REVIEWS.filter(r => r.status === 'approved').map((review) => (
                    <div key={review.id} className="bg-rose-50/50 p-8 rounded-[2rem] border border-rose-100 flex flex-col justify-between">
                        <div>
                            <div className="flex text-rose-400 mb-6">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-gray-700 italic leading-relaxed mb-6">"{review.comment}"</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-rose-200 flex items-center justify-center text-rose-600 font-bold">
                                {review.userName.charAt(0)}
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 text-sm">{review.userName}</p>
                                <p className="text-xs text-gray-400">{review.date}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-rose-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-800 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-700 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl opacity-30" />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-8">
            <h2 className="text-4xl md:text-6xl font-serif text-white">Ready for your transformation?</h2>
            <p className="text-rose-100 text-xl font-light">Join the waitlist for the most exclusive nail art studio in the city.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/book" className="bg-white text-rose-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-rose-50 transition-all shadow-xl">
                    Book Your Session
                </Link>
                <Link to="/projects" className="bg-rose-800 text-white border border-rose-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-rose-700 transition-all">
                    View My Work
                </Link>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
