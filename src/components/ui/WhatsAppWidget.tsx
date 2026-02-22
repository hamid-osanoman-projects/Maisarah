'use client';

import { useLocale } from 'next-intl';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhatsAppWidget() {
    const locale = useLocale();
    const phoneNumber = "96800000000"; // Oman number placeholder

    const messages = {
        en: "Hello Maisarah, I would like to inquire about your services.",
        ar: "السلام عليكم ميسرة، أود الاستفسار عن خدماتكم."
    };

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messages[locale as keyof typeof messages])}`;

    return (
        <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            className="fixed bottom-8 right-8 z-50 p-4 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-[#128C7E] transition-all"
            aria-label="Contact via WhatsApp"
        >
            <MessageCircle size={32} />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">
                1
            </span>
        </motion.a>
    );
}
