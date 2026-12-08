import React from 'react';
import {
  SITE_B_CONNECTIONS,
  SITE_B_DEVICES,
  getConnectedDeviceIds,
} from '../data/networkTopology';
import { TRANSLATIONS } from '../data/translations';
import { DeviceSvgNode } from './NetworkIcons';
import { FloorPlanLayerProps } from './SiteAFloorPlan';

function buildPolylinePoints(
  from: { x: number; y: number },
  to: { x: number; y: number },
  waypoints?: Array<{ x: number; y: number }>
) {
  const pts = [from, ...(waypoints || []), to];
  return pts.map((p) => `${p.x},${p.y}`).join(' ');
}

export function SiteBFloorPlanContent({
  lang,
  showFurniture,
  showCables,
  showLabels,
  showWifiCoverage = true,
  activeDeviceId,
  onSelectDevice,
  onHoverDevice,
}: FloorPlanLayerProps) {
  const t = TRANSLATIONS[lang];
  const deviceMap = new Map(SITE_B_DEVICES.map((d) => [d.id, d]));
  const connectedIds = getConnectedDeviceIds(activeDeviceId);
  const ap0 = deviceMap.get('Access Point-0');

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
      {/* A. Network Distribution Room */}
      <rect x="34" y="34" width="290" height="200" fill="#EFF6FF" opacity="0.65" />
      {/* Raised Floor Grid in Network Distribution Room */}
      <g stroke="#CBD5E1" strokeWidth="0.6" opacity="0.65">
        {[70, 106, 142, 178, 214, 250, 286].map((x) => (
          <line key={`b-srv-v-${x}`} x1={x} y1="34" x2={x} y2="234" />
        ))}
        {[70, 106, 142, 178, 214].map((y) => (
          <line key={`b-srv-h-${y}`} x1="34" y1={y} x2="324" y2={y} />
        ))}
      </g>

      {/* B. Wired Employee Workspace (top-right) */}
      <rect x="440" y="34" width="346" height="226" fill="#F8FAFC" opacity="0.6" />

      {/* C. Wireless Workspace (merged full bottom floor area) */}
      <rect x="34" y="260" width="752" height="266" fill="#F0FDF4" opacity="0.35" />

      {/* Subtle Concentric Wi-Fi Coverage Rings from Access Point-0 */}
      {showWifiCoverage && ap0 && (
        <g pointerEvents="none">
          <circle
            cx={ap0.x}
            cy={ap0.y}
            r="110"
            fill="#16A34A"
            fillOpacity="0.035"
            stroke="#16A34A"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <circle
            cx={ap0.x}
            cy={ap0.y}
            r="210"
            fill="#16A34A"
            fillOpacity="0.025"
            stroke="#16A34A"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="6 4"
          />
          <circle
            cx={ap0.x}
            cy={ap0.y}
            r="315"
            fill="none"
            stroke="#16A34A"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="8 6"
          />
        </g>
      )}

      {/* Architectural Furniture Layer */}
      {showFurniture && (
        <g>
          {/* Network Distribution Rack */}
          <rect
            x="64"
            y="68"
            width="196"
            height="128"
            rx="4"
            fill="#E2E8F0"
            stroke="#94A3B8"
            strokeWidth="1.2"
            strokeDasharray="4 2"
          />
          <text
            x="162"
            y="81"
            textAnchor="middle"
            fontSize="7.5"
            fontWeight="600"
            fill="#475569"
            fontFamily="'JetBrains Mono', monospace"
          >
            {t.floorPlan.siteB.distRack}
          </text>

          {/* Central Ceiling / Hub Pillar for Access Point-0 */}
          <circle
            cx="375"
            cy="255"
            r="24"
            fill="#ECFDF5"
            stroke="#86EFAC"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />

          {/* Switch-4 Wall Cabinet */}
          <rect
            x="472"
            y="128"
            width="66"
            height="54"
            rx="3"
            fill="#E2E8F0"
            stroke="#94A3B8"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />

          {/* Wired Employee Desks (PC-8, PC-9, PC-10) */}
          <g>
            {/* PC-8 */}
            <rect x="570" y="68" width="90" height="48" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
            <circle cx="556" cy="92" r="10" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
            {/* PC-9 */}
            <rect x="682" y="130" width="84" height="50" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
            <circle cx="668" cy="155" r="10" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
            {/* PC-10 */}
            <rect x="570" y="194" width="90" height="48" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
            <circle cx="556" cy="218" r="10" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
          </g>

          {/* Wireless Workspace Desks & Collaborative Pods (Laptop-1..5) */}
          {/* Laptop-1 Lounge Corner Desk */}
          <g>
            <rect x="68" y="304" width="94" height="50" rx="6" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
            <circle cx="176" cy="329" r="10" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
          </g>

          {/* Laptop-2, Laptop-3, Laptop-4 Hot-Desking Row */}
          {[115, 255, 395].map((cx, i) => (
            <g key={`wifi-desk-${i}`}>
              <rect
                x={cx - 46}
                y="434"
                width="92"
                height="50"
                rx="6"
                fill="#E2E8F0"
                stroke="#94A3B8"
                strokeWidth="1.2"
              />
              <circle cx={cx} cy="418" r="10" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
            </g>
          ))}

          {/* Laptop-5 Collaborative Round Table */}
          <g>
            <circle cx="496" cy="365" r="36" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
            <circle cx="452" cy="365" r="9.5" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
            <circle cx="540" cy="365" r="9.5" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
          </g>

          {/* Ceiling-mounted Fire Safety IoT fixture rings in employee workspaces */}
          <circle
            cx="694"
            cy="80"
            r="21"
            fill="#FEF2F2"
            fillOpacity="0.5"
            stroke="#FCA5A5"
            strokeWidth="1.1"
            strokeDasharray="3 2"
          />
          <circle
            cx="288"
            cy="344"
            r="21"
            fill="#FEF2F2"
            fillOpacity="0.5"
            stroke="#FCA5A5"
            strokeWidth="1.1"
            strokeDasharray="3 2"
          />
        </g>
      )}

      {/* Interior Partition Walls */}
      <g stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="square">
        {/* Network Distribution Room South Wall (door gap x 240..280) */}
        <line x1="32" y1="234" x2="240" y2="234" />
        <line x1="280" y1="234" x2="324" y2="234" />
        {/* Network Distribution Room East Wall */}
        <line x1="324" y1="32" x2="324" y2="234" />

        {/* Wired Workspace West Wall (door gap y 190..234) */}
        <line x1="440" y1="32" x2="440" y2="190" />
        {/* Wired Workspace South Wall (door gap x 440..484) */}
        <line x1="484" y1="260" x2="788" y2="260" />
      </g>

      {/* Architectural Door Swing Arcs */}
      <g stroke="#64748B" strokeWidth="1" fill="none" strokeDasharray="3 2">
        {/* Distribution room door */}
        <path d="M 240 234 L 240 198 A 36 36 0 0 1 280 234" />
        {/* Wired workspace door */}
        <path d="M 440 260 L 440 220 A 40 40 0 0 1 484 260" />
      </g>

      {/* Exterior Glazing Windows */}
      <g stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="butt">
        <line x1="348" y1="32" x2="416" y2="32" />
        <line x1="530" y1="32" x2="710" y2="32" />
        <line x1="80" y1="528" x2="220" y2="528" />
        <line x1="300" y1="528" x2="460" y2="528" />
        <line x1="32" y1="300" x2="32" y2="440" />
        <line x1="788" y1="90" x2="788" y2="210" />
        <line x1="788" y1="320" x2="788" y2="450" />
      </g>

      {/* Room Labels */}
      {showLabels && (
        <g>
          <g transform="translate(46, 52)">
            <rect
              x="0"
              y="-11"
              width={t.floorPlan.siteB.roomA.length * 6.4 + 18}
              height="16"
              rx="2"
              fill="#0F172A"
            />
            <text x="8" y="0" fontSize="9" fontWeight="700" fill="#F8FAFC">
              {t.floorPlan.siteB.roomA}
            </text>
          </g>

          <g transform="translate(454, 52)">
            <rect
              x="0"
              y="-11"
              width={t.floorPlan.siteB.roomB.length * 6.3 + 18}
              height="16"
              rx="2"
              fill="#1E293B"
            />
            <text x="8" y="0" fontSize="9" fontWeight="700" fill="#F8FAFC">
              {t.floorPlan.siteB.roomB}
            </text>
          </g>

          <g transform="translate(46, 282)">
            <rect
              x="0"
              y="-11"
              width={t.floorPlan.siteB.roomC.length * 6.4 + 18}
              height="16"
              rx="2"
              fill="#15803D"
            />
            <text x="8" y="0" fontSize="9" fontWeight="700" fill="#FFFFFF">
              {t.floorPlan.siteB.roomC}
            </text>
          </g>
        </g>
      )}

      {/* Wired & Wireless Connection Layer */}
      {showCables && (
        <g>
          {SITE_B_CONNECTIONS.map((conn) => {
            const from = deviceMap.get(conn.from);
            const to = deviceMap.get(conn.to);
            if (!from || !to) return null;

            const isHighlighted =
              activeDeviceId === conn.from || activeDeviceId === conn.to;
            const isDimmed = activeDeviceId !== null && !isHighlighted;

            if (conn.type === 'wireless') {
              return (
                <line
                  key={conn.id}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="#16A34A"
                  strokeWidth={isHighlighted ? 2.8 : 1.9}
                  strokeDasharray="2 5"
                  strokeLinecap="round"
                  opacity={isDimmed ? 0.16 : 0.9}
                />
              );
            }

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
        {SITE_B_DEVICES.map((device) => (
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

export default function SiteBFloorPlan(props: FloorPlanLayerProps) {
  return (
    <svg
      viewBox="0 0 820 560"
      className="w-full h-auto blueprint-grid rounded-lg border border-slate-200 bg-slate-50"
      onClick={() => props.onSelectDevice('')}
    >
      <SiteBFloorPlanContent {...props} />
    </svg>
  );
}
