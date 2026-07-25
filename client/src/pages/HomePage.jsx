import { Link } from "react-router-dom";
import { ArrowRightIcon, CheckIcon } from "../components/Icons.jsx";
import { LeadForm } from "../components/LeadForm.jsx";
import { SEO } from "../components/SEO.jsx";
import { SiteLayout } from "../components/SiteLayout.jsx";

const features = [
  [
    "01",
    "Qualified lead capture",
    "Ask for the context, budget, and contact details your team needs before the first call.",
  ],
  [
    "02",
    "Validation on both sides",
    "Helpful browser feedback is backed by strict server-side validation and safe payload limits.",
  ],
  [
    "03",
    "A real MongoDB pipeline",
    "Every enquiry is stored with timestamps, status, and searchable project context.",
  ],
  [
    "04",
    "Fast search and filters",
    "Find a lead by name, email, message, or stage without digging through spreadsheets.",
  ],
  [
    "05",
    "Three clear stages",
    "Move every opportunity through New, Contacted, and Closed with one visible action.",
  ],
  [
    "06",
    "Protected admin workspace",
    "JWT authentication, password hashing, secure cookies, and rate-limited login protect the dashboard.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "LeadDesk",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: "A focused lead management workspace for growing service teams.",
};

export function HomePage() {
  return (
    <SiteLayout>
      <SEO
        title="LeadDesk — Turn project enquiries into clear next steps"
        description="LeadDesk is a secure lead management workspace that helps service teams capture qualified enquiries, manage follow-ups, and keep opportunities moving."
        path="/"
        structuredData={structuredData}
      />

      <section className="relative overflow-hidden border-b border-neutral-200 dark:border-white/10">
        <div className="mesh-orb -top-44 left-1/2 h-[38rem] w-[68rem] -translate-x-1/2 opacity-55 dark:opacity-35" />
        <div className="site-container relative grid items-center gap-14 py-20 lg:grid-cols-[1.05fr_.95fr] lg:py-28 xl:py-36">
          <div>
            <div className="announcement-pill">
              <span className="size-1.5 rounded-full bg-cyan-400" /> Built for
              focused service teams
            </div>
            <h1 className="mt-7 max-w-3xl text-balance text-5xl font-semibold leading-[.98] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
              Turn every project enquiry into a clear next step.
            </h1>
            <p className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-neutral-600 dark:text-neutral-400">
              LeadDesk captures serious client enquiries and gives your team one
              calm, secure workspace to qualify, contact, and close them.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="button-primary justify-center" to="/contact">
                Start a project <ArrowRightIcon />
              </Link>
              <a className="button-secondary justify-center" href="#workflow">
                See the workflow
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-neutral-600 dark:text-neutral-400">
              {["Real database", "Secure admin login", "Fast lead search"].map(
                (item) => (
                  <span className="inline-flex items-center gap-2" key={item}>
                    <span className="flex size-5 items-center justify-center rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950">
                      <CheckIcon className="size-3" />
                    </span>
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>
          <PipelinePreview />
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-neutral-50 dark:border-white/10 dark:bg-neutral-900/50">
        <div className="site-container grid divide-y divide-neutral-200 py-1 dark:divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            ["1 workspace", "for every enquiry"],
            ["3 stages", "from new to closed"],
            ["0 guesswork", "about the next action"],
          ].map(([value, label]) => (
            <div className="px-6 py-7 text-center" key={value}>
              <strong className="block text-2xl font-semibold tracking-[-0.04em]">
                {value}
              </strong>
              <span className="mt-1 block text-sm text-neutral-500 dark:text-neutral-400">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-space" id="features">
        <div className="site-container">
          <div className="section-heading">
            <p className="eyebrow">A smaller, clearer CRM</p>
            <h2>
              Everything needed to move a lead forward. Nothing that slows the
              team down.
            </h2>
            <p>
              LeadDesk keeps the workflow intentionally focused so small teams
              can respond quickly without learning a complex sales platform.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([number, title, description]) => (
              <article className="feature-card" key={number}>
                <span className="font-mono text-xs text-neutral-400">
                  {number}
                </span>
                <h3 className="mt-8 text-xl font-semibold tracking-[-0.035em]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section-space border-y border-neutral-200 bg-neutral-950 text-white dark:border-white/10"
        id="workflow"
      >
        <div className="site-container grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-neutral-400">The workflow</p>
            <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
              Three steps. One accountable next move.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-neutral-400">
              Clear stages help a team act on the right lead without losing
              context between tools.
            </p>
          </div>
          <ol className="space-y-4">
            {[
              [
                "01",
                "Capture",
                "A prospect shares their goals, budget, email, and the challenge behind the project.",
              ],
              [
                "02",
                "Qualify",
                "The admin searches the pipeline, reviews context, and decides the next response.",
              ],
              [
                "03",
                "Progress",
                "The team updates the lead from New to Contacted and finally Closed.",
              ],
            ].map(([n, title, text]) => (
              <li
                className="rounded-xl border border-white/10 bg-white/[.04] p-6 sm:p-8"
                key={n}
              >
                <span className="font-mono text-xs text-neutral-500">{n}</span>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.04em]">
                  {title}
                </h3>
                <p className="mt-3 leading-7 text-neutral-400">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-space" id="contact">
        <div className="site-container grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">Start with context</p>
            <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
              Tell us what you want to build.
            </h2>
            <p className="mt-5 text-lg leading-8 text-neutral-600 dark:text-neutral-400">
              Share the outcome, rough budget, and challenge. A useful brief
              helps us give you a useful first response.
            </p>
            <div className="mt-8 rounded-xl border border-neutral-200 bg-neutral-50 p-5 dark:border-white/10 dark:bg-neutral-900">
              <strong className="text-sm font-medium">
                What happens next?
              </strong>
              <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                Your enquiry enters the LeadDesk pipeline for review and
                follow-up.
              </p>
            </div>
          </div>
          <LeadForm />
        </div>
      </section>
    </SiteLayout>
  );
}

function PipelinePreview() {
  return (
    <div className="relative mx-auto w-full max-w-xl rounded-2xl border border-neutral-200 bg-white p-4 shadow-float dark:border-white/10 dark:bg-neutral-900 sm:p-6">
      <div className="flex items-start justify-between border-b border-neutral-200 pb-5 dark:border-white/10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
            Lead pipeline
          </p>
          <strong className="mt-1 block text-lg tracking-[-0.03em]">
            Today’s overview
          </strong>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
          <span className="size-1.5 rounded-full bg-emerald-500" /> Live
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 py-5 sm:gap-3">
        {[
          ["New", "12"],
          ["Contacted", "7"],
          ["Closed", "4"],
        ].map(([label, value]) => (
          <div
            className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-white/10 dark:bg-neutral-950"
            key={label}
          >
            <span className="block text-xs text-neutral-500">{label}</span>
            <strong className="mt-1 block text-2xl tracking-[-0.04em]">
              {value}
            </strong>
          </div>
        ))}
      </div>
      <div className="space-y-2">
        {[
          ["AM", "Aarav Mehta", "Website redesign", "New"],
          ["SK", "Sofia Kim", "Growth dashboard", "Contacted"],
          ["JR", "Jon Reed", "Commerce build", "Closed"],
        ].map(([initial, name, project, status]) => (
          <div
            className="grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-lg border border-neutral-200 p-3 dark:border-white/10"
            key={name}
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold dark:bg-neutral-800">
              {initial}
            </span>
            <div className="min-w-0">
              <strong className="block truncate text-sm font-medium">
                {name}
              </strong>
              <span className="block truncate text-xs text-neutral-500">
                {project}
              </span>
            </div>
            <span className={`status-badge status-${status.toLowerCase()}`}>
              {status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
