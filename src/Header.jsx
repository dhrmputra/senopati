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

export default function Header({ activeSection = "home", variant = "dark" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isBrand = variant === "brand";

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
    <header
      className={
        "relative z-50 border-b " +
        (isBrand
          ? "border-[#6c2b08]/15 bg-[#f36d00] text-[#321b11]"
          : "border-white/20 bg-black text-white")
      }
    >
      <div className="relative mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-6 md:h-[60px] md:px-20">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className={
            "font-['Barlow_Condensed'] text-[28px] font-bold tracking-wide " +
            (isBrand ? "text-[#321b11]" : "text-white")
          }
        >
          SENO
          <span className={isBrand ? "text-white" : "text-[#f85a00]"}>
            PATI
          </span>
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className={
            "grid h-10 w-10 place-items-center border transition md:hidden " +
            (isBrand
              ? "border-[#321b11]/35 text-[#321b11] hover:border-white hover:text-white"
              : "border-white/30 text-white hover:border-[#f85a00] hover:text-[#f85a00]")
          }
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <nav
          id="primary-navigation"
          className={
            (menuOpen ? "flex" : "hidden") +
            " absolute left-0 right-0 top-full z-50 flex-col gap-1 border-b px-6 py-3 font-['Barlow_Condensed'] text-[13px] font-bold uppercase tracking-wide shadow-xl md:static md:flex md:flex-row md:items-center md:gap-10 md:border-0 md:bg-transparent md:p-0 md:shadow-none " +
            (isBrand
              ? "border-[#321b11]/20 bg-[#f36d00]"
              : "border-white/20 bg-black")
          }
        >
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={(event) => handleNavClick(event, item)}
              className={
                "py-3 transition md:py-0 " +
                (isBrand
                  ? "hover:text-white "
                  : "hover:text-[#f85a00] ") +
                (activeSection === item.section
                  ? isBrand
                    ? "text-white"
                    : "text-[#f85a00]"
                  : isBrand
                    ? "text-[#321b11]"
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
