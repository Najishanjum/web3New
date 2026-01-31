# How to Run — Localhost & Live

## Run on localhost (your computer)

### 1. Open terminal in the project folder

- **Windows:** Open PowerShell or Command Prompt, then:
  ```bash
  cd c:\Users\Lenovo\Downloads\web3New
  ```
- **Mac/Linux:** Open Terminal, then:
  ```bash
  cd /path/to/web3New
  ```

### 2. Install dependencies (first time only)

```bash
npm install
```

Wait until it finishes (can take 1–2 minutes).

### 3. Start the dev server

```bash
npm run dev
```

You should see something like:

```
▲ Next.js 14.x.x
- Local:        http://localhost:3000
```

### 4. Open in browser

Go to: **http://localhost:3000**

The site runs on your machine. Stop the server with `Ctrl+C` in the terminal.

---

## Make it live (deploy online)

### Option A: Vercel (recommended, free)

1. Push your project to **GitHub** (create a repo and push the `web3New` folder).
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New → Project** and import your GitHub repo.
4. Leave settings as default and click **Deploy**.
5. Vercel gives you a URL like `https://your-project.vercel.app` — that’s your live site.

**Optional:** Add a WalletConnect Project ID for production:
- Get one at [cloud.walletconnect.com](https://cloud.walletconnect.com).
- In Vercel: Project → **Settings → Environment Variables**.
- Add: `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` = your project ID.
- Redeploy.

### Option B: Build and run locally as “production”

```bash
npm run build
npm start
```

Then open **http://localhost:3000**. This uses the production build (faster, no hot reload). It’s still only on your computer until you deploy (e.g. Vercel).

### Option C: Other hosts

- **Netlify:** Connect your GitHub repo; build command: `npm run build`, publish directory: `.next` (or use Next.js runtime).
- **Railway / Render:** Connect repo and use `npm run build` and `npm start`.

---

## Quick reference

| Goal              | Command          | Then open              |
|-------------------|------------------|-------------------------|
| Dev (localhost)   | `npm run dev`    | http://localhost:3000  |
| Prod (localhost)  | `npm run build` then `npm start` | http://localhost:3000  |
| Deploy live       | Push to GitHub → Vercel/Netlify  | Your live URL          |
