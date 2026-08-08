'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { company } from '@/lib/content';

const waLink = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
  'Olá! Gostaria de solicitar uma coleta/entrega da Coopstar Express.'
)}`;

export function WhatsAppButton() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          initial={{ opacity: 0, scale: 0.6, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 16 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Falar com a ${company.name} pelo WhatsApp`}
          title="Fale conosco no WhatsApp"
          className="group fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-600/30 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
        >
          <span
            className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping"
            aria-hidden
          />
          <MessageCircle className="relative h-7 w-7" aria-hidden />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100">
            Fale conosco no WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
