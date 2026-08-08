'use client';

import { Reveal } from '@/components/motion/reveal';
import { ContactForm } from '@/components/sections/contact-form';
import { company } from '@/lib/content';
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';

const mapSrc =
  'https://maps.google.com/maps?f=q&hl=pt-BR&q=Av.+Juruc%C3%AA,+898+-+Moema+-+S%C3%A3o+Paulo+-+SP&z=14&output=embed';

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contact-title" className="section">
      <div className="container">
        <Reveal>
          <div className="max-w-2xl">
            <span className="section-eyebrow">Contato e localização</span>
            <h2 id="contact-title" className="section-title mt-3 text-balance">
              Peça sua coleta agora mesmo.
            </h2>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              Preencha o formulário e nossa equipe retorna rapidamente. Também estamos à disposição
              por telefone e e-mail, 24 horas por dia.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <Reveal delay={0.05}>
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 md:p-8 shadow-soft">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="space-y-6">
              <ul className="space-y-4">
                <li className="flex items-start gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-50 text-primary-600 shrink-0">
                    <Phone className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-neutral-500">Telefone</p>
                    <a
                      href={`tel:${company.phoneTel}`}
                      className="text-base font-semibold text-neutral-900 hover:text-primary-600"
                    >
                      {company.phoneDisplay}
                    </a>
                    <p className="text-sm text-neutral-500">{company.phoneAltDisplay}</p>
                  </div>
                </li>

                <li className="flex items-start gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-50 text-primary-600 shrink-0">
                    <Mail className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-neutral-500">E-mail</p>
                    <a
                      href={`mailto:${company.email}`}
                      className="text-base font-semibold text-neutral-900 hover:text-primary-600 break-all"
                    >
                      {company.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-50 text-primary-600 shrink-0">
                    <MapPin className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-neutral-500">Endereço</p>
                    <address className="not-italic text-base font-semibold text-neutral-900">
                      {company.address.street} — {company.address.neighborhood}
                      <br />
                      {company.address.city}/{company.address.state}
                    </address>
                  </div>
                </li>

                <li className="flex items-start gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-50 text-primary-600 shrink-0">
                    <Clock className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-neutral-500">Horário</p>
                    <p className="text-base font-semibold text-neutral-900">{company.hours}</p>
                    <p className="text-sm text-neutral-500">{company.schedule}</p>
                  </div>
                </li>
              </ul>

              <div className="overflow-hidden rounded-3xl border border-neutral-200 shadow-soft">
                <iframe
                  title="Mapa de localização da Coopstar Express"
                  src={mapSrc}
                  className="h-[260px] w-full"
                  loading="lazy"
                  allowFullScreen
                />
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Av.+Juruc%C3%AA+898+Moema+S%C3%A3o+Paulo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
              >
                Abrir no Google Maps <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
