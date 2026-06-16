/**
 * The slashed-zero "00bit" brand mark, ported verbatim from the approved
 * mockup (public/revamp/revamp-2-saas.html). Two slashed ellipses inside a
 * rounded indigo gradient tile, followed by the "PreCog by 00bit" wordmark.
 */
export function LogoMark() {
  return (
    <span
      aria-hidden="true"
      className="grid place-items-center"
      style={{
        height: 30,
        padding: "0 6px",
        borderRadius: 9,
        background: "linear-gradient(150deg, var(--accent-2), var(--accent))",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <svg width="30" height="20" viewBox="0 0 30 20" fill="none" aria-hidden="true">
        <ellipse cx="8.5" cy="10" rx="4.6" ry="6.6" stroke="#fff" strokeWidth="2.1" />
        <line
          x1="4.4"
          y1="14.8"
          x2="12.6"
          y2="5.2"
          stroke="#fff"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <ellipse cx="21.5" cy="10" rx="4.6" ry="6.6" stroke="#fff" strokeWidth="2.1" />
        <line
          x1="17.4"
          y1="14.8"
          x2="25.6"
          y2="5.2"
          stroke="#fff"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function BrandWordmark() {
  return (
    <span
      className="flex items-center gap-2.5 font-extrabold"
      style={{ fontSize: 17, letterSpacing: "-0.03em" }}
    >
      <LogoMark />
      <span>
        PreCog{" "}
        <span className="text-ink-mute" style={{ fontWeight: 500, fontSize: 13 }}>
          by 00bit
        </span>
      </span>
    </span>
  );
}
