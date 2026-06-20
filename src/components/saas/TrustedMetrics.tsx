import type { ReactNode } from "react";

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
    <section className="mx-auto w-full max-w-[1180px] px-6 pb-1.5 pt-[46px] max-[560px]:px-[18px]">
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
  );
}
