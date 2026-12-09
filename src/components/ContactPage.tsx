import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { ACADEMY_INFO } from '../data/courses';
import {
  validateContactInput,
  type ContactFormInput,
  type ContactInquiryRecord,
} from '../utils/academyLogic';

interface ContactPageProps {
  inquiries: ContactInquiryRecord[];
  onAddInquiry: (record: ContactInquiryRecord) => void;
}

export function ContactPage({ inquiries, onAddInquiry }: ContactPageProps) {
  const [formState, setFormState] = useState<ContactFormInput>({
    name: '',
    phone: '',
    email: '',
    courseInterest: 'DIT — Diploma in IT',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] =
    useState<ContactInquiryRecord | null>(null);

  const handleFieldChange = <K extends keyof ContactFormInput>(
    key: K,
    value: ContactFormInput[K],
  ) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactInput(formState);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const record: ContactInquiryRecord = {
      id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      name: formState.name.trim(),
      phone: formState.phone.trim(),
      email: formState.email.trim(),
      courseInterest: formState.courseInterest,
      message: formState.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    onAddInquiry(record);
    setSubmittedRecord(record);
    setFormState({
      name: '',
      phone: '',
      email: '',
      courseInterest: 'DIT — Diploma in IT',
      message: '',
    });
    setErrors({});
  };

  return (
    <div className="bg-slate-50">
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-sm font-medium text-blue-700">
            Admissions Desk · {ACADEMY_INFO.city}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 max-w-3xl text-balance leading-[1.12]">
            Contact Smart Academy
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Visit our admissions office on the 2nd Floor of Civic Center,
            Khairpur Mir&apos;s, or send a message below regarding DIT, CIT, and OAT
            batch timings or December Cultural Offer seats.
          </p>
        </div>
      </section>

      {/* Contact Details + Inquiry Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Campus Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Campus Office Details
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-blue-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">Address</p>
                    <p className="text-slate-600 mt-0.5">
                      {ACADEMY_INFO.fullAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-blue-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">
                      Phone &amp; WhatsApp
                    </p>
                    <p className="text-slate-600 font-mono tabular-nums mt-0.5">
                      {ACADEMY_INFO.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="w-5 h-5 text-blue-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <p className="text-slate-600 mt-0.5">{ACADEMY_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-blue-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">Office Hours</p>
                    <p className="text-slate-600 mt-0.5">{ACADEMY_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Directions Summary Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-display text-base font-bold text-slate-900">
                Visiting Civic Center, 2nd Floor
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Enter the main Civic Center commercial complex in Khairpur
                Mir&apos;s and take the central staircase or lift directly to the
                2nd Floor reception desk. Walk-in counseling and lab tours are
                open throughout office hours.
              </p>
              <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
                <span>December Cultural Fee</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  Rs. 2,000 (DIT / CIT / OAT)
                </span>
              </div>
            </div>
          </div>

          {/* Inquiry Form Column */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Send an Admission Inquiry
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Ask about class schedules, seat availability, or the December
              Cultural Discount.
            </p>

            {submittedRecord && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex items-start gap-3 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950"
              >
                <CheckCircle2
                  className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold">
                    Inquiry Received ({submittedRecord.id})
                  </p>
                  <p className="text-xs text-emerald-800 mt-1">
                    Thank you, {submittedRecord.name}. Our admissions coordinator
                    at Civic Center 2nd Floor will contact you at{' '}
                    {submittedRecord.phone}.
                  </p>
                </div>
              </div>
            )}

            <form
              aria-label="Contact Inquiry Form"
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    Your Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder="e.g. Kamran Ali"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 ${
                      errors.name ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="0300-1234567"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 ${
                      errors.phone ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 ${
                      errors.email ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-course"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    Course Interest
                  </label>
                  <select
                    id="contact-course"
                    name="courseInterest"
                    value={formState.courseInterest}
                    onChange={(e) =>
                      handleFieldChange('courseInterest', e.target.value)
                    }
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700"
                  >
                    <option value="DIT — Diploma in IT">
                      DIT — Diploma in IT
                    </option>
                    <option value="CIT — Certificate in IT">
                      CIT — Certificate in IT
                    </option>
                    <option value="OAT — Office Automation">
                      OAT — Office Automation
                    </option>
                    <option value="General Campus Inquiry">
                      General Campus Inquiry
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  placeholder="Write your question about course timings, fees, or December batch start dates..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 ${
                    errors.message ? 'border-red-600' : 'border-slate-300'
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="mt-1 text-xs text-red-700">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Send Message
              </button>
            </form>

            {inquiries.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-200">
                <h3 className="text-sm font-semibold text-slate-900">
                  Recent Inquiries Sent ({inquiries.length})
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {inquiries.map((inq) => (
                    <li
                      key={inq.id}
                      className="text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-2 border-b border-slate-100 last:border-b-0"
                    >
                      <span>
                        <strong className="font-mono text-slate-900">
                          {inq.id}
                        </strong>{' '}
                        · {inq.name} · {inq.courseInterest}
                      </span>
                      <span className="text-slate-500">{inq.phone}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
