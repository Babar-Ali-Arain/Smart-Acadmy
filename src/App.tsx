import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar, type PageRoute } from './components/Navbar';
import type { ContactInquiryRecord, EnrollmentReceipt } from './utils/academyLogic';

const ENROLLMENTS_STORAGE_KEY = 'smart_academy_enrollments_v1';
const INQUIRIES_STORAGE_KEY = 'smart_academy_inquiries_v1';

function readInitialPageFromHash(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'about') return 'about';
  if (hash === 'contact') return 'contact';
  return 'home';
}

function loadFromStorage<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    readInitialPageFromHash(),
  );
  const [enrollments, setEnrollments] = useState<EnrollmentReceipt[]>(() =>
    loadFromStorage<EnrollmentReceipt>(ENROLLMENTS_STORAGE_KEY),
  );
  const [inquiries, setInquiries] = useState<ContactInquiryRecord[]>(() =>
    loadFromStorage<ContactInquiryRecord>(INQUIRIES_STORAGE_KEY),
  );

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(readInitialPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(ENROLLMENTS_STORAGE_KEY, JSON.stringify(enrollments));
    } catch {
      // Ignore storage quota errors
    }
  }, [enrollments]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [inquiries]);

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    const targetHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddEnrollment = (receipt: EnrollmentReceipt) => {
    setEnrollments((prev) => [receipt, ...prev]);
  };

  const handleRemoveEnrollment = (id: string) => {
    setEnrollments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddInquiry = (record: ContactInquiryRecord) => {
    setInquiries((prev) => [record, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            enrollments={enrollments}
            onAddEnrollment={handleAddEnrollment}
            onRemoveEnrollment={handleRemoveEnrollment}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && (
          <ContactPage inquiries={inquiries} onAddInquiry={handleAddInquiry} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
