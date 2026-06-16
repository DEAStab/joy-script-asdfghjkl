import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { BrandWordmark } from "@/components/saas/Logo";

export const Route = createFileRoute("/access")({
  head: () => ({
    meta: [
      { title: "Request Access — 00bit / PreCog" },
      {
        name: "description",
        content: "Send a message to the 00bit team to request access to PreCog.",
      },
    ],
  }),
  component: AccessPage,
});

type Status = "idle" | "sending" | "sent" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE = 5000;

function AccessPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot — humans never see it
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [messageTouched, setMessageTouched] = useState(false);
  const [shaking, setShaking] = useState(false);

  const emailInvalid = emailTouched && !EMAIL_RE.test(email.trim());
  const messageInvalid = messageTouched && !message.trim();
  const nearLimit = message.length > MAX_MESSAGE * 0.9;

  const reset = () => {
    setEmail("");
    setMessage("");
    setCompany("");
    setStatus("idle");
    setErrorMsg("");
    setEmailTouched(false);
    setMessageTouched(false);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setEmailTouched(true);
    setMessageTouched(true);
    if (!EMAIL_RE.test(email.trim()) || !message.trim()) return;

    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message, company }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(
          typeof data.error === "string" && data.error
            ? data.error
            : "Something went wrong. Please try again.",
        );
      }
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setShaking(true);
      setErrorMsg(
        err instanceof Error && err.message
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  const inputBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-[14px] text-ink outline-none transition-colors placeholder:text-ink-mute/50 focus:ring-2 focus:ring-[var(--accent)]/25";

  return (
    <main className="bg-base text-ink relative min-h-screen px-5 py-14 md:px-10">
      {/* soft hero wash + faded grid, matching the SaaS homepage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px]"
        style={{
          background: "radial-gradient(70% 55% at 50% -8%, rgba(59,130,246,.12), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-[680px]">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" aria-label="PreCog by 00bit home">
            <BrandWordmark />
          </Link>
          <Link
            to="/"
            className="link-rule text-ink-soft text-[13px] font-semibold transition-colors hover:text-cobalt"
          >
            ← Back
          </Link>
        </div>

        <div className="mt-10 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.04em] text-accent-ink">
          <span className="inline-block h-[1.5px] w-[18px] rounded-sm bg-cobalt" />
          Request access
        </div>

        <h1
          className="mt-5 font-extrabold leading-[1.05] tracking-[-0.03em] [text-wrap:balance]"
          style={{ fontSize: "clamp(34px, 5vw, 56px)" }}
        >
          Message the{" "}
          <span className="text-cobalt whitespace-nowrap">
            <span className="zero-slashed">0</span>
            <span className="zero-slashed">0</span>bit
          </span>{" "}
          team.
        </h1>

        <p className="text-ink-soft mt-5 max-w-[52ch] text-[15px] leading-relaxed">
          Tell us who you are and why you want access. We read every message.
        </p>

        {status === "sent" ? (
          <section
            aria-live="polite"
            className="panel-rise mt-10 border bg-white p-8 shadow-md-soft md:p-10"
            style={{ borderColor: "var(--line)", borderRadius: "var(--r-xl)" }}
          >
            <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-signal">
              <span
                className="h-[7px] w-[7px] rounded-full"
                style={{ background: "var(--green)", boxShadow: "0 0 0 3px var(--green-soft)" }}
              />
              Message delivered
            </div>
            <h2
              className="mt-4 font-extrabold leading-[1.1]"
              style={{ fontSize: "clamp(24px, 3vw, 34px)" }}
            >
              Your message is in the queue.
            </h2>
            <p className="text-ink-soft mt-4 text-[15px] leading-relaxed">
              It landed in the 00bit inbox a moment ago. Expect a reply from{" "}
              <span className="font-mono-ui text-[13px] text-accent-ink">reply@00bit.io</span>{" "}
              within a day or two.
            </p>
            <div
              className="text-ink-mute mt-6 border-t pt-5 font-mono-ui text-[12px]"
              style={{ borderColor: "var(--line-2)" }}
            >
              from: {email.trim()}
            </div>
            <button
              type="button"
              onClick={reset}
              className="link-rule text-ink-soft mt-6 text-[13px] font-semibold transition-colors hover:text-cobalt"
            >
              Send another message
            </button>
          </section>
        ) : (
          <form
            onSubmit={onSubmit}
            noValidate
            onAnimationEnd={() => setShaking(false)}
            className={`mt-10 overflow-hidden border bg-white shadow-md-soft ${shaking ? "form-shake" : ""}`}
            style={{ borderColor: "var(--line)", borderRadius: "var(--r-xl)" }}
          >
            <div
              className="flex items-center justify-between border-b px-6 py-4"
              style={{ borderColor: "var(--line-2)", background: "var(--bg-soft)" }}
            >
              <span className="text-[13px] font-bold uppercase tracking-[0.08em] text-accent-ink">
                Request access
              </span>
              <span className="text-ink-mute text-[12.5px] font-medium">
                We reply within 1–2 days
              </span>
            </div>

            <div className="flex flex-col gap-7 p-6 md:p-8">
              <label className="group flex flex-col gap-2.5">
                <span className="text-ink-soft text-[13px] font-semibold">Your email</span>
                <input
                  type="email"
                  required
                  value={email}
                  aria-invalid={emailInvalid}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setEmailTouched(true)}
                  placeholder="you@domain.com"
                  autoComplete="email"
                  className={`${inputBase} ${
                    emailInvalid
                      ? "border-[var(--red)]"
                      : "border-[var(--line)] focus:border-cobalt"
                  }`}
                />
                {emailInvalid && (
                  <span className="text-[12.5px] font-medium text-threat">
                    Enter a valid email address
                  </span>
                )}
              </label>

              <label className="group flex flex-col gap-2.5">
                <span className="text-ink-soft flex items-baseline justify-between text-[13px] font-semibold">
                  Message
                  <span
                    className={`tabular-nums font-mono-ui text-[11.5px] ${nearLimit ? "text-threat" : "text-ink-mute/70"}`}
                  >
                    {message.length.toLocaleString()} / {MAX_MESSAGE.toLocaleString()}
                  </span>
                </span>
                <textarea
                  required
                  rows={6}
                  maxLength={MAX_MESSAGE}
                  value={message}
                  aria-invalid={messageInvalid}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() => setMessageTouched(true)}
                  placeholder="What are you trying to investigate?"
                  className={`${inputBase} resize-y leading-relaxed ${
                    messageInvalid
                      ? "border-[var(--red)]"
                      : "border-[var(--line)] focus:border-cobalt"
                  }`}
                />
                {messageInvalid && (
                  <span className="text-[12.5px] font-medium text-threat">
                    A message is required
                  </span>
                )}
              </label>

              {/* honeypot: offscreen for humans, filled by bots, dropped by the server */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn btn-primary disabled:cursor-default disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {status === "sending" && (
                    <span
                      aria-hidden="true"
                      className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/35 border-t-white"
                    />
                  )}
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
                {status === "error" && (
                  <span role="alert" className="text-[12.5px] font-semibold text-threat">
                    ● {errorMsg}
                  </span>
                )}
              </div>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
