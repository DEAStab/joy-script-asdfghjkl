/**
 * Static product-UI mock from the hero of the approved SaaS mockup:
 * browser chrome, a high-risk wallet, a composite risk-score ring,
 * contributing signals, an exposure sparkline, and the PEDIGRID lineage list.
 * Pure presentation — every value is hard-coded to match the mockup.
 */
const SIGNALS = [
  {
    color: "#d4503a",
    name: "Sanctioned exposure",
    pts: "+34",
    ev: (
      <>
        2 hops from <span className="font-mono-ui text-accent-ink">OFAC SDN</span> listed address ·
        source confidence high
      </>
    ),
  },
  {
    color: "#c2820a",
    name: "Peel-chain pattern",
    pts: "+22",
    ev: <>TANGO detected 9 sequential peels · timing anomaly +2σ</>,
  },
  {
    color: "#2563eb",
    name: "Mixer proximity",
    pts: "+18",
    ev: (
      <>
        Direct inflow from flagged pool ·{" "}
        <span className="font-mono-ui text-accent-ink">0x9b…f2</span>
      </>
    ),
  },
];

const HOPS = [
  { n: "0", h: "0x4f3a…91c", t: "subject", bad: false },
  { n: "1", h: "0x71c0…8e", t: "peel", bad: false },
  { n: "2", h: "0x9b2d…f2", t: "flagged pool", bad: false },
  { n: "3", h: "SDN-listed", t: "known-bad", bad: true },
];

