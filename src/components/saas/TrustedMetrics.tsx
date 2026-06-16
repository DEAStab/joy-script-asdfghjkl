import type { ReactNode } from "react";

const MARKS: { label: string; icon: ReactNode }[] = [
  {
    label: "Northgate",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 21V8l9-5 9 5v13" />
        <path d="M9 21v-7h6v7" />
      </svg>
    ),
  },
  {
    label: "Meridian Labs",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18M3 12h18" />
      </svg>
    ),
  },
  {
    label: "Sentry FI",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 6l8-3 8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      </svg>
    ),
  },
  {
    label: "Aperture",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18" />
      </svg>
    ),
  },
  {
    label: "Lumen Trust",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2l3 6 6 1-4.5 4.5L18 20l-6-3-6 3 1.5-6.5L3 9l6-1 3-6z" />
      </svg>
    ),
  },
];

const METRICS: { value: ReactNode; label: string }[] = [
  {
    value: (
      <>
        14M
        <span className="text-cobalt" style={{ fontSize: "0.55em", fontWeight: 700 }}>
          +
        </span>
      </>
    ),
    label: "Transactions scored across live chains",
  },
  { value: <>6</>, label: "Blockchains supported & growing" },
  { value: <>&lt;3s</>, label: "Median time to a full risk score" },
];

export function TrustedMetrics() {
  return (
    <>
      <section
        className="reveal mx-auto w-full max-w-[1180px] px-6 pb-2 pt-[46px] max-[560px]:px-[18px]"
        aria-label="Trusted by"
      >
        <p className="text-ink-mute text-center text-[12.5px] font-semibold uppercase tracking-[0.1em]">
          Trusted by analysts, investigators &amp; compliance teams
        </p>
        <div className="mt-[26px] flex flex-wrap items-center justify-center gap-x-[46px] gap-y-3.5 opacity-80">
          {MARKS.map((m) => (
            <span
              key={m.label}
              className="text-ink-mute inline-flex items-center gap-2.5 text-[16px] font-bold"
              style={{ filter: "grayscale(1)" }}
            >
              <span className="h-[22px] w-[22px]">{m.icon}</span>
              {m.label}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1180px] px-6 pb-1.5 pt-[30px] max-[560px]:px-[18px]">
        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
          {METRICS.map((m, i) => (
            <div
              key={i}
              className="reveal border"
              style={{
                background: "var(--bg-soft)",
                borderColor: "var(--line-2)",
                borderRadius: "var(--r-lg)",
                padding: 26,
              }}
            >
              <b
                className="block font-extrabold"
                style={{ fontSize: "clamp(2rem, 4vw, 2.6rem)", letterSpacing: "-0.04em" }}
              >
                {m.value}
              </b>
              <div className="text-ink-soft mt-1.5 text-[14px]">{m.label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
