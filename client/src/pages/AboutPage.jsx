import { ArrowRightIcon } from "../components/Icons.jsx";
import { PageHero } from "../components/PageHero.jsx";
import { SEO } from "../components/SEO.jsx";
import { SiteLayout } from "../components/SiteLayout.jsx";
import { Link } from "react-router-dom";

export function AboutPage() {
  return (
    <SiteLayout>
      <SEO
        title="About LeadDesk"
        description="Learn why LeadDesk was designed as a focused, secure lead management workspace for growing service teams."
        path="/about"
      />
      <PageHero
        eyebrow="About LeadDesk"
        title="A calm system for the work between enquiry and decision."
        description="LeadDesk was designed around a simple belief: small teams should not need enterprise CRM complexity to follow up professionally."
      />
      <section className="section-space">
        <div className="site-container grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">The problem</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.055em]">
              Promising leads get lost when context is scattered.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-neutral-600 dark:text-neutral-400">
            <p>
              For many service teams, a lead starts in a form, moves to an
              inbox, gets copied into a spreadsheet, and then depends on someone
              remembering the next action.
            </p>
            <p>
              LeadDesk brings the important parts into one place: who the
              prospect is, what they need, what they can invest, and where the
              conversation currently stands.
            </p>
          </div>
        </div>
      </section>
      <section className="section-space border-y border-neutral-200 bg-neutral-50 dark:border-white/10 dark:bg-neutral-900/50">
        <div className="site-container">
          <div className="section-heading">
            <p className="eyebrow">Design principles</p>
            <h2>Built to be understood in minutes.</h2>
            <p>Every product decision supports clarity, trust, and action.</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              [
                "Focused by default",
                "Three meaningful stages instead of a configurable maze.",
              ],
              [
                "Secure where it matters",
                "Protected admin access, hashed credentials, JWT sessions, and server validation.",
              ],
              [
                "Useful on every screen",
                "Responsive layouts and accessible controls for desktop, tablet, and mobile.",
              ],
            ].map(([title, text]) => (
              <article className="feature-card" key={title}>
                <h3 className="text-xl font-semibold tracking-[-0.035em]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="site-container rounded-2xl bg-neutral-950 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <p className="eyebrow text-neutral-400">Have a workflow in mind?</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
            Tell us what your team needs to move faster.
          </h2>
          <Link className="button-secondary mt-8" to="/contact">
            Start a conversation <ArrowRightIcon />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
