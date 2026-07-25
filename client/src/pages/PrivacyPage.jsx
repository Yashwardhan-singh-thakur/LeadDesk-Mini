import { PageHero } from "../components/PageHero.jsx";
import { SEO } from "../components/SEO.jsx";
import { SiteLayout } from "../components/SiteLayout.jsx";

const sections = [
  [
    "Information we collect",
    "When you submit a project enquiry, LeadDesk collects the name, email address, budget range, and message you provide. Basic technical logs may also be produced by the hosting provider for security and reliability.",
  ],
  [
    "How information is used",
    "Submitted information is used to review the enquiry, respond to the sender, manage the lead pipeline, protect the service, and improve the reliability of the application.",
  ],
  [
    "Storage and security",
    "Lead data is stored in MongoDB. Administrative access is protected through hashed credentials and a time-limited JWT session stored in an HttpOnly cookie. No internet service can guarantee absolute security.",
  ],
  [
    "Sharing",
    "LeadDesk does not sell submitted personal information. Data may be processed by infrastructure providers that host the application or database, subject to their own terms and safeguards.",
  ],
  [
    "Retention",
    "Information is retained only for as long as reasonably necessary to respond to the enquiry, maintain the project pipeline, meet legal obligations, or protect the service.",
  ],
  [
    "Your choices",
    "You may request access, correction, or deletion of information associated with your enquiry by using the contact form and clearly describing your request.",
  ],
  [
    "Cookies and local storage",
    "The admin login uses an essential HttpOnly authentication cookie. The public interface stores the selected light or dark theme in local storage. LeadDesk does not use advertising cookies.",
  ],
  [
    "Updates",
    "This policy may be updated as the application changes. The effective date below indicates the latest published version.",
  ],
];

export function PrivacyPage() {
  return (
    <SiteLayout>
      <SEO
        title="Privacy Policy"
        description="Read how LeadDesk collects, stores, protects, and uses information submitted through its lead capture form."
        path="/privacy"
      />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Effective 25 July 2026. This policy explains how information submitted through LeadDesk is handled."
      />
      <LegalSections sections={sections} />
    </SiteLayout>
  );
}

export function LegalSections({ sections }) {
  return (
    <section className="section-space">
      <div className="site-container max-w-3xl">
        <div className="space-y-10">
          {sections.map(([title, text]) => (
            <section key={title}>
              <h2 className="text-2xl font-semibold tracking-[-0.04em]">
                {title}
              </h2>
              <p className="mt-3 leading-7 text-neutral-600 dark:text-neutral-400">
                {text}
              </p>
            </section>
          ))}
        </div>
        <div className="mt-12 rounded-xl border border-neutral-200 bg-neutral-50 p-5 text-sm leading-6 text-neutral-600 dark:border-white/10 dark:bg-neutral-900 dark:text-neutral-400">
          <strong className="text-neutral-900 dark:text-white">
            Training-project notice:
          </strong>{" "}
          LeadDesk is a qualification-task demonstration. Replace policy details
          and contact information with reviewed production terms before using it
          for a real business.
        </div>
      </div>
    </section>
  );
}
