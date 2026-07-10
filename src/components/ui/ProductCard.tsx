import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useWishlist } from '../../contexts/WishlistContext';
import { useCart } from '../../contexts/CartContext';
import { useToast } from '../../contexts/ToastContext';
import { useTheme } from '../../contexts/ThemeContext';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
  delay?: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${star <= Math.floor(rating) ? 'text-[#D4AF37]' : star - 0.5 <= rating ? 'text-[#D4AF37]' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function ProductCard({ product, delay = 0 }: ProductCardProps) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const { isDark } = useTheme();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, product.colors[0]);
    showToast(`${product.name} added to cart!`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product.id);
    showToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!', wishlisted ? 'info' : 'success');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className={`rounded-2xl overflow-hidden transition-all duration-300 group-hover:shadow-xl ${isDark ? 'bg-[#2B2B2B] shadow-black/20' : 'bg-white shadow-md shadow-black/5'} group-hover:shadow-[#D4AF37]/15`}>
          {/* Image */}
          <div className="relative overflow-hidden aspect-square bg-[#F8F5F2]">
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1">
              {product.isNew && (
                <span className="bg-[#2B2B2B] text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">New</span>
              )}
              {product.discount && (
                <span className="bg-[#D4AF37] text-white text-[10px] font-bold px-2 py-1 rounded-full">-{product.discount}%</span>
              )}
              {product.isTrending && !product.isNew && (
                <span className="bg-purple-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">Hot</span>
              )}
            </div>

            {/* Wishlist btn */}
            <button
              onClick={handleWishlist}
              className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                wishlisted
                  ? 'bg-[#D4AF37] text-white'
                  : 'bg-white/90 text-gray-400 hover:text-[#D4AF37] opacity-0 group-hover:opacity-100'
              } shadow-md`}
              aria-label="Add to wishlist"
            >
              <svg className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            {/* Quick add overlay */}
            <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <button
                onClick={handleAddToCart}
                className="w-full py-3 bg-[#2B2B2B] text-white text-sm font-semibold hover:bg-[#D4AF37] transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Add to Cart
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="p-4">
            <p className={`text-xs uppercase tracking-wider mb-1 ${isDark ? 'text-gray-400' : 'text-gray-400'}`}>{product.category}</p>
            <h3 className={`font-semibold text-sm mb-2 line-clamp-2 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
              {product.name}
            </h3>
            <div className="flex items-center gap-1.5 mb-3">
              <StarRating rating={product.rating} />
              <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>({product.reviewCount})</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[#D4AF37] font-bold text-base">
                  PKR {product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className={`text-xs line-through ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    PKR {product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
