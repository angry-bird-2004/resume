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
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { ICON_OPTIONS } from '../../utils/iconMap';

const TABS = [
  { id: 'sections', label: 'Sections', icon: Layers },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'services', label: 'Services', icon: Sparkles },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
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
];

export default function AdminPanel({ onClose, onLogout, onNotify }) {
  const {
    theme,
    toggleTheme,
    data,
    updateProfile,
    toggleSection,
    setServices,
    setSkills,
    setProjects,
    setEducation,
    resetToDefault,
    exportJSON,
    importJSON,
  } = usePortfolio();

  const fileInputRef = useRef(null);
  const [activeTab, setActiveTab] = useState('sections');
  const [newSkillDrafts, setNewSkillDrafts] = useState({});
  const [newRole, setNewRole] = useState('');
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
    setServices(data.services.filter((s) => s.id !== svc.id));
    onNotify?.('Service Removed', `Deleted ${svc.title}.`);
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
    setProjects(data.projects.filter((p) => p.id !== project.id));
    onNotify?.('Project Removed', `Deleted ${project.title}.`);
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
    const updated = data.skills.map((cat, cI) =>
      cI !== catIdx
        ? cat
        : { ...cat, skills: cat.skills.filter((_, sI) => sI !== skillIdx) }
    );
    setSkills(updated);
    if (skillName) onNotify?.('Skill Removed', `Removed ${skillName}.`);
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
    updateProfile({ roles: nextRoles });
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
          className="px-5 py-4 border-b flex items-center justify-between gap-3"
          style={{ background: 'var(--bg-card-solid)', borderColor: 'var(--border-subtle)' }}
        >
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider font-semibold" style={{ color: 'var(--accent-soft)' }}>
              Portfolio Admin CMS
            </p>
            <h2 className="text-lg font-extrabold">Manage Your Site</h2>
          </div>
          <div className="flex items-center gap-2">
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
          className="px-4 py-3 border-b flex gap-1.5 overflow-x-auto no-scrollbar"
          style={{ background: 'var(--bg-card-solid)', borderColor: 'var(--border-subtle)' }}
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
                  activeTab === tab.id ? 'btn-primary' : 'btn-secondary'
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
                Hide or show any section on your live portfolio without deleting code. Navigation links sync automatically.
              </p>
              {Object.entries(data.sections).map(([key, isVisible]) => (
                <div
                  key={key}
                  className="glass-card rounded-2xl p-4 flex items-center justify-between"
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
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                      isVisible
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
              <div className="glass-card rounded-2xl p-5 space-y-3">
                {PROFILE_FIELDS.map((field) => (
                  <div key={field.key}>
                    <label className="block text-[11px] font-mono mb-1" style={{ color: 'var(--text-muted)' }}>
                      {field.label}
                    </label>
                    <input
                      type="text"
                      value={data.profile[field.key] || ''}
                      onChange={(e) => updateProfile({ [field.key]: e.target.value })}
                      className="surface-input w-full px-3.5 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-[11px] font-mono mb-1" style={{ color: 'var(--text-muted)' }}>
                    Hero Summary
                  </label>
                  <textarea
                    rows={3}
                    value={data.profile.profileSummary || ''}
                    onChange={(e) => updateProfile({ profileSummary: e.target.value })}
                    className="surface-input w-full px-3.5 py-2.5 rounded-xl text-sm resize-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono mb-1" style={{ color: 'var(--text-muted)' }}>
                    About Bio (Full Paragraph)
                  </label>
                  <textarea
                    rows={3}
                    value={data.profile.aboutLong || ''}
                    onChange={(e) => updateProfile({ aboutLong: e.target.value })}
                    className="surface-input w-full px-3.5 py-2.5 rounded-xl text-sm resize-none"
                  />
                </div>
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
                      <span className="truncate">{role}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveRole(idx)}
                        aria-label={`Remove role ${role}`}
                        className="p-1 text-rose-400 hover:bg-rose-500/15 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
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
                {data.services.map((svc) => (
                  <div key={svc.id} className="glass-card rounded-2xl p-4 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">{svc.title}</p>
                      <p className="text-[11px] font-mono" style={{ color: 'var(--accent-soft)' }}>
                        {svc.tagline}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteService(svc)}
                      aria-label={`Delete ${svc.title}`}
                      className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/15 shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. SKILLS EDITOR */}
          {activeTab === 'skills' && (
            <div className="space-y-4">
              {data.skills.map((cat, catIdx) => (
                <div key={cat.title} className="glass-card rounded-2xl p-4 space-y-3">
                  <div>
                    <h3 className="text-sm font-bold">{cat.title}</h3>
                    <p className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                      {cat.subtitle}
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    {cat.skills.map((skill, skillIdx) => (
                      <div key={`${skill.name}-${skillIdx}`} className="flex items-center gap-3">
                        <span className="text-xs font-medium w-32 truncate">{skill.name}</span>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={skill.level}
                          onChange={(e) => handleSkillLevelChange(catIdx, skillIdx, e.target.value)}
                          className="flex-1 accent-violet-500"
                        />
                        <span className="text-xs font-mono font-bold w-9 text-right" style={{ color: 'var(--accent-soft)' }}>
                          {skill.level}%
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteSkill(catIdx, skillIdx)}
                          className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/15 cursor-pointer"
                          aria-label={`Delete ${skill.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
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
                {data.projects.map((p) => (
                  <div key={p.id} className="glass-card rounded-2xl p-4 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">{p.title}</p>
                      <p className="text-[11px] font-mono" style={{ color: 'var(--accent-soft)' }}>
                        {p.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(p)}
                      className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/15 shrink-0 cursor-pointer"
                      aria-label={`Delete ${p.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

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
                  <div key={`${edu.degree}-${idx}`} className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">{edu.degree}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {edu.institution} · {edu.period}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEducation(data.education.filter((_, i) => i !== idx));
                        onNotify?.('Education Removed', edu.degree);
                      }}
                      className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/15 shrink-0 cursor-pointer"
                      aria-label={`Delete ${edu.degree}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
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
