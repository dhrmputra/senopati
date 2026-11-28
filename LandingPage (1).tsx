import type { ReactNode } from "react";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Building2, CircleCheck, FileSearch, HardHat,
  Landmark, Lock, Mail, ShieldCheck, SlidersHorizontal, TrendingUp, Users,
  type LucideIcon,
} from "lucide-react";

// Put your own files in /public/images and adjust these paths.
const IMG = {
  hero: "/images/hero-statue.png",
  about: "/images/about-workspace.jpg",
  logo: "/images/senopati-logo.png",
};

const FONTS = `@import url("https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,500;0,600;0,700;1,700&family=Inter:wght@400;500;600&display=swap");`;
const DISPLAY = "font-['Barlow_Condensed']";

const NAV = ["Home", "About us", "Services", "Our approach", "Contact"];

const STATS: [LucideIcon, string, string][] = [
  [HardHat, "25+", "Years of experience"],
  [Building2, "650+", "Projects completed"],
  [Users, "1200+", "Skilled professionals"],
  [ShieldCheck, "100%", "Safety commitment"],
];

const SERVICES = [
  { icon: TrendingUp, n: "01", title: "Corporate Tax Planning", body: "Align your tax position with your business ambitions. Make informed decisions with a forward-looking, commercially grounded strategy.", tags: "Tax efficiency · Transaction planning" },
  { icon: FileSearch, n: "02", title: "Tax Audit Assistance", body: "Approach scrutiny with preparation, not uncertainty. We help organize documentation, clarify your position and guide the audit process.", tags: "Audit readiness · Authority liaison" },
  { icon: Landmark, n: "03", title: "Regulatory Compliance", body: "Keep pace with evolving obligations. Build a disciplined compliance framework that supports accurate reporting and timely submissions.", tags: "Filing oversight · Regulatory review" },
];
// The mockup repeats 02 and 03 on the second row. Replace with real services.
const SERVICE_CARDS = [...SERVICES, SERVICES[1], SERVICES[2]];

const ADVANTAGES = [
  { icon: CircleCheck, title: "Proven Expertise", body: "A rigorous, research-led approach to complex corporate tax decisions." },
  { icon: ShieldCheck, title: "Strategic Mitigation", body: "Identify exposure early and address risk before it becomes disruption." },
  { icon: SlidersHorizontal, title: "Tailored Solutions", body: "Advice shaped around your structure, your priorities and your next move." },
  { icon: Lock, title: "Confidentiality Guaranteed", body: "Careful information handling and discretion throughout our engagement." },
];

const WRAP = "mx-auto max-w-[1440px] px-6 md:px-20";

const Label = ({ children }: { children: ReactNode }) => (
  <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.12em] text-white">
    <span className="h-px w-5 bg-white" />
    {children}
  </p>
);

const Cta = ({ reverse = false }: { reverse?: boolean }) => (
  <a
    href="#contact"
    className={`${DISPLAY} flex h-[52px] w-full items-center justify-between border border-[#f85a00] bg-black/70 px-6 text-sm font-medium uppercase tracking-wide text-white transition hover:bg-[#f85a00] md:w-[332px]`}
  >
    {reverse && <ArrowLeft className="h-4 w-4" />}
    Consultation
    {!reverse && <ArrowRight className="h-4 w-4" />}
  </a>
);

