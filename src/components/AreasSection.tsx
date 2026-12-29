import { MapPin, ArrowRight } from 'lucide-react';
import { CONTACT, SERVICE_AREAS } from '../data/diagnostics';

interface AreasSectionProps {
  selectedArea: string;
  onSelectArea: (area: string) => void;
}

export function AreasSection({ selectedArea, onSelectArea }: AreasSectionProps) {
  return (
    <section id="areas" className="py-16 sm:py-24 bg-[#fafbfd]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-teal-700 mb-2">
              Address & Service Areas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Fast home visits and partner centres across North-West Delhi & NCR.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-sm">
            Select your locality to pre-fill the booking form for{' '}
            {CONTACT.doctorName}.
          </p>
        </div>

        {/* Address & partner centre base */}
        <div className="mb-8 p-5 sm:p-6 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <MapPin
              className="w-5 h-5 text-teal-700 shrink-0 mt-0.5"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Base Location: {CONTACT.baseAddress}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {CONTACT.addressNote}
              </p>
            </div>
          </div>
          <a
            href={CONTACT.phoneTel}
            className="text-sm font-medium text-teal-700 hover:text-teal-900 whitespace-nowrap shrink-0 tabular-nums"
          >
            Call for directions · {CONTACT.phoneDisplay}
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SERVICE_AREAS.map((area) => {
            const isSelected = selectedArea === area.name;
            return (
              <button
                key={area.name}
                type="button"
                onClick={() => onSelectArea(area.name)}
                className={`group text-left p-5 rounded-xl border transition-colors duration-150 flex flex-col justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                  isSelected
                    ? 'bg-teal-50/70 border-teal-700'
                    : 'bg-white border-slate-200 hover:border-slate-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <MapPin
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-teal-700' : 'text-slate-400'
                      }`}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span className="text-xs text-slate-500">{area.zone}</span>
                  </div>
                  <p className="mt-3 font-display text-base font-semibold text-slate-900">
                    {area.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{area.eta}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-700">
                  <span>{isSelected ? 'Selected for booking' : 'Book here'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
