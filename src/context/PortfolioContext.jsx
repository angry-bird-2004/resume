import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  PERSONAL_INFO,
  KPI_STATS,
  TECH_STACK,
  PROCESS_STEPS,
  SERVICES,
  SKILL_CATEGORIES,
  PROJECTS,
  EDUCATION,
  CERTIFICATES,
} from '../data/portfolioData';

const STORAGE_KEY = 'saif_portfolio_cms_v2';
const THEME_KEY = 'saif_portfolio_theme';

const DEFAULT_ESTIMATOR = {
  title: 'Instant Project Cost Estimator',
  subtitle: 'Select your scope and get an immediate ballpark quote.',
  currency: '$',
  perPageCost: 25,
  fastTrackMultiplier: 1.2,
  rangeMultiplier: 1.3,
  types: [
    { id: 'frontend', label: 'Frontend App', base: 150 },
    { id: 'fullstack', label: 'Full-Stack', base: 300 },
    { id: 'landing', label: 'Landing Page', base: 110 },
    { id: 'bugfix', label: 'Bug Fix', base: 80 },
  ],
  pageOptions: [
    { value: '1', label: '1 Page' },
    { value: '3', label: '3 - 5 Pages' },
    { value: '8', label: '6 - 10 Pages' },
  ],
};

const resolveCertImage = (c) =>
  typeof (c?.image || c?.certificateImage || c?.previewUrl || c?.imageUrl) === 'string'
    ? (c.image || c.certificateImage || c.previewUrl || c.imageUrl).trim()
    : '';

const createDefaultData = () => ({
  profile: {
    ...PERSONAL_INFO,
    roles: [...PERSONAL_INFO.roles],
  },
  sections: {
    hero: true,
    about: true,
    services: true,
    skills: true,
    projects: true,
    estimator: true,
    education: true,
    certificates: true,
    contact: true,
  },
  stats: KPI_STATS.map((stat) => ({ ...stat })),
  techStack: TECH_STACK.map((tech) => ({ ...tech })),
  processSteps: PROCESS_STEPS.map((step) => ({ ...step })),
  estimator: {
    ...DEFAULT_ESTIMATOR,
    types: DEFAULT_ESTIMATOR.types.map((t) => ({ ...t })),
    pageOptions: DEFAULT_ESTIMATOR.pageOptions.map((p) => ({ ...p })),
  },
  services: SERVICES.map((svc) => ({
    ...svc,
    deliverables: [...svc.deliverables],
  })),
  skills: SKILL_CATEGORIES.map((cat) => ({
    ...cat,
    skills: cat.skills.map((s) => ({ ...s })),
  })),
  projects: PROJECTS.map((p) => ({
    ...p,
    category: [...p.category],
    tech: [...p.tech],
  })),
  education: EDUCATION.map((e) => ({ ...e })),
  certificates: CERTIFICATES.map((c) => ({
    ...c,
    tags: Array.isArray(c.tags) ? [...c.tags] : [],
    image: resolveCertImage(c),
  })),
});

const getPreviewTheme = (idx) => {
  const themes = [
    'from-violet-600/35 via-indigo-900/70 to-[#0f0e21]',
    'from-sky-500/30 via-blue-950/75 to-[#0f0e21]',
    'from-emerald-500/25 via-slate-900/80 to-[#0f0e21]',
    'from-fuchsia-500/30 via-purple-950/75 to-[#0f0e21]',
  ];
  return themes[idx % themes.length];
};

