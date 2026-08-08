import Link from 'next/link';
import { Bike, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { company, navLinks } from '@/lib/content';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50/60">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-neutral-900"
              aria-label={`${company.name} — Início`}
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white">
                <Bike className="h-5 w-5" aria-hidden />
              </span>
              <span>{company.name}</span>
            </Link>
            <p className="text-sm text-neutral-600 max-w-xs">{company.description}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-neutral-900 mb-3">Navegação</h3>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-neutral-600 hover:text-primary-600 transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-neutral-900">Contato</h3>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 text-primary-500 shrink-0" aria-hidden />
                <a href={`tel:${company.phoneTel}`} className="hover:text-primary-600">
                  {company.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-primary-500 shrink-0" aria-hidden />
                <a href={`mailto:${company.email}`} className="hover:text-primary-600 break-all">
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-primary-500 shrink-0" aria-hidden />
                <address className="not-italic">
                  {company.address.street} — {company.address.neighborhood}
                  <br />
                  {company.address.city}/{company.address.state}
                </address>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 mt-0.5 text-primary-500 shrink-0" aria-hidden />
                {company.hours}
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-neutral-900">Atendimento</h3>
            <p className="text-sm text-neutral-600">{company.schedule}</p>
            <p className="text-sm text-neutral-600">
              Solicite sua coleta pelo formulário ou ligue agora mesmo.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>
            © {year} {company.name} — Todos os direitos reservados.
          </p>
          <p>
            Desde {company.since} agilizando entregas em São Paulo.
          </p>
        </div>
      </div>
    </footer>
  );
}
