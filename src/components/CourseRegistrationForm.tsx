import { useState, type FormEvent } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import type { CourseInfo } from '../data/courses';
import {
  calculateCourseFee,
  createRegistrationReceipt,
  isDecemberCulturalMonth,
  validateRegistrationInput,
  type EnrollmentReceipt,
  type RegistrationFormInput,
} from '../utils/academyLogic';

interface CourseRegistrationFormProps {
  course: CourseInfo;
  onSubmitEnrollment: (receipt: EnrollmentReceipt) => void;
}

const EDUCATION_OPTIONS = [
  'Middle (8th Pass)',
  'Matriculation (SSC)',
  'Intermediate (HSC)',
  "Bachelor's / Graduate",
  'Other',
];

export function CourseRegistrationForm({
  course,
  onSubmitEnrollment,
}: CourseRegistrationFormProps) {
  const isDecember = isDecemberCulturalMonth();

  const [formState, setFormState] = useState<RegistrationFormInput>({
    fullName: '',
    fatherName: '',
    phone: '',
    email: '',
    education: '',
    shift: course.shifts[0] ?? '',
    applyDecemberOffer: isDecember,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedReceipt, setSubmittedReceipt] =
    useState<EnrollmentReceipt | null>(null);

  const fee = calculateCourseFee(course.id, formState.applyDecemberOffer);
  const idPrefix = `reg-${course.id.toLowerCase()}`;

  const handleFieldChange = <K extends keyof RegistrationFormInput>(
    key: K,
    value: RegistrationFormInput[K],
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
    const validationErrors = validateRegistrationInput(formState);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const receipt = createRegistrationReceipt(course.id, formState);
    onSubmitEnrollment(receipt);
    setSubmittedReceipt(receipt);
    setErrors({});
  };

  const handleReset = () => {
    setSubmittedReceipt(null);
    setFormState({
      fullName: '',
      fatherName: '',
      phone: '',
      email: '',
      education: '',
      shift: course.shifts[0] ?? '',
      applyDecemberOffer: isDecember,
    });
    setErrors({});
  };

  return (
    <section
      id={`register-${course.id.toLowerCase()}`}
      aria-labelledby={`${idPrefix}-heading`}
      className="scroll-mt-20 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
    >
      <div>
        {/* Header & Fee Breakdown */}
        <div className="pb-5 border-b border-slate-200">
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-mono text-xs font-semibold tracking-wide text-blue-700 whitespace-nowrap">
              {course.code} Registration
            </span>
            <span className="text-xs text-slate-500 whitespace-nowrap">
              {course.duration}
            </span>
          </div>
          <h3
            id={`${idPrefix}-heading`}
            className="mt-1.5 text-lg font-bold text-slate-900 leading-snug"
          >
            {course.fullName}
          </h3>

          <div className="mt-4 flex items-end justify-between gap-3 pt-3 border-t border-slate-100">
            <div>
              <p className="text-xs text-slate-500">Course Admission Fee</p>
              <p className="text-xs font-medium text-amber-800 mt-0.5">
                {fee.isDecemberOffer
                  ? 'December Cultural Discount Active'
                  : 'Standard Academy Fee'}
              </p>
            </div>
            <div className="text-right font-mono tabular-nums shrink-0">
              {fee.isDecemberOffer && (
                <span className="block text-xs text-slate-400 line-through whitespace-nowrap">
                  Rs. {fee.standardFee.toLocaleString()}
                </span>
              )}
              <span className="block text-xl font-bold text-slate-900 whitespace-nowrap leading-tight">
                Rs. {fee.finalFee.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Receipt Confirmation View or Registration Form */}
        {submittedReceipt ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 space-y-4"
            data-testid={`receipt-${course.id.toLowerCase()}`}
          >
            <div className="flex items-start gap-3 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950">
              <CheckCircle2
                className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold">
                  {course.code} Registration Confirmed
                </p>
                <p className="text-xs text-emerald-800 mt-1">
                  Admission slip generated. Visit Civic Center, 2nd Floor to
                  complete fee submission.
                </p>
              </div>
            </div>

            <dl className="divide-y divide-slate-100 text-sm border border-slate-200 rounded-lg px-4">
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-slate-500">Slip ID</dt>
                <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                  {submittedReceipt.id}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-slate-500">Student</dt>
                <dd className="font-medium text-slate-900 text-right">
                  {submittedReceipt.fullName}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-slate-500">Shift</dt>
                <dd className="text-slate-700 text-right">
                  {submittedReceipt.shift}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-slate-500">Payable Fee</dt>
                <dd className="font-mono font-bold text-blue-700 tabular-nums">
                  Rs. {submittedReceipt.finalFee.toLocaleString()}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleReset}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Register Another {course.code} Student
            </button>
          </div>
        ) : (
          <form
            aria-label={`${course.code} Course Registration Form`}
            onSubmit={handleSubmit}
            noValidate
            className="mt-5 space-y-4"
          >
            <div>
              <label
                htmlFor={`${idPrefix}-fullName`}
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Student Full Name
              </label>
              <input
                id={`${idPrefix}-fullName`}
                name="fullName"
                type="text"
                required
                value={formState.fullName}
                onChange={(e) => handleFieldChange('fullName', e.target.value)}
                placeholder="e.g. Ali Raza Shaikh"
                aria-invalid={Boolean(errors.fullName)}
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 ${
                  errors.fullName ? 'border-red-600' : 'border-slate-300'
                }`}
              />
              {errors.fullName && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-fatherName`}
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Father&apos;s Name
              </label>
              <input
                id={`${idPrefix}-fatherName`}
                name="fatherName"
                type="text"
                required
                value={formState.fatherName}
                onChange={(e) => handleFieldChange('fatherName', e.target.value)}
                placeholder="e.g. Muhammad Usman"
                aria-invalid={Boolean(errors.fatherName)}
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 ${
                  errors.fatherName ? 'border-red-600' : 'border-slate-300'
                }`}
              />
              {errors.fatherName && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.fatherName}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor={`${idPrefix}-phone`}
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Mobile Number
                </label>
                <input
                  id={`${idPrefix}-phone`}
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

              <div>
                <label
                  htmlFor={`${idPrefix}-email`}
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Email Address
                </label>
                <input
                  id={`${idPrefix}-email`}
                  name="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  placeholder="student@email.com"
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
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-education`}
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Last Qualification
              </label>
              <select
                id={`${idPrefix}-education`}
                name="education"
                required
                value={formState.education}
                onChange={(e) => handleFieldChange('education', e.target.value)}
                aria-invalid={Boolean(errors.education)}
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 ${
                  errors.education ? 'border-red-600' : 'border-slate-300'
                }`}
              >
                <option value="">Select qualification</option>
                {EDUCATION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.education && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.education}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-shift`}
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Preferred {course.code} Class Shift
              </label>
              <select
                id={`${idPrefix}-shift`}
                name="shift"
                required
                value={formState.shift}
                onChange={(e) => handleFieldChange('shift', e.target.value)}
                aria-invalid={Boolean(errors.shift)}
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 ${
                  errors.shift ? 'border-red-600' : 'border-slate-300'
                }`}
              >
                {course.shifts.map((shiftOption) => (
                  <option key={shiftOption} value={shiftOption}>
                    {shiftOption}
                  </option>
                ))}
              </select>
              {errors.shift && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.shift}
                </p>
              )}
            </div>

            {isDecember && (
              <div className="pt-1">
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    id={`${idPrefix}-decOffer`}
                    type="checkbox"
                    checked={formState.applyDecemberOffer}
                    onChange={(e) =>
                      handleFieldChange('applyDecemberOffer', e.target.checked)
                    }
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                  />
                  <span className="text-xs text-slate-700 leading-relaxed">
                    Apply December Cultural Discount — pay{' '}
                    <strong className="font-mono tabular-nums text-slate-900">
                      Rs. 2,000
                    </strong>{' '}
                    instead of Rs. 2,500
                  </span>
                </label>
              </div>
            )}

            <button
              type="submit"
              className="w-full mt-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Submit {course.code} Registration (Rs. {fee.finalFee.toLocaleString()})
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
