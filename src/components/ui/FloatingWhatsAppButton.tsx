import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const FloatingWhatsAppButton = () => {
  const whatsappUrl = "https://wa.me/40752228593";

  return (
    <a
      href={whatsappUrl}
      className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-4 z-40 rounded-full bg-[#25D366] p-3 text-white shadow-xl transition-transform duration-200 hover:scale-105 hover:bg-[#20ba59] active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 sm:right-6 sm:p-4 lg:bottom-6 lg:right-6"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactează-ne pe WhatsApp"
    >
      <FaWhatsapp className="w-6 h-6 sm:w-7 sm:h-7" />
    </a>
  );
};

export default FloatingWhatsAppButton;
