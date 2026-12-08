import React from 'react';
import { DeviceType, NetworkDevice } from '../data/networkTopology';

export function DeviceIconGlyph({ type }: { type: DeviceType }) {
  switch (type) {
    case 'router':
      return (
        <g>
          <circle cx="0" cy="0" r="16" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="12" fill="none" stroke="#1E293B" strokeWidth="1" />
          {/* 4-way Cisco-style router arrows */}
          <path
            d="M0 -10 L0 -3 M-2.5 -7.5 L0 -10 L2.5 -7.5
               M0 10 L0 3 M-2.5 7.5 L0 10 L2.5 7.5
               M-10 0 L-3 0 M-7.5 -2.5 L-10 0 L-7.5 2.5
               M10 0 L3 0 M7.5 -2.5 L10 0 L7.5 2.5"
            stroke="#F8FAFC"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
      );

    case 'switch':
      return (
        <g>
          <rect
            x="-17"
            y="-11"
            width="34"
            height="22"
            rx="3.5"
            fill="#0F172A"
            stroke="#3B82F6"
            strokeWidth="1.5"
          />
          {/* Port LEDs */}
          <rect x="-13" y="-6" width="3" height="3" rx="0.5" fill="#22C55E" />
          <rect x="-8" y="-6" width="3" height="3" rx="0.5" fill="#22C55E" />
          <rect x="-3" y="-6" width="3" height="3" rx="0.5" fill="#38BDF8" />
          <rect x="2" y="-6" width="3" height="3" rx="0.5" fill="#22C55E" />
          <rect x="7" y="-6" width="3" height="3" rx="0.5" fill="#22C55E" />
          {/* Bidirectional switching arrows */}
          <path
            d="M-10 3 L10 3 M7 0.5 L10 3 L7 5.5 M-7 0.5 L-10 3 L-7 5.5"
            stroke="#F8FAFC"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
      );

    case 'server':
      return (
        <g>
          <rect
            x="-13"
            y="-16"
            width="26"
            height="32"
            rx="3"
            fill="#0F172A"
            stroke="#475569"
            strokeWidth="1.5"
          />
          {/* Rack bays */}
          <rect x="-9" y="-11" width="18" height="5" rx="1" fill="#1E293B" stroke="#334155" strokeWidth="0.8" />
          <circle cx="-6" cy="-8.5" r="1.2" fill="#22C55E" />
          <line x1="-2" y1="-8.5" x2="6" y2="-8.5" stroke="#64748B" strokeWidth="1.2" />

          <rect x="-9" y="-3" width="18" height="5" rx="1" fill="#1E293B" stroke="#334155" strokeWidth="0.8" />
          <circle cx="-6" cy="-0.5" r="1.2" fill="#38BDF8" />
          <line x1="-2" y1="-0.5" x2="6" y2="-0.5" stroke="#64748B" strokeWidth="1.2" />

          <rect x="-9" y="5" width="18" height="5" rx="1" fill="#1E293B" stroke="#334155" strokeWidth="0.8" />
          <circle cx="-6" cy="7.5" r="1.2" fill="#22C55E" />
          <line x1="-2" y1="7.5" x2="6" y2="7.5" stroke="#64748B" strokeWidth="1.2" />
        </g>
      );

    case 'desktop':
      return (
        <g>
          {/* Monitor */}
          <rect
            x="-14"
            y="-13"
            width="28"
            height="19"
            rx="2.5"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="1.75"
          />
          <rect x="-11" y="-10" width="22" height="13" rx="1" fill="#DBEAFE" />
          {/* Stand */}
          <path d="M-3 6 L3 6 L5 11 L-5 11 Z" fill="#0F172A" />
          <line x1="-8" y1="11.5" x2="8" y2="11.5" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
          {/* Wired indicator dot */}
          <circle cx="9.5" cy="-8.5" r="1.8" fill="#2563EB" />
        </g>
      );

    case 'laptop':
      return (
        <g>
          {/* Screen */}
          <rect
            x="-13"
            y="-12"
            width="26"
            height="16"
            rx="2"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="1.6"
          />
          <rect x="-10.5" y="-9.5" width="21" height="11" rx="0.8" fill="#DCFCE7" />
          {/* Base / keyboard */}
          <path
            d="M-16 4 L16 4 L18 9.5 C18 10.5 17 11 16 11 L-16 11 C-17 11 -18 10.5 -18 9.5 Z"
            fill="#1E293B"
          />
          <line x1="-4" y1="7.5" x2="4" y2="7.5" stroke="#94A3B8" strokeWidth="1.2" strokeLinecap="round" />
          {/* Wi-Fi indicator */}
          <circle cx="8" cy="-7" r="1.8" fill="#16A34A" />
        </g>
      );

    case 'printer':
      return (
        <g>
          {/* Paper top tray */}
          <rect x="-8" y="-14" width="16" height="7" rx="1" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.4" />
          {/* Printer body */}
          <rect x="-15" y="-7" width="30" height="14" rx="2.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
          {/* Paper output */}
          <rect x="-9" y="4" width="18" height="9" rx="1" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
          <line x1="-5" y1="7.5" x2="5" y2="7.5" stroke="#94A3B8" strokeWidth="1.1" />
          <line x1="-5" y1="10" x2="3" y2="10" stroke="#94A3B8" strokeWidth="1.1" />
          {/* Status LED */}
          <circle cx="9.5" cy="-2.5" r="1.8" fill="#38BDF8" />
        </g>
      );

    case 'access-point':
      return (
        <g>
          {/* Radiating wireless arcs */}
          <path
            d="M-11 -9 A 14 14 0 0 1 11 -9"
            fill="none"
            stroke="#16A34A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M-7 -5.5 A 9 9 0 0 1 7 -5.5"
            fill="none"
            stroke="#16A34A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* AP Chassis */}
          <rect
            x="-15"
            y="-1"
            width="30"
            height="12"
            rx="3"
            fill="#0F172A"
            stroke="#16A34A"
            strokeWidth="1.5"
          />
          {/* Antennas */}
          <line x1="-10" y1="-1" x2="-12" y2="-11" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
          <line x1="10" y1="-1" x2="12" y2="-11" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="0" cy="5" r="2" fill="#22C55E" />
        </g>
      );

    case 'fire-monitor':
      return (
        <g>
          <circle cx="0" cy="0" r="15" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2" />
          <circle cx="0" cy="0" r="9.5" fill="#DC2626" />
          {/* Flame / Sensor emblem */}
          <path
            d="M0 -5.5 C2.5 -2.5 4 -0.5 4 2 C4 4.2 2.2 6 0 6 C-2.2 6 -4 4.2 -4 2 C-4 0.2 -2.8 -1.5 -1.8 -2.5 C-1.6 -0.8 -0.6 -0.4 0 -5.5 Z"
            fill="#FFFFFF"
          />
          <circle cx="10.5" cy="-10.5" r="3" fill="#16A34A" stroke="#FFFFFF" strokeWidth="1" />
        </g>
      );

    case 'fire-sprinkler':
      return (
        <g>
          <circle cx="0" cy="0" r="15" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2" />
          {/* Sprinkler pipe & deflector head */}
          <rect x="-3" y="-11" width="6" height="5" rx="1" fill="#991B1B" />
          <path d="M-7 -4 L7 -4 L4 0 L-4 0 Z" fill="#DC2626" />
          {/* Water spray droplets */}
          <path
            d="M-6 3.5 L-8 8.5 M0 3.5 L0 9.5 M6 3.5 L8 8.5"
            stroke="#DC2626"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="10.5" cy="-10.5" r="3" fill="#16A34A" stroke="#FFFFFF" strokeWidth="1" />
        </g>
      );
  }
}

