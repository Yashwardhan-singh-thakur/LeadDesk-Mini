import { Link } from "react-router-dom";
import { ExternalIcon } from "./Icons.jsx";
import { Logo } from "./Logo.jsx";

const product = [
  ["/", "Overview"],
  ["/about", "About"],
  ["/faq", "FAQ"],
];
const company = [
  ["/terms", "Terms & Conditions"],
  ["/privacy", "Privacy Policy"],
  ["/contact", "Contact"],
];

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950">
      <div className="site-container py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
              A focused lead management workspace for service teams that value
              clear context, fast follow-up, and visible progress.
            </p>
          </div>
          <div>
            <p className="footer-heading">Product</p>
            <ul className="mt-4 space-y-3">
              {product.map(([to, label]) => (
                <li key={to}>
                  <Link className="footer-link" to={to}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-heading">Company</p>
            <ul className="mt-4 space-y-3">
              {company.map(([to, label]) => (
                <li key={to}>
                  <Link className="footer-link" to={to}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-neutral-200 pt-6 text-sm text-neutral-500 dark:border-white/10 dark:text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 LeadDesk. All rights reserved.</p>
          <a
            className="inline-flex items-center gap-1.5 font-medium text-neutral-700 underline decoration-neutral-300 underline-offset-4 hover:text-neutral-950 dark:text-neutral-300 dark:decoration-neutral-700 dark:hover:text-white"
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noreferrer"
          >
            Built for Digital Heroes Training Task <ExternalIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
