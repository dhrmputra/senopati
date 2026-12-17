import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Preloader from "./Preloader.jsx";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Building2, CircleCheck, FileSearch, HardHat,
  Landmark, Lock, ShieldCheck, SlidersHorizontal, TrendingUp, Users,
} from "lucide-react";
import heroImage from "../assets/senopati-logo.png";
import heroBackgroundImage from "../assets/senopati-bg.png";
import mistImage from "../assets/senopati-mist.png";
import mistWideImage from "../assets/senopati-mist-wide.png";

const IMG = {
  hero: heroImage,
  heroBackground: heroBackgroundImage,
  logo: heroImage,
  mist: mistImage,
  mistWide: mistWideImage,
};

/* true setelah loading screen tampil sekali. Reset otomatis saat halaman di-refresh,
   tapi tidak muncul lagi saat pindah halaman lalu kembali (tanpa refresh). */
let introPlayed = false;

const FONTS = `@import url("https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,500;0,600;0,700;1,700&family=Inter:wght@400;500;600&display=swap");`;
const MOTION = `
  @media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
  #about-us, #services, #our-approach, #contact { scroll-margin-top: 72px; }

  /* Scroll reveal */
  [data-reveal] {
    opacity: 0;
    transform: translate3d(0, 32px, 0);
    transition: opacity 900ms cubic-bezier(0.16, 1, 0.3, 1), transform 1100ms cubic-bezier(0.16, 1, 0.3, 1);
    will-change: opacity, transform;
  }
  [data-reveal="fade"] { transform: none; }
  [data-reveal="left"] { transform: translate3d(-40px, 0, 0); }
  [data-reveal="right"] { transform: translate3d(40px, 0, 0); }
  [data-reveal="zoom"] { transform: scale(0.94); }
  [data-reveal].is-visible { opacity: 1; transform: none; will-change: auto; }

  /* Hero: mulai setelah loading screen selesai */
  .hero-bg { transform: scale(1.12); }
  .hero-word { transform: translate3d(0, 105%, 0); }
  .hero-in { opacity: 0; }
  [data-ready="true"] .hero-bg { animation: heroZoom 2600ms cubic-bezier(0.22, 1, 0.36, 1) both; }
  [data-ready="true"] .hero-word { animation: wordUp 1000ms cubic-bezier(0.16, 1, 0.3, 1) both; animation-delay: var(--d, 0ms); }
  [data-ready="true"] .hero-in { animation: heroIn 1100ms cubic-bezier(0.16, 1, 0.3, 1) both; animation-delay: var(--d, 0ms); }
  [data-ready="true"] .hero-pop { animation-name: heroPop; }
  [data-ready="true"] .hero-from-left { animation-name: heroLeft; }
  [data-ready="true"] .hero-from-right { animation-name: heroRight; }
  @keyframes heroZoom { from { transform: scale(1.12); } to { transform: scale(1); } }
  @keyframes wordUp { from { transform: translate3d(0, 105%, 0); } to { transform: translate3d(0, 0, 0); } }
  @keyframes heroIn { from { opacity: 0; transform: translate3d(0, 28px, 0); } to { opacity: 1; transform: none; } }
  @keyframes heroPop { from { opacity: 0; transform: translate3d(0, 24px, 0) scale(0.9); } to { opacity: 1; transform: none; } }
  @keyframes heroLeft { from { opacity: 0; transform: translate3d(-36px, 0, 0); } to { opacity: 1; transform: none; } }
  @keyframes heroRight { from { opacity: 0; transform: translate3d(36px, 0, 0); } to { opacity: 1; transform: none; } }

  /* Kartu layanan: tampil bertahap saat section terlihat & saat ganti tab.
     fill-mode "backwards" supaya efek hover (naik) tetap jalan setelah animasi selesai. */
  @keyframes serviceCardEnter {
    from { opacity: 0; transform: translate3d(0, 24px, 0) scale(0.98); }
    to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
  }
  .service-card-enter { animation: serviceCardEnter 700ms cubic-bezier(0.16, 1, 0.3, 1) backwards paused; }
  .is-visible .service-card-enter { animation-play-state: running; }

  @media (prefers-reduced-motion: reduce) {
    [data-reveal], [data-reveal].is-visible { opacity: 1; transform: none; transition: none; }
    .service-card-enter { animation: none; }
    .hero-bg, .hero-word, .hero-in { opacity: 1; transform: none; animation: none !important; }
  }
`;
const DISPLAY = "font-['Barlow_Condensed']";

