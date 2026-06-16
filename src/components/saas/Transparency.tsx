import type { ReactNode } from "react";

const CHECK = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    className="mt-px h-5 w-5 flex-none text-signal"
  >
    <path d="M5 13l4 4L19 7" />
  </svg>
);

const CHECKS = [
  "Every weight, signal, and source is inspectable",
  "Evidence traced to OFAC SDN, flagged addresses & hops",
  "Export a report that holds up under review",
];

const ROWS: { label: string; weight: string; width: string; src: ReactNode }[] = [
  {
    label: "Sanctioned exposure",
    weight: "w 0.40",
    width: "88%",
    src: (
      <>
        source <span className="font-mono-ui text-accent-ink">OFAC SDN</span> · 2 hops · confidence
        high
      </>
    ),
  },
  {
    label: "Peel-chain pattern",
    weight: "w 0.25",
    width: "72%",
    src: <>TANGO · 9 sequential peels · timing +2σ</>,
  },
  {
    label: "Mixer proximity",
    weight: "w 0.20",
    width: "64%",
    src: (
      <>
        flagged pool <span className="font-mono-ui text-accent-ink">0x9b2d…f2</span> · 1 hop
      </>
    ),
  },
  {
    label: "Dormant reactivation",
    weight: "w 0.15",
    width: "41%",
    src: <>inactive 412 days → burst of 31 tx</>,
  },
];

export function Transparency() {
  return (
    <section
      id="transparency"
      className="mx-auto w-full max-w-[1180px] px-6 py-24 max-[940px]:py-[72px] max-[560px]:px-[18px]"
    >
      <div className="grid grid-cols-1 items-center gap-9 md:grid-cols-[1fr_1.05fr] md:gap-14">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.04em] text-accent-ink">
            <span
              className="inline-block h-[1.5px] w-[18px] rounded-sm"
              style={{ background: "var(--accent)" }}
            />
            Transparency
          </span>
          <div
            className="mt-4 font-extrabold"
            style={{
              fontSize: "clamp(1.6rem, 3.4vw, 2.4rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
            }}
          >
            No black boxes.{" "}
            <span
              style={{
                background: "linear-gradient(100deg, var(--accent), #38bdf8)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Every score shows its work.
            </span>
          </div>
          <p className="text-ink-soft mt-5" style={{ fontSize: "1.05rem" }}>
            A risk score you can't explain is a liability. Every PreCog verdict is a weighted sum of
            named signals — and each signal carries the evidence that produced it: the source, the
            flagged address, the exact number of hops.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            {CHECKS.map((c) => (
              <div key={c} className="flex items-start gap-3 text-[14.5px] text-ink">
                {CHECK}
                {c}
              </div>
            ))}
          </div>
        </div>

        <div
          className="reveal border bg-white shadow-md-soft"
          style={{ borderColor: "var(--line)", borderRadius: "var(--r-xl)", padding: 26 }}
          role="img"
          aria-label="Score breakdown: composite 87 risk score built from sanctioned exposure weighted 0.40, peel-chain pattern weighted 0.25, mixer proximity weighted 0.20, and dormant reactivation weighted 0.15, each with its evidence source."
        >
          <div
            className="flex items-center justify-between border-b pb-4"
            style={{ borderColor: "var(--line-2)" }}
          >
            <b className="text-[15px]">Score breakdown</b>
            <div className="text-ink-mute text-[13px]">
              Composite&nbsp; <b className="text-[22px] tracking-[-0.03em] text-threat">87</b>
            </div>
          </div>
          {ROWS.map((r, i) => (
            <div
              key={r.label}
              className="py-[15px]"
              style={{
                borderBottom: i === ROWS.length - 1 ? "none" : "1px solid var(--line-2)",
                paddingBottom: i === ROWS.length - 1 ? 0 : 15,
              }}
            >
              <div className="flex items-center justify-between text-[13.5px] font-semibold">
                <span>{r.label}</span>
                <span className="text-ink-mute font-mono-ui text-[12px] font-bold">{r.weight}</span>
              </div>
              <div
                className="mt-[9px] h-[7px] overflow-hidden rounded-full"
                style={{ background: "var(--bg-soft-2)" }}
              >
                <i
                  className="block h-full rounded-full"
                  style={{
                    width: r.width,
                    background: "linear-gradient(90deg, var(--accent-2), var(--accent))",
                  }}
                />
              </div>
              <div className="text-ink-mute mt-2 text-[11.5px]">{r.src}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
