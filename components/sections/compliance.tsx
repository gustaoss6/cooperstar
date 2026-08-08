'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Briefcase, UserCheck, HeartHandshake } from 'lucide-react';
import { Reveal, stagger, fadeUp } from '@/components/motion/reveal';
import { compliance } from '@/lib/content';

const iconMap = [Briefcase, UserCheck, ShieldCheck, HeartHandshake];

export function Compliance() {
  return (
    <section id="compliance" aria-labelledby="compliance-title" className="section bg-gradient-to-b from-neutral-50/50 to-white">
      <div className="container">
        <Reveal>
          <div className="max-w-2xl">
            <span className="section-eyebrow">Segurança e Regularização</span>
            <h2 id="compliance-title" className="section-title mt-3 text-balance">
              {compliance.title}
            </h2>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              {compliance.description}
            </p>
          </div>
        </Reveal>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          {compliance.items.map((item, idx) => {
            const Icon = iconMap[idx] ?? ShieldCheck;
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="flex items-start gap-4 rounded-3xl border border-neutral-200 bg-white p-6 md:p-8 shadow-soft hover:shadow-glow hover:border-primary-200 transition-all duration-300"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-50 text-primary-600 shrink-0">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