interface DeviceSvgNodeProps {
  device: NetworkDevice;
  displayLabel?: string;
  isHighlighted: boolean;
  isDimmed: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

export function DeviceSvgNode({
  device,
  displayLabel,
  isHighlighted,
  isDimmed,
  onSelect,
  onHover,
}: DeviceSvgNodeProps) {
  const isFire = device.type === 'fire-monitor' || device.type === 'fire-sprinkler';
  const labelText = displayLabel || device.label;

  return (
    <g
      transform={`translate(${device.x}, ${device.y})`}
      className="cursor-pointer transition-opacity duration-150"
      style={{ opacity: isDimmed ? 0.3 : 1 }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(device.id);
      }}
      onMouseEnter={() => onHover(device.id)}
      onMouseLeave={() => onHover(null)}
    >
      {/* Highlight halo */}
      {isHighlighted && (
        <circle
          cx="0"
          cy="0"
          r="23"
          fill="none"
          stroke={isFire ? '#DC2626' : '#2563EB'}
          strokeWidth="2.2"
          strokeDasharray="4 2"
        />
      )}

      {/* Invisible hit target */}
      <circle cx="0" cy="0" r="22" fill="transparent" />

      <DeviceIconGlyph type={device.type} />

      {/* Device Label Pill */}
      <g transform="translate(0, 23)">
        <rect
          x={-(labelText.length * 3.5 + 8)}
          y="-7"
          width={labelText.length * 7 + 16}
          height="15"
          rx="3"
          fill={isFire ? '#FEF2F2' : '#FFFFFF'}
          stroke={isHighlighted ? (isFire ? '#DC2626' : '#2563EB') : isFire ? '#FCA5A5' : '#CBD5E1'}
          strokeWidth="1"
        />
        <text
          x="0"
          y="3.5"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="600"
          fontFamily="'JetBrains Mono', monospace"
          fill={isFire ? '#991B1B' : '#0F172A'}
        >
          {labelText}
        </text>
      </g>
    </g>
  );
}

export function LegendSymbol({ type }: { type: DeviceType }) {
  return (
    <svg width="44" height="44" viewBox="-22 -22 44 44" className="shrink-0">
      <DeviceIconGlyph type={type} />
    </svg>
  );
}

export function WanCloudSymbol({
  x,
  y,
  topLabel = 'WAN',
  bottomLabel = 'CONNECTION',
}: {
  x: number;
  y: number;
  topLabel?: string;
  bottomLabel?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Cloud shape */}
      <path
        d="M-34 10 C-43 10 -49 3 -48 -5 C-47 -13 -39 -18 -31 -16 C-27 -27 -14 -33 -2 -29 C7 -26 13 -19 15 -11 C24 -13 34 -8 37 1 C40 10 34 19 24 19 L-31 19 C-38 19 -43 14 -34 10 Z"
        fill="#FFF7ED"
        stroke="#EA580C"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <text
        x="-3"
        y="-2"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fontFamily="'JetBrains Mono', monospace"
        fill="#C2410C"
      >
        {topLabel}
      </text>
      <text
        x="-3"
        y="10"
        textAnchor="middle"
        fontSize="7.5"
        fontWeight="600"
        fontFamily="'Inter', sans-serif"
        fill="#EA580C"
      >
        {bottomLabel}
      </text>
    </g>
  );
}
