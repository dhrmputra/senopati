import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Building2, CircleCheck, FileSearch, HardHat,
  Landmark, Lock, ShieldCheck, SlidersHorizontal, TrendingUp, Users,
} from "lucide-react";

const IMG = {
  hero: "../assets/hero.gif",
  heroStill: "",
  about: "../assets/about.webp",
  logo: "../assets/senopati-logo.jpeg",
};
 
const FONTS = `@import url("https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,500;0,600;0,700;1,700&family=Inter:wght@400;500;600&display=swap");`;
const MOTION = `
  [data-reveal] {
    opacity: 0;
    transform: translate3d(0, 22px, 0);
    transition: opacity 2000ms cubic-bezier(0.22, 1, 0.36, 1), transform 2000ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  [data-reveal].is-visible {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
  @keyframes serviceCardEnter {
    from { opacity: 0; transform: translate3d(0, 12px, 0) scale(0.99); }
    to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
  }
  .service-card-enter {
    animation: serviceCardEnter 420ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  @media (prefers-reduced-motion: reduce) {
    [data-reveal], [data-reveal].is-visible {
      opacity: 1;
      transform: none;
      transition: none;
    }
    .service-card-enter { animation: none; }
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
    icon: Landmark,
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
    icon: TrendingUp,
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
    icon: Landmark,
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

const CLIENTS = [
  { src: "../assets/atlas.png", alt: "Client logo 1" },
  { src: "../assets/atlas.png", alt: "Client logo 2" },
  { src: "../assets/atlas.png", alt: "Client logo 3" },
  { src: "../assets/atlas.png", alt: "Client logo 4" },
  { src: "../assets/atlas.png", alt: "Client logo 5" },
];

const WRAP = "mx-auto max-w-[1440px] px-6 md:px-20";
 
const Label = ({ children }) => (
  <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.12em] text-white">
    <span className="h-px w-5 bg-white" />
    {children}
  </p>
);
 
const Cta = ({ reverse = false }) => (
  <a
    href="#contact"
    className={`${DISPLAY} flex h-[52px] w-full items-center justify-between border border-[#f85a00] bg-black/70 px-6 text-sm font-medium uppercase tracking-wide text-white transition hover:bg-[#f85a00] md:w-[332px]`}
  >
    {reverse && <ArrowLeft className="h-4 w-4" />}
    Consultation
    {!reverse && <ArrowRight className="h-4 w-4" />}
  </a>
);
 
