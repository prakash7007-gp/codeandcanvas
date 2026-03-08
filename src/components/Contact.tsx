"use client";
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", type: "general", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-ink py-24 md:py-32 relative overflow-hidden">
      {/* Diagonal accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent" />

      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <p className="font-mono text-xs text-accent tracking-[0.4em] uppercase mb-4">— Get in Touch</p>
            <h2 className="font-display text-5xl md:text-6xl text-paper leading-none tracking-wide mb-8">
              LET&apos;S TALK<br />
              <span className="text-mist">SOLUTIONS.</span>
            </h2>
            <p className="font-body text-mist leading-relaxed mb-10">
              Questions about web development, SEO services, or custom projects? Our team of experts
              is here to help.
            </p>

            <div className="flex flex-col gap-6">
              {[
                { label: "Email", val: "hello@codeandcanvas.com" },
                { label: "Phone", val: "+91 8270557674" },
                { label: "Phone", val: "+91 7845450318" },
                { label: "Address", val: "India" },
                { label: "Hours", val: "Mon–Sat 9AM – 6PM IST" },
              ].map((c) => (
                <div key={c.label} className="flex gap-6 items-start">
                  <span className="font-mono text-[10px] text-accent/60 tracking-widest uppercase pt-0.5 w-16 shrink-0">
                    {c.label}
                  </span>
                  <span className="font-body text-sm text-paper">{c.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div className="bg-steel border border-white/5 p-8">
            {submitted ? (
              <div className="h-64 flex flex-col items-center justify-center gap-4 text-center">
                <div className="w-12 h-12 bg-accent flex items-center justify-center text-paper text-xl">✓</div>
                <p className="font-display text-2xl text-paper tracking-wide">Message Received</p>
                <p className="font-body text-sm text-mist">We&apos;ll get back to you within 1 business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10px] text-mist tracking-widest uppercase">Name</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="bg-ink border border-white/10 text-paper text-sm px-4 py-3 font-body focus:border-accent focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10px] text-mist tracking-widest uppercase">Email</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="bg-ink border border-white/10 text-paper text-sm px-4 py-3 font-body focus:border-accent focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[10px] text-mist tracking-widest uppercase">Inquiry Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="bg-ink border border-white/10 text-paper text-sm px-4 py-3 font-body focus:border-accent focus:outline-none transition-colors"
                  >
                    <option value="general">General Question</option>
                    <option value="studio">Studio Account</option>
                    <option value="bulk">Bulk Order</option>
                    <option value="custom">Custom Sourcing</option>
                    <option value="shipping">Shipping Inquiry</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[10px] text-mist tracking-widest uppercase">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="bg-ink border border-white/10 text-paper text-sm px-4 py-3 font-body focus:border-accent focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project or question..."
                  />
                </div>

                <button
                  type="submit"
                  className="bg-accent text-paper font-mono text-xs tracking-widest uppercase px-8 py-4 hover:bg-paper hover:text-ink transition-colors"
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
