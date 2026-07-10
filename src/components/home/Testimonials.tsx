import { motion } from 'framer-motion';
import { useState } from 'react';
import { testimonials } from '../../data/products';
import { useTheme } from '../../contexts/ThemeContext';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => (
        <svg key={s} className={`w-4 h-4 ${s <= rating ? 'text-[#D4AF37]' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { isDark } = useTheme();
  const [active, setActive] = useState(0);

  return (
    <section className={`py-20 ${isDark ? 'bg-[#2B2B2B]' : 'bg-[#F8F5F2]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[#D4AF37] mb-3 block">Happy Customers</span>
          <h2 className={`text-3xl sm:text-4xl font-bold ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
            What Our Customers Say
          </h2>
        </motion.div>

        {/* Desktop: Grid */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((rev, i) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-6 rounded-2xl ${isDark ? 'bg-[#1a1a1a]' : 'bg-white'} shadow-sm`}
            >
              <StarRating rating={rev.rating} />
              <p className={`mt-4 text-sm leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                "{rev.comment}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-bold text-sm">
                  {rev.name[0]}
                </div>
                <div>
                  <div className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>{rev.name}</div>
                  <div className="text-xs text-[#D4AF37]">{rev.city}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: Carousel */}
        <div className="md:hidden">
          <div className={`p-6 rounded-2xl ${isDark ? 'bg-[#1a1a1a]' : 'bg-white'} shadow-sm mb-6`}>
            <StarRating rating={testimonials[active].rating} />
            <p className={`mt-4 text-sm leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              "{testimonials[active].comment}"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-bold text-sm">
                {testimonials[active].name[0]}
              </div>
              <div>
                <div className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>{testimonials[active].name}</div>
                <div className="text-xs text-[#D4AF37]">{testimonials[active].city}</div>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} className={`transition-all rounded-full ${i === active ? 'w-6 h-2 bg-[#D4AF37]' : 'w-2 h-2 bg-[#D4AF37]/30'}`} />
            ))}
          </div>
        </div>

        {/* Bottom row for desktop */}
        <div className="hidden md:grid grid-cols-3 gap-6 mt-6">
          {testimonials.slice(3).map((rev, i) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-6 rounded-2xl ${isDark ? 'bg-[#1a1a1a]' : 'bg-white'} shadow-sm`}
            >
              <StarRating rating={rev.rating} />
              <p className={`mt-4 text-sm leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                "{rev.comment}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-bold text-sm">
                  {rev.name[0]}
                </div>
                <div>
                  <div className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>{rev.name}</div>
                  <div className="text-xs text-[#D4AF37]">{rev.city}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
