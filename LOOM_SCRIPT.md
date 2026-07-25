# LeadDesk Loom Walkthrough — 2 to 3 minutes

## 0:00–0:20 — Introduction

“Hi, I’m Yashwardhan. This is LeadDesk, my full-stack qualification task. It is a responsive lead-capture website with MongoDB persistence and a protected admin pipeline.”

## 0:20–0:50 — Public website

Show the visible logo, navigation, light/dark toggle, responsive landing page, About, FAQ, Contact, Privacy, and Terms pages. Mention the Vercel-inspired ink-and-canvas system and the required Digital Heroes credit in the footer.

## 0:50–1:20 — Form submission

Submit a realistic lead. Briefly point out client-side feedback, then explain that the Express API independently validates the same fields with Zod before storing the lead in MongoDB.

## 1:20–1:50 — Authentication

Open `/admin` in an incognito window to demonstrate that it redirects to login. Sign in using the reviewer credentials. Explain that the account is stored in MongoDB, the password is hashed with bcrypt, and the signed JWT is stored in an HttpOnly cookie.

## 1:50–2:20 — Lead workflow

Show the submitted lead. Search for it, filter by status, and change it from New to Contacted and then Closed. Refresh to prove the database update persisted.

## 2:20–2:40 — SEO and deployment

Show the README and mention unique route metadata, canonical tags, FAQ structured data, sitemap, robots file, favicons, and single-origin deployment for reliable secure cookies.

## 2:40–3:00 — Self-critique

“With another day, I would add notes and assignment history, email notifications, automated API tests, and server-side rendering or pre-rendering for even stronger SEO. I intentionally kept this version focused on the brief’s highest-scoring requirements: end-to-end completeness, backend quality, authentication, validation, and reliable deployment.”
