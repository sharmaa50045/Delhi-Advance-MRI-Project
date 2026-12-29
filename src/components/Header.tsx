import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import {
  CONTACT,
  buildWhatsAppUrl,
  type ServiceCategory,
} from '../data/diagnostics';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  selectedCount: number;
  onJumpToBooking: () => void;
  onSelectCategory: (category: ServiceCategory) => void;
}

const SERVICE_MENU_ITEMS: {
  category: ServiceCategory;
  label: string;
  price: string;
}[] = [
  { category: 'MRI Scan', label: 'MRI Scan (All Parts & Whole Body)', price: 'From ₹2,999' },
  { category: 'CT Scan', label: 'CT Scan (All Types)', price: 'From ₹1,799' },
  { category: 'Specialized Scans', label: 'PET-CT, Mammography, DEXA, DTPA', price: 'View rates' },
  { category: 'Ultrasound', label: 'Ultrasound & Colour Doppler', price: 'From ₹599' },
  { category: 'Digital X-Ray', label: 'Digital & Portable X-Ray', price: 'From ₹299' },
  { category: 'Cardiac & Neuro', label: 'ECG, 2D Echo, TMT, EEG, NCV, EMG', price: 'From ₹249' },
  { category: 'Pathology & Blood', label: 'Blood Tests & Checkup Packages', price: 'From ₹249' },
  { category: 'Home Visit & Care', label: 'Doctor Home Visit & Sample Pickup', price: 'From ₹199' },
];

export function Header({
  selectedCount,
  onJumpToBooking,
  onSelectCategory,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const topWhatsApp = buildWhatsAppUrl(
    `Hello ${CONTACT.doctorName}, I saw your website for ${CONTACT.brandName} and want to book a test or home visit.`
  );

  return (
    <>
      {/* Top doctor contact bar above navbar */}
      <div className="bg-teal-50 border-b border-teal-200/80 text-slate-800">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs sm:text-sm">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-teal-700 text-white text-xs font-semibold whitespace-nowrap shrink-0">
            {CONTACT.doctorName}
          </span>

          <span className="font-medium text-slate-900">
            Freelance On-Call Specialist ·
          </span>

          <a
            href={CONTACT.phoneTel}
            className="font-mono font-bold text-slate-900 hover:text-teal-800 tabular-nums whitespace-nowrap"
          >
            {CONTACT.phoneDisplay}
          </a>

          <span className="hidden md:inline text-slate-500">
            Home Visits · MRI from ₹2,999 · CT Scan from ₹1,799
          </span>

          <a
            href={topWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-teal-800 hover:text-teal-950 whitespace-nowrap shrink-0 transition-colors"
          >
            <span>WhatsApp now</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Main sticky navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
          {/* Brand mark */}
          <a
            href="#top"
            aria-label={CONTACT.brandName}
            className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded-lg"
          >
            <BrandLogo variant="dark" />
          </a>

          {/* Center navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-slate-600"
          >
            <a
              href="#top"
              className="hover:text-teal-700 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-teal-800 hover:text-teal-900 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              About
            </a>

            {/* Services Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1 hover:text-teal-700 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded-sm"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div
                  role="menu"
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[340px] rounded-xl bg-white border border-slate-200 shadow-lg py-2 z-50"
                >
                  {SERVICE_MENU_ITEMS.map((item) => (
                    <button
                      key={item.category}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setServicesOpen(false);
                        onSelectCategory(item.category);
                      }}
                      className="w-full px-4 py-2.5 text-left flex items-center justify-between gap-3 hover:bg-teal-50/70 transition-colors"
                    >
                      <span className="text-sm font-medium text-slate-800">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-teal-700 tabular-nums shrink-0">
                        {item.price}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#areas"
              className="hover:text-teal-700 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Areas
            </a>
            <a
              href="#rates"
              className="hover:text-teal-700 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Pricing
            </a>
            <a
              href="#booking"
              className="hover:text-teal-700 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Right pill CTA matching reference */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onJumpToBooking}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
            >
              <span>
                {selectedCount > 0
                  ? `Book (${selectedCount})`
                  : 'Book a visit'}
              </span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </button>

            <a
              href={CONTACT.phoneTel}
              className="sm:hidden inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-full whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Call</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-5 py-4 space-y-1">
            {[
              { label: 'Home', href: '#top' },
              { label: 'About Dr. Arun Yadav', href: '#about' },
              { label: 'Diagnostic Services', href: '#services' },
              { label: 'Complete Rate Card', href: '#rates' },
              { label: 'Covered Areas', href: '#areas' },
              { label: 'Contact & Booking', href: '#booking' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 text-base font-medium text-slate-700 hover:text-teal-700"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col gap-2">
              <a
                href={CONTACT.phoneTel}
                className="w-full py-2.5 px-4 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-full text-center tabular-nums"
              >
                Call {CONTACT.doctorName} · {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
