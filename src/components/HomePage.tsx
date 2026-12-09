import { ArrowRight, Trash2 } from 'lucide-react';
import { ACADEMY_INFO, COURSES, HERO_LAB_IMAGE, type CourseId } from '../data/courses';
import type { EnrollmentReceipt } from '../utils/academyLogic';
import { CourseRegistrationForm } from './CourseRegistrationForm';
import { ResilientImage } from './ResilientImage';
import type { PageRoute } from './Navbar';

interface HomePageProps {
  enrollments: EnrollmentReceipt[];
  onAddEnrollment: (receipt: EnrollmentReceipt) => void;
  onRemoveEnrollment: (id: string) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function HomePage({
  enrollments,
  onAddEnrollment,
  onRemoveEnrollment,
  onNavigate,
}: HomePageProps) {
  const scrollToCourseForm = (courseId: CourseId) => {
    const el = document.getElementById(`register-${courseId.toLowerCase()}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const firstInput = el.querySelector('input');
      if (firstInput instanceof HTMLInputElement) {
        firstInput.focus({ preventScroll: true });
      }
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {ACADEMY_INFO.addressLine} · {ACADEMY_INFO.city}
                </p>

                <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1] text-balance">
                  Practical IT &amp; Office Training at Smart Academy
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Build career-ready computer skills in Khairpur Mir&apos;s with our
                  guided DIT, CIT, and OAT programs. Standard course fee is{' '}
                  <span className="font-mono tabular-nums text-slate-900 font-semibold whitespace-nowrap">
                    Rs. 2,500
                  </span>{' '}
                  — enroll this December under the Cultural Offer for only{' '}
                  <span className="font-mono tabular-nums text-blue-700 font-bold whitespace-nowrap">
                    Rs. 2,000
                  </span>
                  .
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => scrollToCourseForm('DIT')}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    Register for December Batch
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('about');
                    }}
                    className="text-sm font-semibold text-slate-700 hover:text-blue-700 underline underline-offset-4 decoration-slate-300 hover:decoration-blue-700 transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Academy &amp; Lab
                  </a>
                </div>
              </div>

              {/* December Cultural Offer Notice */}
              <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-amber-800">
                    December Cultural Offer — Valid Dec 1 to Dec 31
                  </p>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Save Rs. 500 on every DIT, CIT, and OAT enrollment this month.
                  </p>
                </div>
                <div className="font-mono tabular-nums text-right shrink-0">
                  <span className="text-xs text-slate-400 line-through mr-2">
                    Rs. 2,500
                  </span>
                  <span className="text-lg font-bold text-slate-900">
                    Rs. 2,000
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Media */}
            <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[280px] sm:min-h-[360px]">
              <ResilientImage
                src={HERO_LAB_IMAGE}
                alt="Students practicing software and IT skills in Smart Academy computer lab"
                fallbackTitle="Smart Academy Computer Lab — Civic Center 2nd Floor"
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-6">
                <p className="text-xs text-slate-200 font-medium">
                  Civic Center, 2nd Floor · Khairpur Mir&apos;s
                </p>
                <p className="text-sm text-white font-semibold mt-0.5">
                  Hands-on Lab Sessions · Morning, Afternoon &amp; Evening Shifts
                </p>
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width Key Facts Strip */}
          <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-slate-500">Campus Location</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                Civic Center, 2nd Floor, Khairpur Mir&apos;s
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Courses Offered</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                DIT · CIT · OAT Certifications
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Regular Course Fee</p>
              <p className="mt-1 text-sm font-semibold font-mono tabular-nums text-slate-900">
                Rs. 2,500 per course
              </p>
            </div>
            <div>
              <p className="text-xs text-amber-800 font-medium">
                December Cultural Discount
              </p>
              <p className="mt-1 text-sm font-bold font-mono tabular-nums text-blue-700">
                Rs. 2,000 only in December
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Overview Section */}
      <section
        id="courses-section"
        className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200">
          <div>
            <p className="text-sm font-medium text-blue-700">
              01. Academic Programs
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              DIT, CIT &amp; OAT Courses
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Structured classroom instruction paired with supervised workstation
            practice at Civic Center, 2nd Floor.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {COURSES.map((course, idx) => (
            <article
              key={course.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden">
                  <ResilientImage
                    src={course.imageUrl}
                    alt={course.imageAlt}
                    fallbackTitle={`${course.code} — ${course.fullName}`}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      0{idx + 1}. {course.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{course.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      Rs. {course.decemberFee.toLocaleString()} in Dec
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900 leading-snug">
                    {course.fullName}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {course.tagline}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-slate-700 border-t border-slate-100 pt-4">
                    {course.modules.map((mod) => (
                      <li key={mod} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="text-blue-700 font-semibold leading-5"
                        >
                          –
                        </span>
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 flex items-center justify-between gap-4 border-t border-slate-100">
                <div className="font-mono tabular-nums">
                  <span className="text-xs text-slate-400 line-through block">
                    Rs. {course.standardFee.toLocaleString()}
                  </span>
                  <span className="text-base font-bold text-slate-900">
                    Rs. {course.decemberFee.toLocaleString()}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => scrollToCourseForm(course.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-blue-700 bg-slate-100 hover:bg-blue-700 hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Register {course.code}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Dedicated Registration Forms for Each Course */}
      <section
        id="registrations-section"
        className="scroll-mt-20 bg-slate-100/80 border-y border-slate-200 py-14 lg:py-18"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200">
            <div>
              <p className="text-sm font-medium text-blue-700">
                02. December Admissions
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Course Registration Forms
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-lg">
              Select the dedicated form for DIT, CIT, or OAT below. All December
              admissions automatically qualify for the Cultural Offer of{' '}
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                Rs. 2,000
              </span>{' '}
              (standard Rs. 2,500).
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {COURSES.map((course) => (
              <CourseRegistrationForm
                key={course.id}
                course={course}
                onSubmitEnrollment={onAddEnrollment}
              />
            ))}
          </div>

          {/* Saved Enrollments Ledger */}
          {enrollments.length > 0 && (
            <div
              className="mt-10 bg-white border border-slate-200 rounded-xl p-6"
              data-testid="enrollments-ledger"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Your Submitted Admission Slips ({enrollments.length})
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Present your Slip ID at Smart Academy, Civic Center 2nd Floor,
                    Khairpur Mir&apos;s.
                  </p>
                </div>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2.5 pr-4 font-medium">Slip ID</th>
                      <th className="py-2.5 pr-4 font-medium">Student</th>
                      <th className="py-2.5 pr-4 font-medium">Course</th>
                      <th className="py-2.5 pr-4 font-medium">Shift</th>
                      <th className="py-2.5 pr-4 font-medium">Fee Payable</th>
                      <th className="py-2.5 text-right font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {enrollments.map((item) => (
                      <tr key={item.id}>
                        <td className="py-3 pr-4 font-mono text-xs font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                          {item.id}
                        </td>
                        <td className="py-3 pr-4 font-medium text-slate-900">
                          {item.fullName}
                        </td>
                        <td className="py-3 pr-4 font-mono text-xs font-semibold text-blue-700">
                          {item.courseId}
                        </td>
                        <td className="py-3 pr-4 text-slate-600">{item.shift}</td>
                        <td className="py-3 pr-4 font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                          Rs. {item.finalFee.toLocaleString()}
                        </td>
                        <td className="py-3 text-right">
                          <button
                            type="button"
                            onClick={() => onRemoveEnrollment(item.id)}
                            aria-label={`Remove registration ${item.id}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-red-700 hover:bg-red-50 rounded transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
