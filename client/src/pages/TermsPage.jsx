import { PageHero } from "../components/PageHero.jsx";
import { SEO } from "../components/SEO.jsx";
import { SiteLayout } from "../components/SiteLayout.jsx";
import { LegalSections } from "./PrivacyPage.jsx";

const sections = [
  [
    "Acceptance of terms",
    "By accessing LeadDesk or submitting information through it, you agree to these terms and the Privacy Policy. Do not use the service if you do not agree.",
  ],
  [
    "Purpose of the service",
    "LeadDesk is a demonstration lead-capture and administration application created for a Digital Heroes training task. Content and functionality are provided for evaluation and demonstration.",
  ],
  [
    "Acceptable use",
    "You must not submit unlawful, abusive, deceptive, malicious, or technically harmful content; attempt unauthorized access; interfere with the application; or use automated systems to overload its forms or APIs.",
  ],
  [
    "Accuracy of submissions",
    "You are responsible for the accuracy and lawfulness of information you submit. Submitting a project enquiry does not create a client relationship, contract, or guarantee of response.",
  ],
  [
    "Intellectual property",
    "The LeadDesk name, interface, copy, and source code remain subject to the rights of their respective owner. Third-party names and services remain the property of their owners.",
  ],
  [
    "Availability",
    "The application may be changed, suspended, or unavailable without notice. Free-tier hosting may produce delays or temporary downtime.",
  ],
  [
    "Disclaimer",
    "LeadDesk is provided on an as-is and as-available basis without warranties of uninterrupted operation, fitness for a particular purpose, or error-free performance.",
  ],
  [
    "Limitation of liability",
    "To the extent permitted by law, the application owner is not liable for indirect, incidental, special, or consequential loss resulting from use of or inability to use the demonstration.",
  ],
  [
    "Changes to these terms",
    "These terms may be updated to reflect product, legal, or operational changes. Continued use after an update indicates acceptance of the revised terms.",
  ],
];

export function TermsPage() {
  return (
    <SiteLayout>
      <SEO
        title="Terms & Conditions"
        description="Review the terms that govern use of the LeadDesk lead-capture and administration demonstration."
        path="/terms"
      />
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Effective 25 July 2026. These terms govern access to and use of the LeadDesk demonstration."
      />
      <LegalSections sections={sections} />
    </SiteLayout>
  );
}
