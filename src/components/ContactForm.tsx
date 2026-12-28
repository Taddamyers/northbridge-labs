"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      e.currentTarget.reset();
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to send message."
      );
    }
  }

  return (
    <section id="contact" className="border-b border-white/10 bg-[#081b30] py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
            Start a Sprint
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Scope an automation sprint.
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Share your current stack and target workflow. We respond within 24
            hours with a concrete architecture plan.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-5 rounded-xl border border-white/12 bg-[#061526] p-7 sm:p-8"
        >
          {status === "success" ? (
            <div className="flex flex-col items-center py-8 text-center">
              <CheckCircle2 className="h-11 w-11 text-cyan" />
              <h3 className="mt-4 font-heading text-xl font-bold text-white">
                Request logged
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                We&apos;ll review your workflow and reply within 24 hours.
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Alex Morgan"
                    className="w-full rounded-md border border-white/15 bg-navy/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Work Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    className="w-full rounded-md border border-white/15 bg-navy/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Workflow &amp; systems involved
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="e.g. Sync HubSpot deals into Postgres, extract PDFs from email, and route approvals in Slack..."
                  className="w-full rounded-md border border-white/15 bg-navy/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan"
                />
              </div>

              {status === "error" && (
                <p className="text-sm font-medium text-rose-400">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-cyan px-6 py-3 text-sm font-semibold text-[#061526] transition hover:bg-[#38BDF8] disabled:opacity-60"
              >
                {status === "loading" ? "Sending..." : "Send Scoping Request"}
                <Send className="h-4 w-4" />
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}