const STATS = [
  [HardHat, "25+", "Years of experience"],
  [Building2, "650+", "Projects completed"],
  [Users, "1200+", "Skilled professionals"],
  [ShieldCheck, "100%", "Safety commitment"],
];

const SERVICE_GROUPS = [
  {
    label: "LEGALITY",
    cards: [
      { number: "01", icon: Building2, title: "Company Establishment", to: "/services/company-establishment", body: "Set up the right legal structure and foundational documents for your business.", tags: "Entity setup · Corporate documents" },
      { number: "02", icon: Landmark, title: "Business Licensing", to: "/services/business-licensing", body: "Secure the licenses and approvals your operations need to move forward.", tags: "Permits · Operational readiness" },
      { number: "03", icon: FileSearch, title: "Contract Review", to: "/services/contract-review", body: "Review commercial agreements with clarity before you make a commitment.", tags: "Terms review · Risk assessment" },
      { number: "04", icon: ShieldCheck, title: "Corporate Governance", to: "/services/corporate-governance", body: "Build practical policies and decision making structures for your company.", tags: "Governance · Board support" },
      { number: "05", icon: Lock, title: "Intellectual Property", to: "/services/intellectual-property", body: "Protect the names, ideas, and assets that distinguish your business.", tags: "Trademark · Asset protection" },
      { number: "06", icon: CircleCheck, title: "Legal Due Diligence", to: "/services/legal-due-diligence", body: "Identify legal obligations and risks before a major transaction or investment.", tags: "Review process · Deal support" },
      { number: "07", icon: SlidersHorizontal, title: "Regulatory Advisory", to: "/services/regulatory-advisory", body: "Translate changing rules into practical next steps for your business.", tags: "Regulation · Advisory" },
    ],
  },
  {
    label: "TAX",
    cards: [
      { number: "01", icon: TrendingUp, title: "Corporate Tax Planning", to: "/services/tax-planning", body: "Align your tax position with your business ambitions and future decisions.", tags: "Tax efficiency · Planning" },
      { number: "02", icon: Landmark, title: "Tax Compliance", to: "/services/tax-compliance", body: "Maintain accurate filings and a disciplined process for ongoing tax obligations.", tags: "Filing oversight · Reporting" },
      { number: "03", icon: FileSearch, title: "Tax Audit Assistance", to: "/services/tax-audit-assistance", body: "Prepare documentation, clarify your position, and guide the audit process.", tags: "Audit readiness · Liaison" },
      { number: "04", icon: Building2, title: "Transaction Tax Review", to: "/services/transaction-tax-review", body: "Understand tax implications before restructures, investments, or acquisitions.", tags: "Transactions · Due diligence" },
      { number: "05", icon: ShieldCheck, title: "Tax Dispute Support", to: "/services/tax-dispute-support", body: "Build a clear response and protect your position when issues arise.", tags: "Dispute support · Strategy" },
    ],
  },
  {
    label: "COMPLIANCE",
    cards: [
      { number: "01", icon: CircleCheck, title: "Compliance Framework", to: "/services/compliance-framework", body: "Create a clear framework that turns obligations into reliable everyday practice.", tags: "Policies · Internal controls" },
      { number: "02", icon: FileSearch, title: "Regulatory Reporting", to: "/services/regulatory-reporting", body: "Keep reporting accurate, complete, and ready for each required deadline.", tags: "Reporting · Submissions" },
      { number: "03", icon: SlidersHorizontal, title: "Risk Monitoring", to: "/services/risk-monitoring", body: "Spot regulatory changes and potential gaps before they disrupt your operations.", tags: "Risk review · Monitoring" },
    ],
  },
];