export function ProductMock() {
  return (
    <div className="reveal relative mx-auto mt-14 max-w-[1000px]">
      <div
        aria-hidden="true"
        className="absolute -z-10"
        style={{
          inset: "-8% 6% auto 6%",
          height: "60%",
          background: "radial-gradient(60% 80% at 50% 0%, rgba(37,99,235,.22), transparent 70%)",
          filter: "blur(10px)",
        }}
      />
      <div
        className="overflow-hidden border bg-white shadow-lg-soft"
        style={{ borderColor: "var(--line)", borderRadius: "var(--r-xl)" }}
        role="img"
        aria-label="PreCog dashboard showing a wallet with a risk score of 87 out of 100 marked high risk, with a list of named contributing signals, a confidence indicator, and a lineage trace across hops."
      >
        {/* browser bar */}
        <div
          className="flex items-center gap-3.5 border-b bg-soft px-[18px] py-[13px]"
          style={{ borderColor: "var(--line-2)" }}
        >
          <div className="flex gap-[7px]" aria-hidden="true">
            <i className="h-[11px] w-[11px] rounded-full" style={{ background: "#e2e4ee" }} />
            <i className="h-[11px] w-[11px] rounded-full" style={{ background: "#e2e4ee" }} />
            <i className="h-[11px] w-[11px] rounded-full" style={{ background: "#e2e4ee" }} />
          </div>
          <div
            className="text-ink-mute hidden max-w-[360px] flex-1 items-center gap-2 rounded-lg border bg-white px-3 py-1.5 text-[12.5px] sm:flex"
            style={{ borderColor: "var(--line)" }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-[13px] w-[13px]"
            >
              <rect x="4" y="11" width="16" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 018 0v3" />
            </svg>
            app.00bit.io / precog / wallet / 0x4f…a91c
          </div>
        </div>

        {/* body */}
        <div className="grid grid-cols-1 md:grid-cols-[1.15fr_1fr]">
          {/* main */}
          <div
            className="border-b px-[26px] py-6 md:border-b-0 md:border-r"
            style={{ borderColor: "var(--line-2)" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-[11px]">
                <span
                  className="grid h-[38px] w-[38px] place-items-center rounded-[10px] text-cobalt"
                  style={{ background: "var(--accent-soft)" }}
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-[19px] w-[19px]"
                  >
                    <path d="M3 7h13a3 3 0 013 3v6a3 3 0 01-3 3H5a2 2 0 01-2-2V7z" />
                    <path d="M3 7l3-3h9l2 3" />
                    <circle cx="16.5" cy="13" r="1.4" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <div>
                  <div className="font-mono-ui text-[14px] font-semibold">0x4f3a…d2a91c</div>
                  <div className="text-ink-mute text-[12px]">Ethereum · first seen 2023</div>
                </div>
              </div>
              <span
                className="rounded-full px-2.5 py-1 text-[11.5px] font-bold tracking-wide text-threat"
                style={{ background: "var(--red-soft)" }}
              >
                HIGH RISK
              </span>
            </div>

            {/* score block */}
            <div className="mt-[22px] flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-[22px]">
              <div className="relative h-[118px] w-[118px] flex-none" aria-hidden="true">
                <svg
                  width="118"
                  height="118"
                  viewBox="0 0 118 118"
                  style={{ transform: "rotate(-90deg)" }}
                >
                  <circle cx="59" cy="59" r="50" fill="none" stroke="#eef0f6" strokeWidth="11" />
                  <circle
                    cx="59"
                    cy="59"
                    r="50"
                    fill="none"
                    stroke="url(#rg)"
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeDasharray="314.2"
                    strokeDashoffset="40.8"
                  />
                  <defs>
                    <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#f59e0b" />
                      <stop offset="1" stopColor="#d4503a" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 grid place-content-center text-center">
                  <b className="text-[30px] font-extrabold tracking-[-0.04em]">87</b>
                  <span className="text-ink-mute text-[11px] font-semibold">/ 100</span>
                </div>
              </div>
              <div>
                <h4 className="text-[15px]">Composite risk score</h4>
                <p className="text-ink-mute mt-1 text-[13px]">
                  Weighted sum of 5 named signals across 3 chains.
                </p>
                <span
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold text-signal"
                  style={{ background: "var(--green-soft)" }}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  94% confidence
                </span>
              </div>
            </div>

            {/* signals */}
            <div className="mt-[22px] flex flex-col gap-2.5">
              <div className="text-ink-mute text-[11.5px] font-bold uppercase tracking-[0.08em]">
                Contributing signals
              </div>
              {SIGNALS.map((s) => (
                <div
                  key={s.name}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 rounded-[10px] border bg-white px-3 py-[11px]"
                  style={{ borderColor: "var(--line-2)" }}
                >
                  <div className="flex items-center gap-2 text-[13px] font-semibold">
                    <span
                      className="h-[7px] w-[7px] rounded-[2px]"
                      style={{ background: s.color }}
                    />
                    {s.name}
                  </div>
                  <div className="text-[13px] font-bold">{s.pts}</div>
                  <div className="text-ink-mute col-span-2 text-[11.5px]">{s.ev}</div>
                </div>
              ))}
            </div>
          </div>

          {/* side */}
          <div
            className="px-[26px] py-6"
            style={{ background: "linear-gradient(180deg, #fff, var(--bg-soft))" }}
          >
            <div className="text-ink-mute mb-3.5 text-[12px] font-bold uppercase tracking-[0.07em]">
              Exposure over time
            </div>
            <div
              className="relative h-[188px] overflow-hidden border"
              style={{
                borderColor: "var(--line-2)",
                borderRadius: "var(--r-md)",
                background:
                  "repeating-linear-gradient(0deg, transparent 0 31px, var(--line-2) 31px 32px)",
              }}
            >
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 320 188"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#2563eb" stopOpacity=".22" />
                    <stop offset="1" stopColor="#2563eb" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,150 C40,140 60,120 90,118 C120,116 140,96 170,82 C200,68 220,84 250,58 C280,34 300,40 320,26"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M0,150 C40,140 60,120 90,118 C120,116 140,96 170,82 C200,68 220,84 250,58 C280,34 300,40 320,26 L320,188 L0,188 Z"
                  fill="url(#fill)"
                />
                <path
                  d="M0,168 C50,164 70,158 100,156 C140,152 160,148 200,140 C240,132 270,138 320,128"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  opacity=".8"
                />
                <circle cx="250" cy="58" r="4" fill="#2563eb" />
                <circle cx="250" cy="58" r="8" fill="#2563eb" opacity=".18" />
              </svg>
            </div>
            <div className="text-ink-mute mt-3 flex gap-3.5 text-[11.5px]">
              <span className="inline-flex items-center gap-1.5">
                <i className="h-[9px] w-[9px] rounded-full" style={{ background: "#2563eb" }} />
                Risk-weighted volume
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="h-[9px] w-[9px] rounded-full" style={{ background: "#38bdf8" }} />
                Counterparties
              </span>
            </div>

            <div className="text-ink-mute mb-3.5 mt-[22px] text-[12px] font-bold uppercase tracking-[0.07em]">
              PEDIGRID lineage
            </div>
            <div className="flex flex-col gap-[9px]">
              {HOPS.map((hop) => (
                <div key={hop.n} className="flex items-center gap-2.5 text-[12.5px]">
                  <span
                    className="text-ink-soft grid h-[22px] w-[22px] flex-none place-items-center rounded-md text-[11px] font-bold"
                    style={{ background: "var(--bg-soft-2)" }}
                  >
                    {hop.n}
                  </span>
                  <span className="font-mono-ui font-semibold">{hop.h}</span>
                  <span
                    className="ml-auto text-[11px]"
                    style={{ color: hop.bad ? "var(--red)" : "var(--ink-3)" }}
                  >
                    {hop.t}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
