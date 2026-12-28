import { ArrowUpRight, Database, FileText, MessageSquareCode } from "lucide-react";

const studies = [
  {
    id: "NB-01",
    icon: FileText,
    sector: "Logistics & Ops",
    title: "Automated Bill-of-Lading Extraction",
    problem:
      "Ops coordinators spent 18+ hours/week manually keying PDF shipping manifests into an internal ERP.",
    architecture: "Email Webhook → OCR/LLM Parser → Zod Validation → ERP API",
    metrics: [
      { label: "Processing Time", value: "14s / doc" },
      { label: "Manual Entry Cut", value: "91%" },
    ],
  },
  {
    id: "NB-02",
    icon: MessageSquareCode,
    sector: "B2B SaaS",
    title: "AI Lead Triage & CRM Sync Engine",
    problem:
      "Inbound demo requests sat unrouted across shared inboxes, delaying high-intent sales follow-ups.",
    architecture: "Form/Inbox → Enrichment Agent → HubSpot + Slack Approval",
    metrics: [
      { label: "Response SLA", value: "< 3 min" },
      { label: "Delivery Window", value: "12 days" },
    ],
  },
  {
    id: "NB-03",
    icon: Database,
    sector: "Fintech Operations",
    title: "Reconciliation & Exception Console",
    problem:
      "Mismatched settlement CSVs across three payment processors required daily spreadsheet audits.",
    architecture: "S3/Cron Sync → Diff Worker → Next.js + Supabase Review UI",
    metrics: [
      { label: "Close Cycle", value: "-75% time" },
      { label: "Audit Trail", value: "100% logged" },
    ],
  },
];

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="border-b border-white/10 bg-[#081b30] py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
              Reference Architectures
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Real bottlenecks we bridge in production.
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan transition hover:text-white"
          >
            Request a custom blueprint
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {studies.map((study) => {
            const Icon = study.icon;
            return (
              <article
                key={study.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#061526] p-7 transition hover:border-cyan/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5 text-cyan">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      {study.id} · {study.sector}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-bold text-white">
                    {study.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {study.problem}
                  </p>

                  <div className="mt-5 rounded-lg border border-white/10 bg-navy/70 p-3 font-mono text-[11px] leading-relaxed text-cyan">
                    {study.architecture}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                  {study.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-heading text-lg font-bold text-white">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-400">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}