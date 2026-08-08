'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, UserCheck, Shield, Clock } from 'lucide-react';
import { Reveal, stagger, fadeUp } from '@/components/motion/reveal';
import { modalities } from '@/lib/content';

export function Modalities() {
  return (
    <section id="modalidades" aria-labelledby="modalities-title" className="section bg-gradient-to-b from-white to-neutral-50/50">
      <div className="container">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center">
            <span className="section-eyebrow">Como Contratar</span>
            <h2 id="modalities-title" className="section-title mt-3 text-balance">
              Soluções sob medida para sua necessidade.
            </h2>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              Seja para entregas rápidas do dia a dia ou para uma operação terceirizada robusta com faturamento mensal.
            </p>
          </div>
        </Reveal>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-12 grid gap-8 lg:grid-cols-3"
        >
          {modalities.map((item, idx) => {
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="flex flex-col rounded-3xl border border-neutral-200 bg-white p-8 shadow-soft hover:shadow-glow hover:border-primary-200 transition-all duration-300"
              >
                <div className="flex-1">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 mb-6">
                    {idx === 0 ? (
                      <Clock className="h-6 w-6" aria-hidden />
                    ) : idx === 1 ? (
                      <UserCheck className="h-6 w-6" aria-hidden />
                    ) : (
                      <Shield className="h-6 w-6" aria-hidden />
                    )}
                  </span>
                  
                  <h3 className="text-xl font-bold text-neutral-900 mb-3">
                    {item.title}
                  </h3>
                  
                  <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="border-t border-neutral-100 pt-6 mt-6">
                  <ul className="space-y-3">
                    {item.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary-600 shrink-0" aria-hidden />
                        <span className="text-xs font-medium text-neutral-700 leading-normal">
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
