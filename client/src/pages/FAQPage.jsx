import { PageHero } from "../components/PageHero.jsx";
import { SEO } from "../components/SEO.jsx";
import { SiteLayout } from "../components/SiteLayout.jsx";

export const faqs = [
  [
    "What is LeadDesk?",
    "LeadDesk is a lightweight lead-capture and lead-management web application. It stores project enquiries in MongoDB and gives an authenticated administrator a searchable pipeline with New, Contacted, and Closed stages.",
  ],
  [
    "Who is LeadDesk designed for?",
    "It is designed for agencies, freelancers, consultants, studios, and small service teams that need a clearer process between receiving an enquiry and deciding the next action.",
  ],
  [
    "How are leads captured?",
    "A prospect submits their name, email, budget range, and project message. The form validates inputs in the browser, while the server independently validates and limits the payload before saving it.",
  ],
  [
    "Is the admin dashboard protected?",
    "Yes. The admin account is stored in the database with a bcrypt password hash. Successful login creates a time-limited JWT stored in an HttpOnly cookie, and protected API routes verify that token.",
  ],
  [
    "Can administrators search and filter leads?",
    "Yes. Administrators can search by name, email, or message and filter the pipeline by New, Contacted, or Closed status.",
  ],
  [
    "Does LeadDesk support dark mode?",
    "Yes. The interface includes a light and dark theme toggle. The preference is saved locally and the first visit respects the device theme.",
  ],
  [
    "What happens after I submit the contact form?",
    "The enquiry is stored in the LeadDesk database and appears in the protected admin pipeline for review and follow-up.",
  ],
  [
    "Can the workflow be expanded later?",
    "Yes. The current scope is intentionally focused, but the data model and API can be extended with notes, owners, reminders, email notifications, analytics, and additional pipeline stages.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export function FAQPage() {
  return (
    <SiteLayout>
      <SEO
        title="LeadDesk FAQ"
        description="Answers about LeadDesk lead capture, MongoDB storage, JWT authentication, admin search, lead statuses, privacy, and future expansion."
        path="/faq"
        structuredData={structuredData}
      />
      <PageHero
        eyebrow="Frequently asked questions"
        title="The important details, without the sales fog."
        description="How LeadDesk captures enquiries, protects the admin workspace, and keeps the workflow focused."
      />
      <section className="section-space">
        <div className="site-container max-w-4xl space-y-3">
          {faqs.map(([question, answer]) => (
            <details
              className="group rounded-xl border border-neutral-200 bg-white open:shadow-card dark:border-white/10 dark:bg-neutral-900"
              key={question}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-5 font-medium sm:px-6">
                <span>{question}</span>
                <span className="text-2xl font-light text-neutral-400 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="border-t border-neutral-200 px-5 py-5 leading-7 text-neutral-600 dark:border-white/10 dark:text-neutral-400 sm:px-6">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
