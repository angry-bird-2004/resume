import React, { useState, useRef } from 'react';
import {
  X,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  LogOut,
  Sun,
  Moon,
  User,
  Layers,
  Sparkles,
  Code2,
  Briefcase,
  GraduationCap,
  BarChart3,
  Cpu,
  ListChecks,
  Calculator,
  Pencil,
  Check,
  Award,
  Image as ImageIcon,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { ICON_OPTIONS } from '../../utils/iconMap';
import saifCutout from '../../assets/saif-cutout.webp';
import defaultResumePdf from '../../assets/saif_Resume.pdf';

const TABS = [
  { id: 'sections', label: 'Sections', icon: Layers },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'stats', label: 'Highlights', icon: BarChart3 },
  { id: 'tech', label: 'Tech Stack', icon: Cpu },
  { id: 'services', label: 'Services', icon: Sparkles },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: Briefcase },
  { id: 'process', label: 'Process', icon: ListChecks },
  { id: 'estimator', label: 'Estimator', icon: Calculator },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'certificates', label: 'Certificates', icon: Award },
];

const PROFILE_FIELDS = [
  { key: 'brandMark', label: 'Navbar Brand Wordmark' },
  { key: 'name', label: 'Full Name (Uppercase)' },
  { key: 'displayName', label: 'Display Name (Hero)' },
  { key: 'shortRole', label: 'Short Role Tag' },
  { key: 'cardRole', label: 'Primary Role Title' },
  { key: 'degreeTag', label: 'Degree Tag' },
  { key: 'location', label: 'City / Country' },
  { key: 'fullLocation', label: 'Full Address / Location' },
  { key: 'languages', label: 'Languages' },
  { key: 'email', label: 'Email Address' },
  { key: 'phone', label: 'Phone (tel: format)' },
  { key: 'phoneDisplay', label: 'Display Phone' },
  { key: 'whatsappUrl', label: 'WhatsApp URL' },
  { key: 'githubUrl', label: 'GitHub URL' },
  { key: 'githubHandle', label: 'GitHub Handle' },
  { key: 'linkedinUrl', label: 'LinkedIn URL' },
  { key: 'linkedinHandle', label: 'LinkedIn Handle' },
  { key: 'mottoQuote', label: 'Closing Motto Quote' },
];

function compressImageFile(file, maxW = 1000, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/webp', quality));
      };
      img.onerror = () => reject(new Error('Could not decode image file.'));
      img.src = ev.target.result;
    };
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.readAsDataURL(file);
  });
}

