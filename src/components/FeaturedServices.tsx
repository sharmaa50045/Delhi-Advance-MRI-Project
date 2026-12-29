import { ArrowUpRight } from 'lucide-react';
import {
  ALL_18_SERVICES,
  FEATURED_CATEGORIES,
  type ServiceCategory,
} from '../data/diagnostics';
import { ResilientImage } from './ResilientImage';

interface FeaturedServicesProps {
  onSelectCategory: (category: ServiceCategory) => void;
}

export function FeaturedServices({ onSelectCategory }: FeaturedServicesProps) {
  const [mri, ct, ultrasound, xray, homeVisit] = FEATURED_CATEGORIES;

  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-white border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-teal-700 mb-2">
              Diagnostic Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Complete imaging, cardiac, neuro and blood testing in one place.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-sm">
            Select any service below to inspect the complete test list with
            transparent starting prices.
          </p>
        </div>

        {/* Asymmetric bento layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary focal card: MRI Scan */}
          <button
            type="button"
            onClick={() => onSelectCategory(mri.category)}
            className="group lg:col-span-7 text-left rounded-2xl overflow-hidden border border-slate-200 bg-[#fafbfd] hover:border-teal-700/50 transition-colors duration-200 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
          >
            <div className="w-full aspect-[16/10] overflow-hidden bg-slate-100">
              <ResilientImage
                src={mri.image}
                alt={mri.imageAlt}
                fallbackLabel={mri.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between gap-4">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
                    {mri.title}
                  </h3>
                  <span className="font-mono text-sm sm:text-base font-medium text-teal-700 tabular-nums whitespace-nowrap shrink-0">
                    {mri.startingPrice}
                  </span>
                </div>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  {mri.summary}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-4 text-sm">
                <span className="text-slate-500">{mri.highlights}</span>
                <span className="inline-flex items-center gap-1 font-medium text-slate-900 group-hover:text-teal-700 whitespace-nowrap shrink-0 transition-colors">
                  <span>View rates</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
                </span>
              </div>
            </div>
          </button>

          {/* Secondary card: CT & Specialized Scans */}
          <button
            type="button"
            onClick={() => onSelectCategory(ct.category)}
            className="group lg:col-span-5 text-left rounded-2xl overflow-hidden border border-slate-200 bg-[#fafbfd] hover:border-teal-700/50 transition-colors duration-200 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
          >
            <div className="w-full aspect-[4/3] overflow-hidden bg-slate-100">
              <ResilientImage
                src={ct.image}
                alt={ct.imageAlt}
                fallbackLabel={ct.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between gap-4">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {ct.title}
                  </h3>
                  <span className="font-mono text-sm font-medium text-teal-700 tabular-nums whitespace-nowrap shrink-0">
                    {ct.startingPrice}
                  </span>
                </div>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {ct.summary}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-4 text-sm">
                <span className="text-slate-500 truncate">{ct.highlights}</span>
                <span className="inline-flex items-center gap-1 font-medium text-slate-900 group-hover:text-teal-700 whitespace-nowrap shrink-0 transition-colors">
                  <span>View rates</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
                </span>
              </div>
            </div>
          </button>

          {/* Bottom 3-column row */}
          {[ultrasound, xray, homeVisit].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectCategory(item.category)}
              className="group lg:col-span-4 text-left rounded-2xl overflow-hidden border border-slate-200 bg-[#fafbfd] hover:border-teal-700/50 transition-colors duration-200 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
            >
              <div className="w-full aspect-[4/3] overflow-hidden bg-slate-100">
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackLabel={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <span className="font-mono text-sm font-medium text-teal-700 tabular-nums whitespace-nowrap shrink-0">
                      {item.startingPrice}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <div className="pt-3.5 border-t border-slate-200/80 flex items-center justify-between gap-3 text-sm">
                  <span className="text-slate-500 truncate">{item.highlights}</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-700 group-hover:text-teal-700 shrink-0 transition-colors"
                    strokeWidth={1.8}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Complete 18-service scannable index */}
        <div className="mt-14 pt-10 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              All 18 Available Services
            </h3>
            <p className="text-sm text-slate-500">
              Tap any service to jump straight to its rates
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1 divide-y divide-slate-200/70 sm:divide-y-0">
            {ALL_18_SERVICES.map((svc) => (
              <button
                key={svc.number}
                type="button"
                onClick={() => onSelectCategory(svc.category)}
                className="group py-3 border-b border-slate-200/70 flex items-center justify-between gap-3 text-left hover:text-teal-700 transition-colors"
              >
                <span className="text-sm font-medium text-slate-800 group-hover:text-teal-700">
                  <span className="font-mono text-xs text-teal-700 mr-2.5 tabular-nums">
                    {svc.number}.
                  </span>
                  {svc.name}
                </span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-700 shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
