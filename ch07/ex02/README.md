# ex02 - Build & Deploy Demo

This project demonstrates:
- Vite + React app with routes and code-splitting
- Netlify / Vercel config files (`netlify.toml`, `vercel.json`), and `_redirects` for SPA fallback
- GitHub Actions CI workflow example (.github/workflows/ci.yml)
- Web Vitals reporting and Sentry init (reads VITE_SENTRY_DSN)
- .env.example for env var guidance

Run locally:
1. npm install
2. npm run dev
3. npm run build (produces dist/ for deployment)

Deployment notes included in README.