const normalizeData = (raw) => {
  const defaults = createDefaultData();
  if (!raw || typeof raw !== 'object') return defaults;

  const profile = {
    ...defaults.profile,
    ...(raw.profile && typeof raw.profile === 'object' ? raw.profile : {}),
  };
  if (!Array.isArray(profile.roles) || profile.roles.length === 0) {
    profile.roles = [...defaults.profile.roles];
  }

  const sections = {
    ...defaults.sections,
    ...(raw.sections && typeof raw.sections === 'object' ? raw.sections : {}),
  };

  const stats = Array.isArray(raw.stats)
    ? raw.stats.map((stat) => ({
        value: String(stat.value ?? ''),
        label: String(stat.label ?? ''),
        detail: String(stat.detail ?? ''),
      }))
    : defaults.stats;

  const techStack = Array.isArray(raw.techStack)
    ? raw.techStack.map((tech) => ({
        label: String(tech.label ?? ''),
        short: String(tech.short ?? ''),
        badge: typeof tech.badge === 'string' ? tech.badge : '',
      }))
    : defaults.techStack;

  const processSteps = Array.isArray(raw.processSteps)
    ? raw.processSteps.map((step, idx) => ({
        step: String(step.step ?? String(idx + 1).padStart(2, '0')),
        title: String(step.title ?? ''),
        description: String(step.description ?? ''),
      }))
    : defaults.processSteps;

  const rawEst = raw.estimator && typeof raw.estimator === 'object' ? raw.estimator : {};
  const estimator = {
    ...DEFAULT_ESTIMATOR,
    ...rawEst,
    currency: typeof rawEst.currency === 'string' && rawEst.currency.trim() ? rawEst.currency : DEFAULT_ESTIMATOR.currency,
    perPageCost: Number.isFinite(Number(rawEst.perPageCost)) ? Number(rawEst.perPageCost) : DEFAULT_ESTIMATOR.perPageCost,
    fastTrackMultiplier: Number.isFinite(Number(rawEst.fastTrackMultiplier))
      ? Number(rawEst.fastTrackMultiplier)
      : DEFAULT_ESTIMATOR.fastTrackMultiplier,
    rangeMultiplier: Number.isFinite(Number(rawEst.rangeMultiplier))
      ? Number(rawEst.rangeMultiplier)
      : DEFAULT_ESTIMATOR.rangeMultiplier,
    types:
      Array.isArray(rawEst.types) && rawEst.types.length > 0
        ? rawEst.types.map((t, i) => ({
            id: String(t.id || `type-${i}`),
            label: String(t.label || 'Project'),
            base: Number(t.base) || 0,
          }))
        : DEFAULT_ESTIMATOR.types.map((t) => ({ ...t })),
    pageOptions:
      Array.isArray(rawEst.pageOptions) && rawEst.pageOptions.length > 0
        ? rawEst.pageOptions.map((p) => ({
            value: String(p.value ?? '1'),
            label: String(p.label || '1 Page'),
          }))
        : DEFAULT_ESTIMATOR.pageOptions.map((p) => ({ ...p })),
  };

  const services = Array.isArray(raw.services)
    ? raw.services.map((svc, idx) => ({
        id: svc.id || `svc-${idx}`,
        title: svc.title || 'Service',
        iconName: typeof svc.iconName === 'string' && svc.iconName.length > 2 ? svc.iconName : 'Monitor',
        tagline: svc.tagline || '',
        description: svc.description || '',
        deliverables: Array.isArray(svc.deliverables) ? svc.deliverables : [],
      }))
    : defaults.services;

  const skills = Array.isArray(raw.skills)
    ? raw.skills.map((cat) => ({
        title: cat.title || 'Skill Group',
        subtitle: cat.subtitle || 'Core Technologies',
        iconName: typeof cat.iconName === 'string' && cat.iconName.length > 2 ? cat.iconName : 'Code',
        color: cat.color || 'violet',
        barColor: cat.barColor || 'from-violet-500 to-indigo-400',
        skills: Array.isArray(cat.skills)
          ? cat.skills.map((s) => ({
              name: s.name || 'Skill',
              level: Math.min(100, Math.max(0, Number(s.level) || 0)),
            }))
          : [],
      }))
    : defaults.skills;

  const projects = Array.isArray(raw.projects)
    ? raw.projects.map((p, idx) => ({
        id: p.id || `proj-${idx}`,
        title: p.title || 'Untitled Project',
        navLabel: p.navLabel || p.title || 'Project',
        subtitle: p.subtitle || 'Web App',
        category: Array.isArray(p.category) && p.category.length > 0 ? p.category : ['react'],
        description: p.description || '',
        tech: Array.isArray(p.tech) ? p.tech : [],
        iconName: typeof p.iconName === 'string' && p.iconName.length > 2 ? p.iconName : 'Layout',
        hasDemo: p.hasDemo || '',
        previewTheme: p.previewTheme || getPreviewTheme(idx),
        repoUrl: p.repoUrl || '',
      }))
    : defaults.projects;

  const education = Array.isArray(raw.education)
    ? raw.education.map((edu) => {
        const isCompleted = /complete|graduat/i.test(edu.status || '');
        return {
          period: edu.period || '',
          degree: edu.degree || 'Qualification',
          institution: edu.institution || '',
          status: edu.status || 'Completed',
          accent: edu.accent || (isCompleted ? 'emerald' : 'violet'),
          statusStyle:
            edu.statusStyle ||
            (isCompleted
              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
              : 'bg-violet-500/15 text-violet-300 border-violet-400/30'),
        };
      })
    : defaults.education;

  const certificates = Array.isArray(raw.certificates)
    ? raw.certificates.map((c, idx) => ({
        id: c.id || `cert-${idx}`,
        type: c.type || 'Certificate',
        year: c.year || '',
        issuer: c.issuer || '',
        title: c.title || 'Certification',
        description: c.description || '',
        tags: Array.isArray(c.tags) ? c.tags : [],
        image: resolveCertImage(c),
      }))
    : defaults.certificates;

  return {
    profile,
    sections,
    stats,
    techStack,
    processSteps,
    estimator,
    services,
    skills,
    projects,
    education,
    certificates,
  };
};

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Default to dark
    }
    return 'dark';
  });

  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('saif_portfolio_cms_v1');
      if (saved) return normalizeData(JSON.parse(saved));
    } catch {
      // Fallback to defaults
    }
    return createDefaultData();
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0b0b0b' : '#faf7f5');
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      if (err?.name === 'QuotaExceededError') {
        console.warn('PortfolioContext: localStorage quota exceeded; use a smaller image or URL.');
      }
    }
  }, [data]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const updateProfile = useCallback((patch) => {
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  }, []);

  const toggleSection = useCallback((key) => {
    setData((prev) => ({
      ...prev,
      sections: { ...prev.sections, [key]: !prev.sections[key] },
    }));
  }, []);

  const setEstimator = useCallback((patch) => {
    setData((prev) => {
      const current = prev.estimator || DEFAULT_ESTIMATOR;
      const next = typeof patch === 'function' ? patch(current) : patch;
      return {
        ...prev,
        estimator: {
          ...current,
          ...next,
        },
      };
    });
  }, []);

  const setServices = useCallback((services) => {
    setData((prev) => ({ ...prev, services }));
  }, []);

  const setStats = useCallback((stats) => {
    setData((prev) => ({ ...prev, stats }));
  }, []);

  const setTechStack = useCallback((techStack) => {
    setData((prev) => ({ ...prev, techStack }));
  }, []);

  const setProcessSteps = useCallback((processSteps) => {
    setData((prev) => ({ ...prev, processSteps }));
  }, []);

  const setSkills = useCallback((skills) => {
    setData((prev) => ({ ...prev, skills }));
  }, []);

  const setProjects = useCallback((projects) => {
    setData((prev) => ({ ...prev, projects }));
  }, []);

  const setEducation = useCallback((education) => {
    setData((prev) => ({ ...prev, education }));
  }, []);

  const setCertificates = useCallback((certificates) => {
    setData((prev) => ({ ...prev, certificates }));
  }, []);

  const resetToDefault = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('saif_portfolio_cms_v1');
    } catch {
      // Ignore storage errors
    }
    setData(createDefaultData());
  }, []);

  const exportJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  }, [data]);

  const importJSON = useCallback((file) => {
    return new Promise((resolve) => {
      if (!file) {
        resolve({ ok: false, error: 'No file selected.' });
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsed = JSON.parse(e.target.result);
          if (!parsed || typeof parsed !== 'object') {
            resolve({ ok: false, error: 'Backup file must contain a JSON object.' });
            return;
          }
          setData(normalizeData(parsed));
          resolve({ ok: true });
        } catch {
          resolve({ ok: false, error: 'Invalid JSON backup file.' });
        }
      };
      reader.onerror = () => resolve({ ok: false, error: 'Could not read backup file.' });
      reader.readAsText(file);
    });
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        theme,
        toggleTheme,
        data,
        updateProfile,
        toggleSection,
        setStats,
        setTechStack,
        setProcessSteps,
        setEstimator,
        setServices,
        setSkills,
        setProjects,
        setEducation,
        setCertificates,
        resetToDefault,
        exportJSON,
        importJSON,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
};