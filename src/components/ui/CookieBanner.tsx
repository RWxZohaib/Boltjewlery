import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';

export default function CookieBanner() {
  const { isDark } = useTheme();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('noor-cookies');
    if (!accepted) {
      setTimeout(() => setShow(true), 2000);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('noor-cookies', 'accepted');
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className={`fixed bottom-0 left-0 right-0 z-50 p-4 ${isDark ? 'bg-[#2B2B2B] border-t border-gray-700' : 'bg-white border-t border-gray-200'} shadow-2xl`}
        >
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center gap-4 justify-between">
            <p className={`text-xs ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              🍪 We use cookies to enhance your shopping experience. By continuing, you agree to our{' '}
              <a href="/cookies" className="text-[#D4AF37] hover:underline">Cookie Policy</a>.
            </p>
            <div className="flex gap-3 flex-shrink-0">
              <button onClick={() => setShow(false)} className={`px-4 py-2 text-xs font-medium rounded-full border transition-colors ${isDark ? 'border-gray-600 text-gray-400 hover:border-gray-400' : 'border-gray-300 text-gray-500 hover:border-gray-500'}`}>
                Decline
              </button>
              <button onClick={accept} className="px-5 py-2 text-xs font-semibold bg-[#D4AF37] text-white rounded-full hover:bg-[#B8941F] transition-colors">
                Accept All
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
