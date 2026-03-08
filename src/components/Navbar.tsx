"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { label: "Services", href: "#products" },
  { label: "Portfolio", href: "#studio" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-ink/95 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-accent flex items-center justify-center font-display text-paper text-xl leading-none">
            CC
          </div>
          <div className="hidden sm:block">
            <p className="font-display text-paper text-xl leading-none tracking-widest">CODE & CANVAS</p>
            <p className="font-mono text-mist text-[9px] tracking-[0.3em] uppercase">Solutions</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-mono text-xs tracking-[0.2em] text-mist hover:text-paper transition-colors uppercase"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#products"
            className="bg-accent text-paper font-mono text-xs tracking-widest px-5 py-2.5 uppercase hover:bg-paper hover:text-ink transition-colors"
          >
            Get Started
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-px bg-paper transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-px bg-paper transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-4 h-px bg-accent transition-all ${menuOpen ? "-rotate-45 -translate-y-2 w-6" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-steel border-t border-white/5`}
      >
        <nav className="flex flex-col px-6 py-6 gap-5">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-xs tracking-[0.2em] text-mist hover:text-paper transition-colors uppercase"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#products"
            className="bg-accent text-paper font-mono text-xs tracking-widest px-5 py-3 uppercase text-center mt-2"
          >
            Get Started
          </a>
        </nav>
      </div>
    </header>
  );
}
