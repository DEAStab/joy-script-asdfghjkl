import { Link } from "@tanstack/react-router";
import { ProductMock } from "./ProductMock";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-10 pt-[76px] max-[560px]:pb-[30px] max-[560px]:pt-12">
      {/* color wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(70% 55% at 50% -8%, rgba(99,102,241,.14), transparent 60%), radial-gradient(40% 40% at 88% 10%, rgba(56,189,248,.10), transparent 60%)",
        }}
      />
      {/* fading grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[540px]"
        style={{
          backgroundImage:
            "linear-gradient(var(--line-2) 1px, transparent 1px), linear-gradient(90deg, var(--line-2) 1px, transparent 1px)",
          backgroundSize: "46px 46px",
          WebkitMaskImage: "radial-gradient(70% 60% at 50% 30%, #000 30%, transparent 75%)",
          maskImage: "radial-gradient(70% 60% at 50% 30%, #000 30%, transparent 75%)",
          opacity: 0.7,
        }}
      />

      <div className="mx-auto w-full max-w-[1180px] px-6 max-[560px]:px-[18px]">
        <div className="mx-auto max-w-[760px] text-center">
          <span
            className="text-ink-soft inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1.5 pl-2 text-[13px] font-semibold shadow-sm-soft"
            style={{ borderColor: "var(--line)" }}
          >
            <span
              aria-hidden="true"
              className="h-[7px] w-[7px] rounded-full"
              style={{ background: "var(--green)", boxShadow: "0 0 0 4px var(--green-soft)" }}
            />
            AI-native blockchain intelligence
          </span>

          <h1
            className="mt-[22px] font-extrabold"
            style={{ fontSize: "clamp(2.45rem, 6vw, 4rem)", letterSpacing: "-0.035em" }}
          >
            Blockchain intelligence,
            <br />
            <span
              style={{
                background:
                  "linear-gradient(100deg, var(--accent) 10%, var(--accent-2) 55%, #38bdf8 110%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              built for analysts.
            </span>
          </h1>

          <p
            className="text-ink-soft mx-auto mt-[22px] max-w-[620px]"
            style={{ fontSize: "clamp(1.02rem, 2vw, 1.2rem)" }}
          >
            PreCog scores wallets, names laundering patterns, and surfaces the evidence — before the
            headline writes itself.
          </p>

          <div className="mt-[30px] flex flex-wrap justify-center gap-3 max-[560px]:flex-col">
            <Link to="/access" className="btn btn-primary btn-lg max-[560px]:w-full">
              Request access{" "}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <a href="#how" className="btn btn-ghost btn-lg max-[560px]:w-full">
              See how it works
            </a>
          </div>
        </div>

        <ProductMock />
      </div>
    </section>
  );
}
