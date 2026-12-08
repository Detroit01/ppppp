export type SiteId = 'site-a' | 'site-b' | 'wan';

export type DeviceType =
  | 'router'
  | 'switch'
  | 'server'
  | 'desktop'
  | 'laptop'
  | 'printer'
  | 'access-point'
  | 'fire-monitor'
  | 'fire-sprinkler';

export type ConnectionType = 'wired' | 'wan' | 'wireless';

export interface NetworkDevice {
  id: string;
  label: string;
  model: string;
  site: 'site-a' | 'site-b';
  room: string;
  type: DeviceType;
  x: number;
  y: number;
  role: string;
}

export interface NetworkConnection {
  id: string;
  from: string;
  to: string;
  type: ConnectionType;
  site: SiteId;
  label?: string;
  /** Optional intermediate orthogonal waypoints in local site coordinates */
  waypoints?: Array<{ x: number; y: number }>;
}

export const SITE_A_DEVICES: NetworkDevice[] = [
  // A. Server and Network Room (top-left: x 40..300, y 40..235)
  {
    id: 'Router-1',
    label: 'Router-1',
    model: 'Cisco 2911',
    site: 'site-a',
    room: 'Server & Network Room',
    type: 'router',
    x: 115,
    y: 105,
    role: 'Main Office WAN Edge Router',
  },
  {
    id: 'Switch-1',
    label: 'Switch-1',
    model: 'Cisco 2960-24TT',
    site: 'site-a',
    room: 'Server & Network Room',
    type: 'switch',
    x: 185,
    y: 175,
    role: 'Main Distribution Switch',
  },
  {
    id: 'Server-PT',
    label: 'Server-PT',
    model: 'Server-PT',
    site: 'site-a',
    room: 'Server & Network Room',
    type: 'server',
    x: 95,
    y: 175,
    role: 'Primary Application & File Server',
  },

  // B. Administration and Employee Workspace (bottom-left: x 40..465, y 275..520)
  {
    id: 'Printer-0',
    label: 'Printer-0',
    model: 'Printer-PT',
    site: 'site-a',
    room: 'Admin & Employee Workspace',
    type: 'printer',
    x: 105,
    y: 350,
    role: 'Shared Network Printer Station',
  },
  {
    id: 'PC-1',
    label: 'PC-1',
    model: 'PC-PT',
    site: 'site-a',
    room: 'Admin & Employee Workspace',
    type: 'desktop',
    x: 130,
    y: 465,
    role: 'Admin Workstation 1',
  },
  {
    id: 'PC-2',
    label: 'PC-2',
    model: 'PC-PT',
    site: 'site-a',
    room: 'Admin & Employee Workspace',
    type: 'desktop',
    x: 265,
    y: 465,
    role: 'Admin Workstation 2',
  },
  {
    id: 'PC-3',
    label: 'PC-3',
    model: 'PC-PT',
    site: 'site-a',
    room: 'Admin & Employee Workspace',
    type: 'desktop',
    x: 400,
    y: 465,
    role: 'Admin Workstation 3',
  },

  // C. Secondary Employee Workspace (right wing: x 485..780, y 40..520)
  {
    id: 'Switch-2',
    label: 'Switch-2',
    model: 'Cisco 2960-24TT',
    site: 'site-a',
    room: 'Secondary Employee Workspace',
    type: 'switch',
    x: 545,
    y: 175,
    role: 'Secondary Workspace Access Switch',
  },
  {
    id: 'PC-4',
    label: 'PC-4',
    model: 'PC-PT',
    site: 'site-a',
    room: 'Secondary Employee Workspace',
    type: 'desktop',
    x: 575,
    y: 325,
    role: 'Employee Workstation 4',
  },
  {
    id: 'PC-5',
    label: 'PC-5',
    model: 'PC-PT',
    site: 'site-a',
    room: 'Secondary Employee Workspace',
    type: 'desktop',
    x: 705,
    y: 325,
    role: 'Employee Workstation 5',
  },
  {
    id: 'PC-6',
    label: 'PC-6',
    model: 'PC-PT',
    site: 'site-a',
    room: 'Secondary Employee Workspace',
    type: 'desktop',
    x: 705,
    y: 455,
    role: 'Employee Workstation 6',
  },
  {
    id: 'PC-7',
    label: 'PC-7',
    model: 'PC-PT',
    site: 'site-a',
    room: 'Secondary Employee Workspace',
    type: 'desktop',
    x: 705,
    y: 115,
    role: 'Employee Workstation 7',
  },
];

