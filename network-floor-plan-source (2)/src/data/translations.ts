import { DeviceType } from './networkTopology';

export type Language = 'en' | 'id';

export interface TranslationDictionary {
  header: {
    title: string;
    subtitle: string;
    printButton: string;
    downloadButton: string;
    layers: {
      furniture: string;
      cables: string;
      wifi: string;
      labels: string;
    };
  };
  exportModal: {
    title: string;
    subtitle: string;
    close: string;
    optionA: {
      badge: string;
      title: string;
      description: string;
      highlights: string[];
      button: string;
      filename: string;
    };
    optionB: {
      badge: string;
      title: string;
      description: string;
      highlights: string[];
      button: string;
      filename: string;
    };
    note: string;
  };
  tabs: {
    all: { label: string; shortLabel: string };
    frame1: { label: string; shortLabel: string };
    frame2: { label: string; shortLabel: string };
    frame3: { label: string; shortLabel: string };
    frame4: { label: string; shortLabel: string };
  };
  frames: {
    frame1: { number: string; title: string; subtitle: string; badge: string };
    frame2: { number: string; title: string; subtitle: string; badge: string };
    frame3: { number: string; title: string; subtitle: string; badge: string };
    frame4: { number: string; title: string; subtitle: string; badge: string };
  };
  inspector: {
    placeholder: string;
    summary: string;
    siteA: string;
    siteB: string;
    links: string;
    clear: string;
  };
  floorPlan: {
    siteABadge: string;
    siteBBadge: string;
    geographicSeparation: string;
    wanTop: string;
    wanBottom: string;
    siteA: {
      roomA: string;
      networkRack: string;
      sharedPrinter: string;
      roomB: string;
      roomC: string;
      corridor: string;
    };
    siteB: {
      roomA: string;
      distRack: string;
      roomB: string;
      roomC: string;
      roomD: string;
      fireZone: string;
    };
  };
  deviceRooms: Record<string, string>;
  deviceRoles: Record<string, string>;
  deviceDisplayLabels: Partial<Record<string, string>>;
  legend: {
    mediaHeading: string;
    media: {
      wiredTitle: string;
      wiredDesc: string;
      wanTitle: string;
      wanDesc: string;
      wifiTitle: string;
      wifiDesc: string;
    };
    symbolsHeading: string;
    devices: Record<DeviceType, { title: string; category: string; description: string }>;
    matrixHeading: string;
    siteATitle: string;
    siteABadge: string;
    siteBTitle: string;
    siteBBadge: string;
    tags: {
      ethernet: string;
      wifi: string;
      wifiIot: string;
      wan: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    header: {
      title: 'Physical Network Floor Plan Design',
      subtitle: 'Dual-Site Office Infrastructure Blueprint · Cisco Packet Tracer Topology Conversion',
      printButton: 'Print / Export PDF',
      downloadButton: 'Download Project',
      layers: {
        furniture: 'Furniture',
        cables: 'Cables & Links',
        wifi: 'Wi-Fi Zones',
        labels: 'Room Labels',
      },
    },
    exportModal: {
      title: 'Export & Download Project',
      subtitle: 'Choose a portable ZIP package to run locally or deploy to any static web host.',
      close: 'Close',
      optionA: {
        badge: 'OPTION A · SOURCE',
        title: 'Download Source Code',
        description:
          'Complete React 19 + Vite + TypeScript + Tailwind CSS v4 project ready for local development and editing.',
        highlights: [
          'Includes src/, public/, index.html, package.json, tsconfig.json & vite.config.ts',
          'Includes README.md with npm install, dev, build & preview instructions',
          'Excludes node_modules and temporary cache files',
        ],
        button: 'Download Source Code (.zip)',
        filename: 'network-floor-plan-source.zip',
      },
      optionB: {
        badge: 'OPTION B · PRODUCTION',
        title: 'Download Production Website',
        description:
          'Compiled standalone dist/ output with HTML, bundled JS, CSS, and static assets ready for immediate hosting.',
        highlights: [
          'Includes production index.html, compiled CSS & bundled JavaScript',
          'Relative asset paths verified for Netlify, Vercel, GitHub Pages or Nginx',
          'Preserves bilingual switcher & all interactive floor plan features',
        ],
        button: 'Download Production Website (.zip)',
        filename: 'network-floor-plan-dist.zip',
      },
      note: 'Both archives are pre-built and verified from the current project state.',
    },
    tabs: {
      all: { label: 'All Frames (1–4)', shortLabel: 'All Frames' },
      frame1: { label: 'Frame 1 – Complete Network Floor Plan', shortLabel: 'Frame 1: Complete' },
      frame2: { label: 'Frame 2 – Site A: Main Office', shortLabel: 'Frame 2: Site A' },
      frame3: { label: 'Frame 3 – Site B: Branch Office', shortLabel: 'Frame 3: Site B' },
      frame4: { label: 'Frame 4 – Network Infrastructure Legend', shortLabel: 'Frame 4: Legend' },
    },
    frames: {
      frame1: {
        number: 'FRAME 1',
        title: 'Complete Network Floor Plan',
        subtitle:
          'Side-by-side architectural blueprint of Site A (Main Office) and Site B (Branch Office) linked exclusively via Router-1 ↔ WAN ↔ Router-2',
        badge: 'Site A + WAN + Site B',
      },
      frame2: {
        number: 'FRAME 2',
        title: 'Site A – Main Office',
        subtitle:
          'Server & Network Room (Router-1, Switch-1, Server-PT), Admin & Employee Workspace (PC-1..3, Printer-0), and Secondary Workspace (Switch-2, PC-4..7)',
        badge: '12 Devices · 11 Wired Links',
      },
      frame3: {
        number: 'FRAME 3',
        title: 'Site B – Branch Office',
        subtitle:
          'Network Distribution Room (Router-2, Switch-3, Access Point-0), Wired Workspace (Switch-4, PC-8..10), Wireless Workspace (Laptop-1..5), and Fire Safety IoT (FM-1, FS-1)',
        badge: '14 Devices · 6 Wired + 7 Wireless Links',
      },
      frame4: {
        number: 'FRAME 4',
        title: 'Network Infrastructure Legend & Verification Matrix',
        subtitle:
          'Standardized architectural symbols, transmission media color coding, and complete logical topology verification',
        badge: '9 Symbol Types · 25 Verified Connections',
      },
    },
    inspector: {
      placeholder:
        'Hover or click any device on the floor plan to inspect its room placement and logical connections.',
      summary: '26 Devices · 25 Verified Links',
      siteA: 'Site A',
      siteB: 'Site B',
      links: 'Links',
      clear: 'Clear',
    },
    floorPlan: {
      siteABadge: 'SITE A – MAIN OFFICE',
      siteBBadge: 'SITE B – BRANCH OFFICE',
      geographicSeparation: 'GEOGRAPHIC SEPARATION',
      wanTop: 'WAN',
      wanBottom: 'CONNECTION',
      siteA: {
        roomA: 'A. SERVER & NETWORK ROOM',
        networkRack: '19" NETWORK RACK',
        sharedPrinter: 'SHARED PRINTER AREA',
        roomB: 'B. ADMIN & EMPLOYEE WORKSPACE',
        roomC: 'C. SECONDARY EMPLOYEE WORKSPACE',
        corridor: 'MAIN CORRIDOR',
      },
      siteB: {
        roomA: 'A. NETWORK DISTRIBUTION ROOM',
        distRack: 'DISTRIBUTION RACK',
        roomB: 'B. WIRED EMPLOYEE WORKSPACE',
        roomC: 'C. WIRELESS WORKSPACE',
        roomD: 'D. FIRE SAFETY & IoT AREA',
        fireZone: 'FIRE SAFETY & IoT ZONE',
      },
    },
    deviceRooms: {
      'Server & Network Room': 'Server & Network Room',
      'Admin & Employee Workspace': 'Admin & Employee Workspace',
      'Secondary Employee Workspace': 'Secondary Employee Workspace',
      'Network Distribution Room': 'Network Distribution Room',
      'Network Distribution Hub (Central)': 'Network Distribution Hub (Central)',
      'Wired Employee Workspace': 'Wired Employee Workspace',
      'Wireless Workspace': 'Wireless Workspace',
      'Fire Safety & IoT Area': 'Fire Safety & IoT Area',
    },
    deviceRoles: {
      'Router-1': 'Main Office WAN Edge Router',
      'Switch-1': 'Main Distribution Switch',
      'Server-PT': 'Primary Application & File Server',
      'Printer-0': 'Shared Network Printer Station',
      'PC-1': 'Admin Workstation 1',
      'PC-2': 'Admin Workstation 2',
      'PC-3': 'Admin Workstation 3',
      'Switch-2': 'Secondary Workspace Access Switch',
      'PC-4': 'Employee Workstation 4',
      'PC-5': 'Employee Workstation 5',
      'PC-6': 'Employee Workstation 6',
      'PC-7': 'Employee Workstation 7',
      'Router-2': 'Branch Office WAN Edge Router',
      'Switch-3': 'Branch Core Distribution Switch',
      'Access Point-0': 'Central Wireless Access Point',
      'Switch-4': 'Wired Workspace Access Switch',
      'PC-8': 'Wired Workstation 8',
      'PC-9': 'Wired Workstation 9',
      'PC-10': 'Wired Workstation 10',
      'Laptop-1': 'Wireless Laptop 1',
      'Laptop-2': 'Wireless Laptop 2',
      'Laptop-3': 'Wireless Laptop 3',
      'Laptop-4': 'Wireless Laptop 4',
      'Laptop-5': 'Wireless Laptop 5',
      'FM-1': 'Wireless Fire & Smoke Sensor',
      'FS-1': 'Wireless Automated Fire Suppression',
    },
    deviceDisplayLabels: {},
    legend: {
      mediaHeading: 'Connection & Transmission Media',
      media: {
        wiredTitle: 'Solid Blue Line',
        wiredDesc: 'Wired Ethernet connection (Cat6 LAN / Uplink)',
        wanTitle: 'Dashed Orange Line',
        wanDesc: 'WAN connection (Site A Router-1 ↔ Site B Router-2)',
        wifiTitle: 'Dotted Green Line',
        wifiDesc: 'Wireless Wi-Fi & IoT connection (Access Point-0)',
      },
      symbolsHeading: 'Network Infrastructure & Endpoint Symbols (26 Devices Total)',
      devices: {
        router: {
          title: 'Router Icon',
          category: 'Core Infrastructure',
          description: 'Network router (Cisco 2911) — WAN gateway & inter-site routing',
        },
        switch: {
          title: 'Switch Icon',
          category: 'Core Infrastructure',
          description: 'Network switch (Cisco 2960-24TT) — Layer 2 LAN distribution',
        },
        server: {
          title: 'Server Icon',
          category: 'Core Infrastructure',
          description: 'Server infrastructure (Server-PT) — Centralized services',
        },
        desktop: {
          title: 'Desktop Icon',
          category: 'Wired Endpoints',
          description: 'Wired workstation (PC-PT) — Ethernet desk terminal',
        },
        printer: {
          title: 'Printer Icon',
          category: 'Wired Endpoints',
          description: 'Network printer (Printer-PT) — Shared office printing station',
        },
        'access-point': {
          title: 'Access Point Icon',
          category: 'Wireless Infrastructure',
          description: 'Wireless access point (AccessPoint-PT) — Central Wi-Fi hub',
        },
        laptop: {
          title: 'Laptop Icon',
          category: 'Wireless Endpoints',
          description: 'Wireless workstation (Laptop-PT) — Mobile Wi-Fi client',
        },
        'fire-monitor': {
          title: 'Fire Monitor Icon',
          category: 'Fire Safety IoT',
          description: 'Fire monitoring IoT device (FM-1) — Wireless smoke/heat sensor',
        },
        'fire-sprinkler': {
          title: 'Fire Sprinkler Icon',
          category: 'Fire Safety IoT',
          description: 'Fire suppression IoT device (FS-1) — Wireless automated sprinkler',
        },
      },
      matrixHeading: 'Logical Topology Verification Matrix (100% Parity with Cisco Packet Tracer)',
      siteATitle: 'Site A – Main Office',
      siteABadge: '11 Wired Links',
      siteBTitle: 'Site B – Branch Office & WAN',
      siteBBadge: '13 Site B + 1 WAN Link',
      tags: {
        ethernet: 'ETHERNET',
        wifi: 'WI-FI',
        wifiIot: 'WI-FI IoT',
        wan: 'WAN',
      },
    },
  },
  id: {
    header: {
      title: 'Desain Denah Gedung Jaringan Fisik',
      subtitle: 'Cetak Biru Infrastruktur Kantor Dua Lokasi · Konversi Topologi Cisco Packet Tracer',
      printButton: 'Cetak / Ekspor PDF',
      downloadButton: 'Unduh Proyek',
      layers: {
        furniture: 'Furnitur',
        cables: 'Kabel & Koneksi',
        wifi: 'Zona Wi-Fi',
        labels: 'Label Ruangan',
      },
    },
    exportModal: {
      title: 'Ekspor & Unduh Proyek',
      subtitle: 'Pilih paket ZIP portabel untuk dijalankan secara lokal atau diunggah ke hosting statis.',
      close: 'Tutup',
      optionA: {
        badge: 'OPSI A · KODE SUMBER',
        title: 'Unduh Kode Sumber',
        description:
          'Proyek lengkap React 19 + Vite + TypeScript + Tailwind CSS v4 siap untuk pengembangan dan pengeditan lokal.',
        highlights: [
          'Mencakup src/, public/, index.html, package.json, tsconfig.json & vite.config.ts',
          'Mencakup README.md dengan panduan npm install, dev, build & preview',
          'Tidak menyertakan node_modules dan berkas cache sementara',
        ],
        button: 'Unduh Kode Sumber (.zip)',
        filename: 'network-floor-plan-source.zip',
      },
      optionB: {
        badge: 'OPSI B · PRODUKSI',
        title: 'Unduh Situs Web Produksi',
        description:
          'Hasil kompilasi folder dist/ mandiri berisi HTML, JS, CSS, dan aset statis siap langsung di-hosting.',
        highlights: [
          'Mencakup index.html produksi, CSS terkompilasi & JavaScript terbundel',
          'Jalur aset relatif terverifikasi untuk Netlify, Vercel, GitHub Pages, atau Nginx',
          'Mempertahankan pengalih bahasa & semua fitur denah interaktif',
        ],
        button: 'Unduh Situs Web Produksi (.zip)',
        filename: 'network-floor-plan-dist.zip',
      },
      note: 'Kedua arsip telah dibuat dan diverifikasi dari kondisi proyek saat ini.',
    },
    tabs: {
      all: { label: 'Semua Bingkai (1–4)', shortLabel: 'Semua Bingkai' },
      frame1: { label: 'Bingkai 1 – Denah Gedung Jaringan Lengkap', shortLabel: 'Bingkai 1: Lengkap' },
      frame2: { label: 'Bingkai 2 – Lokasi A: Kantor Utama', shortLabel: 'Bingkai 2: Lokasi A' },
      frame3: { label: 'Bingkai 3 – Lokasi B: Kantor Cabang', shortLabel: 'Bingkai 3: Lokasi B' },
      frame4: { label: 'Bingkai 4 – Keterangan Infrastruktur Jaringan', shortLabel: 'Bingkai 4: Keterangan' },
    },
    frames: {
      frame1: {
        number: 'BINGKAI 1',
        title: 'Denah Gedung Jaringan Lengkap',
        subtitle:
          'Cetak biru arsitektural berdampingan dari Lokasi A (Kantor Utama) dan Lokasi B (Kantor Cabang) yang terhubung khusus melalui Router-1 ↔ WAN ↔ Router-2',
        badge: 'Lokasi A + WAN + Lokasi B',
      },
      frame2: {
        number: 'BINGKAI 2',
        title: 'Lokasi A – Kantor Utama',
        subtitle:
          'Ruang Server & Jaringan (Router-1, Switch-1, Server-PT), Area Kerja Admin & Karyawan (PC-1..3, Printer-0), dan Area Kerja Sekunder (Switch-2, PC-4..7)',
        badge: '12 Perangkat · 11 Koneksi Kabel',
      },
      frame3: {
        number: 'BINGKAI 3',
        title: 'Lokasi B – Kantor Cabang',
        subtitle:
          'Ruang Distribusi Jaringan (Router-2, Switch-3, Access Point-0), Area Kerja Kabel (Switch-4, PC-8..10), Area Kerja Nirkabel (Laptop-1..5), dan Keamanan Kebakaran IoT (FM-1, FS-1)',
        badge: '14 Perangkat · 6 Kabel + 7 Nirkabel',
      },
      frame4: {
        number: 'BINGKAI 4',
        title: 'Keterangan Infrastruktur Jaringan & Matriks Verifikasi',
        subtitle:
          'Simbol arsitektural standar, kode warna media transmisi, dan verifikasi lengkap topologi logis',
        badge: '9 Jenis Simbol · 25 Koneksi Terverifikasi',
      },
    },
    inspector: {
      placeholder:
        'Arahkan kursor atau klik perangkat mana saja pada denah gedung untuk memeriksa penempatan ruangan dan koneksi logisnya.',
      summary: '26 Perangkat · 25 Koneksi Terverifikasi',
      siteA: 'Lokasi A',
      siteB: 'Lokasi B',
      links: 'Koneksi',
      clear: 'Hapus',
    },
    floorPlan: {
      siteABadge: 'LOKASI A – KANTOR UTAMA',
      siteBBadge: 'LOKASI B – KANTOR CABANG',
      geographicSeparation: 'PEMISAHAN GEOGRAFIS',
      wanTop: 'KONEKSI',
      wanBottom: 'WAN',
      siteA: {
        roomA: 'A. RUANG SERVER & JARINGAN',
        networkRack: 'RAK JARINGAN 19"',
        sharedPrinter: 'AREA PRINTER BERSAMA',
        roomB: 'B. AREA KERJA ADMIN & KARYAWAN',
        roomC: 'C. AREA KERJA KARYAWAN SEKUNDER',
        corridor: 'KORIDOR UTAMA',
      },
      siteB: {
        roomA: 'A. RUANG DISTRIBUSI JARINGAN',
        distRack: 'RAK DISTRIBUSI',
        roomB: 'B. AREA KERJA KABEL KARYAWAN',
        roomC: 'C. AREA KERJA NIRKABEL',
        roomD: 'D. AREA KEAMANAN KEBAKARAN & IoT',
        fireZone: 'ZONA KEAMANAN KEBAKARAN & IoT',
      },
    },
    deviceRooms: {
      'Server & Network Room': 'Ruang Server & Jaringan',
      'Admin & Employee Workspace': 'Area Kerja Admin & Karyawan',
      'Secondary Employee Workspace': 'Area Kerja Karyawan Sekunder',
      'Network Distribution Room': 'Ruang Distribusi Jaringan',
      'Network Distribution Hub (Central)': 'Pusat Distribusi Jaringan (Tengah)',
      'Wired Employee Workspace': 'Area Kerja Kabel Karyawan',
      'Wireless Workspace': 'Area Kerja Nirkabel',
      'Fire Safety & IoT Area': 'Area Keamanan Kebakaran & IoT',
    },
    deviceRoles: {
      'Router-1': 'Router Tepi WAN Kantor Utama',
      'Switch-1': 'Switch Jaringan Distribusi Utama',
      'Server-PT': 'Server Aplikasi & Berkas Utama',
      'Printer-0': 'Stasiun Printer Jaringan Bersama',
      'PC-1': 'Komputer Kerja Admin 1',
      'PC-2': 'Komputer Kerja Admin 2',
      'PC-3': 'Komputer Kerja Admin 3',
      'Switch-2': 'Switch Jaringan Akses Area Sekunder',
      'PC-4': 'Komputer Kerja Karyawan 4',
      'PC-5': 'Komputer Kerja Karyawan 5',
      'PC-6': 'Komputer Kerja Karyawan 6',
      'PC-7': 'Komputer Kerja Karyawan 7',
      'Router-2': 'Router Tepi WAN Kantor Cabang',
      'Switch-3': 'Switch Jaringan Inti Kantor Cabang',
      'Access Point-0': 'Titik Akses Nirkabel Pusat',
      'Switch-4': 'Switch Jaringan Akses Area Kabel',
      'PC-8': 'Komputer Kerja Kabel 8',
      'PC-9': 'Komputer Kerja Kabel 9',
      'PC-10': 'Komputer Kerja Kabel 10',
      'Laptop-1': 'Laptop Nirkabel 1',
      'Laptop-2': 'Laptop Nirkabel 2',
      'Laptop-3': 'Laptop Nirkabel 3',
      'Laptop-4': 'Laptop Nirkabel 4',
      'Laptop-5': 'Laptop Nirkabel 5',
      'FM-1': 'Sensor Kebakaran & Asap Nirkabel',
      'FS-1': 'Pemadam Kebakaran Otomatis Nirkabel',
    },
    deviceDisplayLabels: {
      'FM-1': 'Monitor Kebakaran (FM-1)',
      'FS-1': 'Sprinkler Kebakaran (FS-1)',
    },
    legend: {
      mediaHeading: 'Media Koneksi & Transmisi',
      media: {
        wiredTitle: 'Garis Biru Solid',
        wiredDesc: 'Koneksi Kabel Ethernet (LAN Cat6 / Uplink)',
        wanTitle: 'Garis Oranye Putus-putus',
        wanDesc: 'Koneksi WAN (Lokasi A Router-1 ↔ Lokasi B Router-2)',
        wifiTitle: 'Garis Hijau Titik-titik',
        wifiDesc: 'Koneksi Nirkabel Wi-Fi & IoT (Access Point-0)',
      },
      symbolsHeading: 'Simbol Infrastruktur Jaringan & Perangkat Akhir (Total 26 Perangkat)',
      devices: {
        router: {
          title: 'Ikon Router',
          category: 'Infrastruktur Inti',
          description: 'Router jaringan (Cisco 2911) — Gerbang WAN & perutean antar-lokasi',
        },
        switch: {
          title: 'Ikon Switch',
          category: 'Infrastruktur Inti',
          description: 'Switch jaringan (Cisco 2960-24TT) — Distribusi LAN Layer 2',
        },
        server: {
          title: 'Ikon Server',
          category: 'Infrastruktur Inti',
          description: 'Infrastruktur server (Server-PT) — Layanan terpusat',
        },
        desktop: {
          title: 'Ikon Desktop',
          category: 'Perangkat Kabel',
          description: 'Komputer kerja kabel (PC-PT) — Terminal meja Ethernet',
        },
        printer: {
          title: 'Ikon Printer',
          category: 'Perangkat Kabel',
          description: 'Printer jaringan (Printer-PT) — Stasiun cetak kantor bersama',
        },
        'access-point': {
          title: 'Ikon Titik Akses',
          category: 'Infrastruktur Nirkabel',
          description: 'Titik akses nirkabel (AccessPoint-PT) — Pusat Wi-Fi terpusat',
        },
        laptop: {
          title: 'Ikon Laptop',
          category: 'Perangkat Nirkabel',
          description: 'Komputer kerja nirkabel (Laptop-PT) — Klien Wi-Fi bergerak',
        },
        'fire-monitor': {
          title: 'Ikon Monitor Kebakaran',
          category: 'IoT Keamanan Kebakaran',
          description: 'Perangkat IoT pemantau kebakaran (FM-1) — Sensor asap/panas nirkabel',
        },
        'fire-sprinkler': {
          title: 'Ikon Sprinkler Kebakaran',
          category: 'IoT Keamanan Kebakaran',
          description: 'Perangkat IoT pemadam kebakaran (FS-1) — Sprinkler otomatis nirkabel',
        },
      },
      matrixHeading: 'Matriks Verifikasi Topologi Logis (100% Sesuai Cisco Packet Tracer)',
      siteATitle: 'Lokasi A – Kantor Utama',
      siteABadge: '11 Koneksi Kabel',
      siteBTitle: 'Lokasi B – Kantor Cabang & WAN',
      siteBBadge: '13 Lokasi B + 1 Koneksi WAN',
      tags: {
        ethernet: 'ETHERNET',
        wifi: 'WI-FI',
        wifiIot: 'WI-FI IoT',
        wan: 'WAN',
      },
    },
  },
};
