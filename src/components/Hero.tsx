import { ArrowRight, Terminal, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-grid-engineering relative overflow-hidden border-b border-white/10 bg-[#061526]">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-cyan/12 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
            AI &amp; Automation Engineering Studio
          </div>

          <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Bridge legacy systems to production AI.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            We build fault-tolerant API bridges, custom AI agents, and internal
            control planes that turn manual ops into deterministic pipelines—shipped
            in fixed 2-week sprints.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-cyan px-5 py-2.5 text-sm font-semibold text-[#061526] transition hover:bg-[#38BDF8]"
            >
              Start a Scoping Sprint
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#architecture"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/[0.07]"
            >
              Inspect Architecture
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs text-slate-400">
            <span>100% Client Code Ownership</span>
            <span>Fixed-Scope 14-Day Delivery</span>
            <span>Audit-Ready Webhooks &amp; Logs</span>
          </div>
        </div>

        {/* Engineering Telemetry Card */}
        <div id="architecture" className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-white/12 bg-navy/90 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs text-slate-400">
              <div className="flex items-center gap-2 font-mono">
                <Terminal className="h-3.5 w-3.5 text-cyan" />
                <span>northbridge.pipeline.yml</span>
              </div>
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                READY
              </span>
            </div>

            <div className="space-y-3 p-5 font-mono text-xs">
              <div className="rounded-lg border border-white/10 bg-[#061526]/80 p-3.5">
                <div className="text-slate-400">01 / INGEST</div>
                <div className="mt-1 text-white">CRM · ERP · Inbox · SQL</div>
              </div>
              <div className="rounded-lg border border-cyan/35 bg-cyan/10 p-3.5">
                <div className="text-cyan">02 / NORTHBRIDGE BRIDGE</div>
                <div className="mt-1 text-white">
                  Schema normalization + idempotent retries
                </div>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#061526]/80 p-3.5">
                <div className="text-slate-400">03 / AGENT &amp; CONTROL PLANE</div>
                <div className="mt-1 text-white">
                  Triage, extraction, approvals → Supabase
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-[#061526]/60 px-5 py-3 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-cyan" />
                Human-in-the-loop guardrails
              </span>
              <span className="font-mono text-slate-400">SLA &lt; 2s</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}