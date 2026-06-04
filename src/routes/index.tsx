import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef, type FormEvent } from "react";
import heroImg from "@/assets/hero.jpg";
import consultancyImg from "@/assets/consultancy.jpg";
import hiringImg from "@/assets/hiring.jpg";
import submissionImg from "@/assets/submission.jpg";
import interviewImg from "@/assets/interview.jpg";
import placementImg from "@/assets/placement.jpg";
import payrollImg from "@/assets/payroll.jpg";
import logo from "@/assets/logo.png";

const WHATSAPP_NUMBER = "918555020221";
const OWNER = "Anil";
const PHONE_DISPLAY = "+91 85550 20221";
const ADDRESS = "Hyderabad, Telangana, India";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arrow Tek IT — USA IT Consultancy, Staffing & Placement | Hyderabad" },
      { name: "description", content: "Arrow Tek IT is a Hyderabad-based USA IT consultancy. Hiring, resume submission, interview support, placement & payroll services. Talk to Anil on WhatsApp." },
      { property: "og:title", content: "Arrow Tek IT — USA IT Consultancy & Staffing" },
      { property: "og:description", content: "USA consultancy, hiring, submission, interview, placement & payroll services." },
    ],
  }),
  component: Home,
});

const services = [
  { title: "USA Consultancy", img: consultancyImg, desc: "End-to-end guidance for IT professionals planning their career on US visas — H1B, OPT, CPT, GC & USC.", id: "usa-consultancy", icon: GlobeIcon },
  { title: "Hiring", img: hiringImg, desc: "Connecting top tech talent with leading US clients across Fortune 500 and high-growth startups.", id: "hiring", icon: UsersIcon },
  { title: "Resume Submission", img: submissionImg, desc: "Daily targeted resume marketing & submissions to active US job openings that match your profile.", id: "submission", icon: SendIcon },
  { title: "Interview Support", img: interviewImg, desc: "Mock interviews, technical screening prep and live interview coordination with US clients.", id: "interview", icon: ChatIcon },
  { title: "Placement", img: placementImg, desc: "Project placements with top-tier US clients across the latest stacks — onsite and remote.", id: "placement", icon: TrophyIcon },
  { title: "Payroll", img: payrollImg, desc: "Transparent W2 / C2C payroll, timely payments, tax assistance and benefits administration.", id: "payroll", icon: WalletIcon },
];

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Header />
      <Hero />
      <ServiceCardsFloating />
      <About />
      <ServicesGrid />
      <Process />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/* ---------- Top utility bar ---------- */
