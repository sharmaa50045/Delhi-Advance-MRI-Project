import { Phone, MessageCircle } from 'lucide-react';
import { CARE_STEPS, CONTACT, IMAGES, buildWhatsAppUrl } from '../data/diagnostics';
import { ResilientImage } from './ResilientImage';

export function DoctorCareSection() {
  const visitUrl = buildWhatsAppUrl(
    `Hello ${CONTACT.doctorName}, I would like to request a home visit / patient consultation.`
  );

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-white border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] sm:min-h-[480px] rounded-2xl overflow-hidden bg-slate-100">
              <ResilientImage
                src={IMAGES.doctorPortrait}
                alt="Dr. Arun Yadav — Diagnostic Specialist and On-Call Coordinator"
                fallbackLabel="Dr. Arun Yadav"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-6">
                <p className="font-display text-xl font-semibold text-white">
                  {CONTACT.doctorName}
                </p>
                <p className="text-sm text-slate-200 mt-0.5">
                  Freelance On-Call Diagnostic Specialist · Home Visits & Scan Coordination
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Story & 4-Step Workflow */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-teal-700 mb-2">
              Independent Freelance Care
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              One call brings experienced guidance straight to your doorstep.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 max-w-2xl">
              Navigating scans and pathology tests can feel stressful for patients
              and families. Working independently as a freelance on-call
              practitioner, {CONTACT.doctorName} handles every patient personally —
              visiting homes directly when needed, collecting blood samples safely,
              coordinating affordable MRI, CT, Ultrasound and X-Ray slots at
              trusted Delhi centres, and following up until your same-day report
              is in your hands.
            </p>

            {/* 4-step workflow */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 pt-8 border-t border-slate-200">
              {CARE_STEPS.map((step) => (
                <div key={step.number}>
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    <span className="font-mono text-teal-700 mr-2 tabular-nums">
                      {step.number}
                    </span>
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={CONTACT.phoneTel}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                <span>Call {CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={visitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                <span>Request Home Visit</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
