import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';

const floatingItems = [
  { emoji: '💍', size: 'text-3xl', top: '15%', left: '8%', delay: 0, anim: 'animate-float' },
  { emoji: '📿', size: 'text-2xl', top: '25%', right: '6%', delay: 1, anim: 'animate-float2' },
  { emoji: '✨', size: 'text-xl', top: '60%', left: '5%', delay: 2, anim: 'animate-float3' },
  { emoji: '💛', size: 'text-lg', bottom: '20%', right: '8%', delay: 0.5, anim: 'animate-float' },
  { emoji: '👑', size: 'text-2xl', top: '10%', right: '20%', delay: 1.5, anim: 'animate-float2' },
  { emoji: '🌸', size: 'text-xl', bottom: '30%', left: '12%', delay: 0.8, anim: 'animate-float3' },
];

export default function Hero() {
  const { isDark } = useTheme();

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: isDark
          ? 'linear-gradient(135deg, #1a1a1a 0%, #2B2B2B 50%, #1a1a1a 100%)'
          : 'linear-gradient(135deg, #FFFFFF 0%, #F8F5F2 50%, #FFF8F0 100%)',
      }}
    >
      {/* Gold gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 70% 50%, rgba(212,175,55,0.12) 0%, transparent 60%)',
        }}
      />

      {/* Floating decorative elements */}
      {floatingItems.map((item, i) => (
        <div
          key={i}
          className={`absolute ${item.size} ${item.anim} select-none pointer-events-none opacity-60`}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            bottom: item.bottom,
            animationDelay: `${item.delay}s`,
          }}
        >
          {item.emoji}
        </div>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 ${isDark ? 'bg-[#D4AF37]/20 text-[#D4AF37]' : 'bg-[#D4AF37]/10 text-[#B8941F]'}`}>
                ✨ Pakistan's Premium Jewelry
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Elegant Jewelry{' '}
              <span className="gold-text">for Every</span>{' '}
              Pakistani Woman
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`text-lg leading-relaxed mb-8 max-w-xl ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
            >
              Discover timeless beauty with handcrafted rings, earrings, necklaces, 
              bracelets, and bridal collections. From everyday elegance to wedding grandeur.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <Link
                to="/new-arrivals"
                className="relative overflow-hidden inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#D4AF37] text-white font-semibold rounded-full shadow-lg shadow-[#D4AF37]/30 hover:shadow-[#D4AF37]/50 hover:bg-[#B8941F] transition-all duration-300 group text-sm"
              >
                <span className="absolute inset-0 w-1/3 h-full bg-white/30 skew-x-[-15deg] -translate-x-full group-hover:translate-x-[300%] transition-transform duration-700" />
                Shop Now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                to="/category/bridal"
                className={`inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#D4AF37] font-semibold rounded-full hover:bg-[#D4AF37]/10 transition-all duration-300 text-sm ${isDark ? 'text-[#D4AF37]' : 'text-[#B8941F]'}`}
              >
                Explore Collection
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-8"
            >
              {[
                { value: '10K+', label: 'Happy Customers' },
                { value: '500+', label: 'Designs' },
                { value: '5★', label: 'Avg Rating' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-[#D4AF37]" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {stat.value}
                  </div>
                  <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Hero image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#D4AF37]/20">
                <img
                  src="/hero-banner.webp"
                  alt="Elegant Pakistani woman wearing Noor Jewelry"
                  className="w-full h-[550px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute -left-8 top-1/4 rounded-2xl p-4 shadow-xl ${isDark ? 'bg-[#2B2B2B]' : 'bg-white'} border border-[#D4AF37]/20`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-lg">💍</div>
                  <div>
                    <div className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>New Arrivals</div>
                    <div className="text-xs text-[#D4AF37]">100+ pieces</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className={`absolute -right-8 bottom-1/3 rounded-2xl p-4 shadow-xl ${isDark ? 'bg-[#2B2B2B]' : 'bg-white'} border border-[#D4AF37]/20`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-lg">✅</div>
                  <div>
                    <div className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>Free Delivery</div>
                    <div className="text-xs text-gray-500">Across Pakistan</div>
                  </div>
                </div>
              </motion.div>

              {/* Gold ring decoration */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-4 border-[#D4AF37]/30 rounded-full" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 border-4 border-[#D4AF37]/20 rounded-full" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
