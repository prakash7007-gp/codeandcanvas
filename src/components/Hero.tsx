"use client";
import { useEffect, useRef } from "react";

const ticker = [
  "WEBSITE DEVELOPMENT",
  "SEO SERVICES",
  "UI/UX DESIGN",
  "E-COMMERCE SOLUTIONS",
  "DIGITAL MARKETING",
  "BRANDING",
  "WEB MAINTENANCE",
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Animated frames / film-strip dots
    const dots: { x: number; y: number; r: number; speed: number; opacity: number }[] = [];
    for (let i = 0; i < 60; i++) {
      dots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        speed: Math.random() * 0.4 + 0.1,
        opacity: Math.random() * 0.3 + 0.05,
      });
    }

    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d) => {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 240, 232, ${d.opacity})`;
        ctx.fill();
        d.y -= d.speed;
        if (d.y < -5) d.y = canvas.height + 5;
      });

      // Draw grid lines
      ctx.strokeStyle = "rgba(245, 240, 232, 0.03)";
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 80) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 80) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      frame++;
      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-end pb-16 md:pb-24 overflow-hidden bg-ink">
      {/* Canvas background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Big diagonal accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -right-40 top-0 w-[55vw] h-full bg-accent/5 stripes"
          style={{ clipPath: "polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
        />
        <div
          className="absolute right-0 top-0 w-[30vw] h-2 bg-accent"
        />
      </div>

      {/* Top badge */}
      <div className="absolute top-24 md:top-28 left-6 md:left-12 flex items-center gap-3">
        <span className="animate-pulse-dot w-2 h-2 rounded-full bg-accent block" />
        <span className="font-mono text-xs text-mist tracking-widest uppercase">Est. 1987 — Los Angeles, CA</span>
      </div>

      {/* Floating frame counter */}
      <div className="absolute top-24 right-6 md:right-12 font-mono text-mist/40 text-xs text-right hidden md:block">
        <p className="text-4xl font-display text-paper/10">24fps</p>
        <p className="tracking-widest mt-1">FRAME RATE</p>
      </div>

      {/* Main headline */}
      <div className="relative z-10 max-w-screen-xl mx-auto w-full px-6 md:px-12">
        <div className="max-w-5xl">
          <p className="font-mono text-xs md:text-sm text-accent tracking-[0.4em] uppercase mb-6">
            Code & Canvas Solutions
          </p>

          <h1 className="font-display text-[14vw] md:text-[10vw] lg:text-[9vw] leading-[0.88] tracking-wide text-paper mb-4">
            <span
              className="glitch-text block"
              data-text="CODE"
            >
              CODE
            </span>
            <span className="block text-accent">and</span>
            <span className="block text-paper/90 text-[5vw] md:text-[4vw] mt-2 tracking-widest">
              CANVAS
            </span>
          </h1>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-10">
            <a
              href="#products"
              className="group inline-flex items-center gap-3 bg-accent text-paper font-mono text-xs tracking-[0.25em] uppercase px-8 py-4 hover:bg-paper hover:text-ink transition-colors"
            >
              Browse Services
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <a
              href="#studio"
              className="inline-flex items-center gap-2 font-mono text-xs text-mist hover:text-paper transition-colors tracking-widest uppercase"
            >
              <span className="w-8 h-px bg-mist" />
              Web Development
            </a>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="relative z-10 mt-16 border-t border-b border-white/10 py-3 overflow-hidden">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="font-display text-sm tracking-widest text-mist/50 uppercase flex items-center gap-12">
              {t}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
