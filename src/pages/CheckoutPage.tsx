import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';
import { useTheme } from '../contexts/ThemeContext';

const provinces = ['Punjab', 'Sindh', 'Khyber Pakhtunkhwa', 'Balochistan', 'Gilgit-Baltistan', 'Azad Kashmir'];
const paymentMethods = [
  { id: 'cod', label: 'Cash on Delivery', icon: '💵', desc: 'Pay when your order arrives' },
  { id: 'easypaisa', label: 'Easypaisa', icon: '📱', desc: 'Mobile wallet payment' },
  { id: 'jazzcash', label: 'JazzCash', icon: '📲', desc: 'Mobile wallet payment' },
  { id: 'bank', label: 'Bank Transfer', icon: '🏦', desc: 'Direct bank transfer' },
  { id: 'card', label: 'Visa / Mastercard', icon: '💳', desc: 'Secure card payment' },
];

export default function CheckoutPage() {
  const { isDark } = useTheme();
  const { items, total, clearCart } = useCart();
  const { showToast } = useToast();
  const [selectedPayment, setSelectedPayment] = useState('cod');
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [form, setForm] = useState({ name: '', phone: '', email: '', city: '', province: 'Punjab', address: '', postal: '' });

  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) {
      showToast('Please fill all required fields', 'error');
      return;
    }
    setStep('success');
    clearCart();
    showToast('Order placed successfully! 🎉');
  };

  const update = (field: string, value: string) => setForm(f => ({ ...f, [field]: value }));

  if (step === 'success') {
    return (
      <div className={`min-h-screen pt-24 flex items-center justify-center ${isDark ? 'bg-[#111111]' : 'bg-[#F8F5F2]'}`}>
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center max-w-md px-4">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
            Order Placed!
          </h2>
          <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Thank you, {form.name || 'dear customer'}! Your order has been received. We'll contact you at {form.phone || 'your number'} to confirm.
          </p>
          <div className={`p-4 rounded-2xl mb-6 ${isDark ? 'bg-[#2B2B2B]' : 'bg-white'}`}>
            <p className="text-[#D4AF37] font-bold text-sm">Payment Method: {paymentMethods.find(p => p.id === selectedPayment)?.label}</p>
            <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Expected delivery: 3-5 business days</p>
          </div>
          <Link to="/" className="inline-flex items-center gap-2 bg-[#D4AF37] text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-[#B8941F] transition-colors">
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen pt-24 ${isDark ? 'bg-[#111111]' : 'bg-[#F8F5F2]'}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <h1 className={`text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
          Checkout
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Info */}
              <div className={`p-6 rounded-2xl ${isDark ? 'bg-[#2B2B2B]' : 'bg-white'} shadow-sm`}>
                <h2 className={`text-lg font-bold mb-5 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>Delivery Information</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { key: 'name', label: 'Full Name *', placeholder: 'e.g. Ayesha Khan', type: 'text' },
                    { key: 'phone', label: 'Phone Number *', placeholder: '03XX-XXXXXXX', type: 'tel' },
                    { key: 'email', label: 'Email Address', placeholder: 'ayesha@example.com', type: 'email' },
                    { key: 'city', label: 'City *', placeholder: 'Lahore', type: 'text' },
                    { key: 'postal', label: 'Postal Code', placeholder: '54000', type: 'text' },
                  ].map(field => (
                    <div key={field.key}>
                      <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{field.label}</label>
                      <input
                        type={field.type}
                        value={form[field.key as keyof typeof form]}
                        onChange={e => update(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        className={`w-full px-4 py-3 rounded-xl text-sm outline-none border focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all ${isDark ? 'bg-[#1a1a1a] border-gray-700 text-white placeholder-gray-500' : 'bg-white border-gray-200 text-[#2B2B2B] placeholder-gray-400'}`}
                      />
                    </div>
                  ))}
                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Province *</label>
                    <select
                      value={form.province}
                      onChange={e => update('province', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl text-sm outline-none border focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all ${isDark ? 'bg-[#1a1a1a] border-gray-700 text-white' : 'bg-white border-gray-200 text-[#2B2B2B]'}`}
                    >
                      {provinces.map(p => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                </div>
                <div className="mt-4">
                  <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Delivery Address *</label>
                  <textarea
                    value={form.address}
                    onChange={e => update('address', e.target.value)}
                    placeholder="House #, Street, Area, City"
                    rows={3}
                    className={`w-full px-4 py-3 rounded-xl text-sm outline-none border focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all resize-none ${isDark ? 'bg-[#1a1a1a] border-gray-700 text-white placeholder-gray-500' : 'bg-white border-gray-200 text-[#2B2B2B] placeholder-gray-400'}`}
                  />
                </div>
              </div>

              {/* Payment Methods */}
              <div className={`p-6 rounded-2xl ${isDark ? 'bg-[#2B2B2B]' : 'bg-white'} shadow-sm`}>
                <h2 className={`text-lg font-bold mb-5 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>Payment Method</h2>
                <div className="space-y-3">
                  {paymentMethods.map(pm => (
                    <label
                      key={pm.id}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedPayment === pm.id ? 'border-[#D4AF37] bg-[#D4AF37]/10' : isDark ? 'border-gray-700 hover:border-[#D4AF37]/50' : 'border-gray-200 hover:border-[#D4AF37]/50'}`}
                    >
                      <input type="radio" name="payment" value={pm.id} checked={selectedPayment === pm.id} onChange={() => setSelectedPayment(pm.id)} className="sr-only" />
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${selectedPayment === pm.id ? 'border-[#D4AF37]' : isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                        {selectedPayment === pm.id && <div className="w-2.5 h-2.5 bg-[#D4AF37] rounded-full" />}
                      </div>
                      <span className="text-xl">{pm.icon}</span>
                      <div>
                        <div className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>{pm.label}</div>
                        <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{pm.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className={`p-6 rounded-2xl ${isDark ? 'bg-[#2B2B2B]' : 'bg-white'} shadow-sm sticky top-24`}>
                <h2 className={`text-lg font-bold mb-5 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>Order Summary</h2>
                <div className="space-y-3 mb-6">
                  {items.map(item => (
                    <div key={item.product.id} className="flex items-center gap-3">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-12 h-12 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs font-semibold truncate ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>{item.product.name}</p>
                        <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Qty: {item.quantity}</p>
                      </div>
                      <span className="text-xs font-bold text-[#D4AF37]">PKR {(item.product.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className={`space-y-2 py-4 border-t border-b ${isDark ? 'border-gray-700' : 'border-gray-200'} mb-6`}>
                  <div className={`flex justify-between text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                    <span>Subtotal</span><span>PKR {subtotal.toLocaleString()}</span>
                  </div>
                  <div className={`flex justify-between text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                    <span>Shipping</span><span className="text-green-500">{subtotal >= 5000 ? 'Free' : 'PKR 200'}</span>
                  </div>
                  <div className={`flex justify-between font-bold pt-2 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>
                    <span>Total</span><span className="text-[#D4AF37]">PKR {(total + (subtotal >= 5000 ? 0 : 200)).toLocaleString()}</span>
                  </div>
                </div>
                <button type="submit" className="w-full py-4 bg-[#D4AF37] text-white rounded-full font-bold text-sm hover:bg-[#B8941F] transition-colors">
                  Place Order
                </button>
                <p className={`text-xs text-center mt-3 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  🔒 Your information is secure and encrypted
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
