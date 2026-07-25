import { Link } from "react-router-dom";

export function Logo({ linkTo = "/", compact = false }) {
  return (
    <Link
      className="group inline-flex items-center gap-2.5"
      to={linkTo}
      aria-label="LeadDesk home"
    >
      <svg
        className="size-9 shrink-0 drop-shadow-sm sm:size-10"
        viewBox="0 0 64 64"
        role="img"
        aria-label="LeadDesk logo"
      >
        <rect
          width="64"
          height="64"
          rx="14"
          className="fill-neutral-900 dark:fill-white"
        />
        <path
          d="M18 15v34h20"
          fill="none"
          className="stroke-white dark:stroke-neutral-950"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M36 16h12v12"
          fill="none"
          stroke="#50e3c2"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M47 17 32 32"
          fill="none"
          stroke="#50e3c2"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
      {!compact && (
        <span className="text-lg font-semibold tracking-[-0.04em] text-neutral-950 dark:text-white sm:text-xl">
          LeadDesk<span className="text-neutral-400">.</span>
        </span>
      )}
    </Link>
  );
}
