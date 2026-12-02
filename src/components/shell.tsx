"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { cubicOut } from "../lib/vendor/cubic-out";
import { MethodMark, Pip } from "./identity";
import { useProgress } from "../lib/progress";

export function Brand({ onNavigate }: { onNavigate?: () => void } = {}) {
  return (
    <Link
      className="brand"
      href="/"
      aria-label="method home"
      onClick={onNavigate}
    >
      <MethodMark />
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
  const reduce = useReducedMotion();
  const activeIndex = links.findIndex(([href]) => path.startsWith(href));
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
          <LazyMotion features={domAnimation}>
            <m.span
              className="nav-indicator"
              aria-hidden="true"
              initial={false}
              animate={{
                x: Math.max(0, activeIndex) * 100 + "%",
                opacity: activeIndex < 0 ? 0 : 1,
              }}
              transition={{ duration: reduce ? 0 : 0.24, ease: cubicOut }}
            />
            {links.map(([href, label]) => (
              <Link
                onClick={() => setOpen(false)}
                href={href}
                key={href}
                aria-current={path.startsWith(href) ? "page" : undefined}
              >
                <span>{label}</span>
              </Link>
            ))}
          </LazyMotion>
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
            Start learning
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
        <Pip />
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
