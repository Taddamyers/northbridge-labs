const steps = [
  {
    phase: "DAYS 01–02",
    title: "Architecture & Scope",
    description:
      "We audit your data sources, failure modes, and approval gates, then lock a fixed-price sprint spec.",
  },
  {
    phase: "DAYS 03–12",
    title: "Build & Verify",
    description:
      "Daily commit/async updates with staging replays, schema validation, and edge-case tests against real payloads.",
  },
  {
    phase: "DAYS 13–14",
    title: "Ship & Handover",
    description:
      "Production rollout, runbooks, monitoring alerts, and full repository transfer—zero lock-in.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-white/10 bg-[#061526] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
            Sprint Cadence
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From bottleneck to deployed system in 14 days.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, idx) => (
            <div
              key={step.phase}
              className="rounded-xl border border-white/10 bg-navy/60 p-7"
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-cyan">{step.phase}</span>
                <span className="text-slate-500">0{idx + 1}</span>
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}