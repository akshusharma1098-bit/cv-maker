import React, { useEffect, useRef, useState } from 'react';
import { ZoomIn, ZoomOut, Maximize2, Printer } from 'lucide-react';
import { CvData } from '../types/cv';
import { CvDocument } from './CvDocument';

interface PreviewPanelProps {
  data: CvData;
  onExportPdf: () => void;
}

export const PreviewPanel: React.FC<PreviewPanelProps> = ({ data, onExportPdf }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sheetMeasureRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<number>(0.78);
  const [autoFit, setAutoFit] = useState<boolean>(true);
  const [scaledHeight, setScaledHeight] = useState<number>(900);

  const pageWidthPx = data.settings.pageSize === 'A4' ? 794 : 816;
  const singlePageHeightPx = data.settings.pageSize === 'A4' ? 1123 : 1056;

  useEffect(() => {
    if (!autoFit) return;
    const updateFit = () => {
      if (!containerRef.current) return;
      const available = containerRef.current.clientWidth - 48;
      const fit = Math.min(1, Math.max(0.45, available / pageWidthPx));
      setZoom(Number(fit.toFixed(2)));
    };
    updateFit();
    const observer = new ResizeObserver(updateFit);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [autoFit, pageWidthPx]);

  useEffect(() => {
    if (!sheetMeasureRef.current) return;
    const updateHeight = () => {
      if (!sheetMeasureRef.current) return;
      setScaledHeight(sheetMeasureRef.current.offsetHeight * zoom);
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(sheetMeasureRef.current);
    return () => observer.disconnect();
  }, [zoom, data]);

  const handleZoomStep = (delta: number) => {
    setAutoFit(false);
    setZoom((prev) => Math.min(1.25, Math.max(0.45, Number((prev + delta).toFixed(2)))));
  };

  return (
    <div className="no-print flex h-full flex-col preview-desk-bg">
      {/* Preview Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-white/80 px-4 py-2 backdrop-blur">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
            {data.settings.pageSize === 'A4' ? 'A4 · 210 × 297 mm' : 'US Letter · 8.5 × 11 in'}
          </span>
          <span className="hidden sm:inline text-slate-400">•</span>
          <span className="hidden sm:inline text-slate-500 capitalize">
            {data.settings.template} template
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleZoomStep(-0.1)}
            title="Zoom out"
            className="rounded-md p-1.5 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[46px] text-center font-cv-mono text-xs font-medium text-slate-700">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => handleZoomStep(0.1)}
            title="Zoom in"
            className="rounded-md p-1.5 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setAutoFit(true)}
            title="Fit width"
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
              autoFit
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Maximize2 className="h-3 w-3" />
            Fit
          </button>
          <button
            type="button"
            onClick={onExportPdf}
            className="ml-1 hidden sm:inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / PDF
          </button>
        </div>
      </div>

      {/* Scrollable Canvas */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto overflow-x-auto px-6 py-6 thin-scrollbar"
      >
        <div
          className="relative mx-auto transition-all duration-150"
          style={{
            width: `${pageWidthPx * zoom}px`,
            height: `${scaledHeight}px`,
          }}
        >
          <div
            ref={sheetMeasureRef}
            style={{
              width: `${pageWidthPx}px`,
              transform: `scale(${zoom})`,
              transformOrigin: 'top left',
            }}
          >
            <div className="relative">
              <CvDocument data={data} />
              {/* Subtle Page 1 Bottom Guide Line if CV overflows page 1 */}
              {scaledHeight / zoom > singlePageHeightPx + 12 && (
                <div
                  className="pointer-events-none absolute left-0 right-0 flex items-center justify-end border-t border-dashed border-amber-500/80 pr-3"
                  style={{ top: `${singlePageHeightPx}px` }}
                >
                  <span className="rounded-b bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 shadow-xs">
                    Page 1 Break
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
