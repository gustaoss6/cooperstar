'use client';

import { motion } from 'framer-motion';
import {
  MessageSquareText,
  PackageOpen,
  Bike,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react';
import { Reveal, stagger, fadeUp } from '@/components/motion/reveal';
import { processSteps } from '@/lib/content';

const iconMap: Record<string, LucideIcon> = {
  MessageSquareText,
  PackageOpen,
  Bike,
  CheckCircle2,
};

export function Process() {
  return (
    <section id="processo" aria-labelledby="process-title" className="section">
      <div className="container">
        <Reveal>
          <div className="max-w-2xl">
            <span className="section-eyebrow">Como funciona</span>
            <h2 id="process-title" className="section-title mt-3 text-balance">
              Em 4 passos simples, sua entrega está resolvida.
            </h2>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              Um fluxo claro, sem surpresas — do pedido à confirmação da entrega.
            </p>
          </div>
        </Reveal>

        <motion.ol
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {processSteps.map((step, idx) => {
            const Icon = iconMap[step.icon] ?? MessageSquareText;
            return (
              <motion.li
                key={step.step}
                variants={fadeUp}
                className="relative rounded-2xl border border-neutral-200 bg-white p-6 shadow-soft"
              >
                <div className="absolute -top-3 left-6 inline-flex h-7 items-center justify-center rounded-full bg-accent-500 px-3 text-xs font-bold text-white shadow">
                  Passo {step.step}
                </div>

                <div className="mt-4 mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>

                <h3 className="text-base font-semibold text-neutral-900">{step.title}</h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                  {step.description}
                </p>

                {idx < processSteps.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-gradient-to-r from-primary-300 to-transparent"
                    aria-hidden
                  />
                )}
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
