# Physical Network Floor Plan Design

Interactive dual-site office network infrastructure floor plan built with **React 19**, **Vite**, **TypeScript**, and **Tailwind CSS v4**, featuring bilingual support (**English** and **Bahasa Indonesia**).

## Requirements

- **Node.js** (v18+ or v20+ recommended)
- **npm** (included with Node.js)

## How to Run Locally

1. Extract the project archive and open a terminal in the project folder.
2. Install dependencies:

```bash
npm install
```

3. Start the local development server:

```bash
npm run dev
```

4. Open the local URL shown in your terminal (for example, `http://localhost:5173` or `http://localhost:8443`).

## How to Build the Website

To compile a standalone, production-ready static website:

```bash
npm run build
```

The compiled production website—including `index.html`, bundled JavaScript files, compiled CSS files, and static assets—is placed inside the **`dist/`** directory. You can deploy the contents of `dist/` directly to any static web hosting service (such as Netlify, Vercel, GitHub Pages, Nginx, or Apache).

## How to Preview the Production Build

After running `npm run build`, you can preview the `dist/` production build locally with:

```bash
npm run preview
```

## Included Features

- **Frame 1 – Complete Network Floor Plan**: Side-by-side Site A (Main Office) and Site B (Branch Office) connected exclusively via `Router-1 ↔ WAN ↔ Router-2`.
- **Frame 2 – Site A: Main Office**: Server & Network Room, Admin & Employee Workspace, and Secondary Employee Workspace with 12 devices and 11 wired Ethernet links.
- **Frame 3 – Site B: Branch Office**: Network Distribution Room, Wired Employee Workspace, Wireless Workspace, and Fire Safety & IoT Area with 14 devices, 6 wired links, and 7 wireless links.
- **Frame 4 – Network Infrastructure Legend**: Standardized symbols, color-coded transmission media, and logical topology verification matrix.
- **Bilingual Interface**: Instant switching between **English** and **Bahasa Indonesia**.
- **Interactive Controls**: Layer visibility toggles, device connection highlighting, and PDF/Print export.
