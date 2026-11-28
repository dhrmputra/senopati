import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Home", to: "/#home", section: "home" },
  { label: "About us", to: "/#about-us", section: "about-us" },
  { label: "Services", to: "/#services", section: "services" },
  { label: "Our approach", to: "/#our-approach", section: "our-approach" },
  { label: "Contact", to: "/#contact", section: "contact" },
];

export default function Header({ activeSection = "home" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return undefined;

    const sectionId = decodeURIComponent(location.hash.slice(1));
    const frame = window.requestAnimationFrame(() => {
      const section = document.getElementById(sectionId);
      if (!section) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      section.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  const handleNavClick = (event, item) => {
    setMenuOpen(false);
    const sectionId = item.to.split("#")[1];
    if (!sectionId || location.pathname !== "/" || location.hash !== "#" + sectionId) {
      return;
    }

    event.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    }
  };

  return (
    <header className="relative z-50 border-b border-white/20 bg-black">
      <div className="relative mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-6 md:h-[94px] md:px-20">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="font-['Barlow_Condensed'] text-[28px] font-bold tracking-wide text-white"
        >
          SENO<span className="text-[#f85a00]">PATI</span>
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="grid h-10 w-10 place-items-center border border-white/30 text-white transition hover:border-[#f85a00] hover:text-[#f85a00] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <nav
          id="primary-navigation"
          className={
            (menuOpen ? "flex" : "hidden") +
            " absolute left-0 right-0 top-full z-50 flex-col gap-1 border-b border-white/20 bg-black px-6 py-3 font-['Barlow_Condensed'] text-[13px] font-medium uppercase tracking-wide shadow-xl md:static md:flex md:flex-row md:items-center md:gap-10 md:border-0 md:bg-transparent md:p-0 md:shadow-none"
          }
        >
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={(event) => handleNavClick(event, item)}
              className={
                "py-3 transition hover:text-[#f85a00] md:py-0 " +
                (activeSection === item.section
                  ? "text-[#f85a00]"
                  : "text-white")
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
