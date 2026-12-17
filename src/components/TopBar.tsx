import React, { useRef } from 'react';
import {
  Download,
  FileText,
  Palette,
  RotateCcw,
  Trash2,
  Upload,
  CheckCircle2,
  Eye,
  PenLine,
} from 'lucide-react';
import { ACCENT_PRESETS } from '../data/defaultCv';
import { CvSettings, TemplateId } from '../types/cv';

interface TopBarProps {
  settings: CvSettings;
  onUpdateSettings: (patch: Partial<CvSettings>) => void;
  onExportPdf: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onResetSample: () => void;
  onClearAll: () => void;
  mobileView: 'editor' | 'preview';
  onChangeMobileView: (view: 'editor' | 'preview') => void;
  lastSavedText: string;
}

const TEMPLATES: { id: TemplateId; label: string }[] = [
  { id: 'editorial', label: 'Editorial' },
  { id: 'modern', label: 'Modern' },
  { id: 'minimal', label: 'Minimal' },
];

export const TopBar: React.FC<TopBarProps> = ({
  settings,
  onUpdateSettings,
  onExportPdf,
  onExportJson,
  onImportJson,
  onResetSample,
  onClearAll,
  mobileView,
  onChangeMobileView,
  lastSavedText,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 lg:px-6">
        {/* Brand + Auto-save badge */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white shadow-sm">
            <FileText className="h-4.5 w-4.5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-cv-display text-base font-bold tracking-tight text-slate-900">
                FolioCV
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 border border-emerald-200/70">
                <CheckCircle2 className="h-3 w-3" />
                {lastSavedText}
              </span>
            </div>
            <p className="hidden sm:block text-[11px] text-slate-500">
              Live split-screen resume studio &amp; vector PDF export
            </p>
          </div>
        </div>

        {/* Center: Template Switcher & Quick Accent */}
        <div className="hidden xl:flex items-center gap-3">
          <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200/70">
            {TEMPLATES.map((tpl) => {
              const active = settings.template === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => onUpdateSettings({ template: tpl.id })}
                  className={`rounded-md px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tpl.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
            <Palette className="h-3.5 w-3.5 text-slate-400 mr-0.5" />
            {ACCENT_PRESETS.map((preset) => {
              const active = settings.accentColor.toLowerCase() === preset.hex.toLowerCase();
              return (
                <button
                  key={preset.hex}
                  type="button"
                  title={preset.name}
                  onClick={() => onUpdateSettings({ accentColor: preset.hex })}
                  className={`h-4 w-4 rounded-full transition-transform cursor-pointer ${
                    active ? 'ring-2 ring-offset-2 ring-slate-900 scale-110' : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: preset.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Right: Utility Actions + Primary Export PDF */}
        <div className="flex items-center gap-2">
          {/* Mobile Editor/Preview Switcher */}
          <div className="inline-flex lg:hidden rounded-lg bg-slate-100 p-0.5 border border-slate-200">
            <button
              type="button"
              onClick={() => onChangeMobileView('editor')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                mobileView === 'editor' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              <PenLine className="h-3.5 w-3.5" />
              Edit
            </button>
            <button
              type="button"
              onClick={() => onChangeMobileView('preview')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                mobileView === 'preview' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Preview
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onImportJson(file);
              e.target.value = '';
            }}
          />

          <div className="hidden md:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Import CV JSON"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
              Import
            </button>
            <button
              type="button"
              onClick={onExportJson}
              title="Export CV JSON backup"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
            >
              JSON
            </button>
            <button
              type="button"
              onClick={onResetSample}
              title="Load sample resume"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Sample
            </button>
            <button
              type="button"
              onClick={onClearAll}
              title="Clear all fields"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear
            </button>
          </div>

          <button
            type="button"
            onClick={onExportPdf}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-slate-800 active:scale-[0.99] transition-all cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Export PDF
          </button>
        </div>
      </div>
    </header>
  );
};
