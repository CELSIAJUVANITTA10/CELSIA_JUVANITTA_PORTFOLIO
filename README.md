# Celsia Portfolio (React + Vite)

Same PCB / circuit-trace dark theme as the HTML version, rebuilt as a componentized React app.

## Folder structure

```
celsia-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Assembles all sections
    ├── index.css           # Theme tokens + all styling (same colors as before)
    ├── data/
    │   └── content.js       # ALL your text lives here — edit this file to update content
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Education.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── Achievements.jsx
        ├── Certifications.jsx
        └── Footer.jsx
```

## 1. Run it locally

```bash
cd celsia-portfolio
npm install
npm run dev
```

Open the local URL it prints (usually `http://localhost:5173`).

## 2. Add your real links

Open `src/data/content.js` and replace the `#` placeholders:

```js
contact: {
  email: 'celsiajames2005@gmail.com',
  phone: '7010051120',
  leetcode: 'https://leetcode.com/your-username',
  linkedin: 'https://linkedin.com/in/your-username',
  github: 'https://github.com/your-username',
},
```

## 3. Build for production

```bash
npm run build
```

This creates a `dist/` folder — the static site ready to deploy.

## 4. Deploy (pick one)

### Option A — Vercel (recommended, easiest for Vite)
1. Push this folder to a GitHub repo.
2. Go to vercel.com → **Add New Project** → import the repo.
3. Vercel auto-detects Vite: Build command `npm run build`, Output directory `dist`.
4. Click **Deploy**. You'll get a live URL in ~1 minute.

Or via CLI:
```bash
npm i -g vercel
vercel
```

### Option B — Netlify
1. Push to GitHub, or drag-and-drop the `dist/` folder at app.netlify.com/drop.
2. If using GitHub: Build command `npm run build`, Publish directory `dist`.

### Option C — GitHub Pages
```bash
npm install gh-pages --save-dev
```
Add to `package.json`:
```json
"homepage": "https://<your-username>.github.io/celsia-portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
Then:
```bash
npm run deploy
```
Enable GitHub Pages in repo Settings → Pages → source: `gh-pages` branch.
