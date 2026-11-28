import { Link } from "react-router-dom";
import { Mail, ShieldCheck } from "lucide-react";

const EXPLORE_LINKS = [
  ["About us", "/#about-us"],
  ["Our services", "/#services"],
  ["Our approach", "/#our-approach"],
];

export default function Footer({ logoSrc }) {
  return (
    <footer id="contact" className="border-t border-white/15 bg-[#0b0c0d] text-xs text-white/50">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 md:px-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2.1fr_1.8fr_1fr_1fr]">
          <div>
            {logoSrc ? (
              <img
                src={logoSrc}
                alt="Senopati"
                loading="lazy"
                decoding="async"
                className="h-[76px] w-[76px] rounded-full bg-white object-contain"
              />
            ) : (
              <div className="grid h-[76px] w-[76px] place-items-center bg-white font-['Barlow_Condensed'] text-sm font-bold text-black">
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
            <h2 className="font-['Barlow_Condensed'] text-[10px] font-medium uppercase tracking-[0.12em] text-white/60">
              Get in touch
            </h2>
            <a
              href="mailto:mdsconsultingbali@mds.com"
              className="flex items-center gap-2 text-white/90 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              mdsconsultingbali@mds.com
            </a>
            <p>Private consultations by appointment</p>
          </div>

          <div className="space-y-3 text-white/80">
            <h2 className="font-['Barlow_Condensed'] text-[10px] font-medium uppercase tracking-[0.12em] text-white/60">
              Explore
            </h2>
            {EXPLORE_LINKS.map(([label, to]) => (
              <Link
                key={label}
                to={to}
                className="block transition hover:text-white"
              >
                {label}
              </Link>
            ))}
            <Link to="/#contact" className="block transition hover:text-white">
              Meet the founder
            </Link>
          </div>

          <div className="space-y-3">
            <h2 className="font-['Barlow_Condensed'] text-[10px] font-medium uppercase tracking-[0.12em] text-white/60">
              Built on trust
            </h2>
            <p className="flex items-center gap-2 text-white/90">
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

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-5 text-[10px] sm:flex-row sm:justify-between">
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
