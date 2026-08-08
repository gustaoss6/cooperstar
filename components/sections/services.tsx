'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Bike,
  PackageCheck,
  MapPin,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { Reveal, stagger, fadeUp } from '@/components/motion/reveal';
import { services } from '@/lib/content';

const iconMap: Record<string, LucideIcon> = {
  Bike,
  PackageCheck,
  MapPin,
};

export function Services() {
  return (
    <section id="servicos" aria-labelledby="services-title" className="section bg-neutral-50/60">
      <div className="container">
        <Reveal>
          <div className="max-w-2xl">
            <span className="section-eyebrow">Nossos serviços</span>
            <h2 id="services-title" className="section-title mt-3 text-balance">
              Soluções completas para sua empresa ou rotina.
            </h2>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              Atendemos empresas, comércios e pessoas físicas com agilidade e segurança.
              Selecione uma das opções abaixo para saber mais.
            </p>
          </div>
        </Reveal>

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s) => {
            const Icon = iconMap[s.icon] ?? Bike;
            return (
              <motion.li key={s.id} variants={fadeUp}>
                <article
                  className="group relative h-full overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-glow hover:border-primary-200"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-neutral-100">
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    <div className="absolute bottom-3 left-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-primary-600 shadow backdrop-blur">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-neutral-900">{s.title}</h3>
                    <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                      {s.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.highlights.map((h) => (
                        <li
                          key={h}
                          className="text-xs font-medium text-primary-700 bg-primary-50 border border-primary-100 rounded-full px-3 py-1"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 transition-all group-hover:gap-2">
                      Solicitar agora
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </div>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
