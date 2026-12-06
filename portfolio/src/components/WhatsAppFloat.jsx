import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { profile } from '../data/portfolioData.js'

// Fixed WhatsApp button on the right edge of the screen, visible on every
// section. Sits below the mobile menu overlay (z-40) so it never covers it.
export default function WhatsAppFloat() {
  const number = profile.phone.replace(/\D/g, '')
  const message = encodeURIComponent("Hi Munsif, I saw your portfolio and I'd like to talk.")

  return (
    <motion.a
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with me on WhatsApp"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group fixed right-4 z-30 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg shadow-black/40 transition-transform hover:-translate-y-0.5 sm:right-6 sm:p-4"
      style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30" />
      <FaWhatsapp size={26} />
      <span className="hidden pr-1 text-sm font-semibold sm:inline">Chat with me</span>
    </motion.a>
  )
}
