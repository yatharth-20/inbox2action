# Frontend

Next.js (App Router) and Tailwind CSS interface for Inbox2Action.

## Shared components (`components/`)

| Component | Purpose |
| --- | --- |
| `Navbar.jsx` | Logo, four page links, sign-in button, collapsible mobile menu |
| `Hero.jsx` | Landing banner with headline, two buttons and a sample extracted task |
| `Card.jsx` | Generic card taking `title`, `description`, `image`, `badge`, `meta`, `actionLabel`, `actionHref` |
| `Footer.jsx` | Page links, copyright line and GitHub / email / info icons |

## Routes (`app/`)

- `/` — home page
- `/dashboard` — deadline list with category filter pills
- `/extractor` — placeholder for the Gemini-powered notice reader
- `/about` — project summary and roadmap
- `/login` — sign-in screen shell

## Run locally

```bash
npm install
npm run dev
```
