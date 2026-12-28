import { Bot, Workflow, LayoutDashboard } from "lucide-react";

const services = [
  {
    tag: "AGENT_RUNTIME",
    icon: Bot,
    title: "Custom AI Agents",
    description:
      "Deterministic workflows for lead routing, invoice/document extraction, ticket triage, and executive digests with structured outputs.",
  },
  {
    tag: "API_INTEROP",
    icon: Workflow,
    title: "API & Data Bridges",
    description:
      "Typed connectors, webhook queues, and sync workers linking legacy ERPs, CRMs, and Postgres/Supabase without brittle no-code limits.",
  },
  {
    tag: "CONTROL_PLANE",
    icon: LayoutDashboard,
    title: "Internal Tools & Portals",
    description:
      "Next.js operator consoles with review queues, replay controls, role permissions, and full run history.",
  },
];

export default function Services() {
  return (
    <section id="services" className="border-b border-white/10 bg-[#081b30] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
            Capabilities
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built for teams that can&apos;t afford silent failures.
          </h2>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-3">
          {services.map(({ tag, icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex flex-col bg-[#061526] p-8 transition hover:bg-navy/90"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5 text-cyan">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  {tag}
                </span>
              </div>
              <h3 className="mt-6 font-heading text-xl font-bold text-white">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}