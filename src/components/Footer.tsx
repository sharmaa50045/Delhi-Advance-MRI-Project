import { MapPin } from 'lucide-react';
import { CONTACT } from '../data/diagnostics';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-3 text-sm text-slate-400 max-w-sm leading-relaxed">
              Independent freelance on-call diagnostic services by{' '}
              {CONTACT.doctorName}. {CONTACT.baseAddress}
            </p>
            <p className="mt-2 text-xs text-slate-500 max-w-sm leading-relaxed">
              Serving Rohini (Sectors 8, 9, 10, 11 & 16), Prashant Vihar,
              Pitampura, Budh Vihar, Mangolpuri, Kirari, Begampur, Narela,
              Kanjhawala, Mundka & Delhi NCR.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-medium text-white mb-3">Quick Links</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Diagnostic Services
                </a>
              </li>
              <li>
                <a href="#rates" className="hover:text-white transition-colors">
                  Complete Rate Card
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About {CONTACT.doctorName}
                </a>
              </li>
              <li>
                <a href="#areas" className="hover:text-white transition-colors">
                  Covered Areas
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-medium text-white mb-3">Contact</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={CONTACT.phoneTel}
                  className="text-slate-200 hover:text-white font-mono tabular-nums transition-colors"
                >
                  Call / WhatsApp: {CONTACT.phoneFormatted}
                </a>
              </li>
              <li className="flex items-start gap-2 text-slate-300 leading-relaxed">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
                <span>{CONTACT.baseAddress}</span>
              </li>
              <li>{CONTACT.hours}</li>
              <li>
                <a
                  href={CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-400 hover:text-teal-300 transition-colors"
                >
                  Facebook Page ({CONTACT.handle})
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {CONTACT.brandName}. All rights reserved.
          </p>
          <p>
            Diagnostic rates are indicative starting prices; confirm final quote on
            call before scan or home visit.
          </p>
        </div>
      </div>
    </footer>
  );
}
