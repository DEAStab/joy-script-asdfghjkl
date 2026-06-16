import type { ReactNode } from "react";

function Code({ children }: { children: ReactNode }) {
  return (
    <code
      className="font-mono-ui text-accent-ink"
      style={{
        fontSize: 12,
        background: "var(--accent-soft)",
        padding: "2px 7px",
        borderRadius: 6,
      }}
    >
      {children}
    </code>
  );
}

const STEPS: { num: string; title: string; body: ReactNode }[] = [
  {
    num: "01",
    title: "Ingest",
    body: (
      <>
        We index and normalize activity across <strong>6 chains</strong> into one consistent graph —
        addresses, transfers, contracts, and labels aligned to a common model.
      </>
    ),
  },
  {
    num: "02",
    title: "Score",
    body: (
      <>
        Named signals each return a <Code>sub-score</Code> + <Code>confidence</Code> +{" "}
        <Code>evidence</Code>. ATLAS, TANGO and PEDIGRID run in parallel against the normalized
        graph.
      </>
    ),
  },
  {
    num: "03",
    title: "Report",
    body: (
      <>
        Signals collapse into one weighted risk score — with the full reasoning attached. Export an
        audit-ready trail, not a number.
      </>
    ),
  },
];

export function HowItWorks() {
  return (
    <section
      id="how"
      className="border-y py-24 max-[940px]:py-[72px]"
      style={{ background: "var(--bg-soft)", borderColor: "var(--line-2)" }}
    >
      <div className="mx-auto w-full max-w-[1180px] px-6 max-[560px]:px-[18px]">
        <div className="reveal mx-auto max-w-[660px] text-center">
          <span className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.04em] text-accent-ink">
            <span
              className="inline-block h-[1.5px] w-[18px] rounded-sm"
              style={{ background: "var(--accent)" }}
            />
            How it works
          </span>
          <h2
            className="mt-4 font-extrabold"
            style={{ fontSize: "clamp(1.9rem, 4vw, 2.7rem)", letterSpacing: "-0.03em" }}
          >
            From raw chain to defensible verdict.
          </h2>
          <p className="text-ink-soft mt-4" style={{ fontSize: "1.08rem" }}>
            Three stages turn billions of transactions into a single score you can stand behind in a
            report.
          </p>
        </div>

        <div className="mt-[52px] grid grid-cols-1 gap-[22px] md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.num} className="reveal relative">
              <div className="mb-4 flex items-center gap-3.5">
                <span
                  className="grid h-[46px] w-[46px] place-items-center rounded-xl border bg-white text-[17px] font-extrabold text-cobalt shadow-sm-soft"
                  style={{ borderColor: "var(--line)" }}
                >
                  {s.num}
                </span>
                <span
                  className="h-px flex-1"
                  aria-hidden="true"
                  style={{ background: "linear-gradient(90deg, var(--line), transparent)" }}
                />
              </div>
              <h3 style={{ fontSize: "1.2rem" }}>{s.title}</h3>
              <p className="text-ink-soft mt-2.5 text-[14.5px]">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
