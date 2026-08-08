'use client';

import { motion } from 'framer-motion';
import { MapPin, Milestone, Compass } from 'lucide-react';
import { Reveal, stagger, fadeUp } from '@/components/motion/reveal';
import { coverage } from '@/lib/content';

const iconMap = [MapPin, Milestone, Compass];

export function Coverage() {
  return (
    <section id="cobertura" aria-labelledby="coverage-title" className="section bg-neutral-50/60">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal>
            <div>
              <span className="section-eyebrow">Abrangência</span>
              <h2 id="coverage-title" className="section-title mt-3 text-balance">
                {coverage.title}
              </h2>
              <p className="mt-4 text-neutral-600 leading-relaxed">
                {coverage.description}
              </p>
              <div className="mt-8 p-6 rounded-2xl border border-primary-100 bg-primary-50/50">
                <p className="text-sm font-semibold text-primary-900 mb-1">
                  Atendimento em Moema
                </p>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Nossa base operacional está localizada estrategicamente em Moema (Av. Jurucê, 898), facilitando a roteirização ultrarrápida para toda a Zona Sul e Centro de São Paulo.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="space-y-6"
            >
              {coverage.regions.map((region, idx) => {
                const Icon = iconMap[idx] ?? MapPin;
                return (
                  <motion.div
                    key={region.name}
                    variants={fadeUp}
                    className="flex gap-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-soft hover:shadow-glow hover:border-primary-200 transition-all duration-300"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-50 text-primary-600 shrink-0">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-neutral-900 mb-1.5">
                        {region.name}
                      </h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {region.details}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
