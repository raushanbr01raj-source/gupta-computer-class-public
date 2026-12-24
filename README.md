# Gupta Computer Class (Public Showcase)

A modern web application for **Gupta Computer Class**, featuring course exploration, academic batch listings, enrollment inquiry forms, certificate generation & verification, and an admin dashboard.

> **Live Website:** https://gupta-computer-class.vercel.app

## Features

- **Course & Batch Explorer:** Browse courses, syllabi, and batch timings with interactive modals.
- **Certificate Generation & Verification:** Generate downloadable certificates with QR verification codes and verify them online.
- **Admin Dashboard:** Manage certificates, toggle certificate status (valid/revoked), and issue new records. (Supports Supabase or out-of-the-box `localStorage` demo mode.)
- **Inquiry & Email Notifications:** Serverless `/api/send-email` endpoint powered by Resend with honeypot bot protection.
- **Responsive UI & Dark Mode:** Built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide Icons
- **Backend / Services:** Vercel Serverless Functions (`api/send-email.ts`), Supabase (optional), Resend API
- **Certificates:** `qrcode.react`, `html2canvas`, `jspdf`

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Environment Variables

See [`.env.example`](./.env.example) for the complete list of optional/required variables:

| Variable | Description |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL (optional; falls back to demo `localStorage` mode) |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon/publishable key |
| `VITE_ADMIN_PASSCODE` | Passcode for the Admin Portal (defaults to `demo1234` in demo mode) |
| `VITE_ADMIN_EMAIL` | Admin notification & OTP email address |
| `VITE_CONTACT_PHONE` | Contact phone displayed in email templates |
| `RESEND_API_KEY` | Server-side Resend API key for `/api/send-email` |
| `FROM_EMAIL` | Verified sender address for outbound emails |

## Security Note

This is a sanitized public repository created with a fresh commit history. Sensitive credentials, environment files, local tooling (`node-env/`, `.vscode/`), and internal configuration are excluded.
