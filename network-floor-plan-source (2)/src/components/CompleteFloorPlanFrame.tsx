import React from 'react';
import { TRANSLATIONS } from '../data/translations';
import { FloorPlanLayerProps, SiteAFloorPlanContent } from './SiteAFloorPlan';
import { SiteBFloorPlanContent } from './SiteBFloorPlan';
import { WanCloudSymbol } from './NetworkIcons';

export default function CompleteFloorPlanFrame(props: FloorPlanLayerProps) {
  const { lang, activeDeviceId, showCables } = props;
  const t = TRANSLATIONS[lang];
  const isWanHighlighted =
    activeDeviceId === 'Router-1' || activeDeviceId === 'Router-2';
  const isWanDimmed = activeDeviceId !== null && !isWanHighlighted;

  return (
    <svg
      viewBox="0 0 1840 650"
      className="w-full h-auto blueprint-grid rounded-lg border border-slate-200 bg-slate-50"
      onClick={() => props.onSelectDevice('')}
    >
      {/* Site Separation Divider */}
      <line
        x1="920"
        y1="95"
        x2="920"
        y2="625"
        stroke="#CBD5E1"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />
      <rect x="844" y="592" width="152" height="22" rx="4" fill="#F1F5F9" stroke="#CBD5E1" />
      <text
        x="920"
        y="606.5"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="600"
        fill="#64748B"
        fontFamily="'JetBrains Mono', monospace"
      >
        {t.floorPlan.geographicSeparation}
      </text>

      {/* Site A Header Badge */}
      <g transform="translate(52, 74)">
        <rect
          x="0"
          y="-14"
          width={t.floorPlan.siteABadge.length * 7.8 + 26}
          height="22"
          rx="4"
          fill="#0F172A"
        />
        <text
          x="12"
          y="1"
          fontSize="11"
          fontWeight="700"
          fill="#F8FAFC"
          fontFamily="'Inter', sans-serif"
        >
          {t.floorPlan.siteABadge}
        </text>
      </g>

      {/* Site B Header Badge */}
      <g transform="translate(1032, 74)">
        <rect
          x="0"
          y="-14"
          width={t.floorPlan.siteBBadge.length * 7.8 + 26}
          height="22"
          rx="4"
          fill="#0F172A"
        />
        <text
          x="12"
          y="1"
          fontSize="11"
          fontWeight="700"
          fill="#F8FAFC"
          fontFamily="'Inter', sans-serif"
        >
          {t.floorPlan.siteBBadge}
        </text>
      </g>

      {/* Site A Floor Plan */}
      <g transform="translate(20, 80)">
        <SiteAFloorPlanContent {...props} />
      </g>

      {/* Site B Floor Plan */}
      <g transform="translate(1000, 80)">
        <SiteBFloorPlanContent {...props} />
      </g>

      {/* WAN Connection (Router-1 <-> WAN Cloud <-> Router-2) */}
      {showCables && (
        <g
          style={{ opacity: isWanDimmed ? 0.22 : 1 }}
          className="transition-opacity duration-150"
        >
          <polyline
            points="135,185 135,42 1115,42 1115,185"
            fill="none"
            stroke="#EA580C"
            strokeWidth={isWanHighlighted ? 3.8 : 2.8}
            strokeDasharray="10 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Entry/Exit Port Markers */}
          <circle cx="135" cy="185" r="4" fill="#EA580C" />
          <circle cx="1115" cy="185" r="4" fill="#EA580C" />

          {/* WAN Cloud Icon */}
          <WanCloudSymbol
            x={920}
            y={42}
            topLabel={t.floorPlan.wanTop}
            bottomLabel={t.floorPlan.wanBottom}
          />
        </g>
      )}
    </svg>
  );
}
