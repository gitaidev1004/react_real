# company_full - Expanded starter (client + server)

This archive contains an expanded starter project with:
- Client: Vite + React + Bulma. Pages for posts, qna, files, products, users, chat (UI), admin.
- Server: Express + TypeORM + socket.io (basic). CRUD endpoints for posts/qna/files/products/users.
- Fallback behavior: If DB/TypeORM fails to initialize, server serves static JSON from `server/src/data/*.json`.
  Client also tries API first and falls back to `public/data/*.json` when API requests fail.
- SQL script: `db_schema.sql` contains CREATE TABLE and sample data statements for MySQL 8.

## How to run
1. Start MySQL and create DB (see db_schema.sql) or let TypeORM `synchronize=true` create tables.
2. Server: `cd server && npm install && npm run start`
3. Client: `cd client && npm install && npm run dev`
4. Open http://localhost:5173

Notes:
- Create operations require DB to be available. When running with fallback-only JSON, creates will fail with 503.
- Chat UI is client-only starter; to enable realtime chat ensure server is running (socket.io included).
