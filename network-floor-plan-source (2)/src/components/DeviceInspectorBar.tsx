import React from 'react';
import { ALL_DEVICES, getDeviceConnections } from '../data/networkTopology';
import { Language, TRANSLATIONS } from '../data/translations';

interface DeviceInspectorBarProps {
  lang: Language;
  deviceId: string | null;
  onClear: () => void;
}

export default function DeviceInspectorBar({ lang, deviceId, onClear }: DeviceInspectorBarProps) {
  const t = TRANSLATIONS[lang];
  const device = ALL_DEVICES.find((d) => d.id === deviceId);

  if (!device) {
    return (
      <div className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-600">
        <span>{t.inspector.placeholder}</span>
        <span className="font-mono text-[11px] text-slate-500 hidden sm:inline">
          {t.inspector.summary}
        </span>
      </div>
    );
  }

  const connections = getDeviceConnections(device.id);
  const displayLabel = t.deviceDisplayLabels[device.id] || device.label;
  const roomName = t.deviceRooms[device.room] || device.room;
  const roleName = t.deviceRoles[device.id] || device.role;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-slate-900 text-slate-100 border border-slate-700 text-xs">
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-mono font-bold text-sm text-sky-400">{displayLabel}</span>
        <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] text-slate-300">
          {device.model}
        </span>
        <span className="text-slate-300">
          <strong className="text-white">
            {device.site === 'site-a' ? t.inspector.siteA : t.inspector.siteB}
          </strong>{' '}
          · {roomName}
        </span>
        <span className="text-slate-400 hidden md:inline">— {roleName}</span>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-slate-400 text-[11px]">
          {t.inspector.links} ({connections.length}):
        </span>
        {connections.map((c) => {
          const peer = c.from === device.id ? c.to : c.from;
          const badgeClass =
            c.type === 'wan'
              ? 'bg-orange-500/20 text-orange-300 border-orange-500/40'
              : c.type === 'wireless'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : 'bg-blue-500/20 text-blue-300 border-blue-500/40';

          return (
            <span
              key={c.id}
              className={`px-2 py-0.5 rounded border font-mono text-[11px] ${badgeClass}`}
            >
              ↔ {peer}
            </span>
          );
        })}
        <button
          type="button"
          onClick={onClear}
          className="ml-2 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] cursor-pointer"
        >
          {t.inspector.clear}
        </button>
      </div>
    </div>
  );
}
