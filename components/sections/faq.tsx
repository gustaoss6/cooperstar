'use client';

import { MessageCircleQuestion } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faq } from '@/lib/content';

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-neutral-50/60">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <span className="section-eyebrow">
              <MessageCircleQuestion className="h-3.5 w-3.5" /> Dúvidas frequentes
            </span>
            <h2 id="faq-title" className="section-title mt-3 text-balance">
              Perguntas que nossos clientes costumam fazer.
            </h2>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              Não encontrou a resposta? Fale com a gente pela seção de contato — responderemos em
              minutos.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="w-full">
              {faq.map((item, i) => (
                <AccordionItem key={item.question} value={`item-${i}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
