# DevFolio 🚀

A beautiful developer portfolio generator built with **Next.js 15**, **Tailwind CSS**, and **SQLite**.

> No account needed. No API keys. Free forever.

---

## ✨ Features

- **Multi-step form** — fill in your info step-by-step
- **Live shareable page** — your portfolio lives at `/your-username`
- **All sections** — Landing, About, Skills, Experience, Projects
- **SQLite backend** — zero config database, works out of the box
- **Beautiful dark UI** — custom design with DM Serif Display fonts
- **Copy link sharing** — one click to share your portfolio
- **Explore page** — browse all portfolios at `/explore`
- **Available for work badge** — green pulse indicator

---

## 🛠 Tech Stack

| Tech | Purpose |
|------|---------|
| Next.js 15 (App Router) | Framework |
| Tailwind CSS | Styling |
| SQLite + better-sqlite3 | Database |
| Lucide React | Icons |
| Google Fonts (DM Serif Display + DM Sans) | Typography |

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

### 3. Open your browser

```
http://localhost:3000
```

---

## 📁 Project Structure

```
devfolio/
├── app/
│   ├── page.js              # Landing page (homepage)
│   ├── layout.js            # Root layout + global styles
│   ├── globals.css          # Tailwind + custom CSS
│   ├── create/
│   │   └── page.js          # Multi-step portfolio creation form
│   ├── explore/
│   │   └── page.js          # Browse all portfolios
│   ├── [username]/
│   │   └── page.js          # Individual portfolio page
│   └── api/
│       ├── portfolio/
│       │   └── route.js     # GET + POST portfolio
│       └── portfolios/
│           └── route.js     # GET all portfolios
├── lib/
│   └── db.js                # SQLite database helpers
├── tailwind.config.js
├── next.config.js
└── package.json
```

---

## 🧭 Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, features, CTA |
| `/create` | Multi-step portfolio creation form |
| `/explore` | Browse all created portfolios |
| `/:username` | Individual portfolio page |

---

## 📊 Database

The SQLite database (`devfolio.db`) is created automatically on first run in the project root. No setup needed!

Schema:
```sql
CREATE TABLE portfolios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  data TEXT NOT NULL,          -- JSON blob with all portfolio data
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🎨 Design System

- **Font**: DM Serif Display (headings) + DM Sans (body) + JetBrains Mono (code)
- **Colors**: Dark ink `#0a0a0f`, Paper `#f5f0e8`, Accent orange `#e85d26`
- **Style**: Editorial dark theme with noise texture + gradient mesh

---

## 🚀 Deploy to Vercel

> Note: SQLite works perfectly for local dev. For production, consider switching the DB layer to Turso (libSQL) or PlanetScale for persistent storage.

```bash
npm run build
```

---

## 💡 Extend It

Ideas to add next:
- [ ] Edit portfolio (auth via magic link or username+password)
- [ ] Custom themes / color schemes
- [ ] PDF export / resume download
- [ ] Contact form on portfolio page
- [ ] Portfolio analytics (view count)
- [ ] GitHub stats integration (public API, no key!)
