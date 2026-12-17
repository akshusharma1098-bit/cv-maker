import { useEffect, useState } from 'react';
import { CvDocument } from './components/CvDocument';
import { EditorPanel } from './components/EditorPanel';
import { PreviewPanel } from './components/PreviewPanel';
import { TopBar } from './components/TopBar';
import { BLANK_CV, DEFAULT_CV } from './data/defaultCv';
import { CvData, CvSettings } from './types/cv';

const STORAGE_KEY = 'foliocv_resume_v1';

function loadInitialCv(): CvData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CV;
    const parsed = JSON.parse(raw) as Partial<CvData>;
    return {
      personal: { ...DEFAULT_CV.personal, ...parsed.personal },
      experience: Array.isArray(parsed.experience) ? parsed.experience : DEFAULT_CV.experience,
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_CV.projects,
      education: Array.isArray(parsed.education) ? parsed.education : DEFAULT_CV.education,
      skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_CV.skills,
      certifications: Array.isArray(parsed.certifications)
        ? parsed.certifications
        : DEFAULT_CV.certifications,
      settings: { ...DEFAULT_CV.settings, ...parsed.settings },
    };
  } catch {
    return DEFAULT_CV;
  }
}

export default function App() {
  const [cvData, setCvData] = useState<CvData>(loadInitialCv);
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');
  const [statusMessage, setStatusMessage] = useState<string>('Auto-saved');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cvData));
      setStatusMessage('Auto-saved');
    } catch {
      setStatusMessage('Save failed');
    }
  }, [cvData]);

  // Set page title dynamically for clean default PDF filename
  useEffect(() => {
    const name = cvData.personal.fullName.trim();
    document.title = name ? `${name} — CV` : 'FolioCV — Resume Builder';
  }, [cvData.personal.fullName]);

  const handleUpdateSettings = (patch: Partial<CvSettings>) => {
    setCvData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const handleExportPdf = () => {
    window.print();
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(cvData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = (cvData.personal.fullName || 'resume')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    link.href = url;
    link.download = `${safeName}-cv.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<CvData>;
      setCvData({
        personal: { ...BLANK_CV.personal, ...parsed.personal },
        experience: Array.isArray(parsed.experience) ? parsed.experience : [],
        projects: Array.isArray(parsed.projects) ? parsed.projects : [],
        education: Array.isArray(parsed.education) ? parsed.education : [],
        skills: Array.isArray(parsed.skills) ? parsed.skills : [],
        certifications: Array.isArray(parsed.certifications) ? parsed.certifications : [],
        settings: { ...DEFAULT_CV.settings, ...parsed.settings },
      });
      setStatusMessage('Imported JSON');
    } catch {
      alert('Could not parse JSON file. Please select a valid FolioCV export.');
    }
  };

  const handleResetSample = () => {
    setCvData(DEFAULT_CV);
    setStatusMessage('Sample loaded');
  };

  const handleClearAll = () => {
    setCvData(BLANK_CV);
    setStatusMessage('Cleared');
  };

  const pageCssSize = cvData.settings.pageSize === 'A4' ? 'A4 portrait' : 'letter portrait';

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-50">
      {/* Dynamic @page rule matching selected paper size */}
      <style>{`@page { size: ${pageCssSize}; margin: 0; }`}</style>

      <TopBar
        settings={cvData.settings}
        onUpdateSettings={handleUpdateSettings}
        onExportPdf={handleExportPdf}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onResetSample={handleResetSample}
        onClearAll={handleClearAll}
        mobileView={mobileView}
        onChangeMobileView={setMobileView}
        lastSavedText={statusMessage}
      />

      {/* Split-screen workspace */}
      <main className="no-print flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-[minmax(420px,46%)_1fr]">
        <section
          className={`h-full overflow-hidden ${
            mobileView === 'editor' ? 'block' : 'hidden lg:block'
          }`}
        >
          <EditorPanel data={cvData} onChange={setCvData} />
        </section>

        <section
          className={`h-full overflow-hidden ${
            mobileView === 'preview' ? 'block' : 'hidden lg:block'
          }`}
        >
          <PreviewPanel data={cvData} onExportPdf={handleExportPdf} />
        </section>
      </main>

      {/* Dedicated unscaled print sheet for crisp PDF export */}
      <div className="print-only-root">
        <CvDocument data={cvData} isPrint />
      </div>
    </div>
  );
}
