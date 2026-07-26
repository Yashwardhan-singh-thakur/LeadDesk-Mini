import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CloseIcon, MenuIcon } from "./Icons.jsx";
import { Logo } from "./Logo.jsx";
import { ThemeToggle } from "./ThemeToggle.jsx";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
];

function navClass({ isActive }) {
  return `nav-link ${isActive ? "nav-link-active" : ""}`;
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-neutral-950/80">
      <div className="site-container flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary navigation"
        >
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={navClass}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            className="button-primary hidden md:inline-flex header-project-button"
            to="/contact"
          >
            Start a project
          </Link>
          <button
            type="button"
            className="icon-button md-hidden-destop"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation" : "Open navigation"}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          className="border-t border-neutral-200 bg-white px-4 py-4 dark:border-white/10 dark:bg-neutral-950 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={navClass}
              >
                {label}
              </NavLink>
            ))}
            <Link
              className="button-primary mt-3 justify-center"
              to="/contact"
              onClick={() => setOpen(false)}
            >
              Start a project
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
