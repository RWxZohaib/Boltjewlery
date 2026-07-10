import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';
import { useTheme } from '../../contexts/ThemeContext';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'New Arrivals', href: '/new-arrivals' },
  { label: 'Earrings', href: '/category/earrings' },
  { label: 'Rings', href: '/category/rings' },
  { label: 'Necklaces', href: '/category/necklaces' },
  { label: 'Bangles', href: '/category/bangles' },
  { label: 'Bridal', href: '/category/bridal' },
  { label: 'Sale', href: '/sale', className: 'text-red-500 font-semibold' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? isDark
              ? 'bg-[#1a1a1a]/95 backdrop-blur-md shadow-lg shadow-black/20'
              : 'bg-white/95 backdrop-blur-md shadow-lg shadow-black/10'
            : isDark
              ? 'bg-[#1a1a1a]/80 backdrop-blur-sm'
              : 'bg-white/80 backdrop-blur-sm'
        }`}
      >
        {/* Top bar */}
        <div className={`text-center text-xs py-1.5 font-medium ${isDark ? 'bg-[#2B2B2B] text-[#D4AF37]' : 'bg-[#2B2B2B] text-[#D4AF37]'}`}>
          ✨ Free Delivery on orders above PKR 5,000 | Cash on Delivery Available | WhatsApp: 0300-1234567 ✨
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-full bg-[#D4AF37] flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:shadow-[#D4AF37]/40 transition-shadow">
                N
              </div>
              <div>
                <div className={`text-lg font-bold tracking-wide leading-none ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
                  Noor
                </div>
                <div className="text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase font-medium">Jewelry</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-all hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 ${
                    link.className || (isDark ? 'text-gray-200' : 'text-[#2B2B2B]')
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className={`p-2 rounded-lg transition-all hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 ${isDark ? 'text-gray-300' : 'text-[#2B2B2B]'}`}
                aria-label="Search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Dark Mode */}
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg transition-all hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 ${isDark ? 'text-gray-300' : 'text-[#2B2B2B]'}`}
                aria-label="Toggle dark mode"
              >
                {isDark ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M18.364 17.657l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} stroke="currentColor" fill="none" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className={`relative p-2 rounded-lg transition-all hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 ${isDark ? 'text-gray-300' : 'text-[#2B2B2B]'}`}
                aria-label="Wishlist"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#D4AF37] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className={`relative p-2 rounded-lg transition-all hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 ${isDark ? 'text-gray-300' : 'text-[#2B2B2B]'}`}
                aria-label="Shopping cart"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {itemCount > 0 && (
                  <motion.span
                    key={itemCount}
                    initial={{ scale: 1.5 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#D4AF37] text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </Link>

              {/* Account */}
              <Link
                to="/account"
                className={`hidden sm:flex p-2 rounded-lg transition-all hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 ${isDark ? 'text-gray-300' : 'text-[#2B2B2B]'}`}
                aria-label="Account"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`lg:hidden p-2 rounded-lg transition-all ${isDark ? 'text-gray-300' : 'text-[#2B2B2B]'}`}
                aria-label="Menu"
              >
                {mobileOpen ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`lg:hidden border-t overflow-hidden ${isDark ? 'border-gray-700 bg-[#1a1a1a]' : 'border-gray-100 bg-white'}`}
            >
              <div className="px-4 py-3 flex flex-col gap-1">
                {navLinks.map(link => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-2.5 text-sm font-medium rounded-xl transition-all hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 ${
                      link.className || (isDark ? 'text-gray-200' : 'text-[#2B2B2B]')
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link to="/about" onClick={() => setMobileOpen(false)} className={`px-4 py-2.5 text-sm font-medium rounded-xl transition-all hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 ${isDark ? 'text-gray-200' : 'text-[#2B2B2B]'}`}>About Us</Link>
                <Link to="/contact" onClick={() => setMobileOpen(false)} className={`px-4 py-2.5 text-sm font-medium rounded-xl transition-all hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 ${isDark ? 'text-gray-200' : 'text-[#2B2B2B]'}`}>Contact</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className={`w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden ${isDark ? 'bg-[#2B2B2B]' : 'bg-white'}`}
              onClick={e => e.stopPropagation()}
            >
              <form onSubmit={handleSearch} className="flex items-center gap-3 p-4">
                <svg className="w-5 h-5 text-[#D4AF37] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search for earrings, rings, necklaces..."
                  className={`flex-1 text-base outline-none bg-transparent ${isDark ? 'text-white placeholder-gray-500' : 'text-[#2B2B2B] placeholder-gray-400'}`}
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className={`p-1 rounded-lg ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-400 hover:text-[#2B2B2B]'}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </form>
              <div className={`px-4 py-3 border-t ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
                <p className={`text-xs font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Popular Searches</p>
                <div className="flex flex-wrap gap-2">
                  {['Gold Earrings', 'Bridal Set', 'Pearl Necklace', 'Diamond Ring', 'Bangles'].map(s => (
                    <button
                      key={s}
                      onClick={() => { setSearchQuery(s); }}
                      className={`px-3 py-1.5 text-xs rounded-full border transition-all hover:border-[#D4AF37] hover:text-[#D4AF37] ${isDark ? 'border-gray-600 text-gray-300' : 'border-gray-200 text-gray-600'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
