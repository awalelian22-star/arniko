import { GraduationCap, Facebook, Instagram, Twitter, Linkedin, Building, ExternalLink } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleQuickScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="relative bg-[#070B16] overflow-hidden">
      {/* Soft neon glowing top border */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-accent-cyan via-accent-purple to-transparent opacity-75 blur-[0.5px]" />
      
      {/* Ambient shadow backdrops */}
      <div className="absolute bottom-0 right-0 w-[200px] h-[200px] bg-accent-cyan/5 rounded-full blur-[80px]" />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/5 pb-12 mb-12">
          
          {/* Column 1: College Branding info */}
          <div className="md:col-span-5 space-y-4">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-3 cursor-pointer focus:outline-none text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#8B5CF6] p-[1.5px]">
                <div className="w-full h-full rounded-[9px] bg-[#0E1526] flex items-center justify-center">
                  <GraduationCap className="w-4.5 h-4.5 text-accent-cyan" />
                </div>
              </div>
              <div>
                <span className="block text-sm font-bold tracking-wider font-display text-white uppercase">Arniko</span>
                <span className="block text-4xs tracking-widest text-[#94A3B8] uppercase -mt-1">International Academy</span>
              </div>
            </button>
            
            <p className="text-xs text-[#94A3B8] max-w-sm leading-relaxed">
              Establishing standard benchmarks for higher academic learning. Driven by advanced methodologies, digital science grids, and proactive technical research.
            </p>

            {/* Social Icons row */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Facebook, href: "https://facebook.com" },
                { icon: Instagram, href: "https://instagram.com" },
                { icon: Twitter, href: "https://twitter.com" },
                { icon: Linkedin, href: "https://linkedin.com" },
              ].map((social, i) => {
                const SocialIcon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-accent-cyan hover:border-accent-cyan/40 transition-all hover:scale-105 bg-white/5 sm:bg-transparent"
                  >
                    <SocialIcon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Navigation scroll targets */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-2xs font-bold uppercase tracking-widest text-white font-poppins">
              Quick Portals
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { name: "Academic Pillars", target: "about" },
                { name: "Programs Portfolio", target: "programs" },
                { name: "Announcement Board", target: "notices" },
                { name: "Visual Campus life", target: "gallery" },
                { name: "Connect Counselors", target: "contact" },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleQuickScroll(link.target)}
                    className="text-[#94A3B8] hover:text-[#38BDF8] transition-colors cursor-pointer focus:outline-none flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent-cyan animate-pulse" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Campus locations */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-2xs font-bold uppercase tracking-widest text-white font-poppins">
              Campus Headquarters
            </h4>
            
            <div className="space-y-3 text-xs text-text-secondary">
              <p className="flex items-start gap-2 leading-relaxed">
                <Building className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                <span>
                  <strong>Main Block:</strong> Arniko Marg, Kathmandu, Nepal <br />
                  <strong>Admissions Office:</strong> Tribhuvan Chamber Plaza
                </span>
              </p>
              
              <p className="text-3xs text-[#38BDF8] tracking-wider uppercase font-semibold font-poppins pt-2 flex items-center gap-1.5">
                <span>Accredited Academy Affiliation Code: TUA-1998</span>
              </p>
            </div>
          </div>

        </div>

        {/* Lower Row: Full Credit and Legal Statement */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-4xs font-mono tracking-widest text-white/30 uppercase text-center sm:text-left">
          <span>
            © {currentYear} Arniko International Academy / Arniko Foundation. All Rights Reserved.
          </span>
          <span className="flex items-center gap-3">
            <a href="#/admin" className="text-[#38BDF8] hover:text-white transition-colors flex items-center gap-1 font-bold">
              ADMIN CMS PORTAL
            </a>
            <span className="h-3 w-px bg-white/15" />
            <span>Accredited Academic Institution</span>
            <span className="h-3 w-px bg-white/15" />
            <a href="#about" className="hover:text-accent-cyan transition-colors flex items-center gap-0.5">
              Privacy Board <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </span>
        </div>

      </div>
    </footer>
  );
}
