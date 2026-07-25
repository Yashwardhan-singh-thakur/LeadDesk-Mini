import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Logo } from "../components/Logo.jsx";
import { SEO } from "../components/SEO.jsx";
import { ThemeToggle } from "../components/ThemeToggle.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { admin, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (admin) navigate("/admin", { replace: true });
  }, [admin, navigate]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(form);
      navigate(location.state?.from?.pathname || "/admin", { replace: true });
    } catch (requestError) {
      setError(requestError.message || "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-950 dark:bg-neutral-950 dark:text-white">
      <SEO
        title="Admin login"
        description="Secure LeadDesk administrator login."
        path="/admin/login"
        noindex
      />
      <header className="border-b border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950">
        <div className="site-container flex h-16 items-center justify-between">
          <Logo />
          <ThemeToggle />
        </div>
      </header>
      <main className="site-container grid min-h-[calc(100vh-4rem)] place-items-center py-12">
        <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-float dark:border-white/10 dark:bg-neutral-900 sm:p-8">
          <p className="eyebrow">Protected workspace</p>
          <h1 className="mt-5 text-3xl font-semibold tracking-[-0.05em]">
            Sign in to LeadDesk.
          </h1>
          <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
            Use the review credentials supplied with the submission.
          </p>
          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label
                className="mb-2 block text-sm font-medium"
                htmlFor="login-email"
              >
                Email
              </label>
              <input
                className="form-input"
                id="login-email"
                type="email"
                autoComplete="username"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="reviewer@example.com"
              />
            </div>
            <div>
              <label
                className="mb-2 block text-sm font-medium"
                htmlFor="login-password"
              >
                Password
              </label>
              <input
                className="form-input"
                id="login-password"
                type="password"
                autoComplete="current-password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Enter your password"
              />
            </div>
            {error && (
              <div
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
                role="alert"
              >
                {error}
              </div>
            )}
            <button
              className="button-primary w-full justify-center"
              disabled={submitting}
            >
              {submitting ? "Signing in…" : "Sign in securely"}
            </button>
          </form>
          <Link
            className="mt-6 block text-center text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
            to="/"
          >
            ← Return to public site
          </Link>
        </div>
      </main>
    </div>
  );
}
