import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useToast } from '../contexts/ToastContext';
import { useTheme } from '../contexts/ThemeContext';
import ProductCard from '../components/ui/ProductCard';

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'lg' }) {
  const sz = size === 'lg' ? 'w-5 h-5' : 'w-4 h-4';
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => (
        <svg key={s} className={`${sz} ${s <= Math.floor(rating) ? 'text-[#D4AF37]' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  );
}

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { isDark } = useTheme();
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { showToast } = useToast();

  const product = products.find(p => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'reviews'>('desc');

  useEffect(() => {
    if (product) {
      document.title = `${product.name} — Noor Jewelry`;
    }
    window.scrollTo(0, 0);
  }, [id, product]);

  if (!product) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-[#111111]' : 'bg-white'}`}>
        <div className="text-center">
          <div className="text-5xl mb-4">😔</div>
          <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>Product Not Found</h2>
          <Link to="/" className="text-[#D4AF37] hover:underline">Back to Home</Link>
        </div>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize);
    showToast(`${product.name} added to cart!`);
  };

  return (
    <div className={`min-h-screen pt-24 ${isDark ? 'bg-[#111111]' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-8">
          <Link to="/" className="text-[#D4AF37] hover:underline">Home</Link>
          <span className={isDark ? 'text-gray-500' : 'text-gray-400'}>/</span>
          <Link to={`/category/${product.category}`} className="text-[#D4AF37] hover:underline capitalize">{product.category}</Link>
          <span className={isDark ? 'text-gray-500' : 'text-gray-400'}>/</span>
          <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            {/* Main image */}
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative aspect-square rounded-3xl overflow-hidden bg-[#F8F5F2] mb-4 group"
            >
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {product.discount && (
                <span className="absolute top-4 left-4 bg-[#D4AF37] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  -{product.discount}% OFF
                </span>
              )}
            </motion.div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden transition-all ${selectedImage === i ? 'ring-2 ring-[#D4AF37]' : 'opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <span className={`text-xs uppercase tracking-widest font-medium ${isDark ? 'text-gray-400' : 'text-gray-400'}`}>{product.category}</span>
            <h1 className={`text-3xl font-bold mt-2 mb-4 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-6">
              <StarRating rating={product.rating} size="lg" />
              <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl font-bold text-[#D4AF37]">PKR {product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <>
                  <span className={`text-lg line-through ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    PKR {product.originalPrice.toLocaleString()}
                  </span>
                  <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-full">Save PKR {(product.originalPrice - product.price).toLocaleString()}</span>
                </>
              )}
            </div>

            {/* Material & Weight */}
            <div className={`grid grid-cols-2 gap-4 p-4 rounded-2xl mb-6 ${isDark ? 'bg-[#2B2B2B]' : 'bg-[#F8F5F2]'}`}>
              <div>
                <p className={`text-xs font-semibold uppercase tracking-wide mb-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Material</p>
                <p className={`text-sm ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>{product.material}</p>
              </div>
              <div>
                <p className={`text-xs font-semibold uppercase tracking-wide mb-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Weight</p>
                <p className={`text-sm ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>{product.weight}</p>
              </div>
            </div>

            {/* Colors */}
            <div className="mb-6">
              <p className={`text-sm font-semibold mb-3 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>
                Color: <span className="text-[#D4AF37]">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map(c => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-4 py-2 rounded-full text-sm border-2 transition-all ${
                      selectedColor === c
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37] font-semibold'
                        : isDark ? 'border-gray-600 text-gray-300 hover:border-[#D4AF37]/50' : 'border-gray-200 text-gray-600 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            {product.sizes && (
              <div className="mb-6">
                <p className={`text-sm font-semibold mb-3 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>
                  Size: <span className="text-[#D4AF37]">{selectedSize}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`w-10 h-10 rounded-lg text-sm border-2 transition-all font-medium ${
                        selectedSize === s
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                          : isDark ? 'border-gray-600 text-gray-300 hover:border-[#D4AF37]/50' : 'border-gray-200 text-gray-600 hover:border-[#D4AF37]/50'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <p className={`text-sm font-semibold mb-3 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>Quantity</p>
              <div className="flex items-center gap-3">
                <div className={`flex items-center gap-0 rounded-xl overflow-hidden border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className={`px-4 py-3 text-sm font-bold hover:bg-[#D4AF37]/10 transition-colors ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}
                  >−</button>
                  <span className={`px-4 py-3 text-sm font-semibold border-x ${isDark ? 'text-white border-gray-700' : 'text-[#2B2B2B] border-gray-200'}`}>{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className={`px-4 py-3 text-sm font-bold hover:bg-[#D4AF37]/10 transition-colors ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}
                  >+</button>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-4 bg-[#2B2B2B] text-white rounded-full font-semibold text-sm hover:bg-[#D4AF37] transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Add to Cart
              </button>
              <Link
                to="/checkout"
                onClick={() => addToCart(product, selectedColor, selectedSize)}
                className="flex-1 py-4 bg-[#D4AF37] text-white rounded-full font-semibold text-sm hover:bg-[#B8941F] transition-colors flex items-center justify-center gap-2"
              >
                Buy Now
              </Link>
              <button
                onClick={() => { toggleWishlist(product.id); showToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!', wishlisted ? 'info' : 'success'); }}
                className={`p-4 rounded-full border-2 transition-all ${wishlisted ? 'border-[#D4AF37] bg-[#D4AF37]/10' : isDark ? 'border-gray-600 hover:border-[#D4AF37]' : 'border-gray-200 hover:border-[#D4AF37]'}`}
              >
                <svg className={`w-5 h-5 ${wishlisted ? 'text-[#D4AF37]' : isDark ? 'text-gray-400' : 'text-gray-500'}`} fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            {/* Trust badges */}
            <div className={`grid grid-cols-3 gap-3 p-4 rounded-2xl ${isDark ? 'bg-[#2B2B2B]' : 'bg-[#F8F5F2]'}`}>
              {[{ icon: '🚚', text: 'Free Delivery' }, { icon: '↩️', text: '7-Day Return' }, { icon: '💵', text: 'Cash on Delivery' }].map(b => (
                <div key={b.text} className="text-center">
                  <div className="text-xl mb-1">{b.icon}</div>
                  <div className={`text-xs font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{b.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs: Description & Reviews */}
        <div className="mb-16">
          <div className={`flex border-b mb-6 ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
            {[{ key: 'desc', label: 'Description' }, { key: 'reviews', label: `Reviews (${products.find(p=>p.id===id)?.reviewCount || 0})` }].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as 'desc' | 'reviews')}
                className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all ${activeTab === tab.key ? 'border-[#D4AF37] text-[#D4AF37]' : isDark ? 'border-transparent text-gray-400 hover:text-white' : 'border-transparent text-gray-500 hover:text-[#2B2B2B]'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'desc' ? (
            <div className={`prose max-w-none text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              <p className="mb-4">{product.description}</p>
              <div className="grid sm:grid-cols-2 gap-4 mt-6">
                {[
                  { label: 'Material', value: product.material },
                  { label: 'Weight', value: product.weight },
                  { label: 'Available Colors', value: product.colors.join(', ') },
                  { label: 'Category', value: product.category },
                ].map(detail => (
                  <div key={detail.label} className={`flex justify-between py-2 border-b ${isDark ? 'border-gray-800' : 'border-gray-100'}`}>
                    <span className={`font-medium text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{detail.label}</span>
                    <span className={`text-xs ${isDark ? 'text-gray-200' : 'text-[#2B2B2B]'}`}>{detail.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {[
                { name: 'Ayesha K.', city: 'Lahore', rating: 5, comment: 'Absolutely beautiful! Quality is amazing and delivery was super fast.' },
                { name: 'Sara M.', city: 'Karachi', rating: 5, comment: 'The packaging was luxurious and the jewelry is even more stunning in person.' },
                { name: 'Hina R.', city: 'Islamabad', rating: 4, comment: 'Great quality and exactly as described. Very happy with my purchase!' },
              ].map((review, i) => (
                <div key={i} className={`p-5 rounded-2xl ${isDark ? 'bg-[#2B2B2B]' : 'bg-[#F8F5F2]'}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-bold text-sm">
                        {review.name[0]}
                      </div>
                      <div>
                        <div className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>{review.name}</div>
                        <div className="text-xs text-[#D4AF37]">{review.city}</div>
                      </div>
                    </div>
                    <StarRating rating={review.rating} />
                  </div>
                  <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h2 className={`text-2xl font-bold mb-8 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
              You Might Also Like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {related.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 0.08} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
