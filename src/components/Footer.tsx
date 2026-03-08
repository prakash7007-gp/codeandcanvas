import Link from "next/link";

const links = {
  Services: ["Web Development", "SEO Optimization", "E-Commerce", "UI/UX Design", "Digital Marketing", "Web Maintenance"],
  Company: ["About Us", "Our Story", "Portfolio", "Careers", "Press"],
  Support: ["Pricing", "FAQ", "Project Guide", "Contact Us", "Support"],
};

export default function Footer() {
  return (
    <footer className="bg-steel border-t border-white/5">
      {/* Newsletter bar */}
      <div className="border-b border-white/5 py-10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-xl text-paper tracking-widest mb-1">STAY IN THE LOOP</p>
            <p className="font-mono text-xs text-mist">New services, projects, and digital solutions.</p>
          </div>
          <div className="flex w-full md:w-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="bg-ink border border-white/10 text-paper text-sm px-5 py-3 font-body focus:border-accent focus:outline-none flex-1 md:w-72"
            />
            <button className="bg-accent text-paper font-mono text-xs tracking-widest uppercase px-6 py-3 hover:bg-paper hover:text-ink transition-colors shrink-0">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-accent flex items-center justify-center font-display text-paper text-xl">
                CC
              </div>
              <div>
                <p className="font-display text-paper text-xl leading-none tracking-widest">CODE & CANVAS</p>
                <p className="font-mono text-mist text-[9px] tracking-[0.3em]">SOLUTIONS</p>
              </div>
            </div>
            <p className="font-body text-xs text-mist leading-relaxed">
              Professional web development and SEO services. Helping businesses grow their online presence.
            </p>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <p className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase mb-5">{section}</p>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="font-body text-xs text-mist hover:text-paper transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-5">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[10px] text-mist/50 tracking-widest">
            © 2024 Code & Canvas Solutions. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Accessibility"].map((l) => (
              <Link key={l} href="#" className="font-mono text-[10px] text-mist/40 hover:text-mist transition-colors">
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
