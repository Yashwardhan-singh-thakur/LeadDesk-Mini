# LeadDesk Mini — Submission Summary

**Candidate:** Yashwardhan Singh Thakur  
**Role:** Full Stack Development  
**Product:** LeadDesk — a focused lead-capture and lead-management workspace

## Deliverables

- Public URL: add after deployment
- Admin URL: add after deployment
- GitHub repository: add after push
- Loom walkthrough: add after recording
- Reviewer email: add from deployment environment
- Reviewer password: add from deployment environment

## Task A

The public website captures name, work email, budget range, and project context with client-side validation. The Express API independently validates the payload with Zod and stores valid submissions in MongoDB. The protected admin workspace lists leads, searches by name/email/message, filters by status, and updates New / Contacted / Closed stages.

## Task B

The admin account is a real MongoDB record with a bcrypt password hash. Login creates an eight-hour JWT stored in an HttpOnly cookie. Protected middleware verifies the JWT before lead data can be read or changed. Express serves the Vite build in production so the application and authentication cookie remain on one origin.

## Additional product work

- Tailwind CSS v4 with the official Vite plugin
- Vercel-inspired ink/canvas visual system
- Responsive Home, About, Contact, FAQ, Privacy, and Terms pages
- Light and dark modes with persisted preference
- Route titles, descriptions, canonical tags, Open Graph/Twitter metadata
- SoftwareApplication and FAQPage structured data
- Generated sitemap and robots rules
- SVG/PNG/ICO/Apple Touch/PWA favicon package
- Visible linked Digital Heroes footer credit

## AI usage

AI tools were used to pressure-test the architecture, draft an initial component structure, review validation and authentication edge cases, and compare the implementation against the task checklist. I then changed the product positioning, page hierarchy, SEO copy, design tokens, dark-mode behavior, data flow, security choices, and documentation so the final submission reflects my own technical judgment and can be explained clearly in the interview.
