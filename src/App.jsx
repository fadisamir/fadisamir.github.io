import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Check,
  Activity,
  Calendar,
  Layers,
  ShieldCheck,
  Compass,
  Mail,
  Link2 as LinkedinIcon,
  MapPin,
  TrendingUp,
  Users,
  Target,
  BookOpen,
  Mic,
  ClipboardList,
  Star,
} from 'lucide-react';

// lucide-react v1.x ships "Link2" — alias it as Linkedin for readability
const Linkedin = LinkedinIcon;

gsap.registerPlugin(ScrollTrigger);

// BUG-6: smaller w=1600&q=75
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=75';
const MANIFESTO_IMAGE =
  'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=2000&q=80';

// =========================================================
// SHARED MAGNETIC BUTTON
// BUG-1: accept a `type` prop so submit buttons work
// =========================================================
function MagneticButton({ children, className = '', slideClassName = 'bg-charcoal/15', onClick, href, type = 'button' }) {
  const content = (
    <>
      <span className={`btn-slide ${slideClassName}`} aria-hidden="true" />
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </>
  );
  if (href) {
    return (
      <a href={href} className={`btn-magnetic inline-flex items-center justify-center ${className}`}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={`btn-magnetic inline-flex items-center justify-center ${className}`}>
      {content}
    </button>
  );
}

// =========================================================
// A. NAVBAR
// =========================================================
function Navbar({ heroRef, onContactClick }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), {
      threshold: 0.12,
    });
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [heroRef]);

  return (
    <header className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        className={`pointer-events-auto flex items-center justify-between gap-4 md:gap-8 px-5 md:px-7 py-3 rounded-[2.5rem] transition-all duration-500 ${
          scrolled
            ? 'bg-cream/60 backdrop-blur-xl text-moss border border-moss/15 shadow-lg shadow-charcoal/5'
            : 'bg-charcoal/30 backdrop-blur-md text-cream border border-cream/15'
        }`}
      >
        <a href="#top" className="link-lift font-sans font-bold tracking-tight text-sm md:text-base whitespace-nowrap flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full transition-colors duration-300 ${scrolled ? 'bg-clay' : 'bg-cream'}`} />
          <span>Fady Samir Saleh</span>
        </a>

        {/* CONTENT-11: updated nav link label */}
        <div className="hidden md:flex items-center gap-6 font-mono text-xs uppercase tracking-wider">
          <a href="#about" className="link-lift opacity-85 hover:opacity-100">About</a>
          <a href="#expertise" className="link-lift opacity-85 hover:opacity-100">Expertise</a>
          <a href="#experience" className="link-lift opacity-85 hover:opacity-100">Experience</a>
          <a href="#philosophy" className="link-lift opacity-85 hover:opacity-100">Philosophy</a>
          <a href="#programs" className="link-lift opacity-85 hover:opacity-100">What I Bring</a>
        </div>

        <MagneticButton
          onClick={onContactClick}
          slideClassName="bg-charcoal/20"
          className="bg-clay text-cream font-mono text-xs uppercase tracking-wider px-4 md:px-5 py-2.5 rounded-[2rem] whitespace-nowrap"
        >
          <span>Get In Touch</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </MagneticButton>
      </nav>
    </header>
  );
}

// =========================================================
// B. HERO
// BUG-4: mobile-safe layout (pt instead of items-end so
//         content never dips under the navbar on 375px phones)
// CONTENT-11: add LinkedIn button
// =========================================================
function Hero({ heroRef, onContactClick }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 40,
        opacity: 0,
        duration: 1.05,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={(el) => { heroRef.current = el; containerRef.current = el; }}
      className="relative min-h-[100dvh] w-full overflow-hidden flex items-end"
    >
      <img
        src={HERO_IMAGE}
        alt="Contact center training environment"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-moss/85 to-charcoal/40" aria-hidden="true" />

      {/* BUG-4: pt-24 gives clearance below the navbar on mobile, pb scales up on larger screens */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-14 pt-24 pb-10 sm:pb-14 md:pb-20 flex flex-col items-start">
        {/* Badge */}
        <div className="hero-stagger inline-flex items-center gap-2 px-3 py-1.5 rounded-[2rem] bg-cream/10 backdrop-blur-md border border-cream/20 mb-5 sm:mb-6 max-w-full">
          <span className="w-1.5 h-1.5 rounded-full bg-clay animate-pulse shrink-0" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-cream/90 leading-tight">
            English Trainer // AT&T Business Care @ Concentrix, Cairo
          </span>
        </div>

        {/* Headline — tighter sizes on small phones */}
        <h1 className="text-cream tracking-tight leading-[0.92] mb-5 sm:mb-6">
          <span className="hero-stagger block font-sans font-bold text-2xl sm:text-5xl md:text-6xl tracking-[-0.03em]">
            Training that moves
          </span>
          <span className="hero-stagger block font-serif italic font-semibold text-5xl sm:text-8xl md:text-[8.5rem] text-cream leading-[0.86] mt-1">
            people forward.
          </span>
        </h1>

        <p className="hero-stagger font-sans text-cream/85 text-sm sm:text-lg md:text-xl max-w-xl leading-relaxed mb-6 sm:mb-8">
          Bilingual contact-center trainer with 2+ years at Concentrix — from Sales Advisor
          to Trainer — delivering RCA-led coaching, five-phase facilitation, and KPI-driven
          results across Sales, VOC, and Resolve Rate.
        </p>

        {/* Stats pills — wrap cleanly on small screens */}
        <div className="hero-stagger flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-8">
          {[
            { val: '70+', label: 'Trainees' },
            { val: '2 LOBs', label: 'Launched' },
            { val: 'B2+', label: 'Bilingual' },
            { val: '5-Phase', label: 'Method' },
          ].map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-[2rem] bg-cream/10 backdrop-blur-md border border-cream/15"
            >
              <span className="font-sans font-bold text-xs sm:text-sm text-cream">{s.val}</span>
              <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-cream/70">{s.label}</span>
            </div>
          ))}
        </div>

        {/* CTA row */}
        <div className="hero-stagger flex flex-wrap items-center gap-3 sm:gap-4">
          <MagneticButton
            onClick={onContactClick}
            slideClassName="bg-charcoal/25"
            className="bg-clay text-cream font-mono text-xs md:text-sm uppercase tracking-wider px-5 sm:px-7 py-3 sm:py-4 rounded-[2rem] shadow-xl shadow-charcoal/30"
          >
            <span>Get In Touch</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>

          {/* CONTENT-11: LinkedIn button */}
          <MagneticButton
            href="https://linkedin.com/in/fady-samir-sadik2002"
            slideClassName="bg-cream/15"
            className="bg-cream/10 backdrop-blur-md border border-cream/25 text-cream font-mono text-xs md:text-sm uppercase tracking-wider px-5 sm:px-7 py-3 sm:py-4 rounded-[2rem]"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>View LinkedIn</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

