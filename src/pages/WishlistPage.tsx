import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import { useWishlist } from '../contexts/WishlistContext';
import { useTheme } from '../contexts/ThemeContext';

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  const { isDark } = useTheme();
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  useEffect(() => { document.title = 'Wishlist — Noor Jewelry'; }, []);

  return (
    <div className={`min-h-screen pt-24 ${isDark ? 'bg-[#111111]' : 'bg-[#F8F5F2]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <h1 className={`text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
          My Wishlist <span className="text-[#D4AF37]">({wishlistProducts.length})</span>
        </h1>
        {wishlistProducts.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-6">🤍</div>
            <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>Your wishlist is empty</h2>
            <p className={`mb-8 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Save items you love for later</p>
            <Link to="/" className="inline-flex items-center gap-2 bg-[#D4AF37] text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-[#B8941F] transition-colors">
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {wishlistProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} delay={i * 0.08} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