export const SITE_B_DEVICES: NetworkDevice[] = [
  // A. Network Distribution Room (top-left: x 40..335, y 40..235)
  {
    id: 'Router-2',
    label: 'Router-2',
    model: 'Cisco 2911',
    site: 'site-b',
    room: 'Network Distribution Room',
    type: 'router',
    x: 115,
    y: 105,
    role: 'Branch Office WAN Edge Router',
  },
  {
    id: 'Switch-3',
    label: 'Switch-3',
    model: 'Cisco 2960-24TT',
    site: 'site-b',
    room: 'Network Distribution Room',
    type: 'switch',
    x: 215,
    y: 155,
    role: 'Branch Core Distribution Switch',
  },
  {
    id: 'Access Point-0',
    label: 'Access Point-0',
    model: 'AccessPoint-PT',
    site: 'site-b',
    room: 'Network Distribution Hub (Central)',
    type: 'access-point',
    x: 375,
    y: 255,
    role: 'Central Wireless Access Point',
  },

  // B. Wired Employee Workspace (top-right: x 435..780, y 40..255)
  {
    id: 'Switch-4',
    label: 'Switch-4',
    model: 'Cisco 2960-24TT',
    site: 'site-b',
    room: 'Wired Employee Workspace',
    type: 'switch',
    x: 505,
    y: 155,
    role: 'Wired Workspace Access Switch',
  },
  {
    id: 'PC-8',
    label: 'PC-8',
    model: 'PC-PT',
    site: 'site-b',
    room: 'Wired Employee Workspace',
    type: 'desktop',
    x: 615,
    y: 95,
    role: 'Wired Workstation 8',
  },
  {
    id: 'PC-9',
    label: 'PC-9',
    model: 'PC-PT',
    site: 'site-b',
    room: 'Wired Employee Workspace',
    type: 'desktop',
    x: 725,
    y: 155,
    role: 'Wired Workstation 9',
  },
  {
    id: 'PC-10',
    label: 'PC-10',
    model: 'PC-PT',
    site: 'site-b',
    room: 'Wired Employee Workspace',
    type: 'desktop',
    x: 615,
    y: 220,
    role: 'Wired Workstation 10',
  },

  // C. Wireless Workspace (bottom-left & center: x 40..540, y 280..520)
  {
    id: 'Laptop-1',
    label: 'Laptop-1',
    model: 'Laptop-PT',
    site: 'site-b',
    room: 'Wireless Workspace',
    type: 'laptop',
    x: 115,
    y: 330,
    role: 'Wireless Laptop 1',
  },
  {
    id: 'Laptop-2',
    label: 'Laptop-2',
    model: 'Laptop-PT',
    site: 'site-b',
    room: 'Wireless Workspace',
    type: 'laptop',
    x: 115,
    y: 460,
    role: 'Wireless Laptop 2',
  },
  {
    id: 'Laptop-3',
    label: 'Laptop-3',
    model: 'Laptop-PT',
    site: 'site-b',
    room: 'Wireless Workspace',
    type: 'laptop',
    x: 255,
    y: 460,
    role: 'Wireless Laptop 3',
  },
  {
    id: 'Laptop-4',
    label: 'Laptop-4',
    model: 'Laptop-PT',
    site: 'site-b',
    room: 'Wireless Workspace',
    type: 'laptop',
    x: 395,
    y: 460,
    role: 'Wireless Laptop 4',
  },
  {
    id: 'Laptop-5',
    label: 'Laptop-5',
    model: 'Laptop-PT',
    site: 'site-b',
    room: 'Wireless Workspace',
    type: 'laptop',
    x: 500,
    y: 365,
    role: 'Wireless Laptop 5',
  },

  // D. Fire Safety and IoT Area (bottom-right: x 560..780, y 280..520)
  {
    id: 'FM-1',
    label: 'Fire Monitor (FM-1)',
    model: 'IoT Fire Monitor',
    site: 'site-b',
    room: 'Wired Employee Workspace',
    type: 'fire-monitor',
    x: 694,
    y: 80,
    role: 'Wireless Fire & Smoke Sensor',
  },
  {
    id: 'FS-1',
    label: 'Fire Sprinkler (FS-1)',
    model: 'IoT Fire Sprinkler',
    site: 'site-b',
    room: 'Wireless Workspace',
    type: 'fire-sprinkler',
    x: 288,
    y: 344,
    role: 'Wireless Automated Fire Suppression',
  },
];

export const ALL_DEVICES: NetworkDevice[] = [...SITE_A_DEVICES, ...SITE_B_DEVICES];

