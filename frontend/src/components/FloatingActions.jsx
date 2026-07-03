import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiPhoneCall } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { trackClickToCall, trackWhatsAppClick } from '../utils/analytics';

export default function FloatingActions() {
  const whatsappNumber = "918049123000"; // Country code + number
  const callNumber = "+918049123000";
  const whatsappMessage = encodeURIComponent("Hello OrthoNow, I would like to query about orthopaedic consultation.");

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end pointer-events-none">
      
      {/* Direct Call Floating Button */}
      <motion.a
        href={`tel:${callNumber}`}
        onClick={() => trackClickToCall(callNumber, 'floating_widget')}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="pointer-events-auto w-14 h-14 rounded-full bg-brand-600 text-white flex items-center justify-center shadow-lg hover:bg-brand-700 transition-colors group relative cursor-pointer"
        title="Call Now"
      >
        <FiPhoneCall className="text-xl animate-pulse" />
        
        {/* Tooltip */}
        <span className="absolute right-16 bg-navy-950 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-350 shadow-md whitespace-nowrap hidden sm:block">
          Call Helpline: +91 80 4912 3000
        </span>
      </motion.a>

      {/* WhatsApp Chat Floating Button */}
      <motion.a
        href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
        onClick={() => trackWhatsAppClick(whatsappNumber, 'floating_widget')}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.7, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="pointer-events-auto w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:bg-[#20ba5a] transition-colors group relative cursor-pointer"
        title="Chat on WhatsApp"
      >
        <FaWhatsapp className="text-2xl" />
        
        {/* Tooltip */}
        <span className="absolute right-16 bg-navy-950 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-350 shadow-md whitespace-nowrap hidden sm:block">
          Chat on WhatsApp
        </span>
      </motion.a>

    </div>
  );
}
