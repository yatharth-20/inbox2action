# Frontend — Inbox2Action

Next.js (App Router) + Tailwind CSS frontend for **Inbox2Action**.

## Core Components (`components/`)

- `Navbar.jsx` — Brand logo, 4 navigation links (`Home`, `Dashboard`, `AI Extractor`, `About`), `Sign In` action, and responsive mobile drawer.
- `Hero.jsx` — Headline, subheadline, primary & secondary CTAs, and an extracted task preview card.
- `Card.jsx` — Reusable card component accepting `title`, `description`, `image`, `badge`, `meta`, `actionLabel`, and `actionHref`.
- `Footer.jsx` — Navigation links, copyright, and GitHub / Email / Web icons.

## App Router Pages (`app/`)

- `/` — Home page composing `Navbar`, `Hero`, `Card` grids, and `Footer`
- `/dashboard` — Deadline Dashboard & category filter shell
- `/extractor` — AI Notice Extractor shell (Google Gemini API integration planned)
- `/about` — Project overview & tech stack roadmap
- `/login` — Sign In route shell (JWT role-based auth planned)

## Running Locally

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