const ADVANTAGES = [
  { icon: CircleCheck, title: "Proven Expertise", body: "A rigorous, research-led approach to complex corporate tax decisions." },
  { icon: ShieldCheck, title: "Strategic Mitigation", body: "Identify exposure early and address risk before it becomes disruption." },
  { icon: SlidersHorizontal, title: "Tailored Solutions", body: "Advice shaped around your structure, your priorities and your next move." },
  { icon: Lock, title: "Confidentiality Guaranteed", body: "Careful information handling and discretion throughout our engagement." },
];

const WRAP = "mx-auto max-w-[1440px] px-6 md:px-20";

const Label = ({ children }) => (
  <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#351e13]">
    <span className="h-px w-6 bg-[#351e13]" />
    {children}
  </p>
);

const Cta = ({ reverse = false }) => (
  <a
    href="#contact"
    className={`${DISPLAY} group flex h-12 w-full items-center justify-between border border-white/60 bg-[#ed6b00] px-4 text-sm font-medium uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d95f00] hover:shadow-[0_12px_24px_-12px_rgba(237,107,0,0.8)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#351e13] sm:h-14 sm:w-[252px] sm:px-6 sm:text-lg`}
  >
    {reverse && <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1 sm:h-5 sm:w-5" />}
    Consultation
    {!reverse && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5" />}
  </a>
);

/* Angka naik dari 0 saat terlihat. Lebar tetap supaya layout tidak bergeser. */
function CountUp({ value, active }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  const end = parseInt(value, 10) || 0;
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(end);
      return;
    }
    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min((t - t0) / 1800, 1);
          setN(p < 1 ? Math.round(end * (1 - Math.pow(2, -10 * p))) : end);
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [active, end]);

  return (
    <span ref={ref} className="relative inline-block whitespace-nowrap tabular-nums">
      <span className="invisible">{value}</span>
      <span className="absolute inset-0 text-left">{n}{suffix}</span>
    </span>
  );
}

/* Background kabut hutan (fade-in setelah gambar siap). Parent HARUS punya: relative isolate overflow-hidden */
const Backdrop = ({ src, position = "50% 100%", overlay = "bg-[#faf4ee]/20" }) => (
  <>
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className="absolute inset-0 -z-20 h-full w-full object-cover opacity-0 transition-opacity duration-[1200ms] ease-out"
      style={{ objectPosition: position }}
      onLoad={(e) => e.currentTarget.classList.remove("opacity-0")}
      ref={(el) => { if (el?.complete) el.classList.remove("opacity-0"); }}
    />
    <div className={`absolute inset-0 -z-10 ${overlay}`} aria-hidden="true" />
    <div className="absolute inset-x-0 top-0 -z-10 h-16 bg-gradient-to-b from-[#faf4ee] to-transparent sm:h-24" aria-hidden="true" />
  </>
);

