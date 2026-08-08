'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Reveal, stagger, fadeUp } from '@/components/motion/reveal';
import { about } from '@/lib/content';

export function About() {
  return (
    <section id="sobre" aria-labelledby="about-title" className="section">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <span className="section-eyebrow">Sobre nós</span>
            <h2 id="about-title" className="section-title mt-3 text-balance">
              {about.title}
            </h2>
            <p className="mt-3 text-lg font-medium text-primary-700">{about.subtitle}</p>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="mt-6 space-y-4 text-neutral-600 leading-relaxed"
            >
              {about.paragraphs.map((p, i) => (
                <motion.p key={i} variants={fadeUp}>
                  {p}
                </motion.p>
              ))}
            </motion.div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative rounded-3xl border border-neutral-200 bg-gradient-to-br from-white to-primary-50/60 p-8 shadow-soft">
              <h3 className="text-lg font-semibold text-neutral-900 mb-5">
                Por que escolher a {`Coopstar`}?
              </h3>
              <ul className="space-y-4">
                {about.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-primary-500 text-white shrink-0">
                      <CheckCircle2 className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="text-neutral-700">{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white border border-neutral-200 p-4">
                  <p className="text-3xl font-extrabold text-primary-700">+9</p>
                  <p className="text-sm text-neutral-600">anos no mercado</p>
                </div>
                <div className="rounded-xl bg-white border border-neutral-200 p-4">
                  <p className="text-3xl font-extrabold text-accent-500">24/7</p>
                  <p className="text-sm text-neutral-600">atendimento</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
