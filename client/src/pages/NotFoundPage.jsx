import { Link } from "react-router-dom";
import { ArrowRightIcon } from "../components/Icons.jsx";
import { SEO } from "../components/SEO.jsx";
import { SiteLayout } from "../components/SiteLayout.jsx";

export function NotFoundPage() {
  return (
    <SiteLayout>
      <SEO
        title="Page not found"
        description="The requested LeadDesk page could not be found."
        path={window.location.pathname}
        noindex
      />
      <section className="site-container flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-mono text-sm text-neutral-400">404</p>
        <h1 className="mt-5 text-5xl font-semibold tracking-[-0.06em]">
          This page is not in the pipeline.
        </h1>
        <p className="mt-5 max-w-lg text-lg text-neutral-600 dark:text-neutral-400">
          The link may be outdated or the page may have moved.
        </p>
        <Link className="button-primary mt-8" to="/">
          Return home <ArrowRightIcon />
        </Link>
      </section>
    </SiteLayout>
  );
}
