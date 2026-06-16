import { Link } from "@tanstack/react-router";
import { BrandWordmark } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t pb-10 pt-14" style={{ borderColor: "var(--line)" }}>
      <div className="mx-auto w-full max-w-[1180px] px-6 max-[560px]:px-[18px]">
        <div className="grid grid-cols-1 gap-10 min-[560px]:grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr]">
          <div className="max-[940px]:col-span-full">
            <a href="#top" className="mb-3.5 inline-block">
              <BrandWordmark />
            </a>
            <p className="text-ink-mute max-w-[320px] text-[14px]">
              An AI-native blockchain analytics platform for analysts and investigators — auditable
              evidence, no black boxes.
            </p>
            <p className="text-ink-soft mt-3.5 text-[13.5px] italic">
              Operated quietly. Audited openly.
            </p>
          </div>

          <div>
            <h5 className="text-ink-mute mb-3.5 text-[12px] font-bold uppercase tracking-[0.08em]">
              Product
            </h5>
            <a
              href="#modules"
              className="text-ink-soft block py-1.5 text-[14px] transition-colors hover:text-accent-ink"
            >
              Modules
            </a>
            <a
              href="#how"
              className="text-ink-soft block py-1.5 text-[14px] transition-colors hover:text-accent-ink"
            >
              How it works
            </a>
            <a
              href="#transparency"
              className="text-ink-soft block py-1.5 text-[14px] transition-colors hover:text-accent-ink"
            >
              Transparency
            </a>
            <Link
              to="/access"
              className="text-ink-soft block py-1.5 text-[14px] transition-colors hover:text-accent-ink"
            >
              Request access
            </Link>
          </div>

          <div>
            <h5 className="text-ink-mute mb-3.5 text-[12px] font-bold uppercase tracking-[0.08em]">
              Company
            </h5>
            <a
              href="mailto:reply@00bit.io"
              className="text-ink-soft block py-1.5 text-[14px] transition-colors hover:text-accent-ink"
            >
              Contact
            </a>
            <Link
              to="/access"
              className="text-ink-soft block py-1.5 text-[14px] transition-colors hover:text-accent-ink"
            >
              Sign in
            </Link>
            <a
              href="#transparency"
              className="text-ink-soft block py-1.5 text-[14px] transition-colors hover:text-accent-ink"
            >
              Audit &amp; evidence
            </a>
          </div>
        </div>

        <div
          className="mt-11 flex flex-wrap items-center justify-between gap-4 border-t pt-6"
          style={{ borderColor: "var(--line-2)" }}
        >
          <p className="text-ink-mute text-[13px]">00bit · © {year} · All rights reserved.</p>
          <span className="text-ink-soft inline-flex items-center gap-2 text-[13px]">
            <span
              aria-hidden="true"
              className="h-[7px] w-[7px] rounded-full"
              style={{ background: "var(--green)", boxShadow: "0 0 0 3px var(--green-soft)" }}
            />
            Systems operational · Audited openly
          </span>
        </div>
      </div>
    </footer>
  );
}
