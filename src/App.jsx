import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Lock, ArrowLeft, Settings } from 'lucide-react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import Toast from './components/common/Toast';
import ScrollProgress from './components/common/ScrollProgress';
import ScrollToTop from './components/common/ScrollToTop';
import SectionDots from './components/common/SectionDots';
import QuickAskWidget from './components/common/QuickAskWidget';
import ClosingBanner from './components/common/ClosingBanner';
import CommandPalette from './components/common/CommandPalette';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import MobileBottomBar from './components/layout/MobileBottomBar';
import Hero from './components/sections/Hero/Hero';
import About from './components/sections/About/About';
import Services from './components/sections/Services/Services';
import Skills from './components/sections/Skills/Skills';
import Projects from './components/sections/Projects/Projects';
import CostEstimator from './components/sections/Estimator/CostEstimator';
import Education from './components/sections/Education/Education';
import Certificates from './components/sections/Certificates/Certificates';
import Contact from './components/sections/Contact/Contact';
import BudgetDemoModal from './components/modals/BudgetDemoModal';
import GameDemoModal from './components/modals/GameDemoModal';
import ResumeModal from './components/modals/ResumeModal';
import ProjectDetailModal from './components/modals/ProjectDetailModal';
import AdminPanel from './components/admin/AdminPanel';

const ADMIN_PASS = 'saif2026';
const SECTION_ORDER = [
  { key: 'hero', id: 'home' },
  { key: 'about', id: 'about' },
  { key: 'services', id: 'services' },
  { key: 'skills', id: 'skills' },
  { key: 'projects', id: 'projects' },
  { key: 'estimator', id: 'estimator' },
  { key: 'education', id: 'education' },
  { key: 'certificates', id: 'certificates' },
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
      <div className="bg-mesh min-h-screen flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="glass-card w-full max-w-sm rounded-3xl p-6 sm:p-7 space-y-4"
          style={{ borderColor: 'var(--border-accent)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center border"
                style={{
                  background: 'var(--bg-pill)',
                  borderColor: 'var(--border-accent)',
                  color: 'var(--accent-soft)',
                }}
              >
                <Lock className="w-4 h-4" />
              </div>
              <h1 className="text-lg font-extrabold" style={{ color: 'var(--text-primary)' }}>
                Admin Access
              </h1>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1 text-xs font-mono font-semibold hover:text-violet-400 cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Enter your passcode to manage your resume details and portfolio content.
          </p>
          <input
            type="password"
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Passcode"
            className="surface-input w-full px-4 py-3 rounded-xl text-sm"
          />
          {error && <p className="text-xs text-rose-400 font-semibold">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 rounded-xl btn-primary font-bold text-sm cursor-pointer"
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
  const [activeSection, setActiveSection] = useState('home');
  const [activeModal, setActiveModal] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [inquiryDraft, setInquiryDraft] = useState(null);
  const [toast, setToast] = useState({ show: false, title: '', msg: '', variant: 'success' });
  const toastTimerRef = useRef(null);

  const isAdminRoute = pathname.startsWith('/admin');

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    if (isAdminRoute) return undefined;
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAdminRoute]);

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
    }, 3200);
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

  const handleRequestService = useCallback(
    (svc) => {
      openContactWithDraft(
        {
          subject: `Service Request: ${svc.title}`,
          message: `Hi ${data.profile.displayName || 'Saif'},\n\nI'm interested in your "${svc.title}" service (${svc.tagline}).\n\nProject details & goals:\n`,
        },
        'Service Linked to Form',
        `Ready to request ${svc.title}`
      );
    },
    [data.profile.displayName, openContactWithDraft]
  );

  const handleInquireProject = useCallback(
    (project) => {
      openContactWithDraft(
        {
          subject: `Project Inquiry: ${project.title}`,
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
    <div className="bg-mesh min-h-dvh flex flex-col justify-between overflow-x-clip">
      <ScrollProgress />
      <SectionDots activeSection={activeSection} />
      <Toast toast={toast} onDismiss={dismissToast} />
      <Header
        activeSection={activeSection}
        onSelectCategory={setActiveCategory}
        onOpenDemo={setActiveModal}
        onOpenResume={() => setActiveModal('resume')}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <main className="flex-grow">
        {!anySectionVisible && (
          <div className="max-w-xl mx-auto px-4 py-24 text-center">
            <div className="glass-card rounded-3xl p-8 space-y-4">
              <h1 className="text-xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
                All Sections Are Hidden
              </h1>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Open the Admin Panel to turn sections back on.
              </p>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl btn-primary text-xs font-bold cursor-pointer"
              >
                <Settings className="w-4 h-4" /> Open Admin CMS
              </button>
            </div>
          </div>
        )}

        {data.sections.hero && <Hero onOpenResume={() => setActiveModal('resume')} />}
        {data.sections.about && <About onOpenResume={() => setActiveModal('resume')} />}
        {data.sections.services && <Services onRequestService={handleRequestService} />}
        {data.sections.skills && <Skills />}
        {data.sections.projects && (
          <Projects
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onOpenDemo={setActiveModal}
            onInquireProject={handleInquireProject}
            onOpenProject={setSelectedProject}
          />
        )}
        {data.sections.estimator && (
          <CostEstimator onAttachQuote={handleAttachQuote} onNotify={showToast} />
        )}
        {data.sections.education && <Education />}
        {data.sections.certificates && <Certificates />}
        {data.sections.contact && (
          <Contact
            onCopy={copyToClipboard}
            onNotify={showToast}
            inquiryDraft={inquiryDraft}
            onClearDraft={() => setInquiryDraft(null)}
          />
        )}
        <ClosingBanner />
      </main>

      <Footer onOpenAdmin={() => navigate('/admin')} />
      <MobileBottomBar activeSection={activeSection} />
      <ScrollToTop />
      <QuickAskWidget />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenResume={() => setActiveModal('resume')}
        onOpenDemo={setActiveModal}
        onOpenProject={setSelectedProject}
        onCopy={copyToClipboard}
        onOpenAdmin={() => navigate('/admin')}
      />

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenDemo={setActiveModal}
          onInquire={handleInquireProject}
        />
      )}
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
