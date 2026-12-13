# Digital Studio (Next.js)

Multi-page version of the Digital Studio website: GE / EN / RU, dark / light theme, pricing, portfolio, contact form with a small admin page.

## Run locally

```bash
npm install
cp .env.example .env.local    # set ADMIN_PASSWORD
npm run dev
```

Open http://localhost:3000

## Pages
- `/` home (server page + client sections, scroll animations)
- `/portfolio` projects + latest GitHub repos (fetched on the server)
- `/portfolio/[slug]` dynamic route for each project
- `/pricing` plans with tabs
- `/contact` form -> `POST /api/leads` (and chat chooser)
- `/admin` read / update / delete leads (`ADMIN_PASSWORD` required)

Special files: `app/loading.jsx`, `app/error.jsx`, `app/not-found.jsx`, `app/template.jsx` (page transition).

Contact details live in `lib/config.js`. Leads are stored in server memory, so they reset on Vercel cold starts; add a database when you need to keep them.
