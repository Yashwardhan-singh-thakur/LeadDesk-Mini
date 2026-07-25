import { LeadForm } from "../components/LeadForm.jsx";
import { PageHero } from "../components/PageHero.jsx";
import { SEO } from "../components/SEO.jsx";
import { SiteLayout } from "../components/SiteLayout.jsx";

export function ContactPage() {
  return (
    <SiteLayout>
      <SEO
        title="Contact LeadDesk"
        description="Share your web application or lead management requirements with LeadDesk and start a focused project conversation."
        path="/contact"
      />
      <PageHero
        eyebrow="Contact"
        title="Bring the challenge. We will start with the right questions."
        description="Share enough context for a useful first response: the outcome, audience, timing, and rough budget."
      />
      <section className="section-space">
        <div className="site-container grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:items-start">
          <aside className="space-y-4 lg:sticky lg:top-28">
            {[
              [
                "Response",
                "Your enquiry is reviewed from the secure admin workspace.",
              ],
              [
                "Useful context",
                "Include the business outcome, current challenge, and ideal timeline.",
              ],
              [
                "Privacy",
                "We only use submitted information to respond to your enquiry.",
              ],
            ].map(([title, text]) => (
              <div
                className="rounded-xl border border-neutral-200 p-5 dark:border-white/10"
                key={title}
              >
                <h2 className="text-sm font-medium">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                  {text}
                </p>
              </div>
            ))}
          </aside>
          <LeadForm />
        </div>
      </section>
    </SiteLayout>
  );
}
