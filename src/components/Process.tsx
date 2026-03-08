"use client";

const steps = [
  {
    frame: "S01",
    title: "Discovery Call",
    desc: "We discuss your project requirements, goals, and timeline to understand your vision completely.",
  },
  {
    frame: "S02",
    title: "Proposal & Planning",
    desc: "We create a detailed proposal with project scope, timeline, and pricing for your approval.",
  },
  {
    frame: "S03",
    title: "Development",
    desc: "Our team builds your website with regular updates and opportunities for feedback.",
  },
  {
    frame: "S04",
    title: "Launch & Support",
    desc: "We deploy your site and provide training, ensuring a smooth transition with ongoing support.",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-ink py-24 md:py-32 relative overflow-hidden">
      {/* Horizontal rule with label */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <div className="flex items-center gap-6 mb-16">
          <p className="font-mono text-xs text-accent tracking-[0.4em] uppercase shrink-0">— Process</p>
          <div className="h-px flex-1 bg-white/5" />
          <p className="font-mono text-xs text-mist tracking-widest shrink-0">4 Steps</p>
        </div>

        <h2 className="font-display text-5xl md:text-7xl text-paper leading-none tracking-wide mb-20">
          FROM IDEA<br />
          <span className="text-accent">TO LAUNCH.</span>
        </h2>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={i} className="relative group">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-white/5 z-0" />
              )}

              <div className="relative z-10 p-6 border border-white/5 hover:border-white/15 bg-steel/20 hover:bg-steel/40 transition-all duration-300">
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs text-accent/60 tracking-widest">{s.frame}</span>
                  <span className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center font-mono text-xs text-mist group-hover:border-accent group-hover:text-accent transition-colors">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-paper tracking-wide mb-3">{s.title}</h3>
                <p className="font-body text-sm text-mist leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA band */}
        <div className="mt-20 bg-accent p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs tracking-widest text-paper/70 uppercase mb-2">Ready to start?</p>
            <h3 className="font-display text-3xl md:text-4xl text-paper tracking-wide">
              LET'S BUILD YOUR WEBSITE.
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="bg-paper text-ink font-mono text-xs tracking-widest uppercase px-8 py-4 hover:bg-ink hover:text-paper transition-colors"
            >
              Contact Us →
            </a>
            <a
              href="#products"
              className="border border-paper/30 text-paper font-mono text-xs tracking-widest uppercase px-8 py-4 hover:border-paper hover:bg-paper/10 transition-colors"
            >
              View Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
