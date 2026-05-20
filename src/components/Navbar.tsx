import { useState, useEffect } from "react";
import { GraduationCap, Menu, X, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onOpenAdmissions: () => void;
}

export default function Navbar({ onOpenAdmissions }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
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

  const navLinks = [
    { label: "Home", target: "home" },
    { label: "About", target: "about" },
    { label: "Programs", target: "programs" },
    { label: "Notices", target: "notices" },
    { label: "Gallery", target: "gallery" },
    { label: "Contact", target: "contact" },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0B1120]/80 backdrop-blur-md border-b border-white/5 py-4 shadow-xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo and Brand */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-purple p-[1.5px] shadow-lg group-hover:shadow-[0_0_15px_rgba(56,189,248,0.4)] transition-all duration-300">
            <div className="w-full h-full rounded-[10px] bg-[#0E1526] flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-accent-cyan" />
            </div>
          </div>
          <div>
            <span className="block text-sm font-semibold tracking-wider font-display uppercase text-[#F8FAFC]">
              Arniko
            </span>
            <span className="block text-2xs tracking-widest text-[#94A3B8] uppercase -mt-0.5">
              International Academy
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => scrollToSection(link.target)}
              className="text-sm font-medium text-[#94A3B8] hover:text-[#38BDF8] transition-colors cursor-pointer relative py-1 focus:outline-none group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#38BDF8] transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenAdmissions}
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] text-white text-xs font-semibold uppercase tracking-wider relative overflow-hidden transition-all duration-300 shadow-[0_0_15px_rgba(56,189,248,0.25)] hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] cursor-pointer hover:scale-[1.03] active:scale-[0.98]"
          >
            Admissions <span className="text-[#0B1120] font-bold">Open</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#F8FAFC] hover:text-accent-cyan focus:outline-none cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0B1120]/95 backdrop-blur-lg border-b border-white/10 shadow-2xl overflow-hidden transition-all duration-300">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => scrollToSection(link.target)}
                className="text-left py-2 text-[#94A3B8] hover:text-[#38BDF8] font-medium transition-colors border-b border-white/5 cursor-pointer focus:outline-none"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmissions();
              }}
              className="mt-2 w-full py-3 bg-gradient-to-r from-accent-cyan to-accent-purple text-center rounded-lg font-semibold tracking-wider text-sm uppercase text-white cursor-pointer active:scale-95 transition-transform"
            >
              Admissions Portal
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
