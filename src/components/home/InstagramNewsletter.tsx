import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';
import { useToast } from '../../contexts/ToastContext';

const galleryImages = [
  { src: '/prod-hoop-earrings.webp', alt: 'Gold hoop earrings', span: 'row-span-1' },
  { src: '/cat-bridal.webp', alt: 'Bridal jewelry collection', span: 'row-span-2' },
  { src: '/prod-pearl-necklace.webp', alt: 'Pearl necklace', span: 'row-span-1' },
  { src: '/prod-bridal-choker.webp', alt: 'Bridal choker set', span: 'row-span-1' },
  { src: '/prod-diamond-ring.webp', alt: 'Diamond ring', span: 'row-span-1' },
  { src: '/cat-bangles.webp', alt: 'Gold bangles', span: 'row-span-1' },
];

export default function InstagramGallery() {
  const { isDark } = useTheme();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      showToast('Thank you for subscribing! 🎉');
      setEmail('');
    }
  };

  return (
    <>
      {/* Instagram Gallery */}
      <section className={`py-20 ${isDark ? 'bg-[#111111]' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[#D4AF37] mb-3 block">@noorjewelry.pk</span>
            <h2 className={`text-3xl sm:text-4xl font-bold ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
              Follow Our Story
            </h2>
            <p className={`mt-3 text-base ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Join our Instagram community for daily inspiration
            </p>
          </motion.div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 auto-rows-[140px]">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className={`relative overflow-hidden rounded-xl group cursor-pointer ${i === 1 ? 'row-span-2' : ''} ${i === 0 || i === 2 ? 'col-span-1' : ''} ${i === 3 ? 'md:col-span-2' : ''}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#D4AF37]/0 group-hover:bg-[#D4AF37]/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/>
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section
        className="py-20"
        style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)' }}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-4xl mb-4">💌</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Get Exclusive Offers
            </h2>
            <p className="text-white/80 text-base mb-8">
              Subscribe to our newsletter for early access to sales, new arrivals, and exclusive discounts for our VIP customers.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 px-5 py-3.5 rounded-full bg-white text-[#2B2B2B] placeholder-gray-400 outline-none text-sm font-medium focus:ring-2 focus:ring-white/50"
              />
              <button
                type="submit"
                className="px-8 py-3.5 bg-[#2B2B2B] text-white rounded-full font-semibold text-sm hover:bg-black transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="text-white/60 text-xs mt-4">
              No spam ever. Unsubscribe anytime. We respect your privacy.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
