# GTBank Demo (ex03)
Vite + React demo banking app (mocked).

## Install
```bash
npm install
npm run dev
```

## Notes
- This project uses `public/mock.json` as the fallback data source when no real backend is available.
- The Chat / "Veteran Bank Advisor" chatbot uses OpenAI ChatCompletion API from the client for demo purposes — you should proxy this through a backend in production and set your API key there.
- To build for production: `npm run build` then `npm run preview` to serve the build.
