'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Scale, Box } from 'lucide-react';
import { Reveal, stagger, fadeUp } from '@/components/motion/reveal';
import { cargoRules } from '@/lib/content';

export function CargoRules() {
  return (
    <section id="normas-carga" aria-labelledby="cargo-title" className="section bg-white">
      <div className="container">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center">
            <span className="section-eyebrow">Normas e Carga</span>
            <h2 id="cargo-title" className="section-title mt-3 text-balance">
              {cargoRules.title}
            </h2>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              {cargoRules.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Limites Físicos */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-12 grid gap-6 md:grid-cols-2 max-w-3xl mx-auto"
        >
          {cargoRules.limits.map((item, idx) => (
            <motion.div
              key={item.label}
              variants={fadeUp}
              className="flex items-start gap-4 rounded-2xl border border-neutral-200 bg-neutral-50/50 p-6 shadow-soft"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-50 text-primary-600 shrink-0">
                {idx === 0 ? <Box className="h-6 w-6" aria-hidden /> : <Scale className="h-6 w-6" aria-hidden />}
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-neutral-500 font-semibold">{item.label}</p>
                <p className="text-xl font-black text-neutral-900 mt-0.5">{item.value}</p>
                <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Listas de Permitidos e Proibidos */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 max-w-4xl mx-auto items-start">
          {/* Permitidos */}
          <Reveal delay={0.05}>
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 md:p-8 shadow-soft">
              <h3 className="text-lg font-bold text-neutral-950 flex items-center gap-2 mb-6">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                O que transportamos
              </h3>
              <ul className="space-y-4">
                {cargoRules.allowed.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden />
                    <span className="text-sm font-medium text-neutral-700 leading-normal">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Proibidos */}
          <Reveal delay={0.15}>
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 md:p-8 shadow-soft">
              <h3 className="text-lg font-bold text-neutral-950 flex items-center gap-2 mb-6">
                <span className="h-2 w-2 rounded-full bg-rose-500" />
                O que NÃO transportamos
              </h3>
              <ul className="space-y-4">
                {cargoRules.prohibited.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" aria-hidden />
                    <span className="text-sm font-medium text-neutral-700 leading-normal">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