export default function LandingPage() {
  const [activeService, setActiveService] = useState(0);
  const revealRoot = useRef(null);
  const selectedServiceGroup = SERVICE_GROUPS[activeService] || SERVICE_GROUPS[0];

  useEffect(() => {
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
  }, []);

  return (
    <div ref={revealRoot} className="min-h-screen bg-black font-['Inter'] text-white antialiased">
      <style>{FONTS + MOTION}</style>
 
      <Header activeSection="home" />
 
      {/* Hero */}
      <section id="home" data-reveal className="relative isolate flex min-h-[640px] flex-col justify-between overflow-hidden pb-10 md:min-h-[610px]">
        <picture className="contents">
          {IMG.heroStill && <source media="(prefers-reduced-motion: reduce)" srcSet={IMG.heroStill} />}
          <img
            src={IMG.hero}
            alt=""
            fetchPriority="high"
            decoding="async"
            className="absolute bottom-0 left-1/2 -z-10 h-[100%] w-auto max-w-none -translate-x-1/2"
          />
        </picture>
        <h1 className={`${DISPLAY} px-6 pt-6 text-center text-5xl font-bold uppercase leading-none text-[#a9a79c] sm:text-7xl lg:text-[96px]`}>
          Business <span className="text-white">Legality</span> Simplified
        </h1>
        <div className={`${WRAP} flex w-full flex-col gap-4 md:flex-row md:justify-between`}>
          <Cta />
          <Cta reverse />
        </div>
      </section>
 
      {/* Stats */}
      <section data-reveal className="bg-[#f85a00] bg-gradient-to-r from-white/10 via-transparent to-black/10">
        <div className={`${WRAP} grid grid-cols-2 lg:grid-cols-4`}>
          {STATS.map(([Icon, value, label], i) => (
            <div key={label} data-reveal style={{ transitionDelay: `${i * 70}ms` }} className={`flex h-32 flex-col items-center justify-center lg:h-[178px] ${i ? "lg:border-l lg:border-white/30" : ""}`}>
              <div className={`${DISPLAY} flex items-center gap-4 text-5xl font-bold`}>
                <Icon className="h-10 w-10 stroke-[1.5]" />
                {value}
              </div>
              <p className={`${DISPLAY} mt-1 text-lg font-semibold uppercase`}>{label}</p>
            </div>
          ))}
        </div>
      </section>
 
       {/* About */}
      <section id="about-us" data-reveal className="pt-15">
        <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <Label>About us</Label>
            <div className="mt-6 space-y-6 text-sm leading-[1.9] text-white/70">
              <p>MDS Consulting is an independent tax consulting firm founded in 2009 with a clear purpose: to simplify taxation and provide reliable solutions that support financial clarity and sustainable business growth.</p>
              <p>Our approach combines professional expertise with a deep understanding of each client’s needs. We transform complex tax regulations into practical insights, guiding individuals and businesses through every tax decision with clarity, integrity, and confidence. More than providing tax solutions, we build lasting partnerships founded on trust, transparency, and a commitment to long-term success.</p>
            </div>
            <hr className="mt-6 border-white/30" />
          </div>
          <figure className="relative overflow-hidden rounded-md">
            <img src={IMG.about} alt="Laptop and plant on a dark desk" loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
            <figcaption className="absolute bottom-3 left-3 right-8 border border-l-4 border-white/20 border-l-white bg-black/80 px-4 py-2 text-[11px]">
              A measured approach to every financial decision.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Services */}
      <section id="services" data-reveal className="py-20">
        <div className={WRAP}>
          <Label>Our services</Label>
          <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-5" role="group" aria-label="Choose a service category">
            {SERVICE_GROUPS.map((group, index) => {
              const GroupIcon = group.icon;
              return (
                <button
                  key={group.label}
                  type="button"
                  aria-pressed={activeService === index}
                  aria-controls="service-cards"
                  onClick={() => setActiveService(index)}
                  className={`flex min-h-[92px] flex-col items-center justify-center gap-2 rounded-xl border border-[#f85a00] px-2 py-3 text-center transition duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:min-h-[108px] sm:gap-2.5 sm:py-4 ${activeService === index ? "bg-[#f85a00] text-white shadow-[0_8px_24px_rgba(248,90,0,0.18)]" : "bg-[#090909] text-white hover:bg-[#f85a00]/15"}`}
                >
                  <GroupIcon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  <span className={`${DISPLAY} text-[10px] font-semibold tracking-wide sm:text-sm`}>{group.label}</span>
                </button>
              );
            })}
          </div>
          <div
            key={selectedServiceGroup.label}
            id="service-cards"
            aria-live="polite"
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            {selectedServiceGroup.cards.map((card, index) => {
              const CardIcon = card.icon;
              const CardWrapper = card.to ? Link : "article";
              const cardLinkProps = card.to
                ? {
                    to: card.to,
                    "aria-label": `Open ${card.title} service page`,
                  }
                : {};
              const cardContent = (
                <CardWrapper
                  key={card.to || card.title}
                  {...cardLinkProps}
                  className="service-card-enter flex min-h-[280px] w-full flex-col rounded-md border border-[#27313e] bg-[#020506] p-5 transition-colors duration-300 hover:border-white/60 md:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-sm border border-white/70">
                      <CardIcon className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
                    </span>
                    <span className="text-[9px] text-white/40">{card.number}</span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-medium tracking-[-0.01em] text-white">{card.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-white/60">{card.body}</p>
                  <div className="mt-auto flex items-center justify-between border-t border-[#27313e] pt-4 text-[9px] text-white/60">
                    <span>{card.tags}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  </div>
                </CardWrapper>
              );
              return cardContent;
            })}
          </div>
        </div>
      </section>
 
      {/* Advantages */}
      <section id="our-approach" data-reveal className="pb-20">
        <div className={WRAP}>
          <Label>Our advantages</Label>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {ADVANTAGES.map(({ icon: Icon, title, body }, i) => (
              <div key={title} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <Icon className="h-5 w-5 stroke-[1.5]" />
                <h3 className="mt-4 text-base font-medium">{title}</h3>
                <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-white/60">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      {/* Clients */}
      <section data-reveal className="bg-[#f85a00] py-8 sm:py-10">
        <div className={WRAP}>
          <p className="flex items-center justify-center gap-4 text-center text-[11px] font-medium uppercase tracking-[0.12em]">
            <span className="h-px w-6 bg-white" />
            Our clients
            <span className="h-px w-6 bg-white" />
          </p>
          <ul className="mt-8 grid grid-cols-2 items-center gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5 lg:gap-8">
            {CLIENTS.map((client, index) => (
              <li
                key={client.src}
                data-reveal style={{ transitionDelay: `${index * 80}ms` }} className={index === CLIENTS.length - 1 ? "col-span-2 flex justify-center sm:col-span-1" : "flex justify-center"}
              >
                <img
                  src={client.src}
                  alt={client.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-10 w-full max-w-[132px] object-contain sm:h-12 sm:max-w-[160px]"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
 
      <Footer logoSrc={IMG.logo} />
    </div>
  );
}
