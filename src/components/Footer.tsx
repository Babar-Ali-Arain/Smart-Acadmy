import { ACADEMY_INFO } from '../data/courses';
import type { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-800">
          <div>
            <p className="font-display text-lg font-bold text-white">
              {ACADEMY_INFO.name}
            </p>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              {ACADEMY_INFO.addressLine}, {ACADEMY_INFO.city}
              <br />
              {ACADEMY_INFO.hours}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Pages</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Home &amp; Course Registrations
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="hover:text-white transition-colors"
                >
                  About Smart Academy
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Contact &amp; Campus Map
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">
              Courses &amp; December Offer
            </p>
            <p className="mt-3 text-sm text-slate-400">
              DIT · CIT · OAT
            </p>
            <p className="mt-1 text-sm font-mono tabular-nums text-slate-200">
              Standard Rs. 2,500 · Dec Cultural Offer Rs. 2,000
            </p>
            <p className="mt-2 text-sm text-slate-400 font-mono tabular-nums">
              {ACADEMY_INFO.phone}
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {ACADEMY_INFO.name},{' '}
            {ACADEMY_INFO.city}. All rights reserved.
          </p>
          <p>Civic Center, 2nd Floor</p>
        </div>
      </div>
    </footer>
  );
}