export default function LandingPage() {
  const [activeService, setActiveService] = useState(0);
  const [showLoader] = useState(() => !introPlayed);
  const [ready, setReady] = useState(() => introPlayed);
  const revealRoot = useRef(null);
  const selectedServiceGroup = SERVICE_GROUPS[activeService] || SERVICE_GROUPS[0];

  // Scroll reveal baru aktif setelah loading screen selesai
  useEffect(() => {
    if (!ready) return;
    const root = revealRoot.current;
    if (!root) return;

    const targets = root.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [ready]);

  return (
    <div
      ref={revealRoot}
      data-ready={ready ? "true" : "false"}
      className="landing-page min-h-screen overflow-x-clip bg-[#faf4ee] font-['Inter'] text-[#351e13] antialiased"
    >
      <style>{FONTS + MOTION}</style>

      {showLoader && (
        <Preloader
          logo={IMG.logo}
          images={[IMG.heroBackground, IMG.hero]}
          onReveal={() => {
            introPlayed = true;
            setReady(true);
          }}
        />
      )}

      <Header activeSection="home" variant="brand" />

      {/* Hero */}
      <section id="home" className="relative isolate flex flex-col items-center overflow-hidden bg-[#faf4ee] pb-8 sm:pb-10 xl:pb-14">
        <img
          src={IMG.heroBackground}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="hero-bg absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-[#faf4ee]/20" aria-hidden="true" />
        <h1 className={`${DISPLAY} relative z-10 px-6 pt-8 text-center text-[clamp(2.25rem,7vw,5.875rem)] font-bold uppercase leading-[0.95] tracking-[-0.025em] text-[#351b10] lg:pt-9`}>
          {["Business", "Legality", "Simplified"].map((word, i) => (
            <span key={word}>
              {i > 0 && " "}
              <span className="inline-block overflow-hidden align-bottom">
                <span className="hero-word inline-block" style={{ "--d": `${150 + i * 120}ms` }}>{word}</span>
              </span>
            </span>
          ))}
        </h1>
        <div
          className="hero-in hero-pop relative mt-4 w-[82vw] max-w-[320px] sm:max-w-[460px] lg:max-w-[560px] xl:max-w-[712px]"
          style={{ "--d": "450ms" }}
        >
          <img
            src={IMG.hero}
            srcSet={`${IMG.logo} 720w, ${IMG.hero} 1600w`}
            sizes="(max-width: 639px) 82vw, (max-width: 1023px) 460px, (max-width: 1279px) 560px, 712px"
            alt="Senopati Barong logo, including the full company name"
            fetchPriority="high"
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </div>
        <div className={`${WRAP} relative z-10 mt-6 grid w-full grid-cols-2 gap-3 sm:flex sm:justify-between xl:-mt-14`}>
          <div className="hero-in hero-from-left" style={{ "--d": "850ms" }}>
            <Cta />
          </div>
          <div className="hero-in hero-from-right" style={{ "--d": "950ms" }}>
            <Cta reverse />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section data-reveal="fade" className="bg-[#f36d00] bg-gradient-to-r from-white/10 via-transparent to-black/10">
        <div className={`${WRAP} grid grid-cols-2 text-white lg:grid-cols-4`}>
          {STATS.map(([Icon, value, label], i) => (
            <div
              key={label}
              data-reveal
              style={{ transitionDelay: `${i * 90}ms` }}
              className="relative flex h-28 flex-col items-center justify-center px-2 text-center sm:h-32 lg:h-[178px]"
            >
              {i > 0 && <span className="absolute left-0 top-1/2 hidden h-[84px] w-px -translate-y-1/2 bg-white/40 lg:block" aria-hidden="true" />}
              <div className={`${DISPLAY} flex items-center gap-2 text-4xl font-bold sm:gap-4 sm:text-5xl lg:text-[54px]`}>
                <Icon className="h-7 w-7 stroke-[1.5] sm:h-10 sm:w-10 lg:h-12 lg:w-12" />
                <CountUp value={value} active={ready} />
              </div>
              <p className={`${DISPLAY} mt-1 text-sm font-semibold uppercase sm:text-lg lg:text-xl`}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about-us" data-reveal="fade" className="relative isolate overflow-hidden py-16 sm:py-24 lg:py-32">
        <Backdrop src={IMG.mist} />
        <div className={`${WRAP} grid items-center gap-10 lg:grid-cols-2 lg:gap-20`}>
          <div data-reveal>
            <Label>About us</Label>
            <div className="mt-6 space-y-6 text-sm leading-[1.9] text-[#3b2619] sm:text-[15px]">
              <p>MDS Consulting is an independent tax consulting firm founded in 2009 with a clear purpose: to simplify taxation and provide reliable solutions that support financial clarity and sustainable business growth.</p>
              <p>Our approach combines professional expertise with a deep understanding of each client’s needs. We transform complex tax regulations into practical insights, guiding individuals and businesses through every tax decision with clarity, integrity, and confidence. More than providing tax solutions, we build lasting partnerships founded on trust, transparency, and a commitment to long-term success.</p>
            </div>
            <hr className="mt-8 border-[#351e13]/50" />
          </div>
          <figure data-reveal="zoom" style={{ transitionDelay: "180ms" }} className="flex items-center justify-center">
            <img
              src={IMG.logo}
              srcSet={`${IMG.logo} 720w, ${IMG.hero} 1600w`}
              sizes="(max-width: 639px) 340px, (max-width: 1023px) 420px, 500px"
              alt="Senopati Barong emblem and company mark"
              loading="lazy"
              decoding="async"
              className="h-auto w-full max-w-[340px] object-contain sm:max-w-[420px] lg:max-w-[500px]"
            />
          </figure>
        </div>
      </section>

      {/* Services */}
      <section id="services" data-reveal="fade" className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
        <Backdrop src={IMG.mistWide} overlay="bg-[#faf4ee]/10" />
        <div className={WRAP}>
          <div data-reveal>
            <Label>Our services</Label>
            <div className="mt-10 flex justify-center gap-3 sm:gap-6 lg:mt-14 lg:gap-12" role="group" aria-label="Choose a service category">
              {SERVICE_GROUPS.map((group, index) => (
                <button
                  key={group.label}
                  type="button"
                  aria-pressed={activeService === index}
                  aria-controls="service-cards"
                  onClick={() => setActiveService(index)}
                  className={`${DISPLAY} h-12 min-w-0 flex-1 rounded-lg border border-[#e96700] px-2 text-base font-medium uppercase tracking-wide transition-all duration-300 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#351e13] sm:h-14 sm:w-[160px] sm:flex-none sm:text-xl md:w-[186px] ${activeService === index ? "bg-[#ed6b00] text-white shadow-[0_8px_24px_rgba(205,87,0,0.18)]" : "bg-[#faf4ee]/70 text-[#e06400] hover:bg-[#ed6b00]/10"}`}
                >
                  {group.label}
                </button>
              ))}
            </div>
          </div>
          <div
            key={selectedServiceGroup.label}
            id="service-cards"
            aria-live="polite"
            className="mt-10 flex flex-wrap justify-center gap-5 lg:gap-x-6 lg:gap-y-10"
          >
            {selectedServiceGroup.cards.map((card, index) => {
              const CardIcon = card.icon;
              const Card = card.to ? Link : "article";
              const linkProps = card.to ? { to: card.to, "aria-label": `Open ${card.title} service page` } : {};
              return (
                <Card
                  key={card.to || card.title}
                  {...linkProps}
                  className="service-card-enter group flex min-h-[260px] w-full flex-col rounded-lg border border-[#3a2418] bg-[#fffaf5]/90 p-6 transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-[#dd6500] hover:shadow-[0_22px_40px_-22px_rgba(53,30,19,0.5)] sm:w-[calc(50%-10px)] lg:min-h-[312px] lg:w-[calc(33.333%-16px)] lg:p-7"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded border border-[#3a2418] transition-colors duration-300 group-hover:border-[#dd6500] lg:h-12 lg:w-12">
                      <CardIcon className="h-5 w-5 stroke-[1.5] text-[#351e13] lg:h-6 lg:w-6" aria-hidden="true" />
                    </span>
                    <span className="text-sm text-[#3b2619]">{card.number}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-medium tracking-[-0.01em] text-[#351e13] lg:text-[22px]">{card.title}</h3>
                  <p className="mt-3 text-[13px] leading-6 text-[#3b2619]">{card.body}</p>
                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between gap-3 border-t border-[#3a2418] pt-4 text-[11px] text-[#3a2418] lg:pb-2">
                      <span>{card.tags}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advantages + Footer (satu background yang menyatu) */}
      <div className="relative isolate overflow-hidden">
        <Backdrop src={IMG.mist} overlay="bg-[#faf4ee]/45" />

        <section id="our-approach" data-reveal="fade" className="py-12 text-[#351e13] sm:py-16">
          <div className={WRAP}>
            <div data-reveal>
              <Label>Our advantages</Label>
            </div>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {ADVANTAGES.map(({ icon: Icon, title, body }, i) => (
                <div key={title} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                  <Icon className="h-5 w-5 stroke-[1.5]" />
                  <h3 className="mt-4 text-base font-medium lg:text-[17px]">{title}</h3>
                  <p className="mt-2 max-w-[280px] text-[13px] leading-6 text-[#4a3527]">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer dibuat transparan supaya background terlihat */}
        <div data-reveal="fade" className="[&>*]:!bg-transparent">
          <Footer logoSrc={IMG.logo} variant="light" />
        </div>
      </div>
    </div>
  );
}
