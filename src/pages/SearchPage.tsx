import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import { useTheme } from '../contexts/ThemeContext';

export default function SearchPage() {
  const { isDark } = useTheme();
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('q') || '';
  const [results, setResults] = useState(products);

  useEffect(() => {
    document.title = `Search: ${query} — Noor Jewelry`;
    if (query) {
      const q = query.toLowerCase();
      setResults(products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q)) ||
        p.description.toLowerCase().includes(q)
      ));
    } else {
      setResults(products);
    }
  }, [query]);

  return (
    <div className={`min-h-screen pt-24 ${isDark ? 'bg-[#111111]' : 'bg-[#F8F5F2]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
            {query ? `Search results for "${query}"` : 'All Products'}
          </h1>
          <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{results.length} product{results.length !== 1 ? 's' : ''} found</p>
        </motion.div>

        {results.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">🔍</div>
            <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>No results found for "{query}"</h2>
            <p className={`mb-8 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Try searching for earrings, rings, necklaces, or bangles</p>
            <Link to="/" className="inline-flex items-center gap-2 bg-[#D4AF37] text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-[#B8941F] transition-colors">
              Browse All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {results.map((product, i) => (
              <ProductCard key={product.id} product={product} delay={i * 0.06} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
