import React from 'react';
import {
  SITE_A_CONNECTIONS,
  SITE_A_DEVICES,
  getConnectedDeviceIds,
} from '../data/networkTopology';
import { Language, TRANSLATIONS } from '../data/translations';
import { DeviceSvgNode } from './NetworkIcons';

export interface FloorPlanLayerProps {
  lang: Language;
  showFurniture: boolean;
  showCables: boolean;
  showLabels: boolean;
  showWifiCoverage?: boolean;
  activeDeviceId: string | null;
  onSelectDevice: (id: string) => void;
  onHoverDevice: (id: string | null) => void;
}

function buildPolylinePoints(
  from: { x: number; y: number },
  to: { x: number; y: number },
  waypoints?: Array<{ x: number; y: number }>
) {
  const pts = [from, ...(waypoints || []), to];
  return pts.map((p) => `${p.x},${p.y}`).join(' ');
}

export function SiteAFloorPlanContent({
  lang,
  showFurniture,
  showCables,
  showLabels,
  activeDeviceId,
  onSelectDevice,
  onHoverDevice,
}: FloorPlanLayerProps) {
  const t = TRANSLATIONS[lang];
  const deviceMap = new Map(SITE_A_DEVICES.map((d) => [d.id, d]));
  const connectedIds = getConnectedDeviceIds(activeDeviceId);

  return (
    <g>
      {/* Building Footprint & Floor Slab */}
      <rect
        x="32"
        y="32"
        width="756"
        height="496"
        rx="2"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="4"
      />

      {/* Room Floor Tints */}
      {/* A. Server and Network Room */}
      <rect x="34" y="34" width="260" height="204" fill="#EFF6FF" opacity="0.65" />
      {/* Raised Floor Tile Pattern in Server Room */}
      <g stroke="#CBD5E1" strokeWidth="0.6" opacity="0.7">
        {[70, 106, 142, 178, 214, 250].map((x) => (
          <line key={`srv-v-${x}`} x1={x} y1="34" x2={x} y2="238" />
        ))}
        {[70, 106, 142, 178, 214].map((y) => (
          <line key={`srv-h-${y}`} x1="34" y1={y} x2="294" y2={y} />
        ))}
      </g>

      {/* Central Corridor Tint */}
      <rect x="34" y="238" width="458" height="40" fill="#F8FAFC" />

      {/* B. Admin & Employee Workspace */}
      <rect x="34" y="278" width="434" height="248" fill="#F8FAFC" opacity="0.6" />
      {/* Shared Printer Station Alcove */}
      <rect x="34" y="278" width="142" height="106" fill="#F1F5F9" />

      {/* C. Secondary Employee Workspace */}
      <rect x="492" y="34" width="294" height="492" fill="#F8FAFC" opacity="0.5" />

      {/* Architectural Furniture Layer */}
      {showFurniture && (
        <g>
          {/* Server Room Equipment Rack & Cooling Unit */}
          <rect
            x="58"
            y="68"
            width="162"
            height="140"
            rx="4"
            fill="#E2E8F0"
            stroke="#94A3B8"
            strokeWidth="1.2"
            strokeDasharray="4 2"
          />
          <text
            x="139"
            y="81"
            textAnchor="middle"
            fontSize="7.5"
            fontWeight="600"
            fill="#475569"
            fontFamily="'JetBrains Mono', monospace"
          >
            {t.floorPlan.siteA.networkRack}
          </text>
          {/* HVAC Cooling Unit */}
          <rect x="244" y="44" width="40" height="22" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="1" />
          <line x1="250" y1="51" x2="278" y2="51" stroke="#64748B" strokeWidth="1" />
          <line x1="250" y1="55" x2="278" y2="55" stroke="#64748B" strokeWidth="1" />
          <line x1="250" y1="59" x2="278" y2="59" stroke="#64748B" strokeWidth="1" />

          {/* Shared Printer Counter */}
          <rect x="46" y="314" width="118" height="62" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
          <rect x="52" y="320" width="26" height="50" rx="2" fill="#CBD5E1" />

          {/* Admin Workspace Desks & Chairs (PC-1, PC-2, PC-3) */}
          {[130, 265, 400].map((cx, i) => (
            <g key={`admin-desk-${i}`}>
              {/* Desk */}
              <rect
                x={cx - 46}
                y="438"
                width="92"
                height="52"
                rx="3"
                fill="#E2E8F0"
                stroke="#94A3B8"
                strokeWidth="1.2"
              />
              {/* Office Chair */}
              <circle cx={cx} cy="422" r="11" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
              <rect x={cx - 9} y="410" width="18" height="5" rx="2" fill="#94A3B8" />
            </g>
          ))}

          {/* Secondary Workspace: Switch-2 Wall Cabinet */}
          <rect
            x="512"
            y="148"
            width="66"
            height="54"
            rx="3"
            fill="#E2E8F0"
            stroke="#94A3B8"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />

          {/* PC-7 Desk (Top Right) */}
          <g>
            <rect x="655" y="88" width="100" height="52" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
            <circle cx="640" cy="114" r="11" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
          </g>

          {/* PC-4 & PC-5 Pod Desks */}
          {[575, 705].map((cx, i) => (
            <g key={`sec-desk-mid-${i}`}>
              <rect
                x={cx - 46}
                y="298"
                width="92"
                height="52"
                rx="3"
                fill="#E2E8F0"
                stroke="#94A3B8"
                strokeWidth="1.2"
              />
              <circle cx={cx} cy="282" r="11" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
            </g>
          ))}

          {/* PC-6 Desk (Bottom Right) */}
          <g>
            <rect x="659" y="428" width="92" height="52" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
            <circle cx="705" cy="412" r="11" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
          </g>

          {/* Small Meeting / Collaboration Table in Secondary Workspace */}
          <g opacity="0.85">
            <rect x="525" y="422" width="76" height="56" rx="12" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.2" />
            <circle cx="545" cy="413" r="8" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="0.9" />
            <circle cx="581" cy="413" r="8" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="0.9" />
            <circle cx="545" cy="487" r="8" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="0.9" />
            <circle cx="581" cy="487" r="8" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="0.9" />
          </g>
        </g>
      )}

      {/* Interior Partition Walls */}
      <g stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="square">
        {/* Server Room South Wall (with door gap x 215..255) */}
        <line x1="32" y1="238" x2="215" y2="238" />
        <line x1="255" y1="238" x2="295" y2="238" />
        {/* Server Room East Wall */}
        <line x1="295" y1="32" x2="295" y2="238" />

        {/* Admin Workspace North Wall (with door gap x 295..345) */}
        <line x1="32" y1="278" x2="295" y2="278" />
        <line x1="345" y1="278" x2="492" y2="278" />
        {/* Shared Printer Alcove Partial Divider */}
        <line x1="176" y1="278" x2="176" y2="384" strokeWidth="2" stroke="#475569" />

        {/* Secondary Workspace West Wall (with corridor door gap y 238..282) */}
        <line x1="492" y1="32" x2="492" y2="238" />
        <line x1="492" y1="282" x2="492" y2="528" />
      </g>

      {/* Architectural Door Swing Arcs */}
      <g stroke="#64748B" strokeWidth="1" fill="none" strokeDasharray="3 2">
        {/* Server room door */}
        <path d="M 215 238 L 215 202 A 36 36 0 0 1 255 238" />
        {/* Admin workspace door */}
        <path d="M 295 278 L 295 316 A 38 38 0 0 0 345 278" />
        {/* Secondary workspace door */}
        <path d="M 492 238 L 530 238 A 38 38 0 0 1 492 282" />
      </g>

      {/* Exterior Glazing Windows */}
      <g stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="butt">
        {/* North facade windows */}
        <line x1="350" y1="32" x2="450" y2="32" />
        <line x1="560" y1="32" x2="720" y2="32" />
        {/* South facade windows */}
        <line x1="90" y1="528" x2="210" y2="528" />
        <line x1="310" y1="528" x2="430" y2="528" />
        <line x1="560" y1="528" x2="720" y2="528" />
        {/* East facade windows */}
        <line x1="788" y1="100" x2="788" y2="200" />
        <line x1="788" y1="310" x2="788" y2="430" />
      </g>

      {/* Room Labels */}
      {showLabels && (
        <g>
          <g transform="translate(46, 52)">
            <rect
              x="0"
              y="-11"
              width={t.floorPlan.siteA.roomA.length * 6.4 + 18}
              height="16"
              rx="2"
              fill="#0F172A"
            />
            <text
              x="8"
              y="0"
              fontSize="9"
              fontWeight="700"
              fill="#F8FAFC"
              fontFamily="'Inter', sans-serif"
            >
              {t.floorPlan.siteA.roomA}
            </text>
          </g>

          <g transform="translate(46, 298)">
            <rect
              x="0"
              y="-11"
              width={t.floorPlan.siteA.sharedPrinter.length * 5.6 + 14}
              height="15"
              rx="2"
              fill="#E2E8F0"
            />
            <text x="6" y="-0.5" fontSize="8" fontWeight="700" fill="#334155">
              {t.floorPlan.siteA.sharedPrinter}
            </text>
          </g>

          <g transform="translate(190, 298)">
            <rect
              x="0"
              y="-11"
              width={t.floorPlan.siteA.roomB.length * 6.3 + 18}
              height="16"
              rx="2"
              fill="#1E293B"
            />
            <text x="8" y="0" fontSize="9" fontWeight="700" fill="#F8FAFC">
              {t.floorPlan.siteA.roomB}
            </text>
          </g>

          <g transform="translate(508, 52)">
            <rect
              x="0"
              y="-11"
              width={t.floorPlan.siteA.roomC.length * 6.3 + 18}
              height="16"
              rx="2"
              fill="#1E293B"
            />
            <text x="8" y="0" fontSize="9" fontWeight="700" fill="#F8FAFC">
              {t.floorPlan.siteA.roomC}
            </text>
          </g>

          <text
            x="392"
            y="262"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="600"
            letterSpacing="1.5"
            fill="#64748B"
          >
            {t.floorPlan.siteA.corridor}
          </text>
        </g>
      )}

      {/* Wired Ethernet Cable Routing Layer */}
      {showCables && (
        <g>
          {SITE_A_CONNECTIONS.map((conn) => {
            const from = deviceMap.get(conn.from);
            const to = deviceMap.get(conn.to);
            if (!from || !to) return null;

            const isHighlighted =
              activeDeviceId === conn.from || activeDeviceId === conn.to;
            const isDimmed = activeDeviceId !== null && !isHighlighted;

            return (
              <polyline
                key={conn.id}
                points={buildPolylinePoints(from, to, conn.waypoints)}
                fill="none"
                stroke="#2563EB"
                strokeWidth={isHighlighted ? 3.2 : 2.1}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={isDimmed ? 0.18 : 0.92}
              />
            );
          })}
        </g>
      )}

      {/* Network Devices Layer */}
      <g>
        {SITE_A_DEVICES.map((device) => (
          <DeviceSvgNode
            key={device.id}
            device={device}
            displayLabel={t.deviceDisplayLabels[device.id]}
            isHighlighted={activeDeviceId === device.id}
            isDimmed={activeDeviceId !== null && !connectedIds.has(device.id)}
            onSelect={onSelectDevice}
            onHover={onHoverDevice}
          />
        ))}
      </g>
    </g>
  );
}

export default function SiteAFloorPlan(props: FloorPlanLayerProps) {
  return (
    <svg
      viewBox="0 0 820 560"
      className="w-full h-auto blueprint-grid rounded-lg border border-slate-200 bg-slate-50"
      onClick={() => props.onSelectDevice('')}
    >
      <SiteAFloorPlanContent {...props} />
    </svg>
  );
}
