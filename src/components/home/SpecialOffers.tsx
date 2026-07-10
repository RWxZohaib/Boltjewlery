import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';

const offers = [
  {
    badge: 'Limited Time',
    title: 'Flat 20% Off',
    subtitle: 'On All Earrings',
    desc: 'Use code NOOR20 at checkout',
    cta: 'Shop Earrings',
    href: '/category/earrings',
    gradient: 'from-[#D4AF37] to-[#B8941F]',
  },
  {
    badge: 'Wedding Season',
    title: 'Bridal Collection',
    subtitle: 'Up to 25% Off',
    desc: 'Complete bridal sets for your big day',
    cta: 'Explore Bridal',
    href: '/category/bridal',
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    badge: 'Eid Special',
    title: 'Eid Sale',
    subtitle: 'Starts Now!',
    desc: 'Celebrate with premium jewelry',
    cta: 'Shop Sale',
    href: '/sale',
    gradient: 'from-emerald-500 to-teal-600',
  },
];

export default function SpecialOffers() {
  const { isDark } = useTheme();

  return (
    <section className={`py-20 ${isDark ? 'bg-[#1a1a1a]' : 'bg-[#F8F5F2]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[#D4AF37] mb-3 block">Don't Miss</span>
          <h2 className={`text-3xl sm:text-4xl font-bold ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
            Special Offers
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {offers.map((offer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={offer.href} className="group block">
                <div className={`relative overflow-hidden rounded-3xl p-8 text-white bg-gradient-to-br ${offer.gradient} shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-1`}>
                  {/* Pattern */}
                  <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/10 -translate-x-8 -translate-y-8" />
                  <div className="absolute bottom-0 left-0 w-28 h-28 rounded-full bg-white/10 translate-x-4 translate-y-8" />

                  <div className="relative">
                    <span className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold mb-4">
                      {offer.badge}
                    </span>
                    <h3 className="text-3xl font-bold mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{offer.title}</h3>
                    <p className="text-lg font-semibold opacity-90 mb-2">{offer.subtitle}</p>
                    <p className="text-sm opacity-75 mb-6">{offer.desc}</p>
                    <div className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-5 py-2.5 rounded-full text-sm font-semibold transition-all">
                      {offer.cta}
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Free Delivery Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-6 rounded-2xl overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #2B2B2B 0%, #1a1a1a 100%)' }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between px-8 py-5 gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-2xl">🚚</div>
              <div>
                <div className="text-white font-bold text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>Free Delivery Across Pakistan</div>
                <div className="text-gray-400 text-sm">On all orders above PKR 5,000 — Same Day Dispatch</div>
              </div>
            </div>
            <Link to="/new-arrivals" className="bg-[#D4AF37] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#B8941F] transition-colors whitespace-nowrap">
              Shop Now
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