// =========================================================
// B2. ABOUT ME — photo + bio
// =========================================================
function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 36, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', clearProps: 'transform',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 md:py-32 px-6 md:px-14 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 md:gap-16 items-center">
        <div className="about-reveal relative max-w-sm md:max-w-none mx-auto md:mx-0 w-full">
          <div className="absolute -inset-3 rounded-[2.5rem] bg-moss/10 -rotate-2" aria-hidden="true" />
          <img
            src="/fady.webp"
            alt="Fady Samir, English Trainer"
            width="1254"
            height="1254"
            loading="lazy"
            className="relative w-full aspect-square object-cover rounded-[2rem] border border-charcoal/10 shadow-2xl shadow-charcoal/15"
          />
          <div className="absolute -bottom-4 left-6 inline-flex items-center gap-2 px-4 py-2 rounded-[2rem] bg-cream border border-charcoal/10 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-charcoal/80">Open to Trainer / L&amp;D roles</span>
          </div>
        </div>

        <div>
          <span className="about-reveal font-mono text-xs uppercase tracking-[0.22em] text-clay block mb-3">
            // About Me
          </span>
          <h2 className="about-reveal font-sans font-bold text-3xl md:text-5xl tracking-tight text-charcoal mb-6">
            Hi, I&apos;m Fady.{' '}
            <span className="font-serif italic font-semibold text-moss">People first, always.</span>
          </h2>
          <div className="about-reveal space-y-4 font-sans text-base md:text-lg text-charcoal/75 leading-relaxed max-w-2xl">
            <p>
              I&apos;m an English Trainer at Concentrix in Cairo, training new hires on the AT&amp;T Business Care account.
              I studied geochemistry, started on the floor as a sales advisor, and moved into training in under two
              years, so I know exactly what new agents are walking into.
            </p>
            <p>
              I believe great training starts with the person, not the script: understand where each trainee is,
              find the real root cause of a gap, and coach until the results show up in the KPIs. I&apos;m now looking
              for my next Trainer / L&amp;D role.
            </p>
          </div>
          <div className="about-reveal mt-8 flex flex-wrap gap-3">
            {[
              { val: 'Cairo', label: 'Egypt' },
              { val: 'Ar / En', label: 'Bilingual, B2+' },
              { val: '70+', label: 'Trainees trained' },
            ].map((f) => (
              <div key={f.label} className="flex items-center gap-2 px-4 py-2 rounded-[2rem] bg-white/70 border border-charcoal/10">
                <span className="font-sans font-bold text-sm text-charcoal">{f.val}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-charcoal/60">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================
// C. EXPERTISE / FEATURES — 3 Cards
// =========================================================

// Card 1: Diagnostic Shuffler — 5-Phase Facilitation
function FacilitationCard() {
  const phases = [
    { id: '01', title: 'Anchor', metric: 'Open Strong', detail: 'Surface existing knowledge and prime cognitive readiness.' },
    { id: '02', title: 'Frame', metric: 'Set Context', detail: 'Define the why, scope, and expected KPI impact.' },
    { id: '03', title: 'Model', metric: 'Live Demo', detail: 'Demonstrate call handling with real scripts and system flows.' },
    { id: '04', title: 'Practice', metric: 'Hot Seat / Role-play', detail: 'Scored role-plays against evaluation rubrics.' },
    { id: '05', title: 'Debrief', metric: 'Close the Loop', detail: 'DFM-linked coaching and next-step actions.' },
  ];

  const [cards, setCards] = useState(phases.slice(0, 3));

  useEffect(() => {
    const all = [...phases];
    let i = 2;
    const interval = setInterval(() => {
      i = (i + 1) % all.length;
      setCards([all[i], all[(i + 1) % all.length], all[(i + 2) % all.length]]);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="feature-card bg-cream border border-charcoal/10 rounded-[2rem] p-7 shadow-xl shadow-charcoal/5 flex flex-col justify-between min-h-[400px]">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[11px] uppercase tracking-widest text-moss bg-moss/10 px-3 py-1 rounded-[2rem]">
            01 // Facilitation Method
          </span>
          <Mic className="w-4 h-4 text-clay" />
        </div>
        <h3 className="font-sans font-bold text-xl tracking-tight text-charcoal mb-1">Five-Phase Session Design</h3>
        <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
          Every session runs through a proven structure — built from scratch for the AT&T Business Care account.
        </p>
      </div>

      <div className="relative h-48 mt-6">
        {cards.map((card, index) => {
          const translateY = index * 15;
          const scale = 1 - index * 0.05;
          const zIndex = 30 - index * 10;
          const opacity = 1 - index * 0.22;
          return (
            <div
              key={card.id}
              style={{ transform: `translateY(${translateY}px) scale(${scale})`, zIndex, opacity }}
              className="shuffler-card absolute inset-x-0 top-0 bg-white border border-moss/15 rounded-[1.5rem] p-4 shadow-md"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-[11px] text-clay font-medium">PHASE {card.id}</span>
                <span className="font-mono text-[11px] text-moss font-medium">{card.metric}</span>
              </div>
              <div className="font-sans font-semibold text-sm text-charcoal">{card.title}</div>
              <div className="font-sans text-xs text-charcoal/65 mt-0.5">{card.detail}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Card 2: Telemetry Typewriter — KPI & RCA Coaching
// CONTENT-7: removed "+14% week-on-week" and "108% of target" lines
function RCACoachingCard() {
  const messages = [
    '> TRAINEE_09: VOC score below threshold → RCA initiated...',
    '> GAP_FOUND: Product knowledge — internet tech (fiber vs copper)...',
    '> DFM_ACTION: Targeted one-on-one coaching session assigned...',
    '> COACHING_FOCUS: Objection handling tied to Resolve Rate KPI...',
    '> DEBRIEF: Sales KPI gaps linked back to call-opening Anchor phase...',
  ];

  const [msgIndex, setMsgIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentMsg = messages[msgIndex];
    if (charIndex < currentMsg.length) {
      const timer = setTimeout(() => setCharIndex((c) => c + 1), 28);
      return () => clearTimeout(timer);
    }
    const pause = setTimeout(() => { setCharIndex(0); setMsgIndex((i) => (i + 1) % messages.length); }, 1800);
    return () => clearTimeout(pause);
  }, [charIndex, msgIndex]);

  return (
    <div className="feature-card bg-cream border border-charcoal/10 rounded-[2rem] p-7 shadow-xl shadow-charcoal/5 flex flex-col justify-between min-h-[400px]">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[11px] uppercase tracking-widest text-moss bg-moss/10 px-3 py-1 rounded-[2rem]">
            02 // RCA & Coaching
          </span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-clay animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-charcoal/70">Live Coaching Log</span>
          </div>
        </div>
        <h3 className="font-sans font-bold text-xl tracking-tight text-charcoal mb-1">Root Cause Analysis & DFM Coaching</h3>
        <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
          Performance gaps traced to their source and closed with structured DFM-module coaching.
        </p>
      </div>

      <div className="mt-6 bg-charcoal text-cream rounded-[1.5rem] p-5 border border-charcoal/20 font-mono text-xs leading-relaxed h-52 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] text-cream/50 border-b border-cream/10 pb-2">
          <span>RCA_COACH.STREAM // AT&T BIZ CARE</span>
          <Activity className="w-3.5 h-3.5 text-clay" />
        </div>
        <div className="my-auto text-cream/95 min-h-[3.5rem]">
          {messages[msgIndex].slice(0, charIndex)}
          <span className="inline-block w-2 h-3.5 bg-clay ml-1 align-middle animate-cursor" />
        </div>
        <div className="flex items-center justify-between text-[10px] text-cream/50 pt-2 border-t border-cream/10">
          <span>KPI: VOC | RESOLVE RATE | SALES</span>
          <span>SIGNAL: ACTIVE</span>
        </div>
      </div>
    </div>
  );
}

// Card 3: Training Toolkit
// BUG-2: remove h-52 overflow-hidden so all 6 items are visible
// CONTENT-8: updated description copy
function TrainingToolkitCard() {
  const tools = [
    { label: 'Role-play Rubrics', icon: ClipboardList },
    { label: 'Call Library Tracker', icon: BookOpen },
    { label: 'Excel KPI Dashboard', icon: TrendingUp },
    { label: 'HTML Mind Map', icon: Target },
    { label: 'Trainee Progress Sheet', icon: Users },
    { label: 'CCT / Terminology Bank', icon: Star },
  ];

  const [activeIdx, setActiveIdx] = useState(1);

  useEffect(() => {
    let mounted = true;
    const cycle = () => {
      if (!mounted) return;
      setTimeout(() => {
        if (!mounted) return;
        setActiveIdx((prev) => (prev + 1) % tools.length);
      }, 800);
    };
    cycle();
    const interval = setInterval(cycle, 3200);
    return () => { mounted = false; clearInterval(interval); };
  }, []);

  return (
    <div className="feature-card bg-cream border border-charcoal/10 rounded-[2rem] p-7 shadow-xl shadow-charcoal/5 flex flex-col min-h-[400px]">
      <div className="mb-4">
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[11px] uppercase tracking-widest text-moss bg-moss/10 px-3 py-1 rounded-[2rem]">
            03 // Training Toolkit
          </span>
          <Calendar className="w-4 h-4 text-clay" />
        </div>
        <h3 className="font-sans font-bold text-xl tracking-tight text-charcoal mb-1">Built from Scratch</h3>
        {/* CONTENT-8: updated copy */}
        <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
          Built the account's training toolkit from scratch: role-play rubrics, call library trackers, and Excel trainee dashboards.
        </p>
      </div>

      {/* BUG-2: no fixed height, no overflow-hidden — all 6 rows always visible */}
      <div className="mt-4 bg-white border border-moss/15 rounded-[1.5rem] p-4 flex-1">
        <div className="font-mono text-[10px] uppercase tracking-widest text-charcoal/60 mb-3">Account Toolkit</div>
        <div className="space-y-1.5">
          {tools.map((tool, idx) => {
            const Icon = tool.icon;
            const isActive = idx === activeIdx;
            return (
              <div
                key={tool.label}
                style={{ transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl font-sans text-xs font-medium ${
                  isActive
                    ? 'bg-clay text-cream scale-[0.98] shadow-sm'
                    : 'text-charcoal/75'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-cream' : 'text-moss'}`} />
                {tool.label}
                {isActive && <span className="ml-auto font-mono text-[9px] text-cream/70">ACTIVE</span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ExpertiseSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        y: 36, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out', clearProps: 'transform',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="expertise" ref={sectionRef} className="py-24 md:py-32 px-6 md:px-14 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-clay block mb-3">
            // Core Expertise
          </span>
          <h2 className="font-sans font-bold text-3xl md:text-5xl tracking-tight text-charcoal">
            Training built for{' '}
            <span className="font-serif italic font-semibold text-moss">BPO reality.</span>
          </h2>
        </div>
        <p className="font-sans text-sm md:text-base text-charcoal/70 max-w-sm">
          Developed inside a 24/7 offshore contact center — not classroom theory.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <FacilitationCard />
        <RCACoachingCard />
        <TrainingToolkitCard />
      </div>

      {/* CONTENT-10: replaced individual system names with "CRM & billing systems" */}
      <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'CRM & billing systems', cat: 'Systems' },
          { label: 'Bilingual Delivery (Ar/En)', cat: 'Skill' },
          { label: 'VOC Tracking', cat: 'KPI' },
          { label: 'Resolve Rate Coaching', cat: 'KPI' },
          { label: 'Sales Performance', cat: 'KPI' },
          { label: 'Excel Dashboards', cat: 'Tool' },
          { label: 'Role-play Facilitation', cat: 'Method' },
          { label: 'RCA & DFM Coaching', cat: 'Method' },
        ].map((s) => (
          <div key={s.label} className="bg-white/70 border border-charcoal/10 rounded-[1.5rem] p-4 hover:border-moss/30 transition-colors">
            <div className="font-mono text-[9px] uppercase tracking-widest text-clay mb-1">{s.cat}</div>
            <div className="font-sans font-semibold text-sm text-charcoal">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// =========================================================
// D. EXPERIENCE TIMELINE
// CONTENT-12: add Freelance Graphic Designer entry
// BUG-5: replace bg-charcoal/12 → bg-charcoal/10
// =========================================================
function ExperienceSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.exp-card', {
        y: 32, opacity: 0, duration: 0.9, stagger: 0.18, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const roles = [
    {
      title: 'Trainer 1',
      company: 'Concentrix — AT&T Business Care Account',
      location: 'Cairo, Egypt',
      period: 'Apr 2026 – Present',
      current: true,
      color: 'bg-clay',
      points: [
        'Launched 2 new Lines of Business and delivered training to 70+ trainees across multiple waves.',
        'Performed Root Cause Analysis (RCA) and coached trainees via DFM module, linking gaps to targeted actions.',
        'Built the account training toolkit from scratch: role-play rubrics, call library trackers, Excel KPI dashboards.',
        'Developed a five-phase facilitation structure (Anchor → Frame → Model → Practice → Debrief).',
        'Created terminology, CCT, product/systems content (copper & fiber internet tech) + an interactive HTML mind map.',
        'Tied all facilitation and coaching directly to VOC, Resolve Rate, and Sales KPI outcomes.',
      ],
    },
    {
      title: 'Sales Advisor → Escalation Desk → RR Coach → SME',
      company: 'Concentrix — AT&T Business Care Account',
      location: 'Cairo, Egypt',
      period: 'Aug 2024 – Apr 2026',
      current: false,
      color: 'bg-moss',
      points: [
        'Started in a sales-focused role building strong foundations in customer handling and objection management.',
        'Consistently performed under KPI pressure in a 24/7 rotational offshore BPO environment.',
        'Progressed through Escalation Desk, Resolve Rate Coach, and SME roles.',
        'Became the go-to resource for process and product knowledge before transitioning into Training.',
      ],
    },
    {
      title: 'Graphic Design Intern',
      company: 'Enactus Egypt — El Minya Chapter',
      location: 'El Minya, Egypt',
      period: 'Oct 2023 – Aug 2024',
      current: false,
      color: 'bg-charcoal/50',
      points: [
        'Created social media content for a student social enterprise initiative.',
        'Developed visual communication skills applied later to training material design.',
      ],
    },
    // CONTENT-12: added Freelance Graphic Designer entry
    {
      title: 'Freelance Graphic Designer',
      company: 'Mostaql.com',
      location: 'Remote',
      period: '6 months',
      current: false,
      color: 'bg-charcoal/30',
      points: [
        'Delivered freelance visual design projects for clients via Mostaql, the Arabic-language freelance platform.',
      ],
    },
  ];

  return (
    <section id="experience" ref={sectionRef} className="py-24 md:py-32 px-6 md:px-14 max-w-7xl mx-auto">
      <span className="font-mono text-xs uppercase tracking-[0.22em] text-clay block mb-3">
        // Professional Journey
      </span>
      <h2 className="font-sans font-bold text-3xl md:text-5xl tracking-tight text-charcoal mb-14">
        From the floor to the{' '}
        <span className="font-serif italic font-semibold text-moss">training room.</span>
      </h2>

      <div className="relative">
        {/* BUG-5: bg-charcoal/10 instead of /12 */}
        <div className="hidden md:block absolute left-7 top-4 bottom-4 w-px bg-charcoal/10" />

        <div className="space-y-8">
          {roles.map((role) => (
            <div key={role.title} className="exp-card flex gap-6 md:gap-10">
              <div className="hidden md:flex flex-col items-center gap-1 pt-1 shrink-0">
                <div className={`w-3.5 h-3.5 rounded-full ${role.color} ${role.current ? 'ring-4 ring-clay/20 shadow-md shadow-clay/30' : ''}`} />
              </div>

              <div className={`flex-1 bg-white/70 border rounded-[2rem] p-7 md:p-9 transition-all hover:shadow-lg ${role.current ? 'border-clay/30 shadow-md shadow-clay/10' : 'border-charcoal/10'}`}>
                <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      {role.current && (
                        <span className="font-mono text-[10px] uppercase tracking-wider bg-clay text-cream px-2.5 py-0.5 rounded-[2rem]">
                          Current
                        </span>
                      )}
                      <span className="font-mono text-[10px] uppercase tracking-wider text-charcoal/50">{role.period}</span>
                    </div>
                    <h3 className="font-sans font-bold text-xl md:text-2xl tracking-tight text-charcoal">{role.title}</h3>
                    <p className="font-sans text-sm text-moss font-medium mt-0.5">{role.company}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-charcoal/55 font-mono text-xs">
                    <MapPin className="w-3.5 h-3.5" />
                    {role.location}
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {role.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 font-sans text-sm text-charcoal/80">
                      <Check className="w-4 h-4 text-clay shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mt-14 bg-white/60 border border-charcoal/10 rounded-[2rem] p-7 md:p-9 flex flex-col md:flex-row md:items-center gap-6 justify-between">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-clay block mb-1">Education</span>
          <h4 className="font-sans font-bold text-xl text-charcoal">B.Sc. in Geochemistry</h4>
          <p className="font-sans text-sm text-charcoal/70 mt-0.5">Minia University, Egypt — 2020–2024</p>
        </div>
        <div className="flex gap-4">
          <div className="text-center">
            <div className="font-sans font-bold text-2xl text-moss">Arabic</div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-charcoal/60">Native</div>
          </div>
          <div className="w-px bg-charcoal/15" />
          <div className="text-center">
            <div className="font-sans font-bold text-2xl text-moss">English</div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-charcoal/60">Fluent B2+</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================
// E. PHILOSOPHY — Manifesto
// BUG-5: replace bg-cream/8 → bg-cream/10
// =========================================================
function PhilosophySection() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.from('.manifesto-word', {
        y: 28, opacity: 0, duration: 0.85, stagger: 0.06, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const intro = 'Most contact-center training focuses on: scripts, compliance ticks, and pass-rates.'.split(' ');

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative py-28 md:py-40 px-6 md:px-14 bg-charcoal text-cream overflow-hidden rounded-[2.5rem] md:rounded-[3rem] mx-3 md:mx-6"
    >
      <img
        ref={bgRef}
        src={MANIFESTO_IMAGE}
        alt="Team collaboration"
        className="absolute -top-16 inset-x-0 w-full h-[130%] object-cover opacity-20 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/70 to-charcoal/95 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-cream/60 block mb-10">
          // The Training Philosophy
        </span>

        <p className="font-sans text-xl sm:text-2xl md:text-3xl text-cream/70 leading-snug mb-12 max-w-3xl">
          {intro.map((word, idx) => (
            <span key={idx} className="manifesto-word inline-block mr-2">{word}</span>
          ))}
        </p>

        <h2 className="font-sans font-bold text-4xl sm:text-6xl md:text-7xl tracking-tight leading-[1.02]">
          <span className="manifesto-word inline-block mr-3">I focus on:</span>
          <span className="manifesto-word inline-block mr-3">people who</span>
          <span className="manifesto-word inline-block font-serif italic font-semibold text-clay text-5xl sm:text-7xl md:text-8xl">
            actually grow.
          </span>
        </h2>

        {/* BUG-5: bg-cream/10 instead of bg-cream/8 */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Users, title: 'Human-First Coaching', desc: 'DFM-structured coaching tied to individual trainee readiness and learning pace.' },
            { icon: TrendingUp, title: 'KPI-Led Accountability', desc: 'Every session outcome connects back to VOC, Resolve Rate, and Sales targets.' },
            { icon: ShieldCheck, title: 'Real-World Context', desc: 'Built from two years on the BPO floor — not theory, but lived operational experience.' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="manifesto-word bg-cream/10 border border-cream/15 rounded-[1.5rem] p-6">
                <Icon className="w-6 h-6 text-clay mb-3" />
                <div className="font-sans font-bold text-lg text-cream mb-2">{item.title}</div>
                <div className="font-sans text-sm text-cream/70 leading-relaxed">{item.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// =========================================================
// F. PROTOCOL — Sticky Stacking
// BUG-3: only blur/scale a card once the NEXT card starts
//         entering (progress > 0), so text is sharp while
//         the card is on screen alone.
// =========================================================
function ProtocolSection() {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  const steps = [
    {
      num: '01', tag: 'PRE-TRAINING', title: 'Needs Diagnosis & Content Build',
      desc: 'Identify performance gaps and business requirements before writing a single slide. Build contextualized content — terminology, product knowledge, system flows — from real account data.',
      visual: 'motif',
    },
    {
      num: '02', tag: 'IN-SESSION', title: 'Five-Phase Live Facilitation',
      desc: 'Run high-engagement sessions using the Anchor → Frame → Model → Practice → Debrief structure, with Hot Seat role-plays scored against custom rubrics in real time.',
      visual: 'laser',
    },
    {
      num: '03', tag: 'POST-TRAINING', title: 'RCA Coaching & KPI Tracking',
      desc: 'Track each trainee via Excel dashboards. Where KPIs slip, run Root Cause Analysis and deploy DFM-module coaching to close the gap before it becomes a floor problem.',
      visual: 'ekg',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean);
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;

        ScrollTrigger.create({
          trigger: cards[index + 1],  // BUG-3: triggered by the NEXT card entering
          start: 'top bottom',        //   starts when next card's top hits viewport bottom
          end: 'top top',             //   ends when next card is fully on screen
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            // BUG-3: scale/blur/fade only as next card pushes current one out
            gsap.set(card, {
              scale: 1 - p * 0.1,
              opacity: 1 - p * 0.5,
              filter: `blur(${p * 20}px)`,
            });
          },
          onLeave: () => {
            // ensure fully degraded once covered
            gsap.set(card, { scale: 0.9, opacity: 0.5, filter: 'blur(20px)' });
          },
          onEnterBack: () => {
            // restore when scrolling back up
            gsap.set(card, { scale: 1, opacity: 1, filter: 'blur(0px)' });
          },
        });

        // Pin uses the card itself as trigger, as before
        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          endTrigger: cards[index + 1],
          end: 'top top',
          pin: true,
          pinSpacing: false,
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="protocol" ref={containerRef} className="relative py-20 px-4 md:px-10 max-w-6xl mx-auto">
      <div className="mb-12 px-2">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-clay block mb-3">
          // Training Delivery Protocol
        </span>
        <h2 className="font-sans font-bold text-3xl md:text-5xl tracking-tight text-charcoal">
          Before, during, and after{' '}
          <span className="font-serif italic font-semibold text-moss">the classroom.</span>
        </h2>
      </div>

      <div className="space-y-10">
        {steps.map((step, idx) => (
          <div
            key={step.num}
            ref={(el) => (cardsRef.current[idx] = el)}
            className="min-h-[82vh] bg-cream border border-moss/15 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-14 shadow-2xl shadow-charcoal/10 flex flex-col md:flex-row items-center justify-between gap-10"
          >
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="font-mono text-sm font-semibold text-clay">STEP {step.num}</span>
                <span className="h-px w-8 bg-charcoal/20" />
                <span className="font-mono text-xs uppercase tracking-widest text-moss">{step.tag}</span>
              </div>
              <h3 className="font-sans font-bold text-3xl md:text-5xl tracking-tight text-charcoal mb-5">{step.title}</h3>
              <p className="font-sans text-base md:text-lg text-charcoal/75 leading-relaxed">{step.desc}</p>
            </div>

            <div className="w-full md:w-80 h-60 bg-charcoal rounded-[2rem] border border-charcoal/20 flex items-center justify-center p-6 relative overflow-hidden shrink-0">
              {step.visual === 'motif' && (
                <svg viewBox="0 0 200 200" className="w-40 h-40">
                  <g className="origin-center animate-[spin_18s_linear_infinite]">
                    <circle cx="100" cy="100" r="76" stroke="#F2F0E9" strokeOpacity="0.2" strokeWidth="1" fill="none" strokeDasharray="6 6" />
                    <circle cx="100" cy="100" r="54" stroke="#CC5833" strokeWidth="1.5" fill="none" strokeDasharray="18 10" />
                    <polygon points="100,26 164,136 36,136" stroke="#F2F0E9" strokeOpacity="0.6" strokeWidth="1.2" fill="none" />
                  </g>
                  <circle cx="100" cy="100" r="10" fill="#CC5833" />
                </svg>
              )}
              {step.visual === 'laser' && (
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="grid grid-cols-6 gap-3.5">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <span key={i} className="w-2 h-2 rounded-full bg-cream/25" />
                    ))}
                  </div>
                  <div className="animate-laser absolute inset-x-4 top-4 h-0.5 bg-clay shadow-[0_0_12px_#CC5833]" />
                </div>
              )}
              {step.visual === 'ekg' && (
                <svg viewBox="0 0 300 100" className="w-full h-28" fill="none">
                  <path
                    d="M0 55 L60 55 L75 38 L88 72 L104 16 L122 86 L138 45 L155 55 L220 55 L235 40 L248 68 L262 24 L276 76 L290 55 L300 55"
                    stroke="#CC5833" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                    className="animate-ekg"
                  />
                </svg>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// =========================================================
// G. WHAT I BRING — replaces "Work With Me" pricing
// CONTENT-11: recruiter-focused, 3 strengths from CV only,
//             no pricing language, no "Most Popular" badge
// =========================================================
function StrengthsSection({ onContactClick }) {
  const strengths = [
    {
      icon: Mic,
      name: 'Facilitation from First Principles',
      desc: 'Designed and delivered a five-phase facilitation structure (Anchor → Frame → Model → Practice → Debrief) for scenarios without live system access, running multiple training waves for 70+ trainees across two new Lines of Business.',
      facts: [
        'Launched 2 new LOBs from onboarding through nesting',
        'Hot Seat role-plays with scored evaluation rubrics',
        'Bilingual delivery in Arabic and English (B2+)',
      ],
      featured: false,
    },
    {
      icon: Activity,
      name: 'RCA-Led, KPI-Anchored Coaching',
      desc: 'Performed Root Cause Analysis on individual trainee performance and applied DFM-module coaching to close knowledge and skill gaps — directly tied to VOC, Resolve Rate, and Sales outcomes.',
      facts: [
        'DFM coaching linked to individual gap profiles',
        'KPI tracking: VOC, Resolve Rate, Sales',
        'Built call library trackers and Excel dashboards',
      ],
      featured: true,
    },
    {
      icon: Layers,
      name: 'End-to-End Content Development',
      desc: "Built the account's full training toolkit from scratch — terminology banks, CCT content, product & systems training (copper and fiber internet tech), and an interactive HTML mind map.",
      facts: [
        'Terminology, CCT & product/systems content',
        'Interactive HTML mind map for in-session use',
        'Role-play rubrics and scoring criteria',
      ],
      featured: false,
    },
  ];

  return (
    // CONTENT-11: renamed section and nav label
    <section id="programs" className="py-24 md:py-32 px-6 md:px-14 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-clay block mb-3">
          // What I Bring to Your Team
        </span>
        <h2 className="font-sans font-bold text-3xl md:text-5xl tracking-tight text-charcoal mb-4">
          Three things I do{' '}
          <span className="font-serif italic font-semibold text-moss">on day one.</span>
        </h2>
        <p className="font-sans text-charcoal/70 text-base">
          Every point below comes directly from the AT&T Business Care account at Concentrix.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {strengths.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.name}
              className={`rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between transition-transform duration-300 ${
                s.featured
                  ? 'bg-moss text-cream lg:scale-[1.03] shadow-2xl shadow-moss/25 ring-2 ring-clay/50'
                  : 'bg-white/70 text-charcoal border border-charcoal/10 shadow-lg shadow-charcoal/5'
              }`}
            >
              <div>
                <Icon className={`w-8 h-8 mb-5 ${s.featured ? 'text-clay' : 'text-moss'}`} />
                <h3 className="font-sans font-bold text-2xl tracking-tight mb-3">{s.name}</h3>
                <p className={`font-sans text-sm leading-relaxed mb-7 ${s.featured ? 'text-cream/80' : 'text-charcoal/70'}`}>
                  {s.desc}
                </p>
                <ul className="space-y-2.5 mb-10">
                  {s.facts.map((fact) => (
                    <li key={fact} className="flex items-start gap-3 text-sm font-sans">
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${s.featured ? 'text-clay' : 'text-moss'}`} />
                      <span className={s.featured ? 'text-cream/90' : 'text-charcoal/85'}>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <MagneticButton
                onClick={onContactClick}
                slideClassName={s.featured ? 'bg-charcoal/20' : 'bg-moss/15'}
                className={`w-full py-4 rounded-[2rem] font-mono text-xs uppercase tracking-wider ${
                  s.featured ? 'bg-clay text-cream' : 'bg-charcoal text-cream'
                }`}
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// =========================================================
// H. FOOTER
// CONTENT-9: no phone number
// CONTENT-11: status = "Open to Trainer / L&D roles"
// =========================================================
function Footer() {
  return (
    <footer className="bg-charcoal text-cream rounded-t-[4rem] pt-16 pb-12 px-6 md:px-14 mt-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-cream/10">
          <div className="md:col-span-2">
            <div className="font-sans font-bold text-2xl tracking-tight mb-1">Fady Samir Saleh</div>
            <div className="font-mono text-xs uppercase tracking-widest text-clay mb-4">English Trainer | Contact Center L&D</div>
            <p className="font-sans text-sm text-cream/70 max-w-md leading-relaxed mb-6">
              Bilingual contact-center trainer at Concentrix — combining five-phase facilitation,
              Root Cause Analysis, and KPI-driven coaching to grow real people on the BPO floor.
            </p>
            {/* CONTENT-9: phone removed */}
            <div className="flex flex-col gap-2.5">
              <a href="mailto:fadys1913@gmail.com" className="link-lift inline-flex items-center gap-2 font-mono text-xs text-cream/70 hover:text-cream">
                <Mail className="w-3.5 h-3.5 text-clay" /> fadys1913@gmail.com
              </a>
              <a href="https://linkedin.com/in/fady-samir-sadik2002" target="_blank" rel="noopener noreferrer" className="link-lift inline-flex items-center gap-2 font-mono text-xs text-cream/70 hover:text-cream">
                <Linkedin className="w-3.5 h-3.5 text-clay" /> linkedin.com/in/fady-samir-sadik2002
              </a>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-cream/55">
                <MapPin className="w-3.5 h-3.5 text-clay" /> Cairo, Egypt
              </span>
            </div>
          </div>

          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-cream/50 mb-4">Navigation</div>
            <ul className="space-y-2.5 font-sans text-sm text-cream/80">
              <li><a href="#about" className="link-lift inline-block hover:text-cream">About</a></li>
              <li><a href="#expertise" className="link-lift inline-block hover:text-cream">Expertise</a></li>
              <li><a href="#experience" className="link-lift inline-block hover:text-cream">Experience</a></li>
              <li><a href="#philosophy" className="link-lift inline-block hover:text-cream">Philosophy</a></li>
              <li><a href="#programs" className="link-lift inline-block hover:text-cream">What I Bring</a></li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-cream/50 mb-4">What I Do</div>
            <ul className="space-y-2.5 font-sans text-sm text-cream/80">
              <li className="flex items-center gap-2"><Mic className="w-3.5 h-3.5 text-clay" /> Live Facilitation</li>
              <li className="flex items-center gap-2"><Compass className="w-3.5 h-3.5 text-clay" /> RCA & DFM Coaching</li>
              <li className="flex items-center gap-2"><Layers className="w-3.5 h-3.5 text-clay" /> Content Development</li>
              <li className="flex items-center gap-2"><TrendingUp className="w-3.5 h-3.5 text-clay" /> KPI Tracking & Reporting</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* CONTENT-11: updated status text */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-[2rem] bg-cream/5 border border-cream/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-cream/80">
              Open to Trainer / L&D roles
            </span>
          </div>
          <span className="font-mono text-xs text-cream/50">© {new Date().getFullYear()} Fady Samir Saleh</span>
        </div>
      </div>
    </footer>
  );
}

// =========================================================
// CONTACT MODAL
// Formspree integration + Escape key to close
// CONTENT-11: recruiter-focused copy, updated placeholder,
//             removed "within 24 hours", CONTENT-9: no phone
// =========================================================
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xgakgeag';

function ContactModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  // BUG-1: close on Escape key
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  // Formspree — sends the form to Fady's email (works on any host, e.g. GitHub Pages)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const formData = new FormData(e.target);

    // Drop honeypot hits silently without posting
    if (String(formData.get('_gotcha') || '').trim() !== '') {
      setSubmitted(true);
      return;
    }

    const nameCompany = String(formData.get('name-company') || '').trim();
    const email = String(formData.get('email') || '').trim();
    if (!nameCompany || !email) {
      setError(true);
      return;
    }

    setSubmitting(true);
    setError(false);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSubmitted(true);
    } catch (_) {
      // keep the form open and tell the visitor to email directly
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-cream text-charcoal rounded-[2.5rem] max-w-lg w-full p-8 md:p-10 border border-moss/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <span className="font-mono text-xs uppercase tracking-widest text-clay">// Get In Touch</span>
          <button type="button" onClick={onClose} className="font-mono text-xs uppercase tracking-wider text-charcoal/60 hover:text-charcoal">
            Close [ESC]
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="w-12 h-12 rounded-full bg-moss text-cream flex items-center justify-center mx-auto mb-4">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-sans font-bold text-2xl mb-2">Message Sent!</h3>
            {/* CONTENT-11: removed "within 24 hours" */}
            <p className="font-sans text-sm text-charcoal/70 mb-6">
              Thank you for reaching out. Fady will be in touch soon.
            </p>
            <button
              type="button"
              onClick={() => { setSubmitted(false); onClose(); }}
              className="bg-charcoal text-cream font-mono text-xs uppercase tracking-wider px-6 py-3 rounded-[2rem]"
            >
              Close
            </button>
          </div>
        ) : (
          <form
            name="contact"
            method="POST"
            action={FORMSPREE_ENDPOINT}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            {/* Email subject line Fady receives */}
            <input type="hidden" name="_subject" value="New message from your portfolio site" />
            {/* Honeypot spam trap: humans never see it, bots fill it, Formspree drops those */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <h3 className="font-sans font-bold text-2xl tracking-tight mb-1">
              {/* CONTENT-11: recruiter copy */}
              Hiring for a training or{' '}
              <span className="font-serif italic text-moss">L&D role?</span>
            </h3>
            <p className="font-sans text-sm text-charcoal/70 mb-4">
              {/* CONTENT-11 */}
              Let's talk. Or reach Fady directly:
            </p>

            <div className="flex flex-wrap gap-3 mb-2">
              <a href="mailto:fadys1913@gmail.com" className="inline-flex items-center gap-2 px-3 py-2 bg-moss/10 rounded-[1.5rem] font-mono text-xs text-moss hover:bg-moss/20 transition-colors">
                <Mail className="w-3.5 h-3.5" /> fadys1913@gmail.com
              </a>
              <a href="https://linkedin.com/in/fady-samir-sadik2002" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 bg-moss/10 rounded-[1.5rem] font-mono text-xs text-moss hover:bg-moss/20 transition-colors">
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn
              </a>
            </div>

            <input
              required
              type="text"
              name="name-company"
              maxLength={120}
              placeholder="Your Name & Company"
              className="w-full px-4 py-3 rounded-[1.25rem] bg-white border border-charcoal/15 font-sans text-sm focus:outline-none focus:border-moss"
            />
            <input
              required
              type="email"
              name="email"
              maxLength={254}
              placeholder="Work Email"
              className="w-full px-4 py-3 rounded-[1.25rem] bg-white border border-charcoal/15 font-sans text-sm focus:outline-none focus:border-moss"
            />
            {/* CONTENT-11: updated placeholder */}
            <textarea
              rows={3}
              name="message"
              maxLength={2000}
              placeholder="Role, company, location"
              className="w-full px-4 py-3 rounded-[1.25rem] bg-white border border-charcoal/15 font-sans text-sm focus:outline-none focus:border-moss"
            />
            {error && (
              <p role="alert" className="font-sans text-sm text-clay">
                Couldn't send. Please email fadys1913@gmail.com directly.
              </p>
            )}
            {/* BUG-1: type="submit" */}
            <MagneticButton
              type="submit"
              slideClassName="bg-charcoal/20"
              className={`w-full bg-clay text-cream font-mono text-xs uppercase tracking-wider py-4 rounded-[2rem] ${
                submitting ? 'opacity-70 pointer-events-none' : ''
              }`}
            >
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </form>
        )}
      </div>
    </div>
  );
}

// =========================================================
// ROOT APP
// =========================================================
export default function App() {
  const heroRef = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-cream text-charcoal">
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar heroRef={heroRef} onContactClick={() => setModalOpen(true)} />
      <main>
        <Hero heroRef={heroRef} onContactClick={() => setModalOpen(true)} />
        <AboutSection />
        <ExpertiseSection />
        <ExperienceSection />
        <PhilosophySection />
        <ProtocolSection />
        <StrengthsSection onContactClick={() => setModalOpen(true)} />
      </main>
      <Footer />
      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
