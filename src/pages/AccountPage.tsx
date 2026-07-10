import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../contexts/ToastContext';

export default function AccountPage() {
  const { isDark } = useTheme();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });

  useEffect(() => { document.title = 'My Account — Noor Jewelry'; }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === 'login') {
      showToast('Welcome back! 👋');
    } else {
      showToast('Account created successfully! 🎉');
    }
  };

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className={`min-h-screen pt-20 flex items-center justify-center ${isDark ? 'bg-[#111111]' : 'bg-[#F8F5F2]'}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`w-full max-w-md mx-4 rounded-3xl shadow-2xl overflow-hidden ${isDark ? 'bg-[#2B2B2B]' : 'bg-white'}`}
      >
        {/* Header */}
        <div className="p-8 text-center" style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)' }}>
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3 text-white text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
            N
          </div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>Noor Jewelry</h1>
          <p className="text-white/70 text-sm mt-1">Your personal jewelry account</p>
        </div>

        <div className="p-8">
          {/* Tabs */}
          <div className={`flex rounded-xl overflow-hidden mb-6 ${isDark ? 'bg-[#1a1a1a]' : 'bg-[#F8F5F2]'}`}>
            {['login', 'register'].map(t => (
              <button
                key={t}
                onClick={() => setTab(t as 'login' | 'register')}
                className={`flex-1 py-3 text-sm font-semibold transition-all capitalize rounded-xl ${tab === t ? 'bg-[#D4AF37] text-white shadow-md' : isDark ? 'text-gray-400' : 'text-gray-500'}`}
              >
                {t === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'register' && (
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Full Name *</label>
                <input
                  type="text" value={form.name} onChange={e => update('name', e.target.value)}
                  placeholder="Ayesha Khan" required
                  className={`w-full px-4 py-3 rounded-xl text-sm outline-none border focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all ${isDark ? 'bg-[#1a1a1a] border-gray-700 text-white placeholder-gray-500' : 'bg-[#F8F5F2] border-gray-200 text-[#2B2B2B] placeholder-gray-400'}`}
                />
              </div>
            )}
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Email Address *</label>
              <input
                type="email" value={form.email} onChange={e => update('email', e.target.value)}
                placeholder="ayesha@example.com" required
                className={`w-full px-4 py-3 rounded-xl text-sm outline-none border focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all ${isDark ? 'bg-[#1a1a1a] border-gray-700 text-white placeholder-gray-500' : 'bg-[#F8F5F2] border-gray-200 text-[#2B2B2B] placeholder-gray-400'}`}
              />
            </div>
            {tab === 'register' && (
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Phone Number</label>
                <input
                  type="tel" value={form.phone} onChange={e => update('phone', e.target.value)}
                  placeholder="03XX-XXXXXXX"
                  className={`w-full px-4 py-3 rounded-xl text-sm outline-none border focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all ${isDark ? 'bg-[#1a1a1a] border-gray-700 text-white placeholder-gray-500' : 'bg-[#F8F5F2] border-gray-200 text-[#2B2B2B] placeholder-gray-400'}`}
                />
              </div>
            )}
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Password *</label>
              <input
                type="password" value={form.password} onChange={e => update('password', e.target.value)}
                placeholder="••••••••" required minLength={6}
                className={`w-full px-4 py-3 rounded-xl text-sm outline-none border focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all ${isDark ? 'bg-[#1a1a1a] border-gray-700 text-white placeholder-gray-500' : 'bg-[#F8F5F2] border-gray-200 text-[#2B2B2B] placeholder-gray-400'}`}
              />
            </div>

            {tab === 'login' && (
              <div className="text-right">
                <button type="button" className="text-xs text-[#D4AF37] hover:underline">Forgot password?</button>
              </div>
            )}

            <button type="submit" className="w-full py-4 bg-[#D4AF37] text-white rounded-full font-semibold text-sm hover:bg-[#B8941F] transition-colors">
              {tab === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p className={`text-xs text-center mt-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            By continuing, you agree to our{' '}
            <Link to="/terms" className="text-[#D4AF37] hover:underline">Terms</Link> &{' '}
            <Link to="/privacy" className="text-[#D4AF37] hover:underline">Privacy Policy</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
