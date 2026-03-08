"use client";
import { useState } from "react";

const categories = ["All", "Web Development", "SEO", "E-Commerce", "UI/UX", "Marketing"];

const products = [
  {
    id: 1,
    name: "Custom Website Development",
    category: "Web Development",
    price: "₹15,000",
    unit: "/ starting",
    tag: "BESTSELLER",
    tagColor: "bg-accent",
    desc: "Full-stack responsive websites built with modern technologies like React, Next.js, and more.",
    icon: "💻",
  },
  {
    id: 2,
    name: "SEO Optimization",
    category: "SEO",
    price: "₹8,000",
    unit: "/ month",
    tag: "NEW",
    tagColor: "bg-gold text-ink",
    desc: "Improve your search rankings with comprehensive SEO strategies, keyword research, and on-page optimization.",
    icon: "🔍",
  },
  {
    id: 3,
    name: "E-Commerce Solutions",
    category: "E-Commerce",
    price: "₹25,000",
    unit: "/ starting",
    tag: null,
    tagColor: "",
    desc: "Full-featured online stores with payment gateway integration, inventory management, and more.",
    icon: "🛒",
  },
  {
    id: 4,
    name: "UI/UX Design",
    category: "UI/UX",
    price: "₹10,000",
    unit: "/ starting",
    tag: null,
    tagColor: "",
    desc: "User-centered design with wireframes, prototypes, and interactive mockups for web and mobile.",
    icon: "🎨",
  },
  {
    id: 5,
    name: "Digital Marketing",
    category: "Marketing",
    price: "₹5,000",
    unit: "/ month",
    tag: "PRO",
    tagColor: "bg-steel border border-mist/30",
    desc: "Social media marketing, content strategy, and paid advertising to grow your online presence.",
    icon: "📱",
  },
  {
    id: 6,
    name: "Website Maintenance",
    category: "Web Development",
    price: "₹3,000",
    unit: "/ month",
    tag: "SAVE 20%",
    tagColor: "bg-gold text-ink",
    desc: "Regular updates, security patches, backups, and technical support for your website.",
    icon: "⚙️",
  },
  {
    id: 7,
    name: "Logo & Branding",
    category: "UI/UX",
    price: "₹5,000",
    unit: "/ starting",
    tag: null,
    tagColor: "",
    desc: "Professional logo design and brand identity packages to make your business stand out.",
    icon: "✒️",
  },
  {
    id: 8,
    name: "Content Writing",
    category: "Marketing",
    price: "₹2,000",
    unit: "/ page",
    tag: null,
    tagColor: "",
    desc: "SEO-optimized content for your website, blogs, product descriptions, and marketing materials.",
    icon: "📝",
  },
];

export default function Products() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <section id="products" className="bg-ink py-24 md:py-32">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs text-accent tracking-[0.4em] uppercase mb-3">— Services</p>
            <h2 className="font-display text-5xl md:text-7xl text-paper leading-none tracking-wide">
              OUR<br />
              <span className="text-stroke">SERVICES</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`font-mono text-[10px] tracking-widest uppercase px-4 py-2 border transition-colors ${
                  active === cat
                    ? "border-accent bg-accent text-paper"
                    : "border-white/10 text-mist hover:border-paper/30 hover:text-paper"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="group relative bg-steel border border-white/5 hover:border-accent/40 transition-all duration-300 overflow-hidden grain"
            >
              {/* Tag */}
              {p.tag && (
                <div className={`absolute top-4 left-0 font-mono text-[9px] tracking-widest px-3 py-1 ${p.tagColor} text-paper z-10`}>
                  {p.tag}
                </div>
              )}

              {/* Icon area */}
              <div className="h-44 flex items-center justify-center bg-ink/40 text-5xl group-hover:scale-110 transition-transform duration-500">
                {p.icon}
              </div>

              {/* Info */}
              <div className="p-5">
                <p className="font-mono text-[9px] text-mist tracking-widest uppercase mb-1">{p.category}</p>
                <h3 className="font-display text-xl text-paper tracking-wide mb-2">{p.name}</h3>
                <p className="font-body text-xs text-mist/70 leading-relaxed mb-4">{p.desc}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono text-lg text-paper">{p.price}</span>
                    <span className="font-mono text-xs text-mist ml-1">{p.unit}</span>
                  </div>
                  <button className="w-9 h-9 bg-accent/10 border border-accent/20 text-accent flex items-center justify-center text-sm hover:bg-accent hover:text-paper transition-colors">
                    +
                  </button>
                </div>
              </div>

              {/* Hover line */}
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 border border-white/10 text-mist hover:text-paper hover:border-paper/30 font-mono text-xs tracking-widest uppercase px-10 py-4 transition-colors"
          >
            Request Quote
            <span>→</span>
          </a>
        </div>
      </div>

      <style jsx>{`
        .text-stroke {
          -webkit-text-stroke: 1px rgba(245, 240, 232, 0.3);
          color: transparent;
        }
      `}</style>
    </section>
  );
}
