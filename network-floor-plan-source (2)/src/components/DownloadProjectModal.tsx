import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../data/translations';

interface DownloadProjectModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
}

export default function DownloadProjectModal({
  lang,
  isOpen,
  onClose,
}: DownloadProjectModalProps) {
  const [downloading, setDownloading] = useState<'source' | 'dist' | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const t = TRANSLATIONS[lang].exportModal;

  const handleDownload = async (kind: 'source' | 'dist', filename: string) => {
    setError(null);
    setDownloading(kind);
    try {
      const url = `./exports/${filename}`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(objectUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Download failed');
    } finally {
      setDownloading(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div>
            <h2 id="export-modal-title" className="text-base sm:text-lg font-bold text-slate-900">
              {t.title}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-semibold cursor-pointer"
          >
            {t.close}
          </button>
        </div>

        {/* Two Download Options */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Option A: Source Code */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-300 transition">
            <div>
              <span className="inline-block px-2 py-0.5 rounded bg-slate-900 text-white font-mono text-[10px] font-bold">
                {t.optionA.badge}
              </span>
              <h3 className="text-sm font-bold text-slate-900 mt-2.5">{t.optionA.title}</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {t.optionA.description}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                {t.optionA.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              disabled={downloading !== null}
              onClick={() => handleDownload('source', t.optionA.filename)}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-semibold transition cursor-pointer"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>{downloading === 'source' ? '...' : t.optionA.button}</span>
            </button>
          </div>

          {/* Option B: Production Website */}
          <div className="flex flex-col justify-between rounded-xl border border-blue-200 bg-blue-50/30 p-5 hover:border-blue-400 transition">
            <div>
              <span className="inline-block px-2 py-0.5 rounded bg-blue-600 text-white font-mono text-[10px] font-bold">
                {t.optionB.badge}
              </span>
              <h3 className="text-sm font-bold text-slate-900 mt-2.5">{t.optionB.title}</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {t.optionB.description}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                {t.optionB.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              disabled={downloading !== null}
              onClick={() => handleDownload('dist', t.optionB.filename)}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold transition cursor-pointer"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>{downloading === 'dist' ? '...' : t.optionB.button}</span>
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <div className="px-6 py-3 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
          <span>{t.note}</span>
          {error && <span className="text-red-600 font-semibold">{error}</span>}
        </div>
      </div>
    </div>
  );
}