const FootTitle = ({ children }: { children: ReactNode }) => (
  <h4 className="text-[10px] font-medium uppercase tracking-[0.12em] text-white/60">{children}</h4>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black font-['Inter'] text-white antialiased">
      <style>{FONTS}</style>

      {/* Header */}
      <header className="border-b border-white/20">
        <div className={`${WRAP} flex flex-col items-center gap-3 py-4 md:h-[94px] md:flex-row md:justify-between md:py-0`}>
          <a href="#home" className={`${DISPLAY} text-[28px] font-bold tracking-wide`}>
            SENO<span className="text-[#f85a00]">PATI</span>
          </a>
          <nav className={`${DISPLAY} flex flex-wrap justify-center gap-x-6 gap-y-1 text-[13px] font-medium uppercase tracking-wide md:gap-10`}>
            {NAV.map((item, i) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                className={i === 0 ? "text-[#f85a00]" : "transition hover:text-[#f85a00]"}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative isolate flex min-h-[640px] flex-col justify-between overflow-hidden pb-10 md:min-h-[710px]">
        <img
          src={IMG.hero}
          alt="Lady Justice statue holding scales"
          className="absolute bottom-0 left-1/2 -z-10 h-[80%] w-auto max-w-none -translate-x-1/2"
        />
        <h1 className={`${DISPLAY} px-6 pt-6 text-center text-5xl font-bold uppercase leading-none text-[#a9a79c] sm:text-7xl lg:text-[96px]`}>
          Business <span className="text-white">Legality</span> Simplified
        </h1>
        <div className={`${WRAP} flex w-full flex-col gap-4 md:flex-row md:justify-between`}>
          <Cta />
          <Cta reverse />
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#f85a00] bg-gradient-to-r from-white/10 via-transparent to-black/10">
        <div className={`${WRAP} grid grid-cols-2 lg:grid-cols-4`}>
          {STATS.map(([Icon, value, label], i) => (
            <div key={label} className={`flex h-32 flex-col items-center justify-center lg:h-[178px] ${i ? "lg:border-l lg:border-white/30" : ""}`}>
              <div className={`${DISPLAY} flex items-center gap-4 text-5xl font-bold`}>
                <Icon className="h-10 w-10 stroke-[1.5]" />
                {value}
              </div>
              <p className={`${DISPLAY} mt-1 text-lg font-semibold uppercase`}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20">
        <div className={WRAP}>
          <Label>Our services</Label>
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {SERVICE_CARDS.map(({ icon: Icon, n, title, body, tags }, i) => (
              <article key={i} className="w-full rounded-xl border border-white/10 p-7 md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                <div className="flex items-start justify-between">
                  <span className="grid h-[52px] w-[52px] place-items-center rounded-md border border-white/40">
                    <Icon className="h-6 w-6 stroke-[1.5]" />
                  </span>
                  <span className="text-[10px] text-white/40">{n}</span>
                </div>
                <h3 className="mt-6 text-xl font-medium">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{body}</p>
                <div className="mt-6 flex items-center justify-between border-t border-[#2a3347] pt-4 text-[10px] text-white/60">
                  {tags}
                  <ArrowUpRight className="h-4 w-4 text-white" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about-us" className="pb-16">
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
            <img src={IMG.about} alt="Laptop and plant on a dark desk" className="aspect-[3/2] w-full object-cover" />
            <figcaption className="absolute bottom-3 left-3 right-8 border border-l-4 border-white/20 border-l-white bg-black/80 px-4 py-2 text-[11px]">
              A measured approach to every financial decision.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Advantages */}
      <section id="our-approach" className="pb-20">
        <div className={WRAP}>
          <Label>Our advantages</Label>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {ADVANTAGES.map(({ icon: Icon, title, body }) => (
              <div key={title}>
                <Icon className="h-5 w-5 stroke-[1.5]" />
                <h3 className="mt-4 text-base font-medium">{title}</h3>
                <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-white/60">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="bg-[#f85a00] py-10">
        <div className={WRAP}>
          <p className="flex items-center justify-center gap-4 text-[11px] font-medium uppercase tracking-[0.12em]">
            <span className="h-px w-6 bg-white" />
            Our clients
            <span className="h-px w-6 bg-white" />
          </p>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 lg:justify-between">
            {Array.from({ length: 5 }, (_, i) => (
              <li key={i} className="text-center">
                <span className={`${DISPLAY} block text-5xl font-bold italic leading-none tracking-wide`}>ATLAS</span>
                <span className="block text-[8px] tracking-[0.45em]">SUPER CLUB</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#0b111b] text-xs text-white/50">
        <div className={`${WRAP} py-12`}>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2.1fr_1.8fr_1fr_1fr]">
            <div>
              <img src={IMG.logo} alt="Senopati" className="h-[76px] w-[76px] bg-white object-contain" />
              <p className="mt-6 leading-relaxed">
                Considered tax advice.
                <br />
                A lasting commitment to your business.
              </p>
            </div>
            <div className="space-y-3">
              <FootTitle>Get in touch</FootTitle>
              <a href="mailto:mdsconsultingbali@mds.com" className="flex items-center gap-2 text-white/90">
                <Mail className="h-3.5 w-3.5" />
                mdsconsultingbali@mds.com
              </a>
              <p>Private consultations by appointment</p>
            </div>
            <div className="space-y-3 text-white/80">
              <FootTitle>Explore</FootTitle>
              {["About us", "Our services", "Meet the founder"].map((l) => (
                <a key={l} href="#" className="block transition hover:text-white">{l}</a>
              ))}
            </div>
            <div className="space-y-3">
              <FootTitle>Built on trust</FootTitle>
              <p className="flex items-center gap-2 text-white/90">
                <ShieldCheck className="h-3.5 w-3.5" />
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
            <p>© 2026 mds consulting bali. · Conceptual firm. All identities and partner logos are illustrative.</p>
            <p className="flex gap-6">
              <a href="#">Privacy policy</a>
              <a href="#">Terms of use</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
