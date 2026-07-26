import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ExternalIcon, RefreshIcon, SearchIcon } from "../components/Icons.jsx";
import { Logo } from "../components/Logo.jsx";
import { SEO } from "../components/SEO.jsx";
import { ThemeToggle } from "../components/ThemeToggle.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../services/api.js";

const statuses = ["New", "Contacted", "Closed"];
const formatDate = (value) =>
  new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
const initials = (name = "Lead") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

export function AdminPage() {
  const { admin, logout } = useAuth();
  const [leads, setLeads] = useState([]);
  const [counts, setCounts] = useState({ New: 0, Contacted: 0, Closed: 0 });
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [notice, setNotice] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(searchInput.trim()), 350);
    return () => window.clearTimeout(timer);
  }, [searchInput]);
  const loadLeads = useCallback(async () => {
    setLoading(true);
    setNotice(null);
    try {
      const data = await api.getLeads({ search, status });
      setLeads(data.leads);
      setCounts(data.counts);
    } catch (error) {
      if (error.status === 401)
        return navigate("/admin/login", { replace: true });
      setNotice({ type: "error", message: error.message });
    } finally {
      setLoading(false);
    }
  }, [navigate, search, status]);
  useEffect(() => {
    loadLeads();
  }, [loadLeads]);
  const totalLeads = useMemo(
    () => Object.values(counts).reduce((sum, value) => sum + value, 0),
    [counts],
  );

  async function handleStatusChange(leadId, nextStatus) {
    const previousLeads = leads;
    const currentLead = leads.find((lead) => lead._id === leadId);
    if (!currentLead || currentLead.status === nextStatus) return;
    setUpdatingId(leadId);
    setNotice(null);
    setLeads((items) =>
      items.map((lead) =>
        lead._id === leadId ? { ...lead, status: nextStatus } : lead,
      ),
    );
    try {
      const data = await api.updateLeadStatus(leadId, nextStatus);
      setNotice({ type: "success", message: data.message });
      await loadLeads();
    } catch (error) {
      setLeads(previousLeads);
      setNotice({ type: "error", message: error.message });
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleLogout() {
    try {
      await logout();
    } finally {
      navigate("/admin/login", { replace: true });
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-950 dark:bg-neutral-950 dark:text-white">
      <SEO
        title="Lead pipeline"
        description="Protected LeadDesk administration workspace."
        path="/admin"
        noindex
      />
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-neutral-950/90">
        <div className="site-container flex min-h-16 flex-wrap items-center justify-between gap-3 py-2">
          <Logo />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <div className="hidden items-center gap-2 sm:flex">
              <span className="flex size-9 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold dark:bg-neutral-800">
                {initials(admin?.name)}
              </span>
              <div className="hidden lg:block">
                <strong className="block text-sm font-medium">
                  {admin?.name}
                </strong>
                <small className="block text-xs text-neutral-500">
                  {admin?.email}
                </small>
              </div>
            </div>
            <button
              className="button-secondary h-9 px-3 text-sm"
              onClick={handleLogout}
            >
              Log out
            </button>
          </div>
        </div>
      </header>
      <main className="site-container py-10 sm:py-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">Lead operations</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
              Project enquiry pipeline.
            </h1>
            <p className="mt-4 text-neutral-600 dark:text-neutral-400">
              Review context, find conversations quickly, and keep the next
              action visible.
            </p>
          </div>
          <Link className="button-secondary self-start" to="/" target="_blank">
            Open public page <ExternalIcon />
          </Link>
        </div>
        <section
          className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
          aria-label="Lead totals"
        >
          {[
            ["All leads", totalLeads, "Every captured enquiry"],
            ["New", counts.New, "Waiting for first review"],
            ["Contacted", counts.Contacted, "Conversation started"],
            ["Closed", counts.Closed, "Decision completed"],
          ].map(([label, value, detail]) => (
            <article
              className="rounded-xl border border-neutral-200 bg-white p-5 shadow-card dark:border-white/10 dark:bg-neutral-900"
              key={label}
            >
              <span className="text-sm text-neutral-500">{label}</span>
              <strong className="mt-3 block text-4xl font-semibold tracking-[-0.05em]">
                {value}
              </strong>
              <small className="mt-2 block text-xs text-neutral-500">
                {detail}
              </small>
            </article>
          ))}
        </section>
        <section className="mt-8 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-card dark:border-white/10 dark:bg-neutral-900">
          <div className="grid grid-cols-1 gap-3 border-b border-neutral-200 p-4 dark:border-white/10 sm:grid-cols-[minmax(0,1fr)_11rem_2.5rem] sm:items-center">
            <label className="relative block min-w-0">
              <SearchIcon
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
                aria-hidden="true"
              />

              <span className="sr-only">Search leads</span>

              <input
                className="form-input search-input"
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search name, email, or project context"
              />
            </label>
            <div className="relative min-w-0">
              <select
                className="form-input status-filter"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                aria-label="Filter by status"
              >
                <option value="">All statuses</option>

                {statuses.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <svg
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path
                  d="m6 8 4 4 4-4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <button
              type="button"
              className="admin-icon-button justify-self-end sm:justify-self-auto"
              onClick={loadLeads}
              aria-label="Refresh leads"
              title="Refresh leads"
            >
              <RefreshIcon className="size-4" aria-hidden="true" />
            </button>
          </div>
          {notice && (
            <div
              className={`m-4 rounded-lg border px-4 py-3 text-sm ${notice.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300" : "border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"}`}
            >
              {notice.message}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead className="bg-neutral-50 font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:bg-neutral-950">
                <tr>
                  {[
                    "Lead",
                    "Budget",
                    "Project context",
                    "Received",
                    "Status",
                  ].map((h) => (
                    <th className="px-5 py-3 font-normal" key={h}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-white/10">
                {loading ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-5 py-16 text-center text-neutral-500"
                    >
                      Loading leads…
                    </td>
                  </tr>
                ) : leads.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-5 py-16 text-center">
                      <strong className="block">No leads found.</strong>
                      <span className="mt-1 block text-neutral-500">
                        Try changing the search or status filter.
                      </span>
                    </td>
                  </tr>
                ) : (
                  leads.map((lead) => (
                    <tr
                      className="align-top hover:bg-neutral-50 dark:hover:bg-white/[.025]"
                      key={lead._id}
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold dark:bg-neutral-800">
                            {initials(lead.name)}
                          </span>
                          <div>
                            <strong className="block font-medium">
                              {lead.name}
                            </strong>
                            <a
                              className="mt-0.5 block text-xs text-neutral-500 hover:text-blue-600"
                              href={`mailto:${lead.email}`}
                            >
                              {lead.email}
                            </a>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs dark:bg-neutral-800">
                          {lead.budget}
                        </span>
                      </td>
                      <td className="max-w-xs px-5 py-4 leading-6 text-neutral-600 dark:text-neutral-400">
                        <p className="line-clamp-3" title={lead.message}>
                          {lead.message}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-xs text-neutral-500">
                        <time dateTime={lead.createdAt}>
                          {formatDate(lead.createdAt)}
                        </time>
                      </td>
                      <td className="px-5 py-4">
                        <select
                          className={`status-select status-${lead.status.toLowerCase()}`}
                          value={lead.status}
                          disabled={updatingId === lead._id}
                          onChange={(e) =>
                            handleStatusChange(lead._id, e.target.value)
                          }
                          aria-label={`Update status for ${lead.name}`}
                        >
                          {statuses.map((item) => (
                            <option key={item}>{item}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
