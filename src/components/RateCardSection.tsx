import { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Check,
  X,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import {
  ALL_CATEGORIES,
  CONTACT,
  DIAGNOSTIC_ITEMS,
  buildWhatsAppUrl,
  formatINR,
  type DiagnosticItem,
  type ServiceCategory,
} from '../data/diagnostics';

interface RateCardSectionProps {
  activeCategory: 'All' | ServiceCategory;
  onCategoryChange: (category: 'All' | ServiceCategory) => void;
  selectedIds: string[];
  onToggleItem: (id: string) => void;
  onClearSelection: () => void;
  onProceedToBooking: () => void;
}

export function RateCardSection({
  activeCategory,
  onCategoryChange,
  selectedIds,
  onToggleItem,
  onClearSelection,
  onProceedToBooking,
}: RateCardSectionProps) {
  const [query, setQuery] = useState('');
  const [homeOnly, setHomeOnly] = useState(false);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DIAGNOSTIC_ITEMS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) {
        return false;
      }
      if (homeOnly && !item.homeAvailable) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.preparation.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query, homeOnly]);

  const selectedItems = useMemo(
    () => DIAGNOSTIC_ITEMS.filter((i) => selectedIds.includes(i.id)),
    [selectedIds]
  );

  const estimatedTotal = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.price, 0),
    [selectedItems]
  );

  const quickWhatsAppEstimate = useMemo(() => {
    if (selectedItems.length === 0) return '';
    const lines = selectedItems.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.priceLabel ?? formatINR(item.price)})`
    );
    return buildWhatsAppUrl(
      `Hello ${CONTACT.doctorName}, I would like to book the following tests from ${CONTACT.brandName}:\n\n${lines.join('\n')}\n\nEstimated Total: ${formatINR(estimatedTotal)}`
    );
  }, [selectedItems, estimatedTotal]);

  const renderPrice = (item: DiagnosticItem) =>
    item.priceLabel ? item.priceLabel : formatINR(item.price);

  return (
    <section id="rates" className="py-16 sm:py-24 bg-[#fafbfd]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-teal-700 mb-2">
              Transparent Rate Card
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              All diagnostic tests, packages and starting prices.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Tap any test to add it to your estimate, then send the complete list
              to {CONTACT.doctorName} on WhatsApp or confirm a home visit below.
            </p>
          </div>

          <div className="w-full lg:w-80 relative">
            <label htmlFor="test-search" className="sr-only">
              Search tests or scans
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="test-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search MRI, CT, thyroid, X-ray..."
              className="w-full h-11 pl-10 pr-9 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive category filter controls + home visit filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div
            role="tablist"
            aria-label="Filter by test category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {ALL_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(category)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setHomeOnly((prev) => !prev)}
            aria-pressed={homeOnly}
            className={`self-start md:self-auto px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              homeOnly
                ? 'bg-teal-50 text-teal-800 border-teal-700/40'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            {homeOnly ? 'Showing Home-Available Only' : 'Home Visit / Pickup Only'}
          </button>
        </div>

        {/* Inline selected estimate summary */}
        {selectedItems.length > 0 && (
          <div className="mt-6 p-4 sm:p-5 rounded-xl bg-white border border-teal-700/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-900">
                {selectedItems.length}{' '}
                {selectedItems.length === 1 ? 'test' : 'tests'} selected · Estimated{' '}
                <span className="font-mono font-semibold text-teal-700 tabular-nums">
                  {formatINR(estimatedTotal)}
                </span>
              </p>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {estimatedTotal >= 999
                  ? 'Eligible for complimentary home blood sample collection in covered areas.'
                  : 'Add ₹' +
                    (999 - estimatedTotal).toLocaleString('en-IN') +
                    ' more for free home blood sample pickup.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onClearSelection}
                className="text-sm text-slate-500 hover:text-slate-900 underline-offset-4 hover:underline whitespace-nowrap"
              >
                Clear
              </button>
              <a
                href={quickWhatsAppEstimate}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                <span>Send List</span>
              </a>
              <button
                type="button"
                onClick={onProceedToBooking}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Confirm Booking</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Clean editorial rate list table (responsive rows) */}
        <div className="mt-6 bg-white rounded-2xl border border-slate-200 overflow-hidden">
          {filteredItems.length === 0 ? (
            <div className="py-16 px-6 text-center">
              <p className="font-display text-lg font-semibold text-slate-900">
                No matching tests found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing your search or switch to All categories. Most custom
                tests are still available on call at {CONTACT.phoneDisplay}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setHomeOnly(false);
                  onCategoryChange('All');
                }}
                className="mt-4 px-4 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200/80">
              {filteredItems.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                return (
                  <li
                    key={item.id}
                    className={`px-5 sm:px-7 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors duration-150 ${
                      isSelected ? 'bg-teal-50/40' : 'hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <h3 className="font-display text-base font-semibold text-slate-900">
                          {item.name}
                        </h3>
                        <span className="text-xs text-slate-500">
                          {item.category}
                          <span aria-hidden="true"> · </span>
                          {item.turnaround}
                          {item.homeAvailable ? ' · Home available' : ''}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-600">
                        {item.preparation}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0">
                      <span className="font-mono text-base sm:text-lg font-medium text-slate-900 tabular-nums whitespace-nowrap mr-1">
                        {renderPrice(item)}
                      </span>

                      <a
                        href={buildWhatsAppUrl(
                          `Hello ${CONTACT.doctorName}, I want to book: ${item.name} (${renderPrice(item)}). Please confirm the slot.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Book ${item.name} on WhatsApp`}
                        title="Book directly on WhatsApp"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-teal-700 hover:bg-teal-50 hover:border-teal-700/40 transition-colors shrink-0"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onToggleItem(item.id)}
                        aria-pressed={isSelected}
                        className={`inline-flex items-center justify-center gap-1.5 min-w-[96px] px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                          isSelected
                            ? 'bg-teal-700 text-white hover:bg-teal-800'
                            : 'bg-white text-slate-800 border border-slate-300 hover:border-teal-700 hover:text-teal-800'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                            <span>Select</span>
                          </>
                        )}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <p className="mt-5 text-xs sm:text-sm text-slate-500">
          Showing {filteredItems.length} of {DIAGNOSTIC_ITEMS.length} services.
          Prices shown are indicative starting rates in INR. Contrast dye, extra
          views, specialized panels, or urgent night visits may vary; final exact
          quote is confirmed before booking.
        </p>
      </div>
    </section>
  );
}
