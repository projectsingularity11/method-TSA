"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useProgress } from "../lib/progress";

export function Brand({ onNavigate }: { onNavigate?: () => void } = {}) {
  return (
    <Link
      className="brand"
      href="/"
      aria-label="method home"
      onClick={onNavigate}
    >
      <svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="currentColor" />
        <path
          d="M7 25V15l7-5v10l7-5V8l8 5v12l-7-5-8 5z"
          stroke="var(--surface)"
          strokeWidth="2.2"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <span>method</span>
    </Link>
  );
}

const links = [
  ["/learn/", "Learn"],
  ["/labs/", "Labs"],
  ["/missions/", "Missions"],
  ["/progress/", "Progress"],
];
export function Header() {
  const path = usePathname();
  const load = useProgress((state) => state.load);
  const [open, setOpen] = useState(false);
  const navigation = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);
  useEffect(() => {
    load();
  }, [load]);
  useEffect(() => {
    if (open && window.matchMedia("(max-width: 650px)").matches)
      navigation.current?.querySelector("a")?.focus();
  }, [open]);
  function toggleTheme() {
    const dark = document.documentElement.dataset.theme === "dark";
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("method-theme", next);
    } catch {}
    setTheme(next);
  }
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand onNavigate={() => setOpen(false)} />
        <nav
          ref={navigation}
          aria-label="Main navigation"
          id="main-navigation"
          className={open ? "nav open" : "nav"}
          onKeyDown={(event) => {
            if (event.key === "Escape" && open) {
              setOpen(false);
              menuButton.current?.focus();
            }
          }}
        >
          {links.map(([href, label]) => (
            <Link
              onClick={() => setOpen(false)}
              href={href}
              key={href}
              aria-current={path.startsWith(href) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button theme"
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme
                ? "Switch to " +
                  (theme === "light" ? "dark" : "light") +
                  " theme"
                : "Toggle color theme"
            }
          >
            <Sun className="theme-light" size={17} />
            <Moon className="theme-dark" size={17} />
          </button>
          <Link className="button button-dark nav-cta" href="/learn/">
            Start learning <ArrowUpRight size={15} />
          </Link>
          <button
            ref={menuButton}
            className="icon-button menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="main-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Brand />
          <p>Interactive AI literacy for grades 9–12</p>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/glossary/">Glossary</Link>
          <Link href="/references/">References</Link>
          <Link href="/about/">About</Link>
          <Link href="/accessibility/">Accessibility</Link>
        </nav>
      </div>
    </footer>
  );
}
