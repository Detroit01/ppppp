import React, { useState } from 'react';
import CompleteFloorPlanFrame from './components/CompleteFloorPlanFrame';
import SiteAFloorPlan from './components/SiteAFloorPlan';
import SiteBFloorPlan from './components/SiteBFloorPlan';
import NetworkLegendFrame from './components/NetworkLegendFrame';
import DeviceInspectorBar from './components/DeviceInspectorBar';
import DownloadProjectModal from './components/DownloadProjectModal';
import { Language, TRANSLATIONS } from './data/translations';

type FrameTab = 'all' | 'frame-1' | 'frame-2' | 'frame-3' | 'frame-4';

function FrameCard({
  frameNumber,
  title,
  subtitle,
  badge,
  children,
}: {
  frameNumber: string;
  title: string;
  subtitle: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 bg-slate-50/80">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded bg-slate-900 text-white font-mono text-xs font-bold">
            {frameNumber}
          </span>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">{title}</h2>
            <p className="text-xs text-slate-500">{subtitle}</p>
          </div>
        </div>
        <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-slate-200/70 text-slate-700">
          {badge}
        </span>
      </div>
      <div className="p-4 sm:p-5 space-y-3">{children}</div>
    </section>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<FrameTab>('all');
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [hoveredDeviceId, setHoveredDeviceId] = useState<string | null>(null);

  const [showFurniture, setShowFurniture] = useState(true);
  const [showCables, setShowCables] = useState(true);
  const [showWifiCoverage, setShowWifiCoverage] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const t = TRANSLATIONS[lang];
  const activeDeviceId = hoveredDeviceId || selectedDeviceId;

  const frameTabs: Array<{ id: FrameTab; label: string; shortLabel: string }> = [
    { id: 'all', ...t.tabs.all },
    { id: 'frame-1', ...t.tabs.frame1 },
    { id: 'frame-2', ...t.tabs.frame2 },
    { id: 'frame-3', ...t.tabs.frame3 },
    { id: 'frame-4', ...t.tabs.frame4 },
  ];

  const handleSelectDevice = (id: string) => {
    if (!id) {
      setSelectedDeviceId(null);
      return;
    }
    setSelectedDeviceId((prev) => (prev === id ? null : id));
  };

  const layerProps = {
    lang,
    showFurniture,
    showCables,
    showWifiCoverage,
    showLabels,
    activeDeviceId,
    onSelectDevice: handleSelectDevice,
    onHoverDevice: setHoveredDeviceId,
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* Top Presentation Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-slate-900 flex items-center justify-center shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <path d="M10 6.5h4M6.5 10v4M17.5 10v7.5H10" stroke="#F8FAFC" />
                </svg>
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-900">
                  {t.header.title}
                </h1>
                <p className="text-xs text-slate-500">
                  {t.header.subtitle}
                </p>
              </div>
            </div>

            {/* Right Header Controls: Language Selector CTA Buttons + Layer Toggles & Print */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Bilingual Language Selector */}
              <div
                role="group"
                aria-label="Language selection"
                className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200"
              >
                <button
                  type="button"
                  onClick={() => setLang('id')}
                  aria-pressed={lang === 'id'}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
                    lang === 'id'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white/80 text-slate-700 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  Bahasa Indonesia 🇮🇩
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
                    lang === 'en'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white/80 text-slate-700 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  English 🇬🇧
                </button>
              </div>

              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
                <button
                  type="button"
                  onClick={() => setShowFurniture((v) => !v)}
                  className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                    showFurniture ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {t.header.layers.furniture}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCables((v) => !v)}
                  className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                    showCables ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {t.header.layers.cables}
                </button>
                <button
                  type="button"
                  onClick={() => setShowWifiCoverage((v) => !v)}
                  className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                    showWifiCoverage ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {t.header.layers.wifi}
                </button>
                <button
                  type="button"
                  onClick={() => setShowLabels((v) => !v)}
                  className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                    showLabels ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {t.header.layers.labels}
                </button>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition cursor-pointer"
              >
                {t.header.printButton}
              </button>

              <button
                type="button"
                onClick={() => setIsExportModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition cursor-pointer"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>{t.header.downloadButton}</span>
              </button>
            </div>
          </div>

          {/* Frame Navigation Tabs */}
          <div className="flex items-center gap-1.5 mt-3 overflow-x-auto pb-0.5">
            {frameTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                  }`}
                >
                  <span className="hidden lg:inline">{tab.label}</span>
                  <span className="lg:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Presentation Canvas */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Interactive Inspector Bar */}
        <div className="no-print">
          <DeviceInspectorBar
            lang={lang}
            deviceId={activeDeviceId}
            onClear={() => {
              setSelectedDeviceId(null);
              setHoveredDeviceId(null);
            }}
          />
        </div>

        {/* Frame 1: Complete Network Floor Plan */}
        {(activeTab === 'all' || activeTab === 'frame-1') && (
          <FrameCard
            frameNumber={t.frames.frame1.number}
            title={t.frames.frame1.title}
            subtitle={t.frames.frame1.subtitle}
            badge={t.frames.frame1.badge}
          >
            <CompleteFloorPlanFrame {...layerProps} />
          </FrameCard>
        )}

        {/* Frame 2: Site A – Main Office */}
        {(activeTab === 'all' || activeTab === 'frame-2') && (
          <FrameCard
            frameNumber={t.frames.frame2.number}
            title={t.frames.frame2.title}
            subtitle={t.frames.frame2.subtitle}
            badge={t.frames.frame2.badge}
          >
            <SiteAFloorPlan {...layerProps} />
          </FrameCard>
        )}

        {/* Frame 3: Site B – Branch Office */}
        {(activeTab === 'all' || activeTab === 'frame-3') && (
          <FrameCard
            frameNumber={t.frames.frame3.number}
            title={t.frames.frame3.title}
            subtitle={t.frames.frame3.subtitle}
            badge={t.frames.frame3.badge}
          >
            <SiteBFloorPlan {...layerProps} />
          </FrameCard>
        )}

        {/* Frame 4: Network Infrastructure Legend */}
        {(activeTab === 'all' || activeTab === 'frame-4') && (
          <FrameCard
            frameNumber={t.frames.frame4.number}
            title={t.frames.frame4.title}
            subtitle={t.frames.frame4.subtitle}
            badge={t.frames.frame4.badge}
          >
            <NetworkLegendFrame lang={lang} />
          </FrameCard>
        )}
      </main>

      <DownloadProjectModal
        lang={lang}
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />
    </div>
  );
}
