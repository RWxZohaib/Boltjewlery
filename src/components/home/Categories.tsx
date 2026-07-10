import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { categories } from '../../data/products';
import { useTheme } from '../../contexts/ThemeContext';

export default function Categories() {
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
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[#D4AF37] mb-3 block">Browse By</span>
          <h2 className={`text-3xl sm:text-4xl font-bold ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
            Shop by Category
          </h2>
          <p className={`mt-3 text-base ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Explore our curated collections crafted for every occasion
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Link to={`/category/${cat.slug}`} className="group block">
                <div className={`relative overflow-hidden rounded-2xl transition-all duration-300 group-hover:shadow-xl ${isDark ? 'bg-[#2B2B2B]' : 'bg-white'} group-hover:shadow-[#D4AF37]/20`}>
                  {/* Image */}
                  <div className="relative overflow-hidden aspect-square">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

                    {/* Count badge */}
                    <div className="absolute top-3 right-3 bg-[#D4AF37]/90 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                      {cat.count}+
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h3 className={`font-semibold text-sm mb-1 group-hover:text-[#D4AF37] transition-colors ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
                      {cat.name}
                    </h3>
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{cat.description}</p>
                  </div>

                  {/* Gold bottom border on hover */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