export default function AdminPanel({ onClose, onLogout, onNotify }) {
  const {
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
  } = usePortfolio();

  const fileInputRef = useRef(null);
  const [activeTab, setActiveTab] = useState('sections');
  const [editingItem, setEditingItem] = useState(null);
  const [newSkillDrafts, setNewSkillDrafts] = useState({});
  const [newRole, setNewRole] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState({ title: '', subtitle: '' });
  const [newService, setNewService] = useState({
    title: '',
    tagline: '',
    description: '',
    deliverables: '',
    iconName: 'Monitor',
  });
  const [newProject, setNewProject] = useState({
    title: '',
    navLabel: '',
    subtitle: '',
    description: '',
    tech: '',
    category: 'react',
    iconName: 'Layout',
    repoUrl: '',
  });
  const [newEdu, setNewEdu] = useState({
    period: '',
    degree: '',
    institution: '',
    status: 'Completed',
  });
  const [newCert, setNewCert] = useState({
    type: 'Course',
    year: String(new Date().getFullYear()),
    issuer: '',
    title: '',
    description: '',
    tags: '',
    image: '',
  });

  const toggleEditing = (key) => {
    setEditingItem((current) => (current === key ? null : key));
  };

  const confirmDelete = (label) =>
    window.confirm(`Delete "${label}"? This action cannot be undone.`);

  const handleCertImageUpload = async (e, onSuccess) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 1000, 0.82);
      onSuccess(dataUrl);
      onNotify?.('Certificate Image Saved', 'Compressed and attached to certificate.');
    } catch {
      onNotify?.('Upload Failed', 'Could not read certificate image.', 'error');
    }
  };

  const handleAddService = (e) => {
    e.preventDefault();
    if (!newService.title.trim()) return;
    setServices([
      ...data.services,
      {
        id: `svc-${Date.now()}`,
        title: newService.title.trim(),
        tagline: newService.tagline.trim(),
        description: newService.description.trim(),
        deliverables: newService.deliverables
          .split(',')
          .map((d) => d.trim())
          .filter(Boolean),
        iconName: newService.iconName || 'Monitor',
      },
    ]);
    setNewService({ title: '', tagline: '', description: '', deliverables: '', iconName: 'Monitor' });
    onNotify?.('Service Added', 'Visible in your Services section.');
  };

  const handleDeleteService = (svc) => {
    if (!confirmDelete(svc.title)) return;
    setServices(data.services.filter((s) => s.id !== svc.id));
    setEditingItem(null);
    onNotify?.('Service Removed', `Deleted ${svc.title}.`);
  };

  const updateService = (idx, patch) => {
    setServices(data.services.map((service, i) => (i === idx ? { ...service, ...patch } : service)));
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProject.title.trim()) return;
    const title = newProject.title.trim();
    setProjects([
      {
        id: `proj-${Date.now()}`,
        title,
        navLabel: newProject.navLabel.trim() || title,
        subtitle: newProject.subtitle.trim() || 'Web App',
        description: newProject.description.trim(),
        category: [newProject.category],
        tech: newProject.tech
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        iconName: newProject.iconName || 'Layout',
        hasDemo: '',
        previewTheme: 'from-violet-600/35 via-indigo-900/70 to-[#0f0e21]',
        repoUrl: newProject.repoUrl.trim(),
      },
      ...data.projects,
    ]);
    setNewProject({
      title: '',
      navLabel: '',
      subtitle: '',
      description: '',
      tech: '',
      category: 'react',
      iconName: 'Layout',
      repoUrl: '',
    });
    onNotify?.('Project Added', `${title} is now live on your portfolio.`);
  };

  const handleDeleteProject = (project) => {
    if (!confirmDelete(project.title)) return;
    setProjects(data.projects.filter((p) => p.id !== project.id));
    setEditingItem(null);
    onNotify?.('Project Removed', `Deleted ${project.title}.`);
  };

  const updateProject = (idx, patch) => {
    setProjects(data.projects.map((project, i) => (i === idx ? { ...project, ...patch } : project)));
  };

  const handleSkillLevelChange = (catIdx, skillIdx, level) => {
    const updated = data.skills.map((cat, cI) =>
      cI !== catIdx
        ? cat
        : {
          ...cat,
          skills: cat.skills.map((s, sI) =>
            sI !== skillIdx ? s : { ...s, level: Number(level) }
          ),
        }
    );
    setSkills(updated);
  };

  const handleAddSkillToCategory = (e, catIdx) => {
    e.preventDefault();
    const raw = (newSkillDrafts[catIdx] || '').trim();
    if (!raw) return;
    const updated = data.skills.map((cat, cI) =>
      cI !== catIdx
        ? cat
        : { ...cat, skills: [...cat.skills, { name: raw, level: 80 }] }
    );
    setSkills(updated);
    setNewSkillDrafts((prev) => ({ ...prev, [catIdx]: '' }));
    onNotify?.('Skill Added', `${raw} added to ${data.skills[catIdx].title}`);
  };

  const handleDeleteSkill = (catIdx, skillIdx) => {
    const skillName = data.skills[catIdx]?.skills[skillIdx]?.name;
    if (!confirmDelete(skillName || 'this skill')) return;
    const updated = data.skills.map((cat, cI) =>
      cI !== catIdx
        ? cat
        : { ...cat, skills: cat.skills.filter((_, sI) => sI !== skillIdx) }
    );
    setSkills(updated);
    setEditingItem(null);
    if (skillName) onNotify?.('Skill Removed', `Removed ${skillName}.`);
  };

  const handleAddSkillCategory = (e) => {
    e.preventDefault();
    const title = newSkillCategory.title.trim();
    if (!title) return;
    setSkills([
      ...data.skills,
      {
        title,
        subtitle: newSkillCategory.subtitle.trim(),
        iconName: 'Code',
        color: 'violet',
        barColor: 'from-violet-500 to-indigo-400',
        skills: [],
      },
    ]);
    setNewSkillCategory({ title: '', subtitle: '' });
    onNotify?.('Skill Group Added', title);
  };

  const handleAddRole = (e) => {
    e.preventDefault();
    const role = newRole.trim();
    if (!role) return;
    updateProfile({ roles: [...(data.profile.roles || []), role] });
    setNewRole('');
    onNotify?.('Role Added', role);
  };

  const handleRemoveRole = (idx) => {
    const nextRoles = (data.profile.roles || []).filter((_, i) => i !== idx);
    if (nextRoles.length === 0) {
      onNotify?.('Cannot Remove', 'Keep at least one role title.', 'error');
      return;
    }
    if (!confirmDelete(data.profile.roles[idx])) return;
    updateProfile({ roles: nextRoles });
    setEditingItem(null);
  };

  const handleAddEducation = (e) => {
    e.preventDefault();
    if (!newEdu.degree.trim()) return;
    const isCompleted = /complete|graduat/i.test(newEdu.status);
    setEducation([
      {
        ...newEdu,
        accent: isCompleted ? 'emerald' : 'violet',
        statusStyle: isCompleted
          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
          : 'bg-violet-500/15 text-violet-300 border-violet-400/30',
      },
      ...data.education,
    ]);
    setNewEdu({ period: '', degree: '', institution: '', status: 'Completed' });
    onNotify?.('Education Added', 'Updated qualifications.');
  };

  const updateEducation = (idx, key, value) => {
    const updated = data.education.map((edu, i) => {
      if (i !== idx) return edu;
      if (key !== 'status') return { ...edu, [key]: value };
      const isCompleted = /complete|graduat/i.test(value);
      return {
        ...edu,
        status: value,
        accent: isCompleted ? 'emerald' : 'violet',
        statusStyle: isCompleted
          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
          : 'bg-violet-500/15 text-violet-300 border-violet-400/30',
      };
    });
    setEducation(updated);
  };

  const updateStat = (idx, patch) => {
    setStats(data.stats.map((stat, i) => (i === idx ? { ...stat, ...patch } : stat)));
  };

  const updateTech = (idx, patch) => {
    setTechStack(data.techStack.map((tech, i) => (i === idx ? { ...tech, ...patch } : tech)));
  };

  const updateProcessStep = (idx, patch) => {
    setProcessSteps(data.processSteps.map((step, i) => (i === idx ? { ...step, ...patch } : step)));
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const result = await importJSON(file);
    e.target.value = '';
    if (result.ok) {
      onNotify?.('Backup Imported', 'Portfolio data updated from JSON.');
    } else {
      onNotify?.('Import Failed', result.error || 'Invalid JSON file.', 'error');
    }
  };

  const handleReset = () => {
    resetToDefault();
    onNotify?.('Reset Complete', 'Restored default portfolio data.');
  };

  return (
    <div className="bg-mesh min-h-dvh flex justify-end">
      <div
        className="w-full md:max-w-2xl min-h-dvh flex flex-col border-l-0 md:border-l shadow-2xl"
        style={{
          background: 'var(--bg-surface)',
          borderColor: 'var(--border-accent)',
          color: 'var(--text-primary)',
        }}
      >
        {/* Top Bar */}
        <div
          className="px-4 sm:px-5 py-4 border-b flex items-center justify-between gap-3"
          style={{ background: 'var(--bg-card-solid)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="min-w-0">
            <p className="text-[11px] font-mono uppercase tracking-wider font-semibold" style={{ color: 'var(--accent-soft)' }}>
              Portfolio Admin CMS
            </p>
            <h2 className="text-lg font-extrabold truncate">Manage Your Site</h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="btn-secondary w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-300" />
              ) : (
                <Moon className="w-4 h-4 text-violet-600" />
              )}
            </button>
            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/15 text-rose-400 border border-rose-400/25 text-xs font-bold cursor-pointer hover:bg-rose-500/25"
              >
                <LogOut className="w-3.5 h-3.5" /> Lock
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
              aria-label="Back to Portfolio"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          className="px-3 sm:px-4 py-3 border-b flex gap-1.5 overflow-x-auto no-scrollbar"
          style={{ background: 'var(--bg-card-solid)', borderColor: 'var(--border-subtle)' }}
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${activeTab === tab.id ? 'btn-primary' : 'btn-secondary'
                  }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-4">
          {/* 1. SECTION VISIBILITY */}
          {activeTab === 'sections' && (
            <div className="space-y-3">
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Choose which portfolio sections appear to visitors. Content remains saved when a section is hidden.
              </p>
              {Object.entries(data.sections).map(([key, isVisible]) => (
                <div
                  key={key}
                  className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-bold capitalize">{key} Section</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {isVisible ? 'Visible to visitors' : 'Hidden from visitors'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      toggleSection(key);
                      onNotify?.(
                        `${key.charAt(0).toUpperCase() + key.slice(1)} Section`,
                        isVisible ? 'Hidden from portfolio.' : 'Now visible on portfolio.'
                      );
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${isVisible
                        ? 'bg-emerald-500/15 text-emerald-400 border-emerald-400/30'
                        : 'btn-secondary'
                      }`}
                  >
                    {isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    {isVisible ? 'Shown' : 'Hidden'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* 2. PROFILE EDITOR */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              {/* Profile Photo Manager */}
              <div className="glass-card rounded-2xl p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-soft)' }}>
                  Hero Portrait Image
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div
                    className="w-24 h-28 rounded-2xl overflow-hidden border shrink-0 flex items-end justify-center"
                    style={{ background: 'var(--bg-input)', borderColor: 'var(--border-accent)' }}
                  >
                    <img
                      src={data.profile.photoUrl?.trim() || saifCutout}
                      alt="Portrait preview"
                      className="w-full h-full object-contain object-bottom"
                    />
                  </div>
                  <div className="flex-1 w-full space-y-2.5">
                    <div className="flex flex-wrap gap-2">
                      <label className="btn-primary px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" /> Upload Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            e.target.value = '';
                            if (!file) return;
                            try {
                              const dataUrl = await compressImageFile(file, 900, 0.85);
                              updateProfile({ photoUrl: dataUrl });
                              onNotify?.('Photo Updated', 'New hero portrait saved.');
                            } catch {
                              onNotify?.('Upload Failed', 'Could not read image file.', 'error');
                            }
                          }}
                        />
                      </label>
                      {data.profile.photoUrl?.trim() && (
                        <button
                          type="button"
                          onClick={() => {
                            updateProfile({ photoUrl: '' });
                            onNotify?.('Default Restored', 'Using saif-cutout.webp.');
                          }}
                          className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" /> Use Default
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      placeholder="Or paste an image URL (leave empty for saif-cutout.webp)"
                      value={data.profile.photoUrl?.startsWith('data:') ? '' : (data.profile.photoUrl || '')}
                      onChange={(e) => updateProfile({ photoUrl: e.target.value })}
                      className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                    />
                    <p className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                      {data.profile.photoUrl?.trim()
                        ? data.profile.photoUrl.startsWith('data:')
                          ? 'Using uploaded custom photo (saved in LocalStorage).'
                          : 'Using custom image URL.'
                        : 'Using default saif-cutout.webp portrait.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Resume PDF Manager */}
              <div className="glass-card rounded-2xl p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-soft)' }}>
                  Resume PDF File
                </p>
                <div className="flex flex-wrap gap-2">
                  <label className="btn-primary px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" /> Upload PDF
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = '';
                        if (!file) return;
                        if (file.size > 3.5 * 1024 * 1024) {
                          onNotify?.('File Too Large', 'Please upload a PDF under 3.5 MB.', 'error');
                          return;
                        }
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                          updateProfile({ resumeUrl: ev.target.result });
                          onNotify?.('Resume Updated', `Uploaded ${file.name}.`);
                        };
                        reader.onerror = () =>
                          onNotify?.('Upload Failed', 'Could not read PDF file.', 'error');
                        reader.readAsDataURL(file);
                      }}
                    />
                  </label>
                  <a
                    href={data.profile.resumeUrl?.trim() || defaultResumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> Preview PDF
                  </a>
                  {data.profile.resumeUrl?.trim() && (
                    <button
                      type="button"
                      onClick={() => {
                        updateProfile({ resumeUrl: '' });
                        onNotify?.('Default Restored', 'Using saif_Resume.pdf.');
                      }}
                      className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Use Default
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Or paste a PDF URL (leave empty for saif_Resume.pdf)"
                  value={data.profile.resumeUrl?.startsWith('data:') ? '' : (data.profile.resumeUrl || '')}
                  onChange={(e) => updateProfile({ resumeUrl: e.target.value })}
                  className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                />
                <p className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                  {data.profile.resumeUrl?.trim()
                    ? data.profile.resumeUrl.startsWith('data:')
                      ? 'Using uploaded custom PDF resume (saved in LocalStorage).'
                      : 'Using custom resume PDF URL.'
                    : 'Using default saif_Resume.pdf.'}
                </p>
              </div>

              <div className="glass-card rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-soft)' }}>Profile Details</p>
                  <button type="button" onClick={() => toggleEditing('profile-main')} aria-label={editingItem === 'profile-main' ? 'Done editing profile' : 'Edit profile'} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl btn-secondary text-xs font-bold cursor-pointer">
                    {editingItem === 'profile-main' ? <Check className="w-3.5 h-3.5" /> : <Pencil className="w-3.5 h-3.5" />}
                    {editingItem === 'profile-main' ? 'Done' : 'Edit'}
                  </button>
                </div>
                {editingItem === 'profile-main' ? (
                  <>
                    {PROFILE_FIELDS.map((field) => (
                      <div key={field.key}>
                        <label className="block text-[11px] font-mono mb-1" style={{ color: 'var(--text-muted)' }}>{field.label}</label>
                        <input type="text" value={data.profile[field.key] || ''} onChange={(e) => updateProfile({ [field.key]: e.target.value })} className="surface-input w-full px-3.5 py-2.5 rounded-xl text-sm" />
                      </div>
                    ))}
                    <div>
                      <label className="block text-[11px] font-mono mb-1" style={{ color: 'var(--text-muted)' }}>Hero Summary</label>
                      <textarea rows={3} value={data.profile.profileSummary || ''} onChange={(e) => updateProfile({ profileSummary: e.target.value })} className="surface-input w-full px-3.5 py-2.5 rounded-xl text-sm resize-none" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono mb-1" style={{ color: 'var(--text-muted)' }}>About Bio (Full Paragraph)</label>
                      <textarea rows={3} value={data.profile.aboutLong || ''} onChange={(e) => updateProfile({ aboutLong: e.target.value })} className="surface-input w-full px-3.5 py-2.5 rounded-xl text-sm resize-none" />
                    </div>
                  </>
                ) : (
                  <>
                    {PROFILE_FIELDS.map((field) => (
                      <div key={field.key} className="grid grid-cols-[minmax(120px,0.7fr)_1fr] gap-3 text-xs">
                        <span style={{ color: 'var(--text-muted)' }}>{field.label}</span>
                        <span className="break-all">{data.profile[field.key] || '—'}</span>
                      </div>
                    ))}
                    <div className="border-t pt-3 space-y-2" style={{ borderColor: 'var(--border-subtle)' }}>
                      <p className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>Hero Summary</p>
                      <p className="text-xs leading-relaxed">{data.profile.profileSummary}</p>
                      <p className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>About Bio</p>
                      <p className="text-xs leading-relaxed">{data.profile.aboutLong}</p>
                    </div>
                  </>
                )}
              </div>

              <div className="glass-card rounded-2xl p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-soft)' }}>
                  Typing Animation Roles
                </p>
                <form onSubmit={handleAddRole} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a role title..."
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    className="surface-input flex-1 px-3 py-2 rounded-xl text-xs"
                  />
                  <button
                    type="submit"
                    className="btn-primary px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add
                  </button>
                </form>
                <div className="space-y-1.5">
                  {(data.profile.roles || []).map((role, idx) => (
                    <div
                      key={`${role}-${idx}`}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs font-mono"
                      style={{ background: 'var(--bg-input)', borderColor: 'var(--border-subtle)' }}
                    >
                      {editingItem === `role-${idx}` ? (
                        <input
                          autoFocus
                          value={role}
                          onChange={(e) => updateProfile({ roles: data.profile.roles.map((item, i) => i === idx ? e.target.value : item) })}
                          aria-label="Role title"
                          className="surface-input flex-1 px-2 py-1 rounded-lg"
                        />
                      ) : <span className="truncate">{role}</span>}
                      <div className="flex gap-1">
                        <button type="button" onClick={() => toggleEditing(`role-${idx}`)} aria-label={editingItem === `role-${idx}` ? 'Done editing role' : `Edit ${role}`} className="p-1 text-violet-300 hover:bg-violet-500/15 rounded-lg cursor-pointer">
                          {editingItem === `role-${idx}` ? <Check className="w-3.5 h-3.5" /> : <Pencil className="w-3.5 h-3.5" />}
                        </button>
                        <button type="button" onClick={() => handleRemoveRole(idx)} aria-label={`Remove role ${role}`} className="p-1 text-rose-400 hover:bg-rose-500/15 rounded-lg cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="space-y-3">
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Edit the highlight cards shown in the About section.
              </p>
              {data.stats.map((stat, idx) => (
                <div key={`stat-${idx}`} className="glass-card rounded-2xl p-4 space-y-2">
                  {editingItem === `stat-${idx}` ? (
                    <>
                      <div className="grid grid-cols-2 gap-2">
                        <input aria-label="Highlight value" value={stat.value} onChange={(e) => updateStat(idx, { value: e.target.value })} placeholder="Value" className="surface-input px-3 py-2 rounded-xl text-xs" />
                        <input aria-label="Highlight label" value={stat.label} onChange={(e) => updateStat(idx, { label: e.target.value })} placeholder="Label" className="surface-input px-3 py-2 rounded-xl text-xs" />
                      </div>
                      <input aria-label="Highlight details" value={stat.detail} onChange={(e) => updateStat(idx, { detail: e.target.value })} placeholder="Short detail" className="surface-input w-full px-3 py-2 rounded-xl text-xs" />
                    </>
                  ) : (
                    <div className="min-w-0">
                      <p className="text-sm font-bold">{stat.value} · {stat.label}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{stat.detail}</p>
                    </div>
                  )}
                  <div className="flex justify-end gap-1">
                    <button type="button" onClick={() => toggleEditing(`stat-${idx}`)} aria-label={editingItem === `stat-${idx}` ? 'Done editing highlight' : 'Edit highlight'} className="p-2 rounded-xl text-violet-300 hover:bg-violet-500/15 cursor-pointer">
                      {editingItem === `stat-${idx}` ? <Check className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
                    </button>
                    <button type="button" onClick={() => { if (!confirmDelete(stat.label || 'this highlight')) return; setStats(data.stats.filter((_, i) => i !== idx)); setEditingItem(null); }} aria-label="Delete highlight" className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/15 cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => setStats([...data.stats, { value: '', label: '', detail: '' }])}
                className="w-full py-2.5 rounded-xl btn-secondary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Highlight
              </button>
            </div>
          )}

          {activeTab === 'tech' && (
            <div className="space-y-3">
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Edit the technology badges displayed below your introduction.
              </p>
              {data.techStack.map((tech, idx) => (
                <div key={`tech-${idx}`} className="glass-card rounded-2xl p-4 space-y-2">
                  {editingItem === `tech-${idx}` ? (
                    <div className="flex gap-2">
                      <input aria-label="Technology name" value={tech.label} onChange={(e) => updateTech(idx, { label: e.target.value })} placeholder="Technology" className="surface-input flex-1 px-3 py-2 rounded-xl text-xs" />
                      <input aria-label="Technology badge text" value={tech.short} onChange={(e) => updateTech(idx, { short: e.target.value })} placeholder="Badge" className="surface-input w-20 px-3 py-2 rounded-xl text-xs" />
                    </div>
                  ) : (
                    <p className="text-sm font-bold">{tech.label} <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>({tech.short})</span></p>
                  )}
                  <div className="flex justify-end gap-1">
                    <button type="button" onClick={() => toggleEditing(`tech-${idx}`)} aria-label={editingItem === `tech-${idx}` ? 'Done editing technology' : `Edit ${tech.label}`} className="p-2 rounded-xl text-violet-300 hover:bg-violet-500/15 cursor-pointer">
                      {editingItem === `tech-${idx}` ? <Check className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
                    </button>
                    <button type="button" onClick={() => { if (!confirmDelete(tech.label || 'this technology')) return; setTechStack(data.techStack.filter((_, i) => i !== idx)); setEditingItem(null); }} aria-label={`Delete ${tech.label || 'technology'}`} className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/15 cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => setTechStack([...data.techStack, { label: '', short: '', badge: '' }])}
                className="w-full py-2.5 rounded-xl btn-secondary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Technology
              </button>
            </div>
          )}

          {/* 3. SERVICES EDITOR */}
          {activeTab === 'services' && (
            <div className="space-y-4">
              <form onSubmit={handleAddService} className="glass-card rounded-2xl p-4 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-soft)' }}>
                  Add New Service
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Service Title *"
                    value={newService.title}
                    onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Short Tagline"
                    value={newService.tagline}
                    onChange={(e) => setNewService({ ...newService, tagline: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Description..."
                  value={newService.description}
                  onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                  className="surface-input w-full px-3 py-2 rounded-xl text-xs resize-none"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Deliverables (comma-separated)"
                    value={newService.deliverables}
                    onChange={(e) => setNewService({ ...newService, deliverables: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  />
                  <select
                    value={newService.iconName}
                    onChange={(e) => setNewService({ ...newService, iconName: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  >
                    {ICON_OPTIONS.map((name) => (
                      <option key={name} value={name}>
                        Icon: {name}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl btn-primary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Service
                </button>
              </form>

              <div className="space-y-2.5">
                {data.services.map((svc, idx) => (
                  <div key={svc.id} className="glass-card rounded-2xl p-4 space-y-2">
                    {editingItem === `service-${svc.id}` ? (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input value={svc.title} onChange={(e) => updateService(idx, { title: e.target.value })} aria-label="Service title" className="surface-input px-3 py-2 rounded-xl text-xs" />
                          <input value={svc.tagline} onChange={(e) => updateService(idx, { tagline: e.target.value })} aria-label="Service tagline" className="surface-input px-3 py-2 rounded-xl text-xs" />
                        </div>
                        <textarea value={svc.description} onChange={(e) => updateService(idx, { description: e.target.value })} aria-label="Service description" rows={2} className="surface-input w-full px-3 py-2 rounded-xl text-xs resize-y" />
                        <input value={svc.deliverables.join(', ')} onChange={(e) => updateService(idx, { deliverables: e.target.value.split(',').map((item) => item.trim()).filter(Boolean) })} aria-label="Service deliverables, comma separated" placeholder="Deliverables, comma-separated" className="surface-input w-full px-3 py-2 rounded-xl text-xs" />
                        <select value={svc.iconName} onChange={(e) => updateService(idx, { iconName: e.target.value })} aria-label="Service icon" className="surface-input w-full px-3 py-2 rounded-xl text-xs">
                          {ICON_OPTIONS.map((name) => <option key={name} value={name}>{name}</option>)}
                        </select>
                      </>
                    ) : (
                      <div>
                        <p className="text-sm font-bold">{svc.title}</p>
                        <p className="text-[11px] font-mono" style={{ color: 'var(--accent-soft)' }}>{svc.tagline}</p>
                        <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{svc.description}</p>
                      </div>
                    )}
                    <div className="flex justify-end gap-1">
                      <button type="button" onClick={() => toggleEditing(`service-${svc.id}`)} aria-label={editingItem === `service-${svc.id}` ? `Done editing ${svc.title}` : `Edit ${svc.title}`} className="p-2 rounded-xl text-violet-300 hover:bg-violet-500/15 cursor-pointer">
                        {editingItem === `service-${svc.id}` ? <Check className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
                      </button>
                      <button type="button" onClick={() => handleDeleteService(svc)} aria-label={`Delete ${svc.title}`} className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/15 cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. SKILLS EDITOR */}
          {activeTab === 'skills' && (
            <div className="space-y-4">
              {data.skills.map((cat, catIdx) => (
                <div key={`${cat.title}-${catIdx}`} className="glass-card rounded-2xl p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    {editingItem === `skill-group-${catIdx}` ? (
                      <div className="flex-1 space-y-2">
                        <input value={cat.title} onChange={(e) => setSkills(data.skills.map((item, i) => i === catIdx ? { ...item, title: e.target.value } : item))} aria-label="Skill group title" className="surface-input w-full px-3 py-2 rounded-xl text-xs font-bold" />
                        <input value={cat.subtitle} onChange={(e) => setSkills(data.skills.map((item, i) => i === catIdx ? { ...item, subtitle: e.target.value } : item))} aria-label="Skill group subtitle" className="surface-input w-full px-3 py-2 rounded-xl text-xs" />
                      </div>
                    ) : (
                      <div>
                        <h3 className="text-sm font-bold">{cat.title}</h3>
                        <p className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>{cat.subtitle}</p>
                      </div>
                    )}
                    <div className="flex gap-1">
                      <button type="button" onClick={() => toggleEditing(`skill-group-${catIdx}`)} aria-label={editingItem === `skill-group-${catIdx}` ? 'Done editing skill group' : `Edit ${cat.title}`} className="p-2 rounded-xl text-violet-300 hover:bg-violet-500/15 cursor-pointer">
                        {editingItem === `skill-group-${catIdx}` ? <Check className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
                      </button>
                      <button type="button" onClick={() => { if (!confirmDelete(cat.title)) return; setSkills(data.skills.filter((_, i) => i !== catIdx)); setEditingItem(null); }} aria-label={`Delete ${cat.title} skill group`} className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/15 cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    {cat.skills.map((skill, skillIdx) => (
                      <div key={`${skill.name}-${skillIdx}`} className="flex items-center justify-between gap-2">
                        {editingItem === `skill-${catIdx}-${skillIdx}` ? (
                          <>
                            <input value={skill.name} onChange={(e) => {
                              const updated = data.skills.map((item, i) => i !== catIdx ? item : {
                                ...item,
                                skills: item.skills.map((entry, j) => j === skillIdx ? { ...entry, name: e.target.value } : entry),
                              });
                              setSkills(updated);
                            }} aria-label="Skill name" className="surface-input flex-1 text-xs font-medium px-2 py-1.5 rounded-lg" />
                            <input type="range" min="0" max="100" value={skill.level} onChange={(e) => handleSkillLevelChange(catIdx, skillIdx, e.target.value)} aria-label="Skill level" className="flex-1 accent-violet-500" />
                            <span className="text-xs font-mono font-bold w-9 text-right" style={{ color: 'var(--accent-soft)' }}>{skill.level}%</span>
                          </>
                        ) : (
                          <>
                            <span className="text-xs font-medium">{skill.name}</span>
                            <span className="text-xs font-mono" style={{ color: 'var(--accent-soft)' }}>{skill.level}%</span>
                          </>
                        )}
                        <div className="flex gap-1">
                          <button type="button" onClick={() => toggleEditing(`skill-${catIdx}-${skillIdx}`)} aria-label={editingItem === `skill-${catIdx}-${skillIdx}` ? 'Done editing skill' : `Edit ${skill.name}`} className="p-1.5 rounded-lg text-violet-300 hover:bg-violet-500/15 cursor-pointer">
                            {editingItem === `skill-${catIdx}-${skillIdx}` ? <Check className="w-3.5 h-3.5" /> : <Pencil className="w-3.5 h-3.5" />}
                          </button>
                          <button type="button" onClick={() => handleDeleteSkill(catIdx, skillIdx)} className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/15 cursor-pointer" aria-label={`Delete ${skill.name}`}>
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <form
                    onSubmit={(e) => handleAddSkillToCategory(e, catIdx)}
                    className="flex gap-2 pt-2 border-t"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <input
                      type="text"
                      placeholder="New skill name..."
                      value={newSkillDrafts[catIdx] || ''}
                      onChange={(e) =>
                        setNewSkillDrafts((prev) => ({ ...prev, [catIdx]: e.target.value }))
                      }
                      className="surface-input flex-1 px-3 py-1.5 rounded-xl text-xs"
                    />
                    <button
                      type="submit"
                      className="btn-secondary px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      style={{ color: 'var(--accent-soft)' }}
                    >
                      <Plus className="w-3.5 h-3.5" /> Add
                    </button>
                  </form>
                </div>
              ))}
              <form onSubmit={handleAddSkillCategory} className="glass-card rounded-2xl p-4 space-y-2">
                <p className="text-xs font-bold" style={{ color: 'var(--accent-soft)' }}>Add Skill Group</p>
                <input
                  required
                  value={newSkillCategory.title}
                  onChange={(e) => setNewSkillCategory({ ...newSkillCategory, title: e.target.value })}
                  placeholder="Group title"
                  className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                />
                <input
                  value={newSkillCategory.subtitle}
                  onChange={(e) => setNewSkillCategory({ ...newSkillCategory, subtitle: e.target.value })}
                  placeholder="Subtitle"
                  className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                />
                <button type="submit" className="w-full py-2 rounded-xl btn-secondary text-xs font-bold inline-flex items-center justify-center gap-1">
                  <Plus className="w-3.5 h-3.5" /> Add Group
                </button>
              </form>
            </div>
          )}

          {/* 5. PROJECTS EDITOR */}
          {activeTab === 'projects' && (
            <div className="space-y-4">
              <form onSubmit={handleAddProject} className="glass-card rounded-2xl p-4 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-soft)' }}>
                  Add New Project
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Project Title *"
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Short Menu Label (optional)"
                    value={newProject.navLabel}
                    onChange={(e) => setNewProject({ ...newProject, navLabel: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Subtitle (React + API)"
                    value={newProject.subtitle}
                    onChange={(e) => setNewProject({ ...newProject, subtitle: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  />
                  <select
                    value={newProject.category}
                    onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  >
                    <option value="react">React.js</option>
                    <option value="fullstack">Full-Stack / Django</option>
                    <option value="utility">Interactive Demo</option>
                  </select>
                  <select
                    value={newProject.iconName}
                    onChange={(e) => setNewProject({ ...newProject, iconName: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  >
                    {ICON_OPTIONS.map((name) => (
                      <option key={name} value={name}>
                        Icon: {name}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={2}
                  placeholder="Short description..."
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  className="surface-input w-full px-3 py-2 rounded-xl text-xs resize-none"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Tech tags (React, Tailwind)"
                    value={newProject.tech}
                    onChange={(e) => setNewProject({ ...newProject, tech: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  />
                  <input
                    type="url"
                    placeholder="Repo URL (optional)"
                    value={newProject.repoUrl}
                    onChange={(e) => setNewProject({ ...newProject, repoUrl: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl btn-primary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Project
                </button>
              </form>

              <div className="space-y-2.5">
                {data.projects.map((p, idx) => (
                  <div key={p.id} className="glass-card rounded-2xl p-4 space-y-2">
                    {editingItem === `project-${p.id}` ? (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input value={p.title} onChange={(e) => updateProject(idx, { title: e.target.value })} aria-label="Project title" className="surface-input px-3 py-2 rounded-xl text-xs" />
                          <input value={p.navLabel} onChange={(e) => updateProject(idx, { navLabel: e.target.value })} aria-label="Project navigation label" className="surface-input px-3 py-2 rounded-xl text-xs" />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <input value={p.subtitle} onChange={(e) => updateProject(idx, { subtitle: e.target.value })} aria-label="Project subtitle" className="surface-input px-3 py-2 rounded-xl text-xs" />
                          <select value={p.category[0] || 'react'} onChange={(e) => updateProject(idx, { category: [e.target.value] })} aria-label="Project category" className="surface-input px-3 py-2 rounded-xl text-xs">
                            <option value="react">React.js</option>
                            <option value="fullstack">Full-Stack / Django</option>
                            <option value="utility">Interactive Demo</option>
                          </select>
                          <select value={p.hasDemo || ''} onChange={(e) => updateProject(idx, { hasDemo: e.target.value })} aria-label="Project demo" className="surface-input px-3 py-2 rounded-xl text-xs">
                            <option value="">No demo</option>
                            <option value="budget">Budget tracker demo</option>
                            <option value="game">Game demo</option>
                          </select>
                        </div>
                        <textarea value={p.description} onChange={(e) => updateProject(idx, { description: e.target.value })} aria-label="Project description" rows={2} className="surface-input w-full px-3 py-2 rounded-xl text-xs resize-y" />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input value={p.tech.join(', ')} onChange={(e) => updateProject(idx, { tech: e.target.value.split(',').map((item) => item.trim()).filter(Boolean) })} aria-label="Project technologies, comma separated" className="surface-input px-3 py-2 rounded-xl text-xs" />
                          <input type="url" value={p.repoUrl} onChange={(e) => updateProject(idx, { repoUrl: e.target.value })} aria-label="Project repository URL" placeholder="Repository URL" className="surface-input px-3 py-2 rounded-xl text-xs" />
                        </div>
                        <select value={p.iconName} onChange={(e) => updateProject(idx, { iconName: e.target.value })} aria-label="Project icon" className="surface-input w-full px-3 py-2 rounded-xl text-xs">
                          {ICON_OPTIONS.map((name) => <option key={name} value={name}>{name}</option>)}
                        </select>
                      </>
                    ) : (
                      <div>
                        <p className="text-sm font-bold">{p.title}</p>
                        <p className="text-[11px] font-mono" style={{ color: 'var(--accent-soft)' }}>{p.subtitle}</p>
                        <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{p.description}</p>
                      </div>
                    )}
                    <div className="flex justify-end gap-1">
                      <button type="button" onClick={() => toggleEditing(`project-${p.id}`)} className="p-2 rounded-xl text-violet-300 hover:bg-violet-500/15 cursor-pointer" aria-label={editingItem === `project-${p.id}` ? `Done editing ${p.title}` : `Edit ${p.title}`}>
                        {editingItem === `project-${p.id}` ? <Check className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
                      </button>
                      <button type="button" onClick={() => handleDeleteProject(p)} className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/15 cursor-pointer" aria-label={`Delete ${p.title}`}>
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROCESS */}
          {activeTab === 'process' && (
            <div className="space-y-3">
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Edit the three steps shown under your services, or add and remove steps.
              </p>
              {data.processSteps.map((step, idx) => (
                <div key={`step-${idx}`} className="glass-card rounded-2xl p-4 space-y-2">
                  {editingItem === `process-${idx}` ? (
                    <>
                      <div className="grid grid-cols-[90px_1fr] gap-2">
                        <input value={step.step} onChange={(e) => updateProcessStep(idx, { step: e.target.value })} aria-label="Step number" className="surface-input px-3 py-2 rounded-xl text-xs" />
                        <input value={step.title} onChange={(e) => updateProcessStep(idx, { title: e.target.value })} aria-label="Step title" className="surface-input px-3 py-2 rounded-xl text-xs" />
                      </div>
                      <textarea value={step.description} onChange={(e) => updateProcessStep(idx, { description: e.target.value })} aria-label="Step description" rows={2} className="surface-input w-full px-3 py-2 rounded-xl text-xs resize-y" />
                    </>
                  ) : (
                    <div>
                      <p className="text-sm font-bold">{step.step}. {step.title}</p>
                      <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{step.description}</p>
                    </div>
                  )}
                  <div className="flex justify-end gap-1">
                    <button type="button" onClick={() => toggleEditing(`process-${idx}`)} aria-label={editingItem === `process-${idx}` ? 'Done editing step' : `Edit ${step.title}`} className="p-2 rounded-xl text-violet-300 hover:bg-violet-500/15 cursor-pointer">
                      {editingItem === `process-${idx}` ? <Check className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
                    </button>
                    <button type="button" onClick={() => { if (!confirmDelete(step.title || 'this process step')) return; setProcessSteps(data.processSteps.filter((_, i) => i !== idx)); setEditingItem(null); }} aria-label="Delete process step" className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/15 cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              <button type="button" onClick={() => setProcessSteps([...data.processSteps, { step: String(data.processSteps.length + 1).padStart(2, '0'), title: '', description: '' }])} className="w-full py-2.5 rounded-xl btn-secondary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
                <Plus className="w-4 h-4" /> Add Process Step
              </button>
            </div>
          )}

          {/* ESTIMATOR EDITOR */}
          {activeTab === 'estimator' && (() => {
            const est = data.estimator || {};
            const types = est.types || [];
            const pageOptions = est.pageOptions || [];

            return (
              <div className="space-y-4">
                <div className="glass-card rounded-2xl p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-soft)' }}>
                      Estimator Settings
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setEstimator({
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
                        });
                        onNotify?.('Estimator Reset', 'Restored default estimator pricing.');
                      }}
                      className="btn-secondary px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" /> Defaults
                    </button>
                  </div>

                  <input
                    type="text"
                    aria-label="Estimator heading"
                    value={est.title || ''}
                    onChange={(e) => setEstimator({ title: e.target.value })}
                    placeholder="Estimator heading"
                    className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                  />
                  <input
                    type="text"
                    aria-label="Estimator subtitle"
                    value={est.subtitle || ''}
                    onChange={(e) => setEstimator({ subtitle: e.target.value })}
                    placeholder="Estimator subtitle"
                    className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div>
                      <label className="block text-[10px] font-mono mb-1" style={{ color: 'var(--text-muted)' }}>Currency</label>
                      <input
                        type="text"
                        aria-label="Currency symbol"
                        value={est.currency || '$'}
                        onChange={(e) => setEstimator({ currency: e.target.value })}
                        className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono mb-1" style={{ color: 'var(--text-muted)' }}>Per Page</label>
                      <input
                        type="number"
                        aria-label="Per page cost"
                        value={est.perPageCost ?? 25}
                        onChange={(e) => setEstimator({ perPageCost: Number(e.target.value) || 0 })}
                        className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono mb-1" style={{ color: 'var(--text-muted)' }}>Fast Mult.</label>
                      <input
                        type="number"
                        step="0.05"
                        aria-label="Fast track multiplier"
                        value={est.fastTrackMultiplier ?? 1.2}
                        onChange={(e) => setEstimator({ fastTrackMultiplier: Number(e.target.value) || 1 })}
                        className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono mb-1" style={{ color: 'var(--text-muted)' }}>Max Mult.</label>
                      <input
                        type="number"
                        step="0.05"
                        aria-label="Range max multiplier"
                        value={est.rangeMultiplier ?? 1.3}
                        onChange={(e) => setEstimator({ rangeMultiplier: Number(e.target.value) || 1 })}
                        className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-soft)' }}>
                      Project Types & Base Prices
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setEstimator({
                          types: [...types, { id: `custom-${Date.now()}`, label: 'New Type', base: 120 }],
                        })
                      }
                      className="btn-secondary px-2.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>
                  {types.map((t, idx) => (
                    <div key={t.id || idx} className="grid grid-cols-[1fr_84px_36px] sm:grid-cols-[1fr_96px_36px] gap-2 items-center">
                      <input
                        aria-label="Project type label"
                        value={t.label}
                        onChange={(e) =>
                          setEstimator({
                            types: types.map((item, i) => (i === idx ? { ...item, label: e.target.value } : item)),
                          })
                        }
                        className="surface-input min-w-0 px-3 py-2 rounded-xl text-xs"
                      />
                      <input
                        type="number"
                        aria-label="Project type base price"
                        value={t.base}
                        onChange={(e) =>
                          setEstimator({
                            types: types.map((item, i) => (i === idx ? { ...item, base: Number(e.target.value) || 0 } : item)),
                          })
                        }
                        className="surface-input min-w-0 px-2.5 py-2 rounded-xl text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => setEstimator({ types: types.filter((_, i) => i !== idx) })}
                        aria-label={`Delete ${t.label}`}
                        className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/15 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="glass-card rounded-2xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-soft)' }}>
                      Scope / Page Options
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setEstimator({
                          pageOptions: [...pageOptions, { value: '5', label: '5 Pages' }],
                        })
                      }
                      className="btn-secondary px-2.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>
                  {pageOptions.map((opt, idx) => (
                    <div key={`${opt.value}-${idx}`} className="grid grid-cols-[72px_1fr_36px] sm:grid-cols-[84px_1fr_36px] gap-2 items-center">
                      <input
                        type="number"
                        aria-label="Page count value"
                        value={opt.value}
                        onChange={(e) =>
                          setEstimator({
                            pageOptions: pageOptions.map((item, i) => (i === idx ? { ...item, value: e.target.value } : item)),
                          })
                        }
                        className="surface-input min-w-0 px-2.5 py-2 rounded-xl text-xs"
                      />
                      <input
                        aria-label="Page option label"
                        value={opt.label}
                        onChange={(e) =>
                          setEstimator({
                            pageOptions: pageOptions.map((item, i) => (i === idx ? { ...item, label: e.target.value } : item)),
                          })
                        }
                        className="surface-input min-w-0 px-3 py-2 rounded-xl text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => setEstimator({ pageOptions: pageOptions.filter((_, i) => i !== idx) })}
                        aria-label={`Delete ${opt.label}`}
                        className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/15 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* 6. EDUCATION EDITOR */}
          {activeTab === 'education' && (
            <div className="space-y-4">
              <form onSubmit={handleAddEducation} className="glass-card rounded-2xl p-4 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-soft)' }}>
                  Add Education Entry
                </p>
                <input
                  type="text"
                  required
                  placeholder="Degree / Certification"
                  value={newEdu.degree}
                  onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })}
                  className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                />
                <input
                  type="text"
                  required
                  placeholder="Institution"
                  value={newEdu.institution}
                  onChange={(e) => setNewEdu({ ...newEdu, institution: e.target.value })}
                  className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Years (e.g. 2025 - 2027)"
                    value={newEdu.period}
                    onChange={(e) => setNewEdu({ ...newEdu, period: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Status (Completed)"
                    value={newEdu.status}
                    onChange={(e) => setNewEdu({ ...newEdu, status: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl btn-primary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Education
                </button>
              </form>

              <div className="space-y-2.5">
                {data.education.map((edu, idx) => (
                  <div key={`${edu.degree}-${idx}`} className="glass-card rounded-2xl p-4 space-y-2">
                    {editingItem === `education-${idx}` ? (
                      <>
                        <input value={edu.degree} onChange={(e) => updateEducation(idx, 'degree', e.target.value)} aria-label="Education degree" className="surface-input w-full px-3 py-2 rounded-xl text-xs" />
                        <input value={edu.institution} onChange={(e) => updateEducation(idx, 'institution', e.target.value)} aria-label="Education institution" className="surface-input w-full px-3 py-2 rounded-xl text-xs" />
                        <div className="flex gap-2">
                          <input value={edu.period} onChange={(e) => updateEducation(idx, 'period', e.target.value)} aria-label="Education period" className="surface-input flex-1 px-3 py-2 rounded-xl text-xs" />
                          <input value={edu.status} onChange={(e) => updateEducation(idx, 'status', e.target.value)} aria-label="Education status" className="surface-input flex-1 px-3 py-2 rounded-xl text-xs" />
                        </div>
                      </>
                    ) : (
                      <div>
                        <p className="text-sm font-bold">{edu.degree}</p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{edu.institution} · {edu.period} · {edu.status}</p>
                      </div>
                    )}
                    <div className="flex justify-end gap-1">
                      <button type="button" onClick={() => toggleEditing(`education-${idx}`)} aria-label={editingItem === `education-${idx}` ? 'Done editing education' : `Edit ${edu.degree}`} className="p-2 rounded-xl text-violet-300 hover:bg-violet-500/15 cursor-pointer">
                        {editingItem === `education-${idx}` ? <Check className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
                      </button>
                      <button type="button" onClick={() => {
                        if (!confirmDelete(edu.degree)) return;
                        setEducation(data.education.filter((_, i) => i !== idx));
                        setEditingItem(null);
                        onNotify?.('Education Removed', edu.degree);
                      }} className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/15 cursor-pointer" aria-label={`Delete ${edu.degree}`}>
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. CERTIFICATES EDITOR */}
          {activeTab === 'certificates' && (
            <div className="space-y-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newCert.title.trim()) return;
                  setCertificates([
                    {
                      id: `cert-${Date.now()}`,
                      type: newCert.type.trim() || 'Certificate',
                      year: newCert.year.trim(),
                      issuer: newCert.issuer.trim(),
                      title: newCert.title.trim(),
                      description: newCert.description.trim(),
                      tags: newCert.tags.split(',').map((t) => t.trim()).filter(Boolean),
                      image: (newCert.image || '').trim(),
                    },
                    ...(data.certificates || []),
                  ]);
                  setNewCert({
                    type: 'Course',
                    year: String(new Date().getFullYear()),
                    issuer: '',
                    title: '',
                    description: '',
                    tags: '',
                    image: '',
                  });
                  onNotify?.('Certificate Added', 'Added to your Certificates book.');
                }}
                className="glass-card rounded-2xl p-4 space-y-2.5"
              >
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-soft)' }}>
                  Add Certificate
                </p>
                <input
                  type="text"
                  required
                  placeholder="Certificate / Course Title *"
                  value={newCert.title}
                  onChange={(e) => setNewCert({ ...newCert, title: e.target.value })}
                  className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Type (Course / Event)"
                    value={newCert.type}
                    onChange={(e) => setNewCert({ ...newCert, type: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Year (2025)"
                    value={newCert.year}
                    onChange={(e) => setNewCert({ ...newCert, year: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Issuer / Platform"
                    value={newCert.issuer}
                    onChange={(e) => setNewCert({ ...newCert, issuer: e.target.value })}
                    className="surface-input px-3 py-2 rounded-xl text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Short description..."
                  value={newCert.description}
                  onChange={(e) => setNewCert({ ...newCert, description: e.target.value })}
                  className="surface-input w-full px-3 py-2 rounded-xl text-xs resize-none"
                />
                <input
                  type="text"
                  placeholder="Topics (comma-separated: React, Hooks)"
                  value={newCert.tags}
                  onChange={(e) => setNewCert({ ...newCert, tags: e.target.value })}
                  className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                />

                {/* Certificate Image (Add) */}
                <div
                  className="p-3 rounded-xl border space-y-2"
                  style={{ background: 'var(--bg-input)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono inline-flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                      <ImageIcon className="w-3.5 h-3.5" /> Certificate Image
                    </span>
                    <div className="flex items-center gap-2">
                      <label className="btn-secondary px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer">
                        <Upload className="w-3 h-3" /> Upload
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleCertImageUpload(e, (imgUrl) =>
                              setNewCert((prev) => ({ ...prev, image: imgUrl }))
                            )
                          }
                        />
                      </label>
                      {newCert.image && (
                        <button
                          type="button"
                          onClick={() => setNewCert((prev) => ({ ...prev, image: '' }))}
                          className="px-2.5 py-1.5 rounded-lg bg-rose-500/15 text-rose-400 text-[11px] font-bold cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                  <input
                    type="text"
                    placeholder="Or paste certificate image URL..."
                    value={newCert.image?.startsWith('data:') ? '' : (newCert.image || '')}
                    onChange={(e) => setNewCert((prev) => ({ ...prev, image: e.target.value }))}
                    className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                  />
                  {newCert.image && (
                    <div className="flex items-center gap-2.5 pt-1">
                      <img
                        src={newCert.image}
                        alt="New certificate preview"
                        className="w-16 h-11 rounded-lg object-cover border shrink-0"
                        style={{ borderColor: 'var(--border-subtle)' }}
                      />
                      <span className="text-[10px] font-mono truncate" style={{ color: 'var(--text-muted)' }}>
                        {newCert.image.startsWith('data:') ? 'Uploaded WebP image ready' : newCert.image}
                      </span>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl btn-primary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Certificate
                </button>
              </form>

              <div className="space-y-2.5">
                {(data.certificates || []).map((cert, idx) => {
                  const updateCert = (field, val) =>
                    setCertificates(
                      data.certificates.map((c, i) => (i === idx ? { ...c, [field]: val } : c))
                    );
                  const certImage = cert.image || cert.certificateImage || cert.previewUrl || cert.imageUrl || '';

                  return (
                    <div key={cert.id || idx} className="glass-card rounded-2xl p-4 space-y-2">
                      {editingItem === `cert-${idx}` ? (
                        <>
                          <input value={cert.title} onChange={(e) => updateCert('title', e.target.value)} aria-label="Certificate title" className="surface-input w-full px-3 py-2 rounded-xl text-xs" />
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <input value={cert.type} onChange={(e) => updateCert('type', e.target.value)} aria-label="Certificate type" className="surface-input px-3 py-2 rounded-xl text-xs" />
                            <input value={cert.year} onChange={(e) => updateCert('year', e.target.value)} aria-label="Certificate year" className="surface-input px-3 py-2 rounded-xl text-xs" />
                            <input value={cert.issuer} onChange={(e) => updateCert('issuer', e.target.value)} aria-label="Certificate issuer" className="surface-input px-3 py-2 rounded-xl text-xs" />
                          </div>
                          <textarea rows={2} value={cert.description} onChange={(e) => updateCert('description', e.target.value)} aria-label="Certificate description" className="surface-input w-full px-3 py-2 rounded-xl text-xs resize-none" />
                          <input value={(cert.tags || []).join(', ')} onChange={(e) => updateCert('tags', e.target.value.split(',').map((t) => t.trim()).filter(Boolean))} aria-label="Certificate topics" className="surface-input w-full px-3 py-2 rounded-xl text-xs" />

                          {/* Certificate Image (Edit) */}
                          <div
                            className="p-3 rounded-xl border space-y-2"
                            style={{ background: 'var(--bg-input)', borderColor: 'var(--border-subtle)' }}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[11px] font-mono inline-flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                                <ImageIcon className="w-3.5 h-3.5" /> Certificate Image
                              </span>
                              <div className="flex items-center gap-2">
                                <label className="btn-secondary px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer">
                                  <Upload className="w-3 h-3" /> {certImage ? 'Replace' : 'Upload'}
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) =>
                                      handleCertImageUpload(e, (imgUrl) => updateCert('image', imgUrl))
                                    }
                                  />
                                </label>
                                {certImage && (
                                  <button
                                    type="button"
                                    onClick={() => updateCert('image', '')}
                                    className="px-2.5 py-1.5 rounded-lg bg-rose-500/15 text-rose-400 text-[11px] font-bold cursor-pointer"
                                  >
                                    Remove
                                  </button>
                                )}
                              </div>
                            </div>
                            <input
                              type="text"
                              placeholder="Or paste certificate image URL..."
                              value={certImage.startsWith('data:') ? '' : certImage}
                              onChange={(e) => updateCert('image', e.target.value)}
                              className="surface-input w-full px-3 py-2 rounded-xl text-xs"
                            />
                            {certImage && (
                              <div className="flex items-center gap-2.5 pt-1">
                                <img
                                  src={certImage}
                                  alt={cert.title}
                                  className="w-16 h-11 rounded-lg object-cover border shrink-0"
                                  style={{ borderColor: 'var(--border-subtle)' }}
                                />
                                <span className="text-[10px] font-mono truncate" style={{ color: 'var(--text-muted)' }}>
                                  {certImage.startsWith('data:') ? 'Uploaded WebP image' : certImage}
                                </span>
                              </div>
                            )}
                          </div>
                        </>
                      ) : (
                        <div className="flex items-center gap-3">
                          {certImage && (
                            <img
                              src={certImage}
                              alt={cert.title}
                              className="w-16 h-12 rounded-lg object-cover border shrink-0"
                              style={{ borderColor: 'var(--border-subtle)' }}
                            />
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-bold truncate">{cert.title}</p>
                            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                              {cert.type} · {cert.year}{cert.issuer ? ` · ${cert.issuer}` : ''}
                            </p>
                          </div>
                        </div>
                      )}
                      <div className="flex justify-end gap-1">
                        <button type="button" onClick={() => toggleEditing(`cert-${idx}`)} aria-label={editingItem === `cert-${idx}` ? 'Done editing certificate' : `Edit ${cert.title}`} className="p-2 rounded-xl text-violet-300 hover:bg-violet-500/15 cursor-pointer">
                          {editingItem === `cert-${idx}` ? <Check className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
                        </button>
                        <button type="button" onClick={() => {
                          if (!confirmDelete(cert.title)) return;
                          setCertificates(data.certificates.filter((_, i) => i !== idx));
                          setEditingItem(null);
                          onNotify?.('Certificate Removed', cert.title);
                        }} aria-label={`Delete ${cert.title}`} className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/15 cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Utility Bar */}
        <div
          className="p-4 border-t flex flex-wrap items-center gap-2"
          style={{ background: 'var(--bg-card-solid)', borderColor: 'var(--border-subtle)' }}
        >
          <button
            type="button"
            onClick={() => {
              exportJSON();
              onNotify?.('Backup Exported', 'Downloaded portfolio-backup.json');
            }}
            className="flex-1 min-w-[115px] py-2.5 px-3 rounded-xl btn-primary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export JSON
          </button>

          <label className="flex-1 min-w-[115px] py-2.5 px-3 rounded-xl btn-secondary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
            <Upload className="w-3.5 h-3.5" /> Import JSON
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleImportFile}
            />
          </label>

          <button
            type="button"
            onClick={handleReset}
            className="py-2.5 px-3 rounded-xl bg-rose-500/15 text-rose-400 border border-rose-400/25 hover:bg-rose-500/25 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>
    </div>
  );
}