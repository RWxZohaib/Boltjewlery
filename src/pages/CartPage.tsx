import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../contexts/CartContext';
import { useTheme } from '../contexts/ThemeContext';

export default function CartPage() {
  const { isDark } = useTheme();
  const { items, updateQuantity, removeFromCart, total, itemCount, coupon, setCoupon, discount } = useCart();
  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);

  return (
    <div className={`min-h-screen pt-24 ${isDark ? 'bg-[#111111]' : 'bg-[#F8F5F2]'}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <h1 className={`text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
          Shopping Cart {itemCount > 0 && <span className="text-[#D4AF37]">({itemCount})</span>}
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-6">🛍️</div>
            <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>Your cart is empty</h2>
            <p className={`mb-8 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Discover our beautiful jewelry collections</p>
            <Link to="/" className="inline-flex items-center gap-2 bg-[#D4AF37] text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-[#B8941F] transition-colors">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, i) => (
                <motion.div
                  key={`${item.product.id}-${item.selectedColor}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className={`flex gap-4 p-4 rounded-2xl ${isDark ? 'bg-[#2B2B2B]' : 'bg-white'} shadow-sm`}
                >
                  <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-20 h-20 rounded-xl object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/product/${item.product.id}`}>
                      <h3 className={`font-semibold text-sm mb-1 hover:text-[#D4AF37] transition-colors ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
                        {item.product.name}
                      </h3>
                    </Link>
                    <p className={`text-xs mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      Color: {item.selectedColor}
                      {item.selectedSize && ` | Size: ${item.selectedSize}`}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-xl overflow-hidden border" style={{ borderColor: isDark ? '#3D3D3D' : '#e5e7eb' }}>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className={`px-3 py-1.5 text-sm font-bold hover:bg-[#D4AF37]/10 transition-colors ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>−</button>
                        <span className={`px-3 py-1.5 text-sm font-semibold border-x ${isDark ? 'text-white border-[#3D3D3D]' : 'text-[#2B2B2B] border-gray-200'}`}>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className={`px-3 py-1.5 text-sm font-bold hover:bg-[#D4AF37]/10 transition-colors ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>+</button>
                      </div>
                      <span className="text-[#D4AF37] font-bold text-sm">
                        PKR {(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className={`flex-shrink-0 p-2 rounded-lg self-start hover:text-red-500 transition-colors ${isDark ? 'text-gray-400' : 'text-gray-400'}`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <div>
              <div className={`p-6 rounded-2xl ${isDark ? 'bg-[#2B2B2B]' : 'bg-white'} shadow-sm sticky top-24`}>
                <h2 className={`text-lg font-bold mb-6 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>Order Summary</h2>

                {/* Coupon */}
                <div className={`flex gap-2 mb-6 p-3 rounded-xl border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                  <input
                    type="text"
                    placeholder="Coupon code (e.g. NOOR20)"
                    defaultValue={coupon}
                    onBlur={e => setCoupon(e.target.value)}
                    className={`flex-1 text-xs outline-none bg-transparent ${isDark ? 'text-white placeholder-gray-500' : 'text-[#2B2B2B] placeholder-gray-400'}`}
                  />
                  <button className="text-xs text-[#D4AF37] font-semibold hover:text-[#B8941F]">Apply</button>
                </div>
                {discount > 0 && <p className="text-green-500 text-xs mb-4 -mt-3">✓ Coupon applied! {discount}% discount</p>}

                <div className="space-y-3 mb-6">
                  <div className={`flex justify-between text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                    <span>Subtotal</span>
                    <span>PKR {subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-500">
                      <span>Discount ({discount}%)</span>
                      <span>-PKR {(subtotal * discount / 100).toLocaleString()}</span>
                    </div>
                  )}
                  <div className={`flex justify-between text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                    <span>Shipping</span>
                    <span className="text-green-500">{subtotal >= 5000 ? 'Free' : 'PKR 200'}</span>
                  </div>
                  <div className={`flex justify-between font-bold text-base pt-3 border-t ${isDark ? 'border-gray-700 text-white' : 'border-gray-200 text-[#2B2B2B]'}`}>
                    <span>Total</span>
                    <span className="text-[#D4AF37]">PKR {(total + (subtotal >= 5000 ? 0 : 200)).toLocaleString()}</span>
                  </div>
                </div>

                <Link to="/checkout" className="block w-full py-3.5 bg-[#D4AF37] text-white rounded-full font-semibold text-sm text-center hover:bg-[#B8941F] transition-colors mb-3">
                  Proceed to Checkout
                </Link>
                <Link to="/" className={`block w-full py-3 rounded-full text-sm text-center border transition-colors ${isDark ? 'border-gray-700 text-gray-300 hover:border-[#D4AF37] hover:text-[#D4AF37]' : 'border-gray-200 text-gray-600 hover:border-[#D4AF37] hover:text-[#D4AF37]'}`}>
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
