'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Bike, Clock, ShieldCheck, MapPin, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { company } from '@/lib/content';

const bannerImages = [
  '/images/banner/img1.webp',
  '/images/banner/img2.webp',
  '/images/banner/img3.webp',
  '/images/banner/img4.webp',
];

export function Hero() {
  const [currentImage, setCurrentImage] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % bannerImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-12 md:pt-20 pb-20 md:pb-28"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-primary-500/15 blur-3xl" />
        <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-accent-500/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,102,204,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,102,204,0.06) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage:
              'radial-gradient(ellipse at center, black 30%, transparent 70%)',
            WebkitMaskImage:
              'radial-gradient(ellipse at center, black 30%, transparent 70%)',
          }}
          aria-hidden
        />
      </div>

      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="section-eyebrow mb-5"
            >
              <Sparkles className="h-3.5 w-3.5" /> Há mais de 9 anos no mercado
            </motion.span>

            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-900 text-balance"
            >
              Entregas <span className="gradient-text">rápidas e seguras</span> em São Paulo —
              <span className="text-primary-600"> 24h</span> por dia.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-5 text-lg text-neutral-600 max-w-xl leading-relaxed"
            >
              {company.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button asChild size="lg">
                <Link href="#contato">
                  Solicitar coleta <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#servicos">Ver serviços</Link>
              </Button>
            </motion.div>

            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } },
              }}
              className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl"
            >
              {[
                { icon: Clock, label: '24 horas / 7 dias' },
                { icon: ShieldCheck, label: 'Carga segurada' },
                { icon: MapPin, label: 'Capital + Grande SP' },
              ].map(({ icon: Icon, label }) => (
                <motion.li
                  key={label}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                  }}
                  className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white/70 backdrop-blur p-3 text-sm font-medium text-neutral-700"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary-50 text-primary-600">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  {label}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-md aspect-square">
              {/* Moldura elegante com efeito de brilho suave de fundo */}
              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-primary-500 via-primary-700 to-primary-900 shadow-glow opacity-30 animate-pulse" />
              
              <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden border-2 border-white/60 bg-neutral-100 shadow-glow">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImage}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={bannerImages[currentImage] ?? '/images/banner/img1.webp'}
                      alt={`Moto de entrega Coopstar Express - Banner ${currentImage + 1}`}
                      fill
                      priority
                      className="object-cover"
                      sizes="(min-width: 1024px) 450px, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/30 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>
              </div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-4 md:bottom-4 md:right-4 glass rounded-2xl p-4 shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-500 text-white">
                    <Clock className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs text-neutral-500 font-medium">Tempo médio</p>
                    <p className="text-lg font-bold text-neutral-900">30–90 min</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-4 md:top-8 md:left-[-1.5rem] glass rounded-2xl p-4 shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-500 text-white">
                    <ShieldCheck className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs text-neutral-500 font-medium">Cobertura</p>
                    <p className="text-sm font-bold text-neutral-900">Capital + GSP</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
