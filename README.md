# mvp

## File Management App (Next.js + Postgres)

### Features
- User signup/login
- Upload documents
- View/download documents

### Setup
1. Install dependencies:
   ```powershell
   npm install
   ```
2. Copy `.env.example` to `.env` and update values (especially `DATABASE_URL`).
3. Run Prisma migrations:
   ```powershell
   npx prisma migrate dev --name init
   ```
4. Start the app:
   ```powershell
   npm run dev
   ```

### Usage
- Visit `http://localhost:3000` in your browser.
- Sign up, log in, upload, and view your documents.

### Notes
- Uploaded files are stored in `/public/uploads`.
- Make sure your Postgres server is running and accessible.