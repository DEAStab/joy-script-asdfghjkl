import type { ReactNode } from "react";

const CHECK = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    className="mt-0.5 h-4 w-4 flex-none text-cobalt"
  >
    <path d="M5 13l4 4L19 7" />
  </svg>
);

const MODULES: {
  icon: ReactNode;
  name: string;
  title: string;
  tagline: string;
  desc: string;
  bullets: string[];
}[] = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="9" r="2.5" />
        <circle cx="9" cy="18" r="2.5" />
        <path d="M8 7l8 1M8 8l1 8M16 11l-6 6" />
      </svg>
    ),
    name: "ATLAS",
    title: "Exposure mapping",
    tagline: '"Maps where the money has been."',
    desc: "Walks the multi-chain transaction graph outward from a single address, scoring each connection by distance, volume, and source confidence.",
    bullets: ["Distance-weighted graph traversal", "Cross-chain counterparty resolution"],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 12h3l2-7 4 14 2-9 2 4h5" />
      </svg>
    ),
    name: "TANGO",
    title: "Pattern detection",
    tagline: '"Reads the rhythm of the chain."',
    desc: "Real-time detection of the behaviors laundering leaves behind — fan-out, peel chains, dormancy, and timing anomalies as they unfold.",
    bullets: ["Fan-out & peel-chain signatures", "Dormancy & timing-anomaly scoring"],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="6" cy="19" r="2.5" />
        <circle cx="18" cy="19" r="2.5" />
        <path d="M12 7.5v4M12 11.5L6 16.5M12 11.5l6 5" />
      </svg>
    ),
    name: "PEDIGRID",
    title: "Lineage tracing",
    tagline: '"Traces the bloodline of an address."',
    desc: "Resolves N-hop lineage across known-bad wallets, weighting each path by distance and provenance to expose inherited risk.",
    bullets: ["N-hop lineage to known-bad sets", "Provenance-weighted scoring"],
  },
];

export function Modules() {
  return (
    <section
      id="modules"
      className="mx-auto w-full max-w-[1180px] px-6 py-24 max-[940px]:py-[72px] max-[560px]:px-[18px]"
    >
      <div className="reveal max-w-[660px]">
        <span className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.04em] text-accent-ink">
          <span
            className="inline-block h-[1.5px] w-[18px] rounded-sm"
            style={{ background: "var(--accent)" }}
          />
          The modules
        </span>
        <h2
          className="mt-4 font-extrabold"
          style={{ fontSize: "clamp(1.9rem, 4vw, 2.7rem)", letterSpacing: "-0.03em" }}
        >
          Three engines. One verdict.
        </h2>
        <p className="text-ink-soft mt-4" style={{ fontSize: "1.08rem" }}>
          Every PreCog score is assembled from purpose-built engines — each reads the chain
          differently, and each shows its work.
        </p>
      </div>

      <div className="mt-[52px] grid grid-cols-1 gap-5 md:grid-cols-3">
        {MODULES.map((m) => (
          <article
            key={m.name}
            className="reveal group relative overflow-hidden border bg-white shadow-sm-soft transition-[transform,box-shadow,border-color] hover:-translate-y-1 hover:shadow-md-soft"
            style={{ borderColor: "var(--line)", borderRadius: "var(--r-lg)", padding: 28 }}
          >
            <span
              className="absolute inset-x-0 top-0 h-[3px] opacity-0 transition-opacity group-hover:opacity-100"
              style={{ background: "linear-gradient(90deg, var(--accent-2), #38bdf8)" }}
            />
            <div
              className="mb-[18px] grid h-[46px] w-[46px] place-items-center rounded-xl text-cobalt [&_svg]:h-[23px] [&_svg]:w-[23px]"
              style={{ background: "var(--accent-soft)" }}
              aria-hidden="true"
            >
              {m.icon}
            </div>
            <div className="text-[13px] font-extrabold tracking-[0.08em] text-accent-ink">
              {m.name}
            </div>
            <h3 className="mt-1" style={{ fontSize: "1.3rem" }}>
              {m.title}
            </h3>
            <div className="text-ink-mute mt-1.5 text-[14px] italic">{m.tagline}</div>
            <p className="text-ink-soft mt-3.5 text-[14.5px]">{m.desc}</p>
            <ul className="mt-4 flex flex-col gap-2">
              {m.bullets.map((b) => (
                <li key={b} className="text-ink-soft flex items-start gap-2.5 text-[13.5px]">
                  {CHECK}
                  {b}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
