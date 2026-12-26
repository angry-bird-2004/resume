import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  PERSONAL_INFO,
  SKILL_CATEGORIES,
  PROJECTS,
  EDUCATION,
} from '../data/portfolioData';

const STORAGE_KEY = 'saif_portfolio_cms_v1';

const createDefaultData = () => ({
  profile: {
    ...PERSONAL_INFO,
    roles: [...PERSONAL_INFO.roles],
  },
  sections: {
    hero: true,
    skills: true,
    projects: true,
    estimator: true,
    education: true,
    contact: true,
  },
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
});

const getColorFromBar = (barColor) => {
  if (barColor?.includes('E85D3F')) return 'coral';
  if (barColor?.includes('10B981')) return 'emerald';
  return 'blue';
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

  const skills = Array.isArray(raw.skills)
    ? raw.skills.map((cat) => ({
        title: cat.title || 'SKILL GROUP',
        subtitle: cat.subtitle || 'Core Technologies',
        iconName: typeof cat.iconName === 'string' && cat.iconName.length > 2 ? cat.iconName : 'Layout',
        color: cat.color || getColorFromBar(cat.barColor),
        barColor: cat.barColor || 'bg-[#2563EB]',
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
        title: p.title || 'UNTITLED PROJECT',
        navLabel: p.navLabel || p.title || 'Project',
        subtitle: p.subtitle || 'Web App',
        category: Array.isArray(p.category) && p.category.length > 0 ? p.category : ['react'],
        description: p.description || '',
        tech: Array.isArray(p.tech) ? p.tech : [],
        iconName: typeof p.iconName === 'string' && p.iconName.length > 2 ? p.iconName : 'Layout',
        hasDemo: p.hasDemo || '',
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
          accent: edu.accent || (isCompleted ? 'coral' : 'blue'),
          statusStyle:
            edu.statusStyle ||
            (isCompleted
              ? 'bg-[#D1FAE5] text-[#047857] border-[#10B981]/40'
              : 'bg-[#DBEAFE] text-[#1D4ED8] border-[#2563EB]/40'),
        };
      })
    : defaults.education;

  return { profile, sections, skills, projects, education };
};

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return normalizeData(JSON.parse(saved));
    } catch {
      // Fallback to defaults if storage is unavailable or corrupted
    }
    return createDefaultData();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota / privacy mode storage errors
    }
  }, [data]);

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

  const setSkills = useCallback((skills) => {
    setData((prev) => ({ ...prev, skills }));
  }, []);

  const setProjects = useCallback((projects) => {
    setData((prev) => ({ ...prev, projects }));
  }, []);

  const setEducation = useCallback((education) => {
    setData((prev) => ({ ...prev, education }));
  }, []);

  const resetToDefault = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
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
        data,
        updateProfile,
        toggleSection,
        setSkills,
        setProjects,
        setEducation,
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
