import { Link } from "@tanstack/react-router";

export function ClosingCta() {
  return (
    <section className="mx-auto w-full max-w-[1180px] px-6 pb-[100px] pt-10 max-[560px]:px-[18px]">
      <div
        className="reveal relative overflow-hidden text-center text-white shadow-lg-soft"
        style={{
          borderRadius: "var(--r-xl)",
          background: "radial-gradient(120% 140% at 0% 0%, #0a1b3d 0%, #14306e 45%, #2563eb 100%)",
          padding: "64px 56px",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            opacity: 0.5,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
            WebkitMaskImage: "radial-gradient(60% 80% at 70% 20%, #000, transparent 70%)",
            maskImage: "radial-gradient(60% 80% at 70% 20%, #000, transparent 70%)",
          }}
        />
        <div className="relative">
          <h2
            className="font-extrabold"
            style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)", letterSpacing: "-0.03em" }}
          >
            See it before it happens.
          </h2>
          <p
            className="mx-auto mt-[18px] max-w-[520px]"
            style={{ color: "rgba(255,255,255,.82)", fontSize: "1.08rem" }}
          >
            Request access to PreCog and start scoring wallets, tracing lineage, and exporting
            evidence your team can defend.
          </p>
          <div className="mt-[30px] flex flex-wrap justify-center gap-3 max-[560px]:flex-col">
            <Link to="/access" className="btn btn-white btn-lg max-[560px]:w-full">
              Request access{" "}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <a href="#how" className="btn btn-outline btn-lg max-[560px]:w-full">
              See how it works
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
