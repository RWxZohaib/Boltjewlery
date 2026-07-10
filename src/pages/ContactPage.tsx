import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../contexts/ToastContext';

const faqs = [
  { q: 'How long does delivery take?', a: 'We deliver across Pakistan in 3-5 business days. Lahore, Karachi, and Islamabad orders typically arrive in 1-2 days.' },
  { q: 'Do you offer Cash on Delivery?', a: 'Yes! Cash on Delivery is our primary payment method. You pay when your order arrives at your doorstep.' },
  { q: 'What is your return policy?', a: 'We offer a 7-day hassle-free return policy. If you\'re not satisfied, contact us and we\'ll arrange a free pickup.' },
  { q: 'How do I track my order?', a: 'Once your order is dispatched, we\'ll send you a tracking number via SMS and WhatsApp.' },
  { q: 'Are your products hallmarked?', a: 'Yes, all our gold jewelry is certified and hallmarked according to Pakistan\'s jewelry quality standards.' },
  { q: 'Do you deliver outside Pakistan?', a: 'Currently we deliver across all major cities in Pakistan. International shipping coming soon!' },
];

export default function ContactPage() {
  const { isDark } = useTheme();
  const { showToast } = useToast();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  useEffect(() => {
    document.title = 'Contact Us — Noor Jewelry';
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Message sent! We\'ll reply within 24 hours. 💬');
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className={`min-h-screen pt-20 ${isDark ? 'bg-[#111111]' : 'bg-white'}`}>
      {/* Header */}
      <section
        className="py-20 text-center"
        style={{ background: isDark ? 'linear-gradient(135deg, #1a1a1a 0%, #2B2B2B 100%)' : 'linear-gradient(135deg, #F8F5F2 0%, #FFF8F0 100%)' }}
      >
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[#D4AF37] mb-3 block">We're Here</span>
          <h1 className={`text-4xl sm:text-5xl font-bold ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
            Get In Touch
          </h1>
          <p className={`mt-4 text-base ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            We'd love to hear from you. Send us a message or reach out via WhatsApp.
          </p>
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
              Send Us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { key: 'name', label: 'Full Name *', placeholder: 'Your name', type: 'text' },
                { key: 'email', label: 'Email Address', placeholder: 'your@email.com', type: 'email' },
                { key: 'phone', label: 'Phone Number', placeholder: '03XX-XXXXXXX', type: 'tel' },
              ].map(f => (
                <div key={f.key}>
                  <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{f.label}</label>
                  <input
                    type={f.type}
                    value={form[f.key as keyof typeof form]}
                    onChange={e => update(f.key, e.target.value)}
                    placeholder={f.placeholder}
                    className={`w-full px-4 py-3 rounded-xl text-sm outline-none border focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all ${isDark ? 'bg-[#2B2B2B] border-gray-700 text-white placeholder-gray-500' : 'bg-[#F8F5F2] border-gray-200 text-[#2B2B2B] placeholder-gray-400'}`}
                  />
                </div>
              ))}
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Message *</label>
                <textarea
                  value={form.message}
                  onChange={e => update('message', e.target.value)}
                  placeholder="How can we help you?"
                  rows={5}
                  required
                  className={`w-full px-4 py-3 rounded-xl text-sm outline-none border focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all resize-none ${isDark ? 'bg-[#2B2B2B] border-gray-700 text-white placeholder-gray-500' : 'bg-[#F8F5F2] border-gray-200 text-[#2B2B2B] placeholder-gray-400'}`}
                />
              </div>
              <button type="submit" className="w-full py-4 bg-[#D4AF37] text-white rounded-full font-semibold text-sm hover:bg-[#B8941F] transition-colors">
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
              Contact Information
            </h2>

            <div className="space-y-4 mb-8">
              {[
                { icon: '📞', title: 'Phone', value: '0300-1234567', sub: 'Mon–Sat, 9am–7pm' },
                { icon: '💬', title: 'WhatsApp', value: '0300-1234567', sub: 'Quick replies available' },
                { icon: '📧', title: 'Email', value: 'hello@noorjewelry.pk', sub: 'Reply within 24 hours' },
                { icon: '📍', title: 'Store Address', value: 'Plot 45, Gulberg III, Lahore', sub: 'Punjab 54660, Pakistan' },
              ].map(info => (
                <div key={info.title} className={`flex items-start gap-4 p-4 rounded-2xl ${isDark ? 'bg-[#2B2B2B]' : 'bg-[#F8F5F2]'}`}>
                  <div className="text-2xl">{info.icon}</div>
                  <div>
                    <div className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>{info.title}</div>
                    <div className="text-[#D4AF37] text-sm font-medium">{info.value}</div>
                    <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{info.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 bg-green-500 text-white rounded-full font-semibold text-sm hover:bg-green-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>

        {/* FAQ */}
        <div id="faq">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[#D4AF37] mb-3 block">Common Questions</span>
            <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
              Frequently Asked Questions
            </h2>
          </motion.div>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className={`rounded-2xl overflow-hidden ${isDark ? 'bg-[#2B2B2B]' : 'bg-[#F8F5F2]'}`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left"
                >
                  <span className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-[#2B2B2B]'}`}>{faq.q}</span>
                  <svg
                    className={`w-4 h-4 text-[#D4AF37] flex-shrink-0 ml-3 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className={`px-6 pb-4 text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {faq.a}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
