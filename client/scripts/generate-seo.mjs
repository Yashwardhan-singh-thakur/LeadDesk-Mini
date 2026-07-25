import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const siteUrl = (
  process.env.VITE_SITE_URL || "https://leaddesk-mini.vercel.app"
).replace(/\/$/, "");
const publicDir = resolve("public");
const rootDir = resolve(".");
const lastModified = "2026-07-25";

const pages = [
  {
    path: "/",
    title: "LeadDesk — Turn project enquiries into clear next steps",
    description:
      "LeadDesk is a secure lead management workspace that helps service teams capture qualified enquiries, manage follow-ups, and keep opportunities moving.",
  },
  {
    path: "/about",
    title: "About LeadDesk | LeadDesk",
    description:
      "Learn why LeadDesk was designed as a focused, secure lead management workspace for growing service teams.",
  },
  {
    path: "/contact",
    title: "Contact LeadDesk | LeadDesk",
    description:
      "Share your web application or lead management requirements with LeadDesk and start a focused project conversation.",
  },
  {
    path: "/faq",
    title: "LeadDesk FAQ",
    description:
      "Answers about LeadDesk lead capture, MongoDB storage, JWT authentication, admin search, lead statuses, privacy, and future expansion.",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | LeadDesk",
    description:
      "Read how LeadDesk collects, stores, protects, and uses information submitted through its lead capture form.",
  },
  {
    path: "/terms",
    title: "Terms & Conditions | LeadDesk",
    description:
      "Review the terms that govern use of the LeadDesk lead-capture and administration demonstration.",
  },
];

const privatePages = [
  {
    path: "/admin",
    title: "Lead pipeline | LeadDesk",
    description: "Protected LeadDesk administration workspace.",
  },
  {
    path: "/admin/login",
    title: "Admin login | LeadDesk",
    description: "Secure LeadDesk administrator login.",
  },
];

const faqs = [
  [
    "What is LeadDesk?",
    "LeadDesk is a lightweight lead-capture and lead-management web application with a searchable administration pipeline.",
  ],
  [
    "Who is LeadDesk designed for?",
    "LeadDesk is designed for agencies, freelancers, consultants, studios, and small service teams.",
  ],
  [
    "Is the admin dashboard protected?",
    "Yes. LeadDesk uses a database-backed administrator, bcrypt password hashing, and a time-limited JWT in an HttpOnly cookie.",
  ],
];

function escapeAttribute(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function shell(page, { noindex = false } = {}) {
  const canonical = `${siteUrl}${page.path === "/" ? "" : page.path}`;
  const structuredData =
    page.path === "/faq"
      ? `<script type="application/ld+json">${JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        })}</script>`
      : "";

  return `<!doctype html>
<html lang="en" class="scheme-light dark:scheme-dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#0a0a0a" media="(prefers-color-scheme: dark)" />
    <meta name="description" content="${escapeAttribute(page.description)}" />
    <meta name="robots" content="${noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large"}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="LeadDesk" />
    <meta property="og:title" content="${escapeAttribute(page.title)}" />
    <meta property="og:description" content="${escapeAttribute(page.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${siteUrl}/og-image.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttribute(page.title)}" />
    <meta name="twitter:description" content="${escapeAttribute(page.description)}" />
    <meta name="twitter:image" content="${siteUrl}/og-image.png" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
    <link rel="shortcut icon" href="/favicon.ico" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    ${structuredData}
    <script>
      (() => {
        const saved = localStorage.getItem("leaddesk-theme");
        const dark = saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
        document.documentElement.classList.toggle("dark", dark);
      })();
    </script>
    <title>${page.title}</title>
  </head>
  <body>
    <div id="root"></div>
    <noscript>LeadDesk requires JavaScript to display this page and manage secure lead workflows.</noscript>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>\n`;
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((page) => `  <url>\n    <loc>${siteUrl}${page.path}</loc>\n    <lastmod>${lastModified}</lastmod>\n    <changefreq>${page.path === "/" ? "weekly" : "monthly"}</changefreq>\n    <priority>${page.path === "/" ? "1.0" : "0.7"}</priority>\n  </url>`).join("\n")}
</urlset>\n`;

const robots = `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

await Promise.all([
  writeFile(resolve(publicDir, "sitemap.xml"), sitemap),
  writeFile(resolve(publicDir, "robots.txt"), robots),
]);

for (const page of [
  ...pages.filter((item) => item.path !== "/"),
  ...privatePages,
]) {
  const directory = resolve(rootDir, page.path.slice(1));
  await mkdir(directory, { recursive: true });
  await writeFile(
    resolve(directory, "index.html"),
    shell(page, { noindex: page.path.startsWith("/admin") }),
  );
}

console.log(`SEO files and route shells generated for ${siteUrl}`);
