import { Link } from "react-router-dom";
import { Mail, ShieldCheck } from "lucide-react";

const EXPLORE_LINKS = [
  ["About us", "/#about-us"],
  ["Our services", "/#services"],
  ["Our approach", "/#our-approach"],
];

export default function Footer({ logoSrc, variant = "dark" }) {
  const isLight = variant === "light";
  const normalText = isLight ? "text-[#462b1d]" : "text-white/80";
  const headingText = isLight ? "text-[#513321]" : "text-white/60";
  const hoverText = isLight ? "hover:text-[#d45f00]" : "hover:text-white";

  return (
    <footer
      id="contact"
      className={
        "text-xs " +
        (isLight
          ? "border-[#4a2b1b]/20 bg-[#faf4ee]/55 text-[#715847]"
          : "border-white/15 bg-[#0b0c0d] text-white/50")
      }
    >
       <hr className={isLight ? "border-[#4a2b1b]/20 w-[85%] m-auto" : "border-white/15"} />
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 md:px-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2.1fr_1.8fr_1fr_1fr]">
          <div>
            {logoSrc ? (
              <img
                src={logoSrc}
                alt="Senopati"
                loading="lazy"
                decoding="async"
                className={
                  "h-[76px] w-[76px] object-contain " +
                  (isLight ? "mix-blend-multiply" : "rounded-full bg-white")
                }
              />
            ) : (
              <div className="grid h-[76px] w-[76px] place-items-center font-['Barlow_Condensed'] text-sm font-bold text-[#321b11]">
                SENO<span className="text-[#f85a00]">PATI</span>
              </div>
            )}
            <p className="mt-6 leading-relaxed">
              Considered tax advice.
              <br />
              A lasting commitment to your business.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className={`font-['Barlow_Condensed'] text-[10px] font-medium uppercase tracking-[0.12em] ${headingText}`}>
              Get in touch
            </h2>
            <a
              href="mailto:mdsconsultingbali@mds.com"
              className={`flex items-center gap-2 transition ${normalText} ${hoverText}`}
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              mdsconsultingbali@mds.com
            </a>
            <p>Private consultations by appointment</p>
          </div>

          <div className={`space-y-3 ${normalText}`}>
            <h2 className={`font-['Barlow_Condensed'] text-[10px] font-medium uppercase tracking-[0.12em] ${headingText}`}>
              Explore
            </h2>
            {EXPLORE_LINKS.map(([label, to]) => (
              <Link
                key={label}
                to={to}
                className={`block transition ${hoverText}`}
              >
                {label}
              </Link>
            ))}
            <Link to="/#contact" className={`block transition ${hoverText}`}>
              Meet the founder
            </Link>
          </div>

          <div className="space-y-3">
            <h2 className={`font-['Barlow_Condensed'] text-[10px] font-medium uppercase tracking-[0.12em] ${headingText}`}>
              Built on trust
            </h2>
            <p className={`flex items-center gap-2 ${normalText}`}>
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Discretion by design
            </p>
            <p>
              Independent thinking.
              <br />
              Responsible guidance.
            </p>
          </div>
        </div>

        <div
          className={
            "mt-12 flex flex-col gap-3 border-t pt-5 text-[10px] sm:flex-row sm:justify-between " +
            (isLight ? "border-[#4a2b1b]/20" : "border-white/10")
          }
        >
          <p>
            © 2026 MDS Consulting Bali. All identities and partner logos are illustrative.
          </p>
          <p className="flex gap-6">
            <a href="#privacy">Privacy policy</a>
            <a href="#terms">Terms of use</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
