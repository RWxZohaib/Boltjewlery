import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { products } from '../../data/products';
import { useTheme } from '../../contexts/ThemeContext';

export default function TrendingCarousel() {
  const { isDark } = useTheme();
  const trending = products.filter(p => p.isTrending);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(prev => (prev + 1) % trending.length), 4000);
    return () => clearInterval(timer);
  }, [trending.length]);

  const prev = () => setCurrent(p => (p - 1 + trending.length) % trending.length);
  const next = () => setCurrent(p => (p + 1) % trending.length);

  return (
    <section
      className={`py-20 ${isDark ? 'bg-[#2B2B2B]' : 'bg-[#2B2B2B]'}`}
      style={{
        background: 'linear-gradient(135deg, #2B2B2B 0%, #1a1a1a 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[#D4AF37] mb-3 block">Most Wanted</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            Trending Collection
          </h2>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative aspect-square md:aspect-auto md:h-96 overflow-hidden rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none">
                    <img
                      src={trending[current]?.images[0]}
                      alt={trending[current]?.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="glass rounded-b-3xl md:rounded-r-3xl md:rounded-bl-none p-8 md:p-12 flex flex-col justify-center" style={{ background: 'rgba(212,175,55,0.08)', backdropFilter: 'blur(10px)', border: '1px solid rgba(212,175,55,0.2)' }}>
                    <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37] mb-3">Trending Now</span>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {trending[current]?.name}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      {trending[current]?.description}
                    </p>
                    <div className="flex items-center gap-4 mb-8">
                      <span className="text-2xl font-bold text-[#D4AF37]">
                        PKR {trending[current]?.price.toLocaleString()}
                      </span>
                      {trending[current]?.originalPrice && (
                        <span className="text-gray-500 line-through text-sm">
                          PKR {trending[current]?.originalPrice?.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <Link
                      to={`/product/${trending[current]?.id}`}
                      className="inline-flex items-center gap-2 bg-[#D4AF37] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#B8941F] transition-colors w-fit"
                    >
                      Shop Now
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex gap-2">
              {trending.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-300 rounded-full ${i === current ? 'w-6 h-2 bg-[#D4AF37]' : 'w-2 h-2 bg-[#D4AF37]/30'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
