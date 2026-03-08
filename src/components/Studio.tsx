"use client";

const features = [
  {
    num: "01",
    title: "Custom Development",
    body:
      "Every website is built from scratch to meet your specific business needs. We create unique solutions tailored to your brand.",
  },
  {
    num: "02",
    title: "SEO-First Approach",
    body:
      "Our websites are built with search engine optimization in mind. We ensure your site ranks well from day one.",
  },
  {
    num: "03",
    title: "Fast Delivery",
    body:
      "We understand your time is valuable. Projects are delivered on schedule with regular updates along the way.",
  },
  {
    num: "04",
    title: "Ongoing Support",
    body:
      "Our relationship doesn't end at launch. We provide continuous maintenance and support to keep your site running smoothly.",
  },
];

const stats = [
  { val: "50+", label: "Projects Completed" },
  { val: "30+", label: "Happy Clients" },
  { val: "5+", label: "Years Experience" },
  { val: "24/7", label: "Support Available" },
];

export default function Studio() {
  return (
    <section id="studio" className="bg-steel py-24 md:py-32 relative overflow-hidden">
      {/* Big background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <p className="font-display text-[22vw] text-white/[0.02] tracking-widest select-none">
          STUDIO
        </p>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 md:px-12 relative z-10">
        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {stats.map((s) => (
            <div key={s.label} className="border border-white/5 p-6 bg-ink/30">
              <p className="font-display text-4xl md:text-5xl text-accent leading-none">{s.val}</p>
              <p className="font-mono text-[10px] text-mist tracking-widest uppercase mt-2">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Two column */}
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="font-mono text-xs text-accent tracking-[0.4em] uppercase mb-4">— Why Code & Canvas</p>
            <h2 className="font-display text-5xl md:text-6xl text-paper leading-none tracking-wide mb-8">
              BUILDING<br />DIGITAL<br />
              <span className="text-mist">EXPERIENCES.</span>
            </h2>
            <p className="font-body text-mist leading-relaxed mb-6">
              Code & Canvas Solutions was founded with a mission to help businesses succeed in the digital landscape. 
              We combine technical expertise with creative design to deliver websites that not only look great but drive results.
            </p>
            <p className="font-body text-mist leading-relaxed">
              From small business websites to large e-commerce platforms — our services cater to every level of 
              digital presence with the same commitment to quality and innovation.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 bg-paper text-ink font-mono text-xs tracking-widest uppercase px-8 py-4 hover:bg-accent hover:text-paper transition-colors"
              >
                Get a Quote
              </a>
              <a
                href="#process"
                className="inline-flex items-center gap-3 border border-white/10 text-mist hover:text-paper font-mono text-xs tracking-widest uppercase px-8 py-4 transition-colors"
              >
                Our Process
              </a>
            </div>
          </div>

          <div className="grid gap-4">
            {features.map((f) => (
              <div
                key={f.num}
                className="group flex gap-5 p-6 border border-white/5 hover:border-accent/30 bg-ink/20 hover:bg-ink/40 transition-all duration-300"
              >
                <span className="font-mono text-xs text-accent/50 pt-1 shrink-0 group-hover:text-accent transition-colors">
                  {f.num}
                </span>
                <div>
                  <h3 className="font-display text-xl text-paper tracking-wide mb-2">{f.title}</h3>
                  <p className="font-body text-sm text-mist leading-relaxed">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
