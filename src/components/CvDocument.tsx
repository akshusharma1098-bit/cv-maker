import React from 'react';
import { Globe, Link2, Code2, Mail, MapPin, Phone } from 'lucide-react';
import { CvData, SectionKey } from '../types/cv';

interface CvDocumentProps {
  data: CvData;
  isPrint?: boolean;
}

function cleanUrl(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
}

function hexToRgba(hex: string, alpha: number): string {
  const normalized = hex.replace('#', '');
  if (normalized.length !== 6) return `rgba(15, 23, 42, ${alpha})`;
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export const CvDocument: React.FC<CvDocumentProps> = ({ data }) => {
  const { personal, experience, projects, education, skills, certifications, settings } = data;
  const { template, accentColor, fontStyle, pageSize, density, sectionOrder, hiddenSections } =
    settings;

  const isCompact = density === 'compact';
  const fontClass = fontStyle === 'serif' ? 'font-cv-serif' : 'font-cv-sans';
  const visibleSections = sectionOrder.filter((s) => !hiddenSections.includes(s));

  const contactItems = [
    { icon: Mail, value: personal.email },
    { icon: Phone, value: personal.phone },
    { icon: MapPin, value: personal.location },
    { icon: Globe, value: cleanUrl(personal.website) },
    { icon: Link2, value: cleanUrl(personal.linkedin) },
    { icon: Code2, value: cleanUrl(personal.github) },
  ].filter((item) => item.value.trim().length > 0);

  const hasContent = (key: SectionKey): boolean => {
    switch (key) {
      case 'summary':
        return personal.summary.trim().length > 0;
      case 'experience':
        return experience.length > 0;
      case 'projects':
        return projects.length > 0;
      case 'education':
        return education.length > 0;
      case 'skills':
        return skills.length > 0;
      case 'certifications':
        return certifications.length > 0;
    }
  };

  const sectionTitleMap: Record<SectionKey, string> = {
    summary: 'Profile',
    experience: 'Experience',
    projects: 'Projects',
    education: 'Education',
    skills: 'Skills',
    certifications: 'Certifications',
  };

  const pageDimensions =
    pageSize === 'A4'
      ? { width: '210mm', minHeight: '297mm' }
      : { width: '215.9mm', minHeight: '279.4mm' };

  const paddingClass = isCompact ? 'px-[14mm] py-[12mm]' : 'px-[17mm] py-[15mm]';
  const bodyTextSize = isCompact ? 'text-[9.5pt] leading-[1.42]' : 'text-[10pt] leading-[1.48]';
  const sectionGap = isCompact ? 'space-y-3.5' : 'space-y-4.5';

  const renderBullets = (highlights: string[]) => {
    const clean = highlights.filter((h) => h.trim().length > 0);
    if (clean.length === 0) return null;
    return (
      <ul className={`mt-1.5 list-disc pl-4 space-y-1 text-slate-700 ${bodyTextSize}`}>
        {clean.map((bullet, idx) => (
          <li key={idx} className="pl-0.5">
            {bullet}
          </li>
        ))}
      </ul>
    );
  };

  const renderSectionBody = (key: SectionKey, compactSidebar = false) => {
    switch (key) {
      case 'summary':
        return <p className={`text-slate-700 ${bodyTextSize}`}>{personal.summary}</p>;

      case 'experience':
        return (
          <div className={isCompact ? 'space-y-2.5' : 'space-y-3.5'}>
            {experience.map((exp) => (
              <div key={exp.id} className="cv-avoid-break">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <div>
                    <span className="font-semibold text-slate-900 text-[10.5pt]">
                      {exp.role || 'Role Title'}
                    </span>
                    {exp.company && (
                      <span className="text-slate-700 text-[10pt]">
                        {' '}
                        <span className="text-slate-400">·</span> {exp.company}
                      </span>
                    )}
                  </div>
                  <div className="text-[9pt] text-slate-500 font-medium shrink-0">
                    {[exp.startDate, exp.current ? 'Present' : exp.endDate]
                      .filter(Boolean)
                      .join(' – ')}
                    {exp.location ? ` · ${exp.location}` : ''}
                  </div>
                </div>
                {renderBullets(exp.highlights)}
              </div>
            ))}
          </div>
        );

      case 'projects':
        return (
          <div className={isCompact ? 'space-y-2' : 'space-y-3'}>
            {projects.map((proj) => (
              <div key={proj.id} className="cv-avoid-break">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <div>
                    <span className="font-semibold text-slate-900 text-[10.2pt]">
                      {proj.name || 'Project Name'}
                    </span>
                    {proj.role && (
                      <span className="text-slate-600 text-[9.5pt]"> — {proj.role}</span>
                    )}
                  </div>
                  {proj.url && (
                    <span className="text-[8.8pt] font-cv-mono text-slate-500">
                      {cleanUrl(proj.url)}
                    </span>
                  )}
                </div>
                {renderBullets(proj.highlights)}
              </div>
            ))}
          </div>
        );

      case 'education':
        return (
          <div className={isCompact ? 'space-y-2' : 'space-y-2.5'}>
            {education.map((edu) => (
              <div key={edu.id} className="cv-avoid-break">
                <div
                  className={
                    compactSidebar
                      ? 'space-y-0.5'
                      : 'flex flex-wrap items-baseline justify-between gap-x-3'
                  }
                >
                  <div>
                    <div className="font-semibold text-slate-900 text-[10pt]">
                      {edu.degree || 'Degree'}
                    </div>
                    <div className="text-slate-700 text-[9.5pt]">
                      {edu.school}
                      {edu.location && !compactSidebar ? ` · ${edu.location}` : ''}
                    </div>
                  </div>
                  <div className="text-[8.8pt] text-slate-500 font-medium shrink-0">
                    {[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}
                  </div>
                </div>
                {edu.details && (
                  <p className="text-[9pt] text-slate-600 mt-0.5">{edu.details}</p>
                )}
              </div>
            ))}
          </div>
        );

      case 'skills':
        if (compactSidebar) {
          return (
            <div className="space-y-2.5">
              {skills.map((group) => (
                <div key={group.id} className="cv-avoid-break">
                  {group.category && (
                    <div className="text-[8.8pt] font-semibold text-slate-800 mb-1">
                      {group.category}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-1">
                    {group.items.map((item, idx) => (
                      <span
                        key={idx}
                        className="inline-block rounded px-1.5 py-0.5 text-[8.3pt] font-medium text-slate-800"
                        style={{
                          backgroundColor: hexToRgba(accentColor, 0.1),
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );
        }
        return (
          <div className="space-y-1.5">
            {skills.map((group) => (
              <div key={group.id} className={`flex flex-wrap gap-x-1.5 ${bodyTextSize}`}>
                {group.category && (
                  <span className="font-semibold text-slate-900">{group.category}:</span>
                )}
                <span className="text-slate-700">{group.items.join(' • ')}</span>
              </div>
            ))}
          </div>
        );

      case 'certifications':
        return (
          <div className="space-y-1.5">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className={
                  compactSidebar
                    ? 'text-[9pt]'
                    : 'flex flex-wrap items-baseline justify-between gap-x-2 text-[9.5pt]'
                }
              >
                <div>
                  <span className="font-semibold text-slate-900">{cert.name}</span>
                  {cert.issuer && <span className="text-slate-600"> — {cert.issuer}</span>}
                </div>
                {cert.year && <span className="text-[8.8pt] text-slate-500">{cert.year}</span>}
              </div>
            ))}
          </div>
        );
    }
  };

  // TEMPLATE 2: MODERN (Two-Column Split with Tinted Sidebar)
  if (template === 'modern') {
    const sidebarKeys: SectionKey[] = ['skills', 'education', 'certifications'];
    const mainKeys = visibleSections.filter((k) => !sidebarKeys.includes(k) && hasContent(k));
    const activeSidebarKeys = visibleSections.filter(
      (k) => sidebarKeys.includes(k) && hasContent(k)
    );

    return (
      <article
        className={`cv-paper-sheet bg-white text-slate-900 shadow-xl mx-auto overflow-hidden ${fontClass}`}
        style={pageDimensions}
      >
        {/* Top Accent Strip */}
        <div className="h-2 w-full" style={{ backgroundColor: accentColor }} />

        <div
          className="grid grid-cols-[32%_68%]"
          style={{ minHeight: `calc(${pageDimensions.minHeight} - 8px)` }}
        >
          {/* Left Sidebar */}
          <aside
            className={`${isCompact ? 'px-5 py-6' : 'px-6 py-7'} border-r border-slate-100`}
            style={{ backgroundColor: hexToRgba(accentColor, 0.045) }}
          >
            <div className="mb-5">
              <h1 className="font-cv-display text-[17pt] font-bold leading-tight tracking-tight text-slate-950">
                {personal.fullName || 'Your Name'}
              </h1>
              {personal.jobTitle && (
                <p
                  className="mt-1 text-[10pt] font-semibold tracking-tight"
                  style={{ color: accentColor }}
                >
                  {personal.jobTitle}
                </p>
              )}
            </div>

            {contactItems.length > 0 && (
              <div className="mb-6 space-y-1.5 border-t border-slate-200/80 pt-4">
                <h2
                  className="text-[8pt] font-bold uppercase tracking-[0.14em] mb-2"
                  style={{ color: accentColor }}
                >
                  Contact
                </h2>
                {contactItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-[8.7pt] text-slate-700 break-all"
                    >
                      <Icon className="w-3.5 h-3.5 mt-0.5 shrink-0 text-slate-400" />
                      <span>{item.value}</span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="space-y-5">
              {activeSidebarKeys.map((key) => (
                <section key={key} className="border-t border-slate-200/80 pt-4">
                  <h2
                    className="text-[8pt] font-bold uppercase tracking-[0.14em] mb-2.5"
                    style={{ color: accentColor }}
                  >
                    {sectionTitleMap[key]}
                  </h2>
                  {renderSectionBody(key, true)}
                </section>
              ))}
            </div>
          </aside>

          {/* Right Main Column */}
          <main className={`${isCompact ? 'px-6 py-6' : 'px-8 py-7'} ${sectionGap}`}>
            {mainKeys.map((key) => (
              <section key={key}>
                <div className="flex items-center gap-2.5 mb-2">
                  <h2
                    className="text-[9pt] font-bold uppercase tracking-[0.14em]"
                    style={{ color: accentColor }}
                  >
                    {sectionTitleMap[key]}
                  </h2>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>
                {renderSectionBody(key, false)}
              </section>
            ))}
          </main>
        </div>
      </article>
    );
  }

  // TEMPLATE 3: MINIMAL (Swiss Left-Gutter Layout)
  if (template === 'minimal') {
    const activeKeys = visibleSections.filter(hasContent);

    return (
      <article
        className={`cv-paper-sheet bg-white text-slate-900 shadow-xl mx-auto ${paddingClass} ${fontClass}`}
        style={pageDimensions}
      >
        <header className="pb-4 mb-5 border-b border-slate-200">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-cv-display text-[21pt] font-bold tracking-tight text-slate-950">
              {personal.fullName || 'Your Name'}
            </h1>
            {personal.jobTitle && (
              <p className="text-[10.5pt] font-medium" style={{ color: accentColor }}>
                {personal.jobTitle}
              </p>
            )}
          </div>

          {contactItems.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[8.8pt] text-slate-600">
              {contactItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <span key={idx} className="inline-flex items-center gap-1.5">
                    <Icon className="w-3 h-3 text-slate-400" />
                    <span>{item.value}</span>
                  </span>
                );
              })}
            </div>
          )}
        </header>

        <div className={isCompact ? 'space-y-4' : 'space-y-5'}>
          {activeKeys.map((key) => (
            <section
              key={key}
              className="grid grid-cols-[120px_1fr] gap-4 pt-1 items-start"
            >
              <h2
                className="text-[8.2pt] font-bold uppercase tracking-[0.13em] pt-0.5"
                style={{ color: accentColor }}
              >
                {sectionTitleMap[key]}
              </h2>
              <div>{renderSectionBody(key, false)}</div>
            </section>
          ))}
        </div>
      </article>
    );
  }

  // TEMPLATE 1: EDITORIAL (Default Classic Executive Single-Column)
  const activeKeys = visibleSections.filter(hasContent);

  return (
    <article
      className={`cv-paper-sheet bg-white text-slate-900 shadow-xl mx-auto ${paddingClass} ${fontClass}`}
      style={pageDimensions}
    >
      <header className="pb-3.5 mb-4 border-b-2" style={{ borderColor: accentColor }}>
        <h1 className="font-cv-display text-[22pt] font-extrabold tracking-tight text-slate-950 leading-none">
          {personal.fullName || 'Your Name'}
        </h1>
        {personal.jobTitle && (
          <p className="mt-1.5 text-[11pt] font-semibold" style={{ color: accentColor }}>
            {personal.jobTitle}
          </p>
        )}

        {contactItems.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[8.8pt] text-slate-600">
            {contactItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <span key={idx} className="inline-flex items-center gap-1.5">
                  <Icon className="w-3 h-3 text-slate-400" />
                  <span>{item.value}</span>
                </span>
              );
            })}
          </div>
        )}
      </header>

      <div className={sectionGap}>
        {activeKeys.map((key) => (
          <section key={key}>
            <h2
              className="text-[9pt] font-bold uppercase tracking-[0.14em] pb-1 mb-2 border-b border-slate-200"
              style={{ color: accentColor }}
            >
              {sectionTitleMap[key]}
            </h2>
            {renderSectionBody(key, false)}
          </section>
        ))}
      </div>
    </article>
  );
};
