"use client";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Director — TechStart Solutions",
    quote:
      "Code & Canvas transformed our online presence. Our website traffic increased by 150% after the SEO optimization. Highly recommended!",
    initials: "RK",
  },
  {
    name: "Priya Sharma",
    role: "Owner — Fashion Boutique",
    quote:
      "Our e-commerce website is beautiful and functional. Sales have doubled since we launched. The team was professional and responsive.",
    initials: "PS",
  },
  {
    name: "Amit Patel",
    role: "CEO — Digital Ventures",
    quote:
      "They delivered our project on time and exceeded our expectations. The website design is modern and exactly what we envisioned.",
    initials: "AP",
  },
];

export default function Testimonials() {
  return (
    <section id="about" className="bg-steel py-24 md:py-32">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <div className="flex items-center gap-6 mb-16">
          <p className="font-mono text-xs text-accent tracking-[0.4em] uppercase shrink-0">— Clients Say</p>
          <div className="h-px flex-1 bg-white/5" />
        </div>

        <h2 className="font-display text-5xl md:text-6xl text-paper leading-none tracking-wide mb-16">
          TRUSTED BY<br />
          <span className="text-mist">BUSINESSES EVERYWHERE.</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="p-8 border border-white/5 bg-ink/30 flex flex-col gap-6 hover:border-white/10 transition-colors group"
            >
              <p className="font-display text-5xl text-accent/20 leading-none group-hover:text-accent/40 transition-colors">
                &ldquo;
              </p>
              <p className="font-body text-mist leading-relaxed flex-1 text-sm">{t.quote}</p>
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <div className="w-10 h-10 bg-accent flex items-center justify-center font-mono text-paper text-xs shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="font-display text-sm text-paper tracking-wider">{t.name}</p>
                  <p className="font-mono text-[10px] text-mist/60 tracking-wider">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
