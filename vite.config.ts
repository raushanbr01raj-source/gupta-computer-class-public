import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'api-middleware',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (req.url?.startsWith('/api/send-email') && req.method === 'POST') {
            try {
              let body = '';
              for await (const chunk of req) {
                body += chunk;
              }
              const { to, subject, html } = JSON.parse(body);

              const RESEND_API_KEY = process.env.RESEND_API_KEY;
              if (!RESEND_API_KEY) {
                res.statusCode = 500;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ message: 'Server misconfiguration: missing RESEND_API_KEY' }));
                return;
              }

              const response = await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: {
                  "Authorization": `Bearer ${RESEND_API_KEY}`,
                  "Content-Type": "application/json"
                },
                body: JSON.stringify({
                  from: process.env.FROM_EMAIL || "Gupta Computer Class <onboarding@resend.dev>",
                  to: Array.isArray(to) ? to : [to],
                  subject: subject,
                  html: html
                })
              });

              const data = await response.json();
              res.statusCode = response.status;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(data));
              return;
            } catch (error: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ message: error.message || 'Internal Server Error' }));
              return;
            }
          }
          next();
        });
      }
    }
  ],
})
