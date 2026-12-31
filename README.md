<div align="center">

# Gupta Computer Class — Web Application

Modern, responsive web platform for **Gupta Computer Class** — built with **React 19, TypeScript, Vite, Tailwind CSS, and Supabase** *(public sanitized showcase with no secrets or private history)*.

[![Live Site](https://img.shields.io/badge/Live_Demo-guptacomputerclass.com-f59e0b?style=for-the-badge&logo=vercel&logoColor=white)](https://www.guptacomputerclass.com)
![React 19](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

</div>

---

## Highlights
- **Modern Frontend:** React 19 + TypeScript + Vite with responsive Tailwind CSS styling and Lucide icons.
- **Smooth Motion UI:** Animated transitions and interactive components powered by `framer-motion`.
- **Cloud Backend & API:** Supabase integration (`@supabase/supabase-js`) alongside serverless Vercel API routes (`api/`).
- **Documents & Verification:** Built-in QR code support (`qrcode.react`) and PDF export (`jspdf`, `html2canvas`).
- **Production Ready:** Deployed on Vercel with ESLint and strict TypeScript config.

## Project Structure

```text
gupta-computer-class-public/
├── api/                 # Serverless API functions
├── public/              # Static assets
├── src/                 # React & TypeScript application source
├── .env.example         # Environment variable template
├── tailwind.config.js   # Tailwind CSS configuration
├── vercel.json          # Vercel deployment configuration
└── vite.config.ts       # Vite bundler configuration
```

## Run Locally

```bash
git clone https://github.com/raushanbr01raj-source/gupta-computer-class-public.git
cd gupta-computer-class-public
npm install
cp .env.example .env
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run ESLint checks |
| `npm run preview` | Preview production build locally |

---

## Author
**Raushan Raj** — [@raushanbr01raj-source](https://github.com/raushanbr01raj-source)
