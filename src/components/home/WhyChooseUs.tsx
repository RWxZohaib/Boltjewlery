import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';

const features = [
  { icon: '💎', title: 'Premium Quality', desc: 'Certified hallmark jewelry with authentic materials and superior craftsmanship' },
  { icon: '🔒', title: 'Secure Payments', desc: 'Your transactions are protected with bank-grade security' },
  { icon: '🚚', title: 'Fast Delivery', desc: 'Same-day dispatch with free delivery above PKR 5,000' },
  { icon: '↩️', title: 'Easy Returns', desc: '7-day hassle-free return policy on all items' },
  { icon: '💵', title: 'Cash on Delivery', desc: 'Pay when you receive — no advance payment needed' },
  { icon: '⭐', title: 'Trusted by Thousands', desc: '10,000+ happy customers across Pakistan' },
  { icon: '🎨', title: 'Original Designs', desc: 'Exclusive in-house designs you won\'t find anywhere else' },
  { icon: '💬', title: '24/7 Support', desc: 'WhatsApp support available around the clock for your queries' },
];

export default function WhyChooseUs() {
  const { isDark } = useTheme();

  return (
    <section className={`py-20 ${isDark ? 'bg-[#111111]' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[#D4AF37] mb-3 block">Our Promise</span>
          <h2 className={`text-3xl sm:text-4xl font-bold ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
            Why Choose Noor Jewelry?
          </h2>
          <p className={`mt-3 text-base max-w-xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            We're committed to delivering exceptional jewelry and an unparalleled shopping experience
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className={`group p-6 rounded-2xl text-center transition-all duration-300 hover:shadow-lg ${isDark ? 'bg-[#2B2B2B] hover:shadow-black/30' : 'bg-[#F8F5F2] hover:shadow-[#D4AF37]/15'} hover:-translate-y-1`}
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">{feat.icon}</div>
              <h3 className={`font-semibold text-sm mb-2 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>{feat.title}</h3>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