export const SITE_A_CONNECTIONS: NetworkConnection[] = [
  {
    id: 'a-r1-s1',
    from: 'Router-1',
    to: 'Switch-1',
    type: 'wired',
    site: 'site-a',
    waypoints: [
      { x: 115, y: 140 },
      { x: 185, y: 140 },
    ],
  },
  {
    id: 'a-s1-srv',
    from: 'Switch-1',
    to: 'Server-PT',
    type: 'wired',
    site: 'site-a',
  },
  {
    id: 'a-s1-prn',
    from: 'Switch-1',
    to: 'Printer-0',
    type: 'wired',
    site: 'site-a',
    waypoints: [
      { x: 185, y: 255 },
      { x: 105, y: 255 },
    ],
  },
  {
    id: 'a-s1-pc1',
    from: 'Switch-1',
    to: 'PC-1',
    type: 'wired',
    site: 'site-a',
    waypoints: [
      { x: 185, y: 255 },
      { x: 185, y: 395 },
      { x: 130, y: 395 },
    ],
  },
  {
    id: 'a-s1-pc2',
    from: 'Switch-1',
    to: 'PC-2',
    type: 'wired',
    site: 'site-a',
    waypoints: [
      { x: 185, y: 255 },
      { x: 265, y: 255 },
    ],
  },
  {
    id: 'a-s1-pc3',
    from: 'Switch-1',
    to: 'PC-3',
    type: 'wired',
    site: 'site-a',
    waypoints: [
      { x: 185, y: 255 },
      { x: 400, y: 255 },
    ],
  },
  {
    id: 'a-s1-s2',
    from: 'Switch-1',
    to: 'Switch-2',
    type: 'wired',
    site: 'site-a',
    label: 'Uplink',
  },
  {
    id: 'a-s2-pc4',
    from: 'Switch-2',
    to: 'PC-4',
    type: 'wired',
    site: 'site-a',
    waypoints: [
      { x: 545, y: 255 },
      { x: 575, y: 255 },
    ],
  },
  {
    id: 'a-s2-pc5',
    from: 'Switch-2',
    to: 'PC-5',
    type: 'wired',
    site: 'site-a',
    waypoints: [
      { x: 545, y: 255 },
      { x: 705, y: 255 },
    ],
  },
  {
    id: 'a-s2-pc6',
    from: 'Switch-2',
    to: 'PC-6',
    type: 'wired',
    site: 'site-a',
    waypoints: [
      { x: 545, y: 255 },
      { x: 638, y: 255 },
      { x: 638, y: 455 },
    ],
  },
  {
    id: 'a-s2-pc7',
    from: 'Switch-2',
    to: 'PC-7',
    type: 'wired',
    site: 'site-a',
    waypoints: [
      { x: 545, y: 115 },
    ],
  },
];

export const SITE_B_CONNECTIONS: NetworkConnection[] = [
  {
    id: 'b-r2-s3',
    from: 'Router-2',
    to: 'Switch-3',
    type: 'wired',
    site: 'site-b',
    waypoints: [
      { x: 115, y: 155 },
    ],
  },
  {
    id: 'b-s3-s4',
    from: 'Switch-3',
    to: 'Switch-4',
    type: 'wired',
    site: 'site-b',
    label: 'Uplink',
  },
  {
    id: 'b-s3-ap0',
    from: 'Switch-3',
    to: 'Access Point-0',
    type: 'wired',
    site: 'site-b',
    waypoints: [
      { x: 215, y: 255 },
    ],
  },
  {
    id: 'b-s4-pc8',
    from: 'Switch-4',
    to: 'PC-8',
    type: 'wired',
    site: 'site-b',
    waypoints: [
      { x: 505, y: 95 },
    ],
  },
  {
    id: 'b-s4-pc9',
    from: 'Switch-4',
    to: 'PC-9',
    type: 'wired',
    site: 'site-b',
  },
  {
    id: 'b-s4-pc10',
    from: 'Switch-4',
    to: 'PC-10',
    type: 'wired',
    site: 'site-b',
    waypoints: [
      { x: 505, y: 220 },
    ],
  },
  // Wireless connections from Access Point-0
  {
    id: 'b-ap0-l1',
    from: 'Access Point-0',
    to: 'Laptop-1',
    type: 'wireless',
    site: 'site-b',
  },
  {
    id: 'b-ap0-l2',
    from: 'Access Point-0',
    to: 'Laptop-2',
    type: 'wireless',
    site: 'site-b',
  },
  {
    id: 'b-ap0-l3',
    from: 'Access Point-0',
    to: 'Laptop-3',
    type: 'wireless',
    site: 'site-b',
  },
  {
    id: 'b-ap0-l4',
    from: 'Access Point-0',
    to: 'Laptop-4',
    type: 'wireless',
    site: 'site-b',
  },
  {
    id: 'b-ap0-l5',
    from: 'Access Point-0',
    to: 'Laptop-5',
    type: 'wireless',
    site: 'site-b',
  },
  {
    id: 'b-ap0-fm1',
    from: 'Access Point-0',
    to: 'FM-1',
    type: 'wireless',
    site: 'site-b',
  },
  {
    id: 'b-ap0-fs1',
    from: 'Access Point-0',
    to: 'FS-1',
    type: 'wireless',
    site: 'site-b',
  },
];

export const WAN_CONNECTION: NetworkConnection = {
  id: 'wan-r1-r2',
  from: 'Router-1',
  to: 'Router-2',
  type: 'wan',
  site: 'wan',
  label: 'WAN CONNECTION',
};

export const ALL_CONNECTIONS: NetworkConnection[] = [
  ...SITE_A_CONNECTIONS,
  ...SITE_B_CONNECTIONS,
  WAN_CONNECTION,
];

export function getConnectedDeviceIds(deviceId: string | null): Set<string> {
  const result = new Set<string>();
  if (!deviceId) return result;
  result.add(deviceId);
  for (const conn of ALL_CONNECTIONS) {
    if (conn.from === deviceId) result.add(conn.to);
    if (conn.to === deviceId) result.add(conn.from);
  }
  return result;
}

export function getDeviceConnections(deviceId: string): NetworkConnection[] {
  return ALL_CONNECTIONS.filter((c) => c.from === deviceId || c.to === deviceId);
}
