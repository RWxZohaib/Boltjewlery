import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { categories } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import { useTheme } from '../contexts/ThemeContext';

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { isDark } = useTheme();
  const category = categories.find(c => c.slug === slug);
  const catProducts = products.filter(p => p.category === slug);
  const allProducts = slug === 'all' ? products : catProducts;

  useEffect(() => {
    document.title = `${category?.name || 'Products'} — Noor Jewelry`;
    window.scrollTo(0, 0);
  }, [slug, category]);

  return (
    <div className={`min-h-screen pt-20 ${isDark ? 'bg-[#111111]' : 'bg-white'}`}>
      {/* Hero */}
      <div
        className="relative py-20 text-center overflow-hidden"
        style={{
          background: isDark
            ? 'linear-gradient(135deg, #1a1a1a 0%, #2B2B2B 100%)'
            : 'linear-gradient(135deg, #F8F5F2 0%, #FFF8F0 100%)',
        }}
      >
        <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(ellipse at center, #D4AF37 0%, transparent 70%)' }} />
        <div className="relative max-w-3xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[#D4AF37] mb-3 block">Collection</span>
            <h1 className={`text-4xl sm:text-5xl font-bold mb-3 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
              {category?.name || 'All Products'}
            </h1>
            <p className={`text-base ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              {category?.description || 'Discover our complete jewelry collection'}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Category chips */}
        <div className="flex gap-2 flex-wrap mb-8 overflow-x-auto pb-2">
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                cat.slug === slug
                  ? 'bg-[#D4AF37] text-white'
                  : isDark ? 'bg-[#2B2B2B] text-gray-300 hover:border-[#D4AF37] hover:text-[#D4AF37] border border-gray-700' : 'bg-[#F8F5F2] text-gray-600 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {allProducts.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">😔</div>
            <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>No products found in this category</h2>
            <Link to="/" className="text-[#D4AF37] hover:underline">Back to Home</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {allProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} delay={i * 0.06} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
