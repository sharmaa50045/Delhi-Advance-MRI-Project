import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT, IMAGES, buildWhatsAppUrl } from '../data/diagnostics';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onJumpToRates: () => void;
}

const HIGHLIGHTS = [
  {
    value: '₹2,999',
    label: 'MRI scan starting rate',
    detail: 'Plain brain, cervical & lumbar spine',
  },
  {
    value: '₹1,799',
    label: 'CT scan starting rate',
    detail: 'NCCT head, PNS, chest & KUB',
  },
  {
    value: '18 tests',
    label: 'Diagnostic modalities',
    detail: 'MRI, CT, PET-CT, Echo, EEG, EMG & lab',
  },
  {
    value: '15+ areas',
    label: 'North-West Delhi & NCR',
    detail: 'Rohini, Pitampura, Narela, Mundka & more',
  },
];

export function HeroSection({ onJumpToRates }: HeroSectionProps) {
  const defaultWhatsApp = buildWhatsAppUrl(
    `Hello ${CONTACT.doctorName}, I would like to book a diagnostic scan or home visit via ${CONTACT.brandName}.`
  );

  return (
    <section id="top" className="pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Value proposition & action */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-teal-700 mb-4">
              {CONTACT.doctorName} · Freelance On-Call Diagnostic Specialist · North-West Delhi
            </p>

            <h1 className="font-display font-bold tracking-tight text-slate-900 leading-[1.08] text-[clamp(2.25rem,4.2vw,3.6rem)] max-w-2xl">
              Affordable MRI, CT scans and doctor-led home visits across Delhi.
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
              Fast, transparent diagnostic care for MRI, CT Scan, Ultrasound,
              Digital X-Ray, and all blood tests. As an independent{' '}
              <span className="text-slate-900 font-medium">freelance practitioner</span>,{' '}
              {CONTACT.doctorName} responds directly on call — visiting patients
              at home, arranging priority scan slots, and delivering same-day
              reports.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={defaultWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm sm:text-base font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
                <span>Book on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onJumpToRates}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-medium text-slate-800 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>View All Prices</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-7 space-y-2.5 text-sm text-slate-500">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={CONTACT.phoneTel}
                  className="inline-flex items-center gap-1.5 text-slate-700 hover:text-teal-700 font-medium tabular-nums transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                  <span>{CONTACT.phoneFormatted}</span>
                </a>
                <span aria-hidden="true">·</span>
                <span>{CONTACT.hours}</span>
              </div>

              <div className="flex items-start gap-2 text-slate-600 max-w-xl">
                <MapPin className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
                <span>{CONTACT.baseAddress}</span>
              </div>
            </div>
          </div>

          {/* Right column: Dominant architectural visual */}
          <div className="lg:col-span-6">
            <div className="relative w-full h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[470px] rounded-2xl overflow-hidden bg-slate-100">
              <ResilientImage
                src={IMAGES.heroMri}
                alt="Modern wide-bore MRI scanner suite at Delhi Advance MRI Centre"
                fallbackLabel="Delhi Advance MRI Centre — Wide-Bore MRI Suite"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-6 sm:p-8 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-200">Priority diagnostic imaging</p>
                  <p className="mt-1 font-display text-lg sm:text-xl font-semibold text-white">
                    MRI from ₹2,999 · CT Scan from ₹1,799
                  </p>
                </div>
                <span className="hidden sm:inline text-sm text-slate-200 whitespace-nowrap shrink-0">
                  Same-day reports
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip immediately below the split */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-800">{item.label}</p>
              <p className="mt-0.5 text-sm text-slate-500">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
