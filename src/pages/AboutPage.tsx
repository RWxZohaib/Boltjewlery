import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

export default function AboutPage() {
  const { isDark } = useTheme();

  useEffect(() => {
    document.title = 'About Us — Noor Jewelry';
  }, []);

  const values = [
    { icon: '💎', title: 'Premium Quality', desc: 'We use only the finest materials — hallmarked gold, genuine gemstones, and premium finishes that stand the test of time.' },
    { icon: '🤝', title: 'Our Mission', desc: 'To make luxury jewelry accessible to every Pakistani woman — from daily wear to bridal grandeur — without compromising on quality.' },
    { icon: '✨', title: 'Our Vision', desc: 'To become Pakistan\'s most trusted jewelry brand, celebrated for authentic craftsmanship and timeless elegance.' },
    { icon: '🎨', title: 'Craftsmanship', desc: 'Each piece is carefully handcrafted by master artisans with decades of experience, honoring traditional Pakistani jewelry-making traditions.' },
  ];

  return (
    <div className={`min-h-screen pt-20 ${isDark ? 'bg-[#111111]' : 'bg-white'}`}>
      {/* Hero */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: isDark ? 'linear-gradient(135deg, #1a1a1a 0%, #2B2B2B 100%)' : 'linear-gradient(135deg, #F8F5F2 0%, #FFF8F0 100%)' }}
      >
        <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(ellipse at center, #D4AF37 0%, transparent 70%)' }} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[#D4AF37] mb-3 block">Our Story</span>
            <h1 className={`text-4xl sm:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
              Crafting Beauty,<br /><span className="gold-text">Celebrating Women</span>
            </h1>
            <p className={`text-lg leading-relaxed max-w-2xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Founded in 2018 in the heart of Lahore, Noor Jewelry was born from a simple belief: 
              every Pakistani woman deserves to wear jewelry that tells her story.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className={`py-20 ${isDark ? 'bg-[#111111]' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <img src="/about-craft.webp" alt="Jewelry artisan at work" className="w-full rounded-3xl shadow-2xl" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[#D4AF37] mb-3 block">Our Beginning</span>
              <h2 className={`text-3xl font-bold mb-6 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
                From a Small Workshop to Pakistan's Beloved Brand
              </h2>
              <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                It started with a dream. Our founder, Noor Fatima, grew up watching her grandmother's face light up 
                when she wore her precious jewelry. That spark of joy inspired a lifelong passion for creating 
                pieces that make women feel extraordinary.
              </p>
              <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Starting with just three artisans in a small workshop in Lahore's jewelry district, 
                Noor Jewelry has grown into a team of 50+ craftspeople who pour their hearts into every piece.
              </p>
              <p className={`text-base leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Today, we serve over 10,000 happy customers across Pakistan — from Karachi to Peshawar, 
                from everyday wearers to brides preparing for the most important day of their lives.
              </p>
            </motion.div>
          </div>

          {/* Values Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-2xl text-center ${isDark ? 'bg-[#2B2B2B]' : 'bg-[#F8F5F2]'}`}
              >
                <div className="text-3xl mb-4">{val.icon}</div>
                <h3 className={`font-bold text-base mb-3 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>{val.title}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{val.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <div
            id="quality"
            className="rounded-3xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)' }}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
              {[
                { value: '2018', label: 'Est. Year' },
                { value: '10K+', label: 'Happy Customers' },
                { value: '500+', label: 'Unique Designs' },
                { value: '50+', label: 'Master Artisans' },
              ].map(stat => (
                <div key={stat.label} className="p-8 text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-white mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{stat.value}</div>
                  <div className="text-white/70 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
