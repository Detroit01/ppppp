import React from 'react';
import {
  DeviceType,
  SITE_A_CONNECTIONS,
  SITE_B_CONNECTIONS,
  WAN_CONNECTION,
} from '../data/networkTopology';
import { Language, TRANSLATIONS } from '../data/translations';
import { LegendSymbol } from './NetworkIcons';

const DEVICE_LEGEND_META: Array<{
  type: DeviceType;
  count: string;
}> = [
  { type: 'router', count: 'Router-1, Router-2 (2)' },
  { type: 'switch', count: 'Switch-1 – Switch-4 (4)' },
  { type: 'server', count: 'Server-PT (1)' },
  { type: 'desktop', count: 'PC-1 – PC-10 (10)' },
  { type: 'printer', count: 'Printer-0 (1)' },
  { type: 'access-point', count: 'Access Point-0 (1)' },
  { type: 'laptop', count: 'Laptop-1 – Laptop-5 (5)' },
  { type: 'fire-monitor', count: 'FM-1 (1)' },
  { type: 'fire-sprinkler', count: 'FS-1 (1)' },
];

export default function NetworkLegendFrame({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang];

  return (
    <div className="space-y-6">
      {/* Connection Types */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          {t.legend.mediaHeading}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Wired Ethernet */}
          <div className="flex items-center gap-4 p-4 rounded-lg border border-slate-200 bg-white">
            <svg width="72" height="24" viewBox="0 0 72 24" className="shrink-0">
              <line
                x1="4"
                y1="12"
                x2="68"
                y2="12"
                stroke="#2563EB"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="4" cy="12" r="3" fill="#2563EB" />
              <circle cx="68" cy="12" r="3" fill="#2563EB" />
            </svg>
            <div>
              <div className="text-sm font-semibold text-slate-900">{t.legend.media.wiredTitle}</div>
              <div className="text-xs text-slate-600">{t.legend.media.wiredDesc}</div>
            </div>
          </div>

          {/* WAN Connection */}
          <div className="flex items-center gap-4 p-4 rounded-lg border border-orange-200 bg-orange-50/40">
            <svg width="72" height="24" viewBox="0 0 72 24" className="shrink-0">
              <line
                x1="4"
                y1="12"
                x2="68"
                y2="12"
                stroke="#EA580C"
                strokeWidth="3"
                strokeDasharray="8 5"
                strokeLinecap="round"
              />
              <circle cx="4" cy="12" r="3" fill="#EA580C" />
              <circle cx="68" cy="12" r="3" fill="#EA580C" />
            </svg>
            <div>
              <div className="text-sm font-semibold text-slate-900">{t.legend.media.wanTitle}</div>
              <div className="text-xs text-slate-600">{t.legend.media.wanDesc}</div>
            </div>
          </div>

          {/* Wireless Wi-Fi */}
          <div className="flex items-center gap-4 p-4 rounded-lg border border-emerald-200 bg-emerald-50/40">
            <svg width="72" height="24" viewBox="0 0 72 24" className="shrink-0">
              <line
                x1="4"
                y1="12"
                x2="68"
                y2="12"
                stroke="#16A34A"
                strokeWidth="2.5"
                strokeDasharray="2 5"
                strokeLinecap="round"
              />
              <circle cx="4" cy="12" r="3" fill="#16A34A" />
              <circle cx="68" cy="12" r="3" fill="#16A34A" />
            </svg>
            <div>
              <div className="text-sm font-semibold text-slate-900">{t.legend.media.wifiTitle}</div>
              <div className="text-xs text-slate-600">{t.legend.media.wifiDesc}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Device Symbols Grid */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          {t.legend.symbolsHeading}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {DEVICE_LEGEND_META.map((item) => {
            const info = t.legend.devices[item.type];
            return (
              <div
                key={item.type}
                className="flex items-start gap-3.5 p-3.5 rounded-lg border border-slate-200 bg-white"
              >
                <div className="p-1.5 rounded-md bg-slate-50 border border-slate-200">
                  <LegendSymbol type={item.type} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-slate-900">{info.title}</span>
                    <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                      {info.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{info.description}</p>
                  <div className="text-[11px] font-mono text-slate-500 mt-1.5">{item.count}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Logical Connection Rules Verification Matrix */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          {t.legend.matrixHeading}
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Site A Links */}
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                {t.legend.siteATitle}
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold">
                {t.legend.siteABadge}
              </span>
            </div>
            <ul className="space-y-1 text-xs font-mono text-slate-700">
              {SITE_A_CONNECTIONS.map((c) => (
                <li key={c.id} className="flex items-center justify-between py-0.5 border-b border-slate-100 last:border-0">
                  <span>
                    {c.from} ↔ {c.to}
                  </span>
                  <span className="text-[10px] text-blue-600 font-semibold">{t.legend.tags.ethernet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Site B Links */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-2">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                {t.legend.siteBTitle}
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold">
                {t.legend.siteBBadge}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
              <ul className="space-y-1 text-xs font-mono text-slate-700">
                {SITE_B_CONNECTIONS.slice(0, 7).map((c) => (
                  <li key={c.id} className="flex items-center justify-between py-0.5 border-b border-slate-100 last:border-0">
                    <span>
                      {c.from} ↔ {c.to}
                    </span>
                    <span
                      className={`text-[10px] font-semibold ${
                        c.type === 'wireless' ? 'text-emerald-600' : 'text-blue-600'
                      }`}
                    >
                      {c.type === 'wireless' ? t.legend.tags.wifi : t.legend.tags.ethernet}
                    </span>
                  </li>
                ))}
              </ul>
              <ul className="space-y-1 text-xs font-mono text-slate-700">
                {SITE_B_CONNECTIONS.slice(7).map((c) => (
                  <li key={c.id} className="flex items-center justify-between py-0.5 border-b border-slate-100 last:border-0">
                    <span>
                      {c.from} ↔ {c.to}
                    </span>
                    <span className="text-[10px] text-emerald-600 font-semibold">
                      {c.to === 'FM-1' || c.to === 'FS-1' ? t.legend.tags.wifiIot : t.legend.tags.wifi}
                    </span>
                  </li>
                ))}
                <li className="flex items-center justify-between py-0.5 bg-orange-50/70 px-1.5 rounded mt-1">
                  <span className="font-semibold text-orange-900">
                    {WAN_CONNECTION.from} ↔ {WAN_CONNECTION.to}
                  </span>
                  <span className="text-[10px] text-orange-600 font-bold">{t.legend.tags.wan}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
