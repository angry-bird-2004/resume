import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Lock, ArrowLeft, Settings } from 'lucide-react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import Toast from './components/common/Toast';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import MobileBottomBar from './components/layout/MobileBottomBar';
import Hero from './components/sections/Hero/Hero';
import Skills from './components/sections/Skills/Skills';
import Projects from './components/sections/Projects/Projects';
import CostEstimator from './components/sections/Estimator/CostEstimator';
import Education from './components/sections/Education/Education';
import Contact from './components/sections/Contact/Contact';
import BudgetDemoModal from './components/modals/BudgetDemoModal';
import GameDemoModal from './components/modals/GameDemoModal';
import ResumeModal from './components/modals/ResumeModal';
import AdminPanel from './components/admin/AdminPanel';

const ADMIN_PASS = 'saif2026';
const SECTION_ORDER = [
  { key: 'hero', id: 'about' },
  { key: 'skills', id: 'skills' },
  { key: 'projects', id: 'projects' },
  { key: 'estimator', id: 'estimator' },
  { key: 'education', id: 'education' },
  { key: 'contact', id: 'contact' },
];

function AdminGate({ onClose, onNotify }) {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem('portfolio_admin_unlocked') === 'true'
  );
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASS) {
      sessionStorage.setItem('portfolio_admin_unlocked', 'true');
      setUnlocked(true);
      setError('');
      setPassword('');
      onNotify?.('Admin Unlocked', 'Changes save automatically to LocalStorage.');
    } else {
      setError('Incorrect passcode.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('portfolio_admin_unlocked');
    setUnlocked(false);
    onNotify?.('Admin Locked', 'Session ended.');
  };

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-[#F6F5F0] text-[#14171F] flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm bg-white neo-box rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#2563EB]">
              <Lock className="w-5 h-5" />
              <h1 className="text-lg font-black text-[#14171F]">Admin Access</h1>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#14171F]/70 hover:text-[#2563EB] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
          </div>
          <p className="text-xs text-[#14171F]/65">
            Enter your passcode to manage portfolio sections, skills, projects, and education.
          </p>
          <input
            type="password"
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Passcode"
            className="w-full px-4 py-3 rounded-xl bg-[#F6F5F0] border-2 border-[#14171F] text-sm focus:outline-none focus:border-[#2563EB]"
          />
          {error && <p className="text-xs text-[#E85D3F] font-bold">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm neo-btn cursor-pointer"
          >
            Unlock Admin Panel
          </button>
        </form>
      </div>
    );
  }

  return <AdminPanel onClose={onClose} onLogout={handleLogout} onNotify={onNotify} />;
}

function PortfolioContent() {
  const { data } = usePortfolio();
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSection, setActiveSection] = useState('about');
  const [activeModal, setActiveModal] = useState(null);
  const [inquiryDraft, setInquiryDraft] = useState(null);
  const [toast, setToast] = useState({ show: false, title: '', msg: '', variant: 'success' });
  const toastTimerRef = useRef(null);

  const isAdminRoute = pathname.startsWith('/admin');

  const navigate = useCallback((nextPath) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (isAdminRoute) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      const visibleIds = SECTION_ORDER.filter(({ key }) => data.sections[key]).map(({ id }) => id);

      for (let i = visibleIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(visibleIds[i]);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(visibleIds[i]);
          return;
        }
      }
      if (visibleIds[0]) setActiveSection(visibleIds[0]);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isAdminRoute, data.sections]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast((prev) => ({ ...prev, show: false }));
  }, []);

  const showToast = useCallback((title, msg = '', variant = 'success') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ show: true, title, msg, variant });
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  }, []);

  const copyToClipboard = useCallback(
    async (text, label) => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const tempInput = document.createElement('textarea');
          tempInput.value = text;
          tempInput.style.position = 'fixed';
          tempInput.style.opacity = '0';
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }
        showToast(`${label} Copied!`, text);
      } catch {
        showToast('Copy Failed', 'Please copy manually.', 'error');
      }
    },
    [showToast]
  );

  const openContactWithDraft = useCallback(
    (draft, toastTitle, toastMsg) => {
      setInquiryDraft({ ...draft, _ts: Date.now() });
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      showToast(toastTitle, toastMsg);
    },
    [showToast]
  );

  const handleInquireProject = useCallback(
    (project) => {
      openContactWithDraft(
        {
          subject: `Source Code Inquiry: ${project.title}`,
          message: `Hi ${data.profile.displayName || 'Saif'},\n\nI'd like to inquire about the source code / demo for "${project.title}" (${project.subtitle}).\n\n`,
        },
        'Project Linked to Form',
        `Ready to inquire about ${project.title}`
      );
    },
    [data.profile.displayName, openContactWithDraft]
  );

  const handleAttachQuote = useCallback(
    (draft) => {
      openContactWithDraft(draft, 'Quote Attached to Form', 'Fill your name and email to send.');
    },
    [openContactWithDraft]
  );

  if (isAdminRoute) {
    return (
      <>
        <Toast toast={toast} onDismiss={dismissToast} />
        <AdminGate onClose={() => navigate('/')} onNotify={showToast} />
      </>
    );
  }

  const anySectionVisible = Object.values(data.sections).some(Boolean);

  return (
    <div className="bg-[#F6F5F0] text-[#14171F] min-h-screen flex flex-col justify-between">
      <Toast toast={toast} onDismiss={dismissToast} />
      <Header
        activeSection={activeSection}
        onSelectCategory={setActiveCategory}
        onOpenDemo={setActiveModal}
        onOpenResume={() => setActiveModal('resume')}
      />

      <main className="flex-grow">
        {!anySectionVisible && (
          <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
            <div className="bg-white neo-box rounded-2xl p-8 space-y-3">
              <h1 className="text-xl font-black">All Sections Are Hidden</h1>
              <p className="text-sm text-[#14171F]/70">
                Open the Admin Panel to turn sections back on.
              </p>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] text-white text-xs font-bold neo-btn cursor-pointer"
              >
                <Settings className="w-4 h-4" /> Open Admin CMS
              </button>
            </div>
          </div>
        )}

        {data.sections.hero && (
          <Hero onCopy={copyToClipboard} onOpenResume={() => setActiveModal('resume')} />
        )}
        {data.sections.skills && <Skills />}
        {data.sections.projects && (
          <Projects
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onOpenDemo={setActiveModal}
            onInquireProject={handleInquireProject}
          />
        )}
        {data.sections.estimator && (
          <CostEstimator onAttachQuote={handleAttachQuote} onNotify={showToast} />
        )}
        {data.sections.education && <Education />}
        {data.sections.contact && (
          <Contact
            onCopy={copyToClipboard}
            onNotify={showToast}
            inquiryDraft={inquiryDraft}
            onClearDraft={() => setInquiryDraft(null)}
          />
        )}
      </main>

      <Footer onOpenAdmin={() => navigate('/admin')} />
      <MobileBottomBar activeSection={activeSection} />

      {activeModal === 'budget' && <BudgetDemoModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'game' && <GameDemoModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'resume' && (
        <ResumeModal onClose={() => setActiveModal(null)} onCopy={copyToClipboard} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioContent />
    </PortfolioProvider>
  );
}
