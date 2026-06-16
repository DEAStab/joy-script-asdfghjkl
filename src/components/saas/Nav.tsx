import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BrandWordmark } from "./Logo";

const LINKS = [
  { href: "#modules", label: "Modules" },
  { href: "#how", label: "How it works" },
  { href: "#transparency", label: "Transparency" },
  { href: "mailto:reply@00bit.io", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className="sticky top-0 z-[60] border-b transition-[border-color,background]"
        style={{
          background: scrolled ? "rgba(255,255,255,.82)" : "rgba(255,255,255,.72)",
          backdropFilter: "saturate(180%) blur(14px)",
          WebkitBackdropFilter: "saturate(180%) blur(14px)",
          borderBottomColor: scrolled ? "var(--line)" : "transparent",
        }}
      >
        <div className="mx-auto flex h-[66px] w-full max-w-[1180px] items-center justify-between gap-6 px-6">
          <a href="#top" aria-label="PreCog by 00bit home">
            <BrandWordmark />
          </a>

          <nav className="hidden items-center gap-1.5 md:flex" aria-label="Primary">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-ink-soft rounded-lg px-3 py-2 text-[14.5px] font-medium transition-colors hover:bg-soft-2 hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/access"
              className="text-ink-soft hidden rounded-lg px-2.5 py-2 text-[14.5px] font-semibold transition-colors hover:text-ink md:inline-block"
            >
              Sign in
            </Link>
            <Link to="/access" className="btn btn-primary">
              Request access
            </Link>
            <button
              type="button"
              className="grid h-10 w-[42px] place-items-center rounded-[9px] border bg-white shadow-sm-soft md:hidden"
              style={{ borderColor: "var(--line)" }}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobileMenu"
              onClick={() => setOpen((v) => !v)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                className="h-5 w-5 stroke-ink"
              >
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu panel */}
      <nav
        id="mobileMenu"
        aria-label="Mobile"
        className="fixed inset-x-0 bottom-0 top-[66px] z-[55] flex-col gap-1.5 p-[22px] transition-[opacity,transform] md:hidden"
        style={{
          display: open ? "flex" : "none",
          background: "rgba(255,255,255,.98)",
          backdropFilter: "blur(10px)",
          opacity: open ? 1 : 0,
          transform: open ? "none" : "translateY(-8px)",
          pointerEvents: open ? "auto" : "none",
        }}
      >
        {LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            onClick={() => setOpen(false)}
            className="rounded-[10px] px-3 py-3.5 text-[17px] font-semibold text-ink hover:bg-soft-2"
          >
            {l.label}
          </a>
        ))}
        <Link to="/access" onClick={() => setOpen(false)} className="btn btn-primary mt-3 w-full">
          Request access
        </Link>
      </nav>
    </>
  );
}
