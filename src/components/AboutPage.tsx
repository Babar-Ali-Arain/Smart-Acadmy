import { ArrowRight } from 'lucide-react';
import { ACADEMY_INFO, COURSES, HERO_LAB_IMAGE, type CourseId } from '../data/courses';
import { ResilientImage } from './ResilientImage';
import type { PageRoute } from './Navbar';

interface AboutPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const handleEnrollClick = (courseId: CourseId) => {
    onNavigate('home', `register-${courseId.toLowerCase()}`);
  };

  return (
    <div className="bg-slate-50">
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-sm font-medium text-blue-700">
            About Smart Academy · {ACADEMY_INFO.city}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 max-w-3xl text-balance leading-[1.12]">
            Building Practical Computer Literacy at Civic Center, 2nd Floor
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Smart Academy serves students, job candidates, and working
            professionals in Khairpur Mir&apos;s with structured, lab-first IT
            training. Every course combines instructor-led theory with daily
            individual workstation practice.
          </p>
        </div>
      </section>

      {/* Campus & Learning Principles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[280px]">
            <ResilientImage
              src={HERO_LAB_IMAGE}
              alt="Smart Academy computer training lab on 2nd Floor, Civic Center, Khairpur Mir's"
              fallbackTitle="Smart Academy Computer Lab"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                01. Why Students Choose Smart Academy
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Located centrally at{' '}
                <strong className="font-semibold text-slate-900">
                  {ACADEMY_INFO.addressLine}, {ACADEMY_INFO.city}
                </strong>
                , our campus is easily accessible for college students and morning
                or evening commuters.
              </p>

              <dl className="mt-6 space-y-4 border-t border-slate-100 pt-6">
                <div>
                  <dt className="text-sm font-semibold text-slate-900">
                    One Student, One Workstation
                  </dt>
                  <dd className="text-sm text-slate-600 mt-1">
                    Every enrolled DIT, CIT, and OAT learner practices on an
                    individual desktop system during scheduled lab hours.
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-slate-900">
                    Flexible Shifts Across the Day
                  </dt>
                  <dd className="text-sm text-slate-600 mt-1">
                    Morning, afternoon, and evening batches run Monday through
                    Saturday from 8:30 AM to 8:00 PM.
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-slate-900">
                    December Cultural Tuition Offer
                  </dt>
                  <dd className="text-sm text-slate-600 mt-1">
                    In celebration of Sindh Cultural Month in December, all three
                    programs are offered at Rs. 2,000 instead of the standard
                    Rs. 2,500 fee.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('home', 'registrations-section')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
              >
                Register for a Course
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-sm font-semibold text-slate-700 hover:text-blue-700 underline underline-offset-4 cursor-pointer"
              >
                Visit or Contact Campus
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum & Fee Comparison Table */}
      <section className="bg-white border-t border-slate-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-6 border-b border-slate-200">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              02. Program Comparison &amp; Fee Structure
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Compare course durations, eligibility, and December Cultural Discount
              pricing across all programs.
            </p>
          </div>

          <div className="mt-6 overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                <tr>
                  <th className="py-3.5 px-5 font-semibold">Course</th>
                  <th className="py-3.5 px-5 font-semibold">Duration</th>
                  <th className="py-3.5 px-5 font-semibold">Eligibility</th>
                  <th className="py-3.5 px-5 font-semibold">Standard Fee</th>
                  <th className="py-3.5 px-5 font-semibold">December Cultural Fee</th>
                  <th className="py-3.5 px-5 text-right font-semibold">Enroll</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {COURSES.map((course) => (
                  <tr key={course.id}>
                    <td className="py-4 px-5">
                      <p className="font-semibold text-slate-900">
                        {course.code} — {course.fullName}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {course.scheduleSummary}
                      </p>
                    </td>
                    <td className="py-4 px-5 text-slate-700 whitespace-nowrap">
                      {course.duration}
                    </td>
                    <td className="py-4 px-5 text-slate-700">
                      {course.eligibility}
                    </td>
                    <td className="py-4 px-5 font-mono tabular-nums text-slate-500 line-through whitespace-nowrap">
                      Rs. {course.standardFee.toLocaleString()}
                    </td>
                    <td className="py-4 px-5 font-mono tabular-nums font-bold text-blue-700 whitespace-nowrap">
                      Rs. {course.decemberFee.toLocaleString()}
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleEnrollClick(course.id)}
                        className="px-3.5 py-1.5 text-xs font-semibold text-blue-700 bg-slate-100 hover:bg-blue-700 hover:text-white rounded-md transition-colors cursor-pointer"
                      >
                        Register {course.code}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
