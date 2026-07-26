# LeadDesk Mini — Full Stack Development Qualification Task

LeadDesk is a production-minded MERN lead-capture application with a public marketing website and a protected administration workspace.

## Live submission links

Replace these values after deployment:

- Public site: `https://leaddesk-mini-yashwardhan.vercel.app/`
- Admin: `https://leaddesk-mini-yashwardhan.vercel.app/admin`
- GitHub: `https://github.com/Yashwardhan-singh-thakur/LeadDesk-Mini`
- Loom: `https://drive.google.com/file/d/1fr6is0Pz8dr-5n8714fXoiH15pTkDqmj/view?usp=sharing`

## Tech stack

### Frontend

- React 18 + Vite
- Tailwind CSS v4 using the official `@tailwindcss/vite` plugin
- React Router
- CSS-selector-driven dark mode with local storage persistence
- Route-specific SEO metadata and JSON-LD

### Backend

- Node.js + Express
- MongoDB Atlas + Mongoose
- Zod server validation
- JWT authentication in an HttpOnly cookie
- bcrypt password hashing
- Helmet and Express Rate Limit

## Required functionality

- Public lead form: name, email, budget, message
- Client-side and server-side validation
- MongoDB persistence
- `/admin` lead table with search and status filtering
- Status update: New / Contacted / Closed
- Real admin login backed by a database record
- Responsive public pages: Home, About, Contact, FAQ, Privacy Policy, Terms & Conditions
- Light/dark theme toggle
- Mandatory Digital Heroes linked footer credit

## SEO implementation

- Unique page titles and descriptions
- Canonical URLs
- Open Graph and Twitter Card metadata
- `SoftwareApplication` and `FAQPage` JSON-LD
- Semantic headings and internal links
- Generated `sitemap.xml` and `robots.txt`
- Admin pages set to `noindex, nofollow`
- SVG, PNG, ICO, Apple Touch, and web-app favicons
- 1200×630 Open Graph image

Set the final public origin before building:

```bash
VITE_SITE_URL=https://your-real-domain.com npm run build --prefix client
```

On Render/Vercel, add `VITE_SITE_URL` as an environment variable. The prebuild script writes the correct sitemap and robots file.

## Local setup

### 1. Install dependencies

```bash
npm install
npm run install:all
```

### 2. Configure the server

```bash
cp server/.env.example server/.env
```

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/leaddesk
JWT_SECRET=replace-with-a-long-random-secret
ADMIN_NAME=Digital Heroes Reviewer
ADMIN_EMAIL=reviewer@example.com
ADMIN_PASSWORD=ReviewLeadDesk@2026
```

### 3. Run both apps

```bash
npm run dev
```

- Public site: `http://localhost:5173`
- Admin: `http://localhost:5173/admin`
- API: `http://localhost:5000/api/health`

## Data model

### Lead

| Field      | Type   | Rules                           |
| ---------- | ------ | ------------------------------- |
| `name`     | String | required, trimmed, 2–80 chars   |
| `email`    | String | required, lowercase, max 160    |
| `budget`   | Enum   | four approved ranges            |
| `message`  | String | required, 10–1000 chars         |
| `status`   | Enum   | New, Contacted, Closed          |
| `source`   | String | defaults to public landing page |
| timestamps | Date   | created/updated automatically   |

Indexes support recent-first listing, email/status lookup, and text-oriented search fields.

### Admin

| Field          | Type   | Rules                                  |
| -------------- | ------ | -------------------------------------- |
| `name`         | String | required                               |
| `email`        | String | unique, lowercase                      |
| `passwordHash` | String | required, excluded from normal queries |

The bootstrap utility creates the configured admin only when the email does not already exist.

## Authentication approach

1. The login endpoint validates email/password input.
2. The admin record is loaded with its normally hidden password hash.
3. bcrypt compares the submitted password with the stored hash.
4. A signed JWT containing the admin id and role is created for 8 hours.
5. The JWT is stored in an `HttpOnly`, `SameSite=Lax` cookie; production uses `Secure`.
6. Protected middleware verifies the token and reloads the admin from MongoDB.
7. Logout clears the cookie.

This keeps the token unavailable to ordinary browser JavaScript and avoids a hardcoded frontend password.

## API contract

- `POST /api/leads` — public lead creation
- `GET /api/leads?search=&status=&page=` — protected lead list
- `PATCH /api/leads/:id/status` — protected status update
- `POST /api/auth/login` — create admin session
- `POST /api/auth/logout` — clear session
- `GET /api/auth/me` — restore authenticated admin
- `GET /api/health` — service health check

## Deployment

LeadDesk Mini is deployed as two Vercel projects from the same monorepo.

### Frontend

- Platform: Vercel
- Root directory: `client`
- Framework: Vite
- `/api` requests are forwarded to the deployed backend through `client/vercel.json`.

### Backend

- Platform: Vercel
- Root directory: `server`
- Runtime: Node.js
- Database: MongoDB Atlas
- Authentication: JWT stored in an HttpOnly cookie

This deployment structure keeps the React frontend and Express API independently deployable while preserving same-origin browser API requests through the frontend rewrite.

After deployment:

1. Open the site in an incognito window.
2. Submit a new lead.
3. Sign in at `/admin` using the reviewer credentials.
4. Search for the submitted lead.
5. Change its status to Contacted and Closed.
6. Test light/dark mode and all footer pages.
7. Check `/robots.txt`, `/sitemap.xml`, and favicon display.

## Design decisions

1. **Single-origin production deployment:** avoids cross-site cookie complexity and makes reviewer testing more reliable.
2. **Focused three-stage pipeline:** satisfies the task and keeps the workflow explainable instead of adding unnecessary CRM scope.
3. **Vercel-inspired visual system:** near-white/ink surfaces, restrained radius, subtle stacked shadows, mono technical labels, and one hero-scale mesh gradient.
4. **Tailwind v4 CSS-first configuration:** design tokens and the manual dark variant live in `src/index.css`, with no legacy Tailwind config file.
5. **SEO as a system:** reusable route metadata, structured data, canonical tags, generated crawler files, semantic pages, and complete favicon assets.

## AI usage disclosure

AI tools were used to pressure-test the architecture, draft an initial component structure, review validation and authentication edge cases, and compare the implementation against the task checklist. I then changed the product positioning, page hierarchy, SEO copy, design tokens, dark-mode behavior, data flow, security choices, and documentation so the final submission reflects my own technical judgment and can be explained clearly in the interview.

## Important production notes

- Do not commit `.env`.
- Replace sample reviewer credentials before a real launch.
- Replace the training-project legal text with lawyer-reviewed policies for a real business.
- Update `VITE_SITE_URL` to the final public domain before the final build.
