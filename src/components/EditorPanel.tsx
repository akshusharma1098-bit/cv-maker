import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  Briefcase,
  Eye,
  EyeOff,
  FolderGit2,
  GraduationCap,
  LayoutTemplate,
  Plus,
  Sparkles,
  Trash2,
  User,
  Wrench,
} from 'lucide-react';
import { ACCENT_PRESETS, SECTION_LABELS } from '../data/defaultCv';
import {
  CertificationItem,
  CvData,
  CvSettings,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SectionKey,
  SkillGroup,
} from '../types/cv';

interface EditorPanelProps {
  data: CvData;
  onChange: (updater: (prev: CvData) => CvData) => void;
}

type EditorTab = 'personal' | 'experience' | 'projects' | 'education' | 'skills' | 'layout';

const TABS: { id: EditorTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'personal', label: 'Personal', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills & Certs', icon: Wrench },
  { id: 'layout', label: 'Design', icon: LayoutTemplate },
];

const inputClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition-shadow';
const labelClass = 'block text-xs font-semibold text-slate-700 mb-1';

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function moveItem<T>(list: T[], index: number, direction: -1 | 1): T[] {
  const next = [...list];
  const target = index + direction;
  if (target < 0 || target >= next.length) return list;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({ data, onChange }) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('personal');

  const updatePersonal = (field: keyof CvData['personal'], value: string) => {
    onChange((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  };

  const updateSettings = (patch: Partial<CvSettings>) => {
    onChange((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const addExperience = () => {
    const newItem: ExperienceItem = {
      id: makeId('exp'),
      role: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      highlights: [''],
    };
    onChange((prev) => ({ ...prev, experience: [newItem, ...prev.experience] }));
  };

  const updateExperience = (id: string, patch: Partial<ExperienceItem>) => {
    onChange((prev) => ({
      ...prev,
      experience: prev.experience.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const addProject = () => {
    const newItem: ProjectItem = {
      id: makeId('proj'),
      name: '',
      role: '',
      url: '',
      highlights: [''],
    };
    onChange((prev) => ({ ...prev, projects: [...prev.projects, newItem] }));
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    onChange((prev) => ({
      ...prev,
      projects: prev.projects.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const addEducation = () => {
    const newItem: EducationItem = {
      id: makeId('edu'),
      degree: '',
      school: '',
      location: '',
      startDate: '',
      endDate: '',
      details: '',
    };
    onChange((prev) => ({ ...prev, education: [...prev.education, newItem] }));
  };

  const updateEducation = (id: string, patch: Partial<EducationItem>) => {
    onChange((prev) => ({
      ...prev,
      education: prev.education.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const addSkillGroup = () => {
    const newGroup: SkillGroup = {
      id: makeId('sk'),
      category: '',
      items: [],
    };
    onChange((prev) => ({ ...prev, skills: [...prev.skills, newGroup] }));
  };

  const updateSkillGroup = (id: string, patch: Partial<SkillGroup>) => {
    onChange((prev) => ({
      ...prev,
      skills: prev.skills.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const addCertification = () => {
    const newCert: CertificationItem = {
      id: makeId('cert'),
      name: '',
      issuer: '',
      year: '',
    };
    onChange((prev) => ({ ...prev, certifications: [...prev.certifications, newCert] }));
  };

  const updateCertification = (id: string, patch: Partial<CertificationItem>) => {
    onChange((prev) => ({
      ...prev,
      certifications: prev.certifications.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  };

  const toggleSectionVisibility = (key: SectionKey) => {
    const isHidden = data.settings.hiddenSections.includes(key);
    updateSettings({
      hiddenSections: isHidden
        ? data.settings.hiddenSections.filter((s) => s !== key)
        : [...data.settings.hiddenSections, key],
    });
  };

  return (
    <div className="no-print flex h-full flex-col border-r border-slate-200 bg-white">
      {/* Section Tabs */}
      <nav className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-slate-50/70 px-3 py-2 thin-scrollbar">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Active Tab Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 thin-scrollbar space-y-6">
        {activeTab === 'personal' && (
          <div className="space-y-5">
            <div>
              <h2 className="font-cv-display text-base font-bold text-slate-900">
                Personal Details
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Header information displayed at the top of your resume.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className={labelClass}>Full Name</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Elena Vance"
                  value={data.personal.fullName}
                  onChange={(e) => updatePersonal('fullName', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Headline / Role</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Senior Product Engineer"
                  value={data.personal.jobTitle}
                  onChange={(e) => updatePersonal('jobTitle', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input
                  type="email"
                  className={inputClass}
                  placeholder="you@example.com"
                  value={data.personal.email}
                  onChange={(e) => updatePersonal('email', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Phone</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="+1 (415) 555-0192"
                  value={data.personal.phone}
                  onChange={(e) => updatePersonal('phone', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Location</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="San Francisco, CA"
                  value={data.personal.location}
                  onChange={(e) => updatePersonal('location', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Portfolio / Website</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="elenavance.dev"
                  value={data.personal.website}
                  onChange={(e) => updatePersonal('website', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>LinkedIn</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="linkedin.com/in/elenavance"
                  value={data.personal.linkedin}
                  onChange={(e) => updatePersonal('linkedin', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>GitHub</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="github.com/elenavance"
                  value={data.personal.github}
                  onChange={(e) => updatePersonal('github', e.target.value)}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-700">
                  Professional Summary
                </label>
                <span className="text-[11px] text-slate-400">
                  {data.personal.summary.length} chars
                </span>
              </div>
              <textarea
                rows={4}
                className={inputClass}
                placeholder="Write a concise 2–3 sentence summary highlighting your experience, core strengths, and impact..."
                value={data.personal.summary}
                onChange={(e) => updatePersonal('summary', e.target.value)}
              />
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-cv-display text-base font-bold text-slate-900">
                  Work Experience
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Lead with impact metrics and strong action verbs.
                </p>
              </div>
              <button
                type="button"
                onClick={addExperience}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Role
              </button>
            </div>

            {data.experience.length === 0 && (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center">
                <p className="text-sm text-slate-600">No work experience added yet.</p>
                <button
                  type="button"
                  onClick={addExperience}
                  className="mt-2 text-xs font-semibold text-slate-900 underline cursor-pointer"
                >
                  Add your first role
                </button>
              </div>
            )}

            <div className="space-y-4">
              {data.experience.map((exp, idx) => (
                <div
                  key={exp.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Role #{idx + 1}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          onChange((prev) => ({
                            ...prev,
                            experience: moveItem(prev.experience, idx, -1),
                          }))
                        }
                        className="rounded p-1 text-slate-500 hover:bg-slate-200/70 disabled:opacity-30 cursor-pointer"
                        title="Move up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === data.experience.length - 1}
                        onClick={() =>
                          onChange((prev) => ({
                            ...prev,
                            experience: moveItem(prev.experience, idx, 1),
                          }))
                        }
                        className="rounded p-1 text-slate-500 hover:bg-slate-200/70 disabled:opacity-30 cursor-pointer"
                        title="Move down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onChange((prev) => ({
                            ...prev,
                            experience: prev.experience.filter((item) => item.id !== exp.id),
                          }))
                        }
                        className="rounded p-1 text-rose-500 hover:bg-rose-50 cursor-pointer"
                        title="Delete role"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Job Title</label>
                      <input
                        type="text"
                        className={inputClass}
                        placeholder="Senior Frontend Engineer"
                        value={exp.role}
                        onChange={(e) => updateExperience(exp.id, { role: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Company</label>
                      <input
                        type="text"
                        className={inputClass}
                        placeholder="Acme Corp"
                        value={exp.company}
                        onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Location</label>
                      <input
                        type="text"
                        className={inputClass}
                        placeholder="Remote / New York, NY"
                        value={exp.location}
                        onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className={labelClass}>Start Date</label>
                        <input
                          type="text"
                          className={inputClass}
                          placeholder="Mar 2023"
                          value={exp.startDate}
                          onChange={(e) =>
                            updateExperience(exp.id, { startDate: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelClass}>End Date</label>
                        <input
                          type="text"
                          disabled={exp.current}
                          className={`${inputClass} disabled:bg-slate-100 disabled:text-slate-400`}
                          placeholder={exp.current ? 'Present' : 'Feb 2025'}
                          value={exp.current ? 'Present' : exp.endDate}
                          onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exp.current}
                      onChange={(e) =>
                        updateExperience(exp.id, {
                          current: e.target.checked,
                          endDate: e.target.checked ? 'Present' : '',
                        })
                      }
                      className="rounded border-slate-300 text-slate-900 focus:ring-slate-900"
                    />
                    I currently work here
                  </label>

                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-slate-700">
                        Key Achievements (Bullet Points)
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          updateExperience(exp.id, { highlights: [...exp.highlights, ''] })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer"
                      >
                        <Plus className="h-3 w-3" /> Add Bullet
                      </button>
                    </div>
                    {exp.highlights.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2">
                        <textarea
                          rows={2}
                          className={`${inputClass} text-xs`}
                          placeholder="Quantify an achievement, e.g., Reduced page load time by 42%..."
                          value={bullet}
                          onChange={(e) => {
                            const next = [...exp.highlights];
                            next[bIdx] = e.target.value;
                            updateExperience(exp.id, { highlights: next });
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = exp.highlights.filter((_, i) => i !== bIdx);
                            updateExperience(exp.id, { highlights: next });
                          }}
                          className="mt-1.5 rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                          title="Remove bullet"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-cv-display text-base font-bold text-slate-900">
                  Selected Projects
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Showcase open-source tools, case studies, or side projects.
                </p>
              </div>
              <button
                type="button"
                onClick={addProject}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Project
              </button>
            </div>

            {data.projects.length === 0 && (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center">
                <p className="text-sm text-slate-600">No projects added yet.</p>
              </div>
            )}

            <div className="space-y-4">
              {data.projects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Project #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          projects: prev.projects.filter((p) => p.id !== proj.id),
                        }))
                      }
                      className="rounded p-1 text-rose-500 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Project Name</label>
                      <input
                        type="text"
                        className={inputClass}
                        value={proj.name}
                        onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Role / Tech Tag</label>
                      <input
                        type="text"
                        className={inputClass}
                        value={proj.role}
                        onChange={(e) => updateProject(proj.id, { role: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Link / Repo URL</label>
                    <input
                      type="text"
                      className={inputClass}
                      value={proj.url}
                      onChange={(e) => updateProject(proj.id, { url: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-slate-700">Highlights</label>
                      <button
                        type="button"
                        onClick={() =>
                          updateProject(proj.id, { highlights: [...proj.highlights, ''] })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer"
                      >
                        <Plus className="h-3 w-3" /> Add Bullet
                      </button>
                    </div>
                    {proj.highlights.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2">
                        <textarea
                          rows={2}
                          className={`${inputClass} text-xs`}
                          value={bullet}
                          onChange={(e) => {
                            const next = [...proj.highlights];
                            next[bIdx] = e.target.value;
                            updateProject(proj.id, { highlights: next });
                          }}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateProject(proj.id, {
                              highlights: proj.highlights.filter((_, i) => i !== bIdx),
                            })
                          }
                          className="mt-1.5 rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'education' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-cv-display text-base font-bold text-slate-900">Education</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Degrees, bootcamps, or academic honors.
                </p>
              </div>
              <button
                type="button"
                onClick={addEducation}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Education
              </button>
            </div>

            {data.education.map((edu, idx) => (
              <div
                key={edu.id}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Education #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        education: prev.education.filter((e) => e.id !== edu.id),
                      }))
                    }
                    className="rounded p-1 text-rose-500 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Degree / Program</label>
                    <input
                      type="text"
                      className={inputClass}
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>School / University</label>
                    <input
                      type="text"
                      className={inputClass}
                      value={edu.school}
                      onChange={(e) => updateEducation(edu.id, { school: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Location</label>
                    <input
                      type="text"
                      className={inputClass}
                      value={edu.location}
                      onChange={(e) => updateEducation(edu.id, { location: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className={labelClass}>Start Year</label>
                      <input
                        type="text"
                        className={inputClass}
                        value={edu.startDate}
                        onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>End Year</label>
                      <input
                        type="text"
                        className={inputClass}
                        value={edu.endDate}
                        onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Honors / Coursework (Optional)</label>
                  <input
                    type="text"
                    className={inputClass}
                    value={edu.details}
                    onChange={(e) => updateEducation(edu.id, { details: e.target.value })}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="space-y-6">
            {/* Skill Groups */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-cv-display text-base font-bold text-slate-900">
                    Skills &amp; Technologies
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Separate skills with commas for clean ATS parsing.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addSkillGroup}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Group
                </button>
              </div>

              {data.skills.map((group) => (
                <div
                  key={group.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 space-y-2.5"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Category (e.g., Languages & Core)"
                      value={group.category}
                      onChange={(e) => updateSkillGroup(group.id, { category: e.target.value })}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          skills: prev.skills.filter((s) => s.id !== group.id),
                        }))
                      }
                      className="rounded p-2 text-rose-500 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="TypeScript, React, Next.js, Tailwind CSS"
                    value={group.items.join(', ')}
                    onChange={(e) =>
                      updateSkillGroup(group.id, {
                        items: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="space-y-3 border-t border-slate-200 pt-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-slate-500" />
                  <h3 className="font-cv-display text-sm font-bold text-slate-900">
                    Certifications &amp; Awards
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={addCertification}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Cert
                </button>
              </div>

              {data.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_80px_auto] gap-2 items-center rounded-xl border border-slate-200 bg-slate-50/50 p-3"
                >
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="Certification Name"
                    value={cert.name}
                    onChange={(e) => updateCertification(cert.id, { name: e.target.value })}
                  />
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="Issuer"
                    value={cert.issuer}
                    onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })}
                  />
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="Year"
                    value={cert.year}
                    onChange={(e) => updateCertification(cert.id, { year: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        certifications: prev.certifications.filter((c) => c.id !== cert.id),
                      }))
                    }
                    className="rounded p-2 text-rose-500 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'layout' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-cv-display text-base font-bold text-slate-900">
                Template &amp; Typography
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Customize visual hierarchy, spacing, and section order.
              </p>
            </div>

            {/* Template Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(
                [
                  { id: 'editorial', title: 'Editorial', desc: 'Classic single-column executive' },
                  { id: 'modern', title: 'Modern', desc: 'Two-column tinted sidebar' },
                  { id: 'minimal', title: 'Minimal', desc: 'Swiss left-gutter layout' },
                ] as const
              ).map((tpl) => {
                const active = data.settings.template === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => updateSettings({ template: tpl.id })}
                    className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="text-xs font-bold">{tpl.title}</div>
                    <div
                      className={`text-[11px] mt-0.5 ${
                        active ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {tpl.desc}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Accent Color */}
            <div>
              <label className={labelClass}>Accent Color</label>
              <div className="flex flex-wrap items-center gap-2.5">
                {ACCENT_PRESETS.map((preset) => {
                  const active =
                    data.settings.accentColor.toLowerCase() === preset.hex.toLowerCase();
                  return (
                    <button
                      key={preset.hex}
                      type="button"
                      onClick={() => updateSettings({ accentColor: preset.hex })}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium cursor-pointer ${
                        active
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-white/40"
                        style={{ backgroundColor: preset.hex }}
                      />
                      {preset.name}
                    </button>
                  );
                })}
                <label className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 cursor-pointer">
                  <Sparkles className="h-3 w-3 text-slate-400" />
                  Custom
                  <input
                    type="color"
                    value={data.settings.accentColor}
                    onChange={(e) => updateSettings({ accentColor: e.target.value })}
                    className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
                  />
                </label>
              </div>
            </div>

            {/* Controls Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className={labelClass}>Font Family</label>
                <div className="grid grid-cols-2 rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                  {(['sans', 'serif'] as const).map((fs) => (
                    <button
                      key={fs}
                      type="button"
                      onClick={() => updateSettings({ fontStyle: fs })}
                      className={`rounded-md py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                        data.settings.fontStyle === fs
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600'
                      }`}
                    >
                      {fs}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={labelClass}>Spacing Density</label>
                <div className="grid grid-cols-2 rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                  {(['comfortable', 'compact'] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => updateSettings({ density: d })}
                      className={`rounded-md py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                        data.settings.density === d
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={labelClass}>Paper Size</label>
                <div className="grid grid-cols-2 rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                  {(['A4', 'LETTER'] as const).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => updateSettings({ pageSize: size })}
                      className={`rounded-md py-1.5 text-xs font-semibold cursor-pointer ${
                        data.settings.pageSize === size
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600'
                      }`}
                    >
                      {size === 'A4' ? 'A4' : 'Letter'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Section Ordering & Visibility */}
            <div>
              <label className={labelClass}>Section Order &amp; Visibility</label>
              <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                {data.settings.sectionOrder.map((key, idx) => {
                  const hidden = data.settings.hiddenSections.includes(key);
                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between px-3.5 py-2.5 text-xs"
                    >
                      <span
                        className={`font-medium ${
                          hidden ? 'text-slate-400 line-through' : 'text-slate-800'
                        }`}
                      >
                        {SECTION_LABELS[key]}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => toggleSectionVisibility(key)}
                          title={hidden ? 'Show section' : 'Hide section'}
                          className="rounded p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
                        >
                          {hidden ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        </button>
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() =>
                            updateSettings({
                              sectionOrder: moveItem(data.settings.sectionOrder, idx, -1),
                            })
                          }
                          className="rounded p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === data.settings.sectionOrder.length - 1}
                          onClick={() =>
                            updateSettings({
                              sectionOrder: moveItem(data.settings.sectionOrder, idx, 1),
                            })
                          }
                          className="rounded p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
