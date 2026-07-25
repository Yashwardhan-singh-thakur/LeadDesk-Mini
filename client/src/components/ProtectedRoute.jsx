import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export function ProtectedRoute({ children }) {
  const { admin, checkingSession } = useAuth();
  const location = useLocation();

  if (checkingSession) {
    return (
      <main
        className="grid min-h-screen place-items-center bg-neutral-50 text-neutral-950 dark:bg-neutral-950 dark:text-white"
        aria-live="polite"
      >
        <div className="text-center">
          <span
            className="mx-auto block size-7 animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-950 dark:border-neutral-700 dark:border-t-white"
            aria-hidden="true"
          />
          <p className="mt-4 text-sm text-neutral-500">
            Checking your session…
          </p>
        </div>
      </main>
    );
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return children;
}
