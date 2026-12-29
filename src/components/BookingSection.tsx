import { type FormEvent, useMemo, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  X,
  ExternalLink,
} from 'lucide-react';
import {
  CONTACT,
  DIAGNOSTIC_ITEMS,
  SERVICE_AREAS,
  buildWhatsAppUrl,
  formatINR,
} from '../data/diagnostics';

interface BookingSectionProps {
  selectedIds: string[];
  onRemoveItem: (id: string) => void;
  selectedArea: string;
  onAreaChange: (area: string) => void;
}

interface FormState {
  patientName: string;
  phone: string;
  visitType: 'home-visit' | 'centre-scan' | 'home-sample';
  preferredTime: string;
  address: string;
  notes: string;
}

interface FormErrors {
  patientName?: string;
  phone?: string;
  area?: string;
}

export function BookingSection({
  selectedIds,
  onRemoveItem,
  selectedArea,
  onAreaChange,
}: BookingSectionProps) {
  const [form, setForm] = useState<FormState>({
    patientName: '',
    phone: '',
    visitType: 'home-visit',
    preferredTime: 'Today (Earliest available)',
    address: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const selectedItems = useMemo(
    () => DIAGNOSTIC_ITEMS.filter((i) => selectedIds.includes(i.id)),
    [selectedIds]
  );

  const totalEstimate = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.price, 0),
    [selectedItems]
  );

  const composedMessage = useMemo(() => {
    const visitLabel =
      form.visitType === 'home-visit'
        ? 'Doctor Home Visit'
        : form.visitType === 'home-sample'
        ? 'Home Blood Sample Pickup'
        : 'Diagnostic Centre Scan Slot';

    const testLines =
      selectedItems.length > 0
        ? selectedItems
            .map(
              (item, idx) =>
                `${idx + 1}. ${item.name} (${item.priceLabel ?? formatINR(item.price)})`
            )
            .join('\n')
        : 'Not selected yet (need doctor guidance)';

    return [
      `Hello ${CONTACT.doctorName}, new booking request via ${CONTACT.brandName}:`,
      `Patient: ${form.patientName || 'Not provided'}`,
      `Phone: ${form.phone || 'Not provided'}`,
      `Service Type: ${visitLabel}`,
      `Locality: ${selectedArea || 'North-West Delhi'}`,
      `Preferred Slot: ${form.preferredTime}`,
      form.address ? `Address / Landmark: ${form.address}` : '',
      `Selected Tests:\n${testLines}`,
      selectedItems.length > 0 ? `Estimated Total: ${formatINR(totalEstimate)}` : '',
      form.notes ? `Notes / Symptoms: ${form.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }, [form, selectedArea, selectedItems, totalEstimate]);

  const whatsappUrl = buildWhatsAppUrl(composedMessage);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!form.patientName.trim() || form.patientName.trim().length < 2) {
      nextErrors.patientName = 'Please enter the patient’s full name.';
    }
    const cleanPhone = form.phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!selectedArea.trim()) {
      nextErrors.area = 'Please choose your nearest Delhi locality.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
  }

  return (
    <section
      id="booking"
      className="py-16 sm:py-24 bg-slate-900 text-slate-100"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left contact column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-teal-400 mb-3">
              Book Appointment or Home Visit
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Speak directly with {CONTACT.doctorName} for fast confirmation.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Share your name, mobile number, and area. We confirm exact pricing,
              preparation instructions, and earliest home-visit or scan slot over
              call or WhatsApp.
            </p>

            <div className="mt-8 space-y-5 pt-8 border-t border-slate-800">
              <div>
                <p className="text-xs text-slate-400">Direct Call / WhatsApp</p>
                <a
                  href={CONTACT.phoneTel}
                  className="mt-1 inline-flex items-center gap-2 font-display text-2xl font-bold text-white hover:text-teal-300 tabular-nums transition-colors"
                >
                  <Phone className="w-5 h-5 text-teal-400" strokeWidth={1.8} aria-hidden="true" />
                  <span>{CONTACT.phoneFormatted}</span>
                </a>
              </div>

              <div>
                <p className="text-xs text-slate-400">Address & Service Base</p>
                <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                  {CONTACT.baseAddress}
                </p>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                  {CONTACT.addressNote}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Hours</p>
                <p className="mt-1 text-sm text-slate-200">{CONTACT.hours}</p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Social Page</p>
                <a
                  href={CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm text-teal-300 hover:text-teal-200 underline underline-offset-4"
                >
                  <span>Facebook — {CONTACT.brandName}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right booking form */}
          <div className="lg:col-span-7">
            <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="py-6 space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-7 h-7 text-teal-700 shrink-0 mt-0.5"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                        Request ready for {CONTACT.doctorName}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                        Thank you, <span className="font-medium text-slate-900">{form.patientName}</span>.
                        Tap below to send your details directly on WhatsApp for the
                        fastest reply, or place a direct call.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-700 space-y-1.5">
                    <p>
                      <span className="text-slate-500">Phone:</span>{' '}
                      <span className="font-mono tabular-nums">{form.phone}</span>
                    </p>
                    <p>
                      <span className="text-slate-500">Area:</span> {selectedArea}
                    </p>
                    <p>
                      <span className="text-slate-500">Slot:</span> {form.preferredTime}
                    </p>
                    {selectedItems.length > 0 && (
                      <p>
                        <span className="text-slate-500">Selected tests:</span>{' '}
                        {selectedItems.length} ({formatINR(totalEstimate)} est.)
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
                      <span>Send on WhatsApp Now</span>
                    </a>
                    <a
                      href={CONTACT.phoneTel}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums"
                    >
                      <Phone className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                      <span>Call {CONTACT.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-3 py-2 text-sm text-slate-600 hover:text-slate-900 underline underline-offset-4"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
                    <h3 className="font-display text-xl font-semibold text-slate-900">
                      Patient & Visit Details
                    </h3>
                    {selectedItems.length > 0 && (
                      <span className="font-mono text-sm font-medium text-teal-700 tabular-nums">
                        {selectedItems.length} selected · {formatINR(totalEstimate)}
                      </span>
                    )}
                  </div>

                  {/* Selected tests summary */}
                  {selectedItems.length > 0 && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
                      <p className="text-xs font-medium text-slate-600">
                        Tests included in this booking:
                      </p>
                      <ul className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                        {selectedItems.map((item) => (
                          <li
                            key={item.id}
                            className="flex items-center justify-between gap-3 text-sm"
                          >
                            <span className="text-slate-800 truncate">{item.name}</span>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="font-mono text-slate-700 tabular-nums">
                                {item.priceLabel ?? formatINR(item.price)}
                              </span>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.id)}
                                aria-label={`Remove ${item.name}`}
                                className="p-0.5 text-slate-400 hover:text-slate-800"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Service type segmented buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'home-visit', label: 'Doctor Home Visit' },
                      { id: 'centre-scan', label: 'MRI / CT / USG Slot' },
                      { id: 'home-sample', label: 'Home Blood Sample' },
                    ].map((opt) => {
                      const active = form.visitType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              visitType: opt.id as FormState['visitType'],
                            }))
                          }
                          className={`py-2.5 px-3 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="patientName"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Patient Name
                      </label>
                      <input
                        id="patientName"
                        type="text"
                        required
                        value={form.patientName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, patientName: e.target.value }));
                          if (errors.patientName) {
                            setErrors((prev) => ({ ...prev, patientName: undefined }));
                          }
                        }}
                        placeholder="e.g. Rajesh Kumar"
                        className="w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                      />
                      {errors.patientName && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.patientName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="patientPhone"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Mobile Number
                      </label>
                      <input
                        id="patientPhone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="10-digit WhatsApp number"
                        className="w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="locality"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Locality / Sector
                      </label>
                      <select
                        id="locality"
                        value={selectedArea}
                        onChange={(e) => {
                          onAreaChange(e.target.value);
                          if (errors.area) {
                            setErrors((prev) => ({ ...prev, area: undefined }));
                          }
                        }}
                        className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                      >
                        <option value="">Select your area</option>
                        {SERVICE_AREAS.map((a) => (
                          <option key={a.name} value={a.name}>
                            {a.name}
                          </option>
                        ))}
                        <option value="Other Delhi Area">Other nearby Delhi area</option>
                      </select>
                      {errors.area && (
                        <p className="mt-1 text-xs text-red-700">{errors.area}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="preferredTime"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Preferred Timing
                      </label>
                      <select
                        id="preferredTime"
                        value={form.preferredTime}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            preferredTime: e.target.value,
                          }))
                        }
                        className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                      >
                        <option value="Today (Earliest available)">
                          Today (Earliest available)
                        </option>
                        <option value="Today Morning (7 AM – 12 PM)">
                          Today Morning (7 AM – 12 PM)
                        </option>
                        <option value="Today Afternoon (12 PM – 5 PM)">
                          Today Afternoon (12 PM – 5 PM)
                        </option>
                        <option value="Today Evening (5 PM – 10 PM)">
                          Today Evening (5 PM – 10 PM)
                        </option>
                        <option value="Tomorrow Morning (Fasting slot)">
                          Tomorrow Morning (Fasting slot)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Address / Symptoms / Prescription Notes (Optional)
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      placeholder="Landmark for home visit, patient age, or specific test requested by doctor..."
                      className="w-full p-3.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
                    >
                      <span>Confirm Booking Request</span>
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                      <span>Direct WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