function TopBar() {
  return (
    <div className="hidden md:block text-white text-xs" style={{ background: "var(--dark-bg)" }}>
      <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span className="inline-block px-2 py-0.5 rounded-sm font-semibold text-[10px] tracking-wider uppercase" style={{ backgroundColor: "var(--accent)", color: "var(--accent-foreground)" }}>
            Now Hiring
          </span>
          <span className="text-white/85">US IT Recruiters & Bench Sales — Hyderabad</span>
        </div>
        <div className="flex items-center gap-6">
          <a href={`tel:+918555020221`} className="flex items-center gap-2 hover:text-accent transition">
            <PhoneIcon className="w-3.5 h-3.5" /> {PHONE_DISPLAY}
          </a>
          <span className="flex items-center gap-2 text-white/85">
            <PinIcon className="w-3.5 h-3.5" /> {ADDRESS}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Header ---------- */
function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-lg bg-background/90 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5">
          <img src={logo} alt="Arrow Tek IT" className="h-10 w-10 object-contain" width={40} height={40} />
          <div className="leading-tight">
            <div className="font-display font-bold text-base text-primary">Arrow Tek <span className="text-accent">IT</span></div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">USA Consultancy & Staffing</div>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-foreground/80">
          <a href="#top" className="hover:text-accent transition">Home</a>
          <a href="#about" className="hover:text-accent transition">About</a>
          <a href="#services" className="hover:text-accent transition">Services</a>
          <a href="#process" className="hover:text-accent transition">Process</a>
          <a href="#contact" className="hover:text-accent transition">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-3 pr-3 border-r border-border">
            <div className="w-10 h-10 rounded-full grid place-items-center text-white" style={{ background: "var(--gradient-accent)" }}>
              <PhoneIcon className="w-4 h-4" />
            </div>
            <div className="leading-tight">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Call Anytime</div>
              <a href="tel:+918555020221" className="text-sm font-bold text-primary">{PHONE_DISPLAY}</a>
            </div>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-90 transition" style={{ backgroundColor: "var(--primary)" }}>
            Get In Touch <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      {/* Background image with overlay */}
      <div className="absolute inset-0 opacity-25">
        <img src={heroImg} alt="" className="w-full h-full object-cover" width={1536} height={1024} />
      </div>
      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl" style={{ background: "var(--gradient-accent)" }} />

      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-56 md:pt-28 md:pb-64 text-white">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-medium tracking-wider uppercase mb-6">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" /> Hyderabad → United States
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] max-w-4xl">
          Empowering Careers with <span className="text-accent">Talent & Technology</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg md:text-xl text-white/80">
          Arrow Tek IT helps tech talent land top opportunities in the United States — from resume marketing to placement and payroll, we deliver it end-to-end.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-md px-7 py-3.5 font-semibold text-primary bg-white hover:bg-accent hover:text-accent-foreground transition-all shadow-xl">
            Hire Talent <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#services" className="inline-flex items-center gap-2 rounded-md px-7 py-3.5 font-semibold text-white border border-white/30 hover:bg-white/10 transition">
            Our Services
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Floating service cards over hero/below ---------- */
function ServiceCardsFloating() {
  const top = services.slice(0, 3);
  return (
    <section className="relative -mt-44 md:-mt-48 z-10 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-5">
        {top.map((s) => {
          const Icon = s.icon;
          return (
            <a key={s.id} href={`#${s.id}`} className="group bg-card rounded-xl p-7 shadow-[var(--shadow-float)] border-t-4 border-accent hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 rounded-lg grid place-items-center text-white mb-5" style={{ background: "var(--gradient-accent)" }}>
                <Icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-primary">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent group-hover:gap-3 transition-all">
                Read More <ArrowRight className="w-4 h-4" />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- About / Stats ---------- */
function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative">
          <div className="absolute -inset-4 rounded-2xl" style={{ background: "var(--gradient-accent)", opacity: 0.12 }} />
          <img src={consultancyImg} alt="USA office view" loading="lazy" width={800} height={600} className="relative rounded-xl shadow-[var(--shadow-elegant)] w-full" />
          <div className="absolute -bottom-8 -right-4 md:-right-8 bg-card rounded-xl px-6 py-5 shadow-[var(--shadow-float)] border border-border">
            <div className="text-4xl font-display font-bold text-primary">10<span className="text-accent">+</span></div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Years Combined<br/>Experience</div>
          </div>
        </div>
        <div>
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-accent">About Us</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary leading-tight">
            Connecting Talent, Technology & Opportunity
          </h2>
          <p className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed">
            Arrow Tek IT is a Hyderabad-based consultancy founded by <strong className="text-foreground">{OWNER}</strong>, focused on building bridges between Indian IT talent and US employers. From fresh graduates to senior consultants, we deliver a complete career pipeline — hiring, marketing, interviews, placements and payroll under one roof.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {["Dedicated US recruiters", "Transparent payroll", "Daily resume submissions", "Interview coaching"].map((f) => (
              <div key={f} className="flex items-start gap-2.5">
                <CheckIcon /> <span className="text-sm font-medium">{f}</span>
              </div>
            ))}
          </div>
          <a href="#contact" className="mt-10 inline-flex items-center gap-2 rounded-md px-6 py-3 font-semibold text-white shadow-md hover:opacity-90 transition" style={{ backgroundColor: "var(--primary)" }}>
            Learn More <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Stats band */}
      <div className="max-w-7xl mx-auto mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 rounded-2xl p-8 md:p-10 text-white" style={{ background: "var(--gradient-hero)" }}>
        {[
          ["500+", "Happy Candidates"],
          ["150+", "US Clients"],
          ["98%", "Placement Rate"],
          ["24/7", "Support"],
        ].map(([n, l]) => (
          <div key={l} className="text-center border-r last:border-r-0 border-white/15">
            <div className="text-4xl md:text-5xl font-display font-bold text-accent">
              <AnimatedStat value={n} />
            </div>
            <div className="text-sm text-white/75 mt-2 uppercase tracking-wider">{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function AnimatedStat({ value }: { value: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : value;
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !target) return;
    const duration = 2000;
    const startTime = performance.now();
    
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(ease * target));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isVisible, target]);

  return (
    <span ref={ref}>
      {!target ? value : <>{count}{suffix}</>}
    </span>
  );
}

/* ---------- All services grid ---------- */
function ServicesGrid() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 bg-secondary/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-accent">Our Services</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary">A Complete US Career Pipeline</h2>
          <p className="mt-4 text-muted-foreground">Six integrated services that take you from resume to onsite payroll.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <article key={s.id} id={s.id} className="group bg-card rounded-xl overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300 border border-border scroll-mt-32 target:ring-4 target:ring-accent target:shadow-2xl">
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img src={s.img} alt={s.title} loading="lazy" width={800} height={600} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 w-12 h-12 rounded-lg grid place-items-center text-white" style={{ background: "var(--gradient-accent)" }}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary">{s.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Process ---------- */
function Process() {
  const steps = [
    { n: "01", t: "Submit Enquiry", d: "Share your profile, visa status and interview availability through our form." },
    { n: "02", t: "Profile Review", d: "Our team reviews your resume and aligns you with the right US opportunities." },
    { n: "03", t: "Interview & Offer", d: "We schedule interviews with US clients and negotiate the best offer for you." },
    { n: "04", t: "Placement & Payroll", d: "Onboarding, project placement and timely payroll — all under one roof." },
  ];
  return (
    <section id="process" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-accent">How We Work</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary">From Enquiry to Onsite — in 4 Steps</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={s.n} className="relative bg-card rounded-xl p-7 border border-border shadow-[var(--shadow-card)] hover:border-accent transition">
              <div className="text-5xl font-display font-bold text-accent/30 mb-2">{s.n}</div>
              <h3 className="text-xl font-bold text-primary">{s.t}</h3>
              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 -right-3 text-accent">
                  <ArrowRight className="w-6 h-6" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", contact: "", visa: "", availability: "", notes: "" });
  const [error, setError] = useState("");

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || form.name.length > 100) return setError("Please enter a valid name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.email.length > 200) return setError("Please enter a valid email.");
    if (!/^[0-9+\-\s()]{7,20}$/.test(form.contact)) return setError("Please enter a valid contact number.");
    if (!form.visa.trim()) return setError("Please share your visa status.");
    if (!form.availability.trim()) return setError("Please share your interview availability.");

    const message =
`*New Enquiry — Arrow Tek IT*

*Name:* ${form.name}
*Email:* ${form.email}
*Contact:* ${form.contact}
*Visa Details:* ${form.visa}
*Interview Availability:* ${form.availability}
${form.notes ? `*Notes:* ${form.notes}` : ""}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputClass = "w-full rounded-md border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition";

  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-secondary/50">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-accent">Get In Touch</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary">Let's plan your US career.</h2>
          <p className="mt-4 text-muted-foreground">Fill out the enquiry form — your details land directly on Anil's WhatsApp for an instant response.</p>
          <div className="mt-10 space-y-4">
            <ContactCard icon={<UserIcon className="w-5 h-5" />} label="Owner" value={OWNER} />
            <ContactCard icon={<WhatsAppIcon className="w-5 h-5" />} label="WhatsApp / Phone" value={PHONE_DISPLAY} href={`https://wa.me/${WHATSAPP_NUMBER}`} />
            <ContactCard icon={<PinIcon className="w-5 h-5" />} label="Location" value={ADDRESS} />
          </div>
        </div>

        <form onSubmit={onSubmit} className="lg:col-span-3 bg-card rounded-2xl p-8 md:p-10 shadow-[var(--shadow-elegant)] border border-border space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Full Name *">
              <input className={inputClass} value={form.name} onChange={update("name")} maxLength={100} required />
            </Field>
            <Field label="Email *">
              <input type="email" className={inputClass} value={form.email} onChange={update("email")} maxLength={200} required />
            </Field>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Contact Number *">
              <input className={inputClass} value={form.contact} onChange={update("contact")} maxLength={20} placeholder="+1 / +91 ..." required />
            </Field>
            <Field label="Visa Details *">
              <select className={inputClass} value={form.visa} onChange={update("visa")} required>
                <option value="">Select visa status</option>
                <option>H1B</option><option>OPT</option><option>CPT</option>
                <option>GC / GC EAD</option><option>US Citizen</option>
                <option>H4 EAD</option><option>L2 EAD</option><option>Other</option>
              </select>
            </Field>
          </div>
          <Field label="Interview Availability Timings *">
            <input className={inputClass} value={form.availability} onChange={update("availability")} maxLength={200} placeholder="e.g. Mon–Fri, 9am–1pm EST" required />
          </Field>
          <Field label="Notes (optional)">
            <textarea className={inputClass + " min-h-[100px] resize-y"} value={form.notes} onChange={update("notes")} maxLength={1000} />
          </Field>

          {error && <p className="text-sm text-destructive font-medium">{error}</p>}

          <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: "var(--whatsapp)" }}>
            <WhatsAppIcon className="w-5 h-5" /> Send Enquiry via WhatsApp
          </button>
          <p className="text-xs text-muted-foreground text-center">Your enquiry opens WhatsApp with all details pre-filled — just hit send.</p>
        </form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-foreground mb-1.5 block">{label}</span>
      {children}
    </label>
  );
}

function ContactCard({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-accent transition">
      <div className="w-12 h-12 rounded-lg grid place-items-center text-white shrink-0" style={{ background: "var(--gradient-accent)" }}>
        {icon}
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="mt-0.5 font-bold text-foreground">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href} target="_blank" rel="noopener noreferrer" className="block">{inner}</a> : inner;
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="text-white pt-16 pb-8 px-6" style={{ background: "var(--dark-bg)" }}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <img src={logo} alt="" className="h-10 w-10 object-contain bg-white rounded-md p-1" width={40} height={40} />
            <div className="leading-tight">
              <div className="font-display font-bold text-lg">Arrow Tek <span className="text-accent">IT</span></div>
              <div className="text-[10px] uppercase tracking-wider text-white/60">USA Consultancy & Staffing</div>
            </div>
          </div>
          <p className="mt-5 text-sm text-white/70 max-w-md leading-relaxed">
            Hyderabad-based USA IT consultancy delivering hiring, submission, interviews, placement and payroll — all under one roof.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-accent">Services</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {services.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="hover:text-accent transition">{s.title}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-accent">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li className="flex items-start gap-2"><PhoneIcon className="w-4 h-4 mt-0.5 text-accent" /> <a href="tel:+918555020221" className="hover:text-accent">{PHONE_DISPLAY}</a></li>
            <li className="flex items-start gap-2"><WhatsAppIcon className="w-4 h-4 mt-0.5 text-accent" /> <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent">WhatsApp Chat</a></li>
            <li className="flex items-start gap-2"><PinIcon className="w-4 h-4 mt-0.5 text-accent" /> {ADDRESS}</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/10 text-xs text-white/60 flex flex-col md:flex-row justify-between gap-2">
        <div>© {new Date().getFullYear()} Arrow Tek IT. All rights reserved.</div>
        <div>Founded by {OWNER} · Hyderabad, India</div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Anil, I'd like to know more about Arrow Tek IT services.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 rounded-full p-4 shadow-2xl hover:scale-110 transition-transform"
      style={{ backgroundColor: "var(--whatsapp)" }}
    >
      <WhatsAppIcon className="w-7 h-7 text-white" />
    </a>
  );
}

/* ---------- Icons ---------- */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.15-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"/>
    </svg>
  );
}
function PhoneIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
}
function PinIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>;
}
function ArrowRight({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M5 12h14M13 5l7 7-7 7"/></svg>;
}
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 6L9 17l-5-5"/></svg>
  );
}
function GlobeIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>;
}
function UsersIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
}
function SendIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>;
}
function ChatIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
}
function TrophyIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>;
}
function WalletIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M20 12V8H6a2 2 0 0 1 0-4h12v4M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/></svg>;
}
function UserIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
}
