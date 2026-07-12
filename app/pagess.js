'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { Fraunces, JetBrains_Mono, Inter } from 'next/font/google';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import MagneticButton from '../components/MagneticButton';
import TiltCard from '../components/TiltCard';
import CounterAnimation from '../components/CounterAnimation';
import GradientText from '../components/GradientText';

const Hero3D = dynamic(() => import('../components/Hero3D'), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

// ────────────────────────────────────────────────────────────────
// TYPE SYSTEM — three roles: a warm serif for display, a mono for
// data/eyebrows, a quiet sans for body copy. Loaded via next/font
// so there's no external <link> tag to manage.
// ────────────────────────────────────────────────────────────────
const display = Fraunces({ subsets: ['latin'], weight: ['300', '400', '500', '600'], style: ['normal', 'italic'], variable: '--font-display' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });
const body = Inter({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-body' });

// ────────────────────────────────────────────────────────────────
// TOKENS
// ────────────────────────────────────────────────────────────────
const C = {
  ink: '#0A0B10',
  ink2: '#0D0F16',
  slate: '#14161D',
  slateLine: 'rgba(198,161,91,0.10)',
  gold: '#C6A15B',
  goldDim: 'rgba(198,161,91,0.35)',
  signal: '#2E86FF',
  paper: '#EDEAE3',
  muted: '#8A8F9B',
  mutedDim: '#5C606B',
};

const F = {
  display: 'var(--font-display)',
  mono: 'var(--font-mono)',
  body: 'var(--font-body)',
};

const CONTENT = {
  eyebrow: 'TweenTech — Accra, Ghana',
  heroLine1: 'We build the',
  heroLine2: 'systems Ghana',
  heroLine3: 'runs on next.',
  heroDesc: 'A technology studio working across data science, software engineering, and training — enthused by the idea that good tools should outlast the people who commissioned them.',
  mission: 'TweenTech (formerly Tween Technologies) is a Ghanaian technology company working across data science, software development, training and mentorship, and consumer-facing products.',
  missionSub: "Our mission is a thriving technology ecosystem that gives businesses and individuals new value — favoring durable, best-of-breed solutions over whatever is fastest to ship.",
};

const STATS = [
  { val: '10+', label: 'Years Active' },
  { val: '500+', label: 'Projects Delivered' },
  { val: '42', label: 'Awards & Recognitions' },
  { val: '99%', label: 'Client Retention' },
];

const PRINCIPLES = [
  { title: 'Best-of-Breed, Not Fastest-to-Ship', desc: 'We deliver the finest technological and scientific solutions we can build, for the advantage of the people using them.' },
  { title: 'Human–Tech Synergy', desc: 'Technology is in service of people, not the other way around — every system we ship is judged by the life it makes easier.' },
  { title: 'Innovation With Empowerment', desc: 'A thriving technology ecosystem that hands new value to the businesses and consumers inside it, not just to us.' },
];

const CAPABILITIES = [
  { tag: 'Data Science', title: 'Decisions, Backed by Evidence', desc: 'Analytics pipelines and modelling that turn raw operational data into decisions your team can defend.', meta: 'Pipeline: Active' },
  { tag: 'Software Engineering', title: 'Built to Outlast the Roadmap', desc: 'Custom software engineered for the maintenance years, not just the launch demo — scalable, tested, documented.', meta: 'Build: Passing' },
  { tag: 'Training & Mentorship', title: 'The Next Bench of Engineers', desc: 'Hands-on programs that hand real engineering judgment to the next generation of Ghanaian tech talent.', meta: 'Cohort: Enrolling' },
];

const FEATURES = [
  { title: 'Data Science', desc: 'Advanced analytics and data-driven insight powering sharper business decisions.' },
  { title: 'Software Development', desc: 'Custom software built for scale, performance, and long-term reliability.' },
  { title: 'Training & Mentorship', desc: 'Structured, hands-on programs that build real engineering capability.' },
];

// ────────────────────────────────────────────────────────────────
// SMALL PRIMITIVES
// ────────────────────────────────────────────────────────────────

// The Aperture — the recurring signature mark. A hexagonal iris built
// from six gold wedges, used in the hero shutter and again, small, as
// a section marker. Original geometric form, not a reproduction of
// any specific named symbol.
function Aperture({ size = 22, open = 1 }) {
  const wedges = new Array(6).fill(0);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: 'block' }}>
      <g style={{ transformOrigin: '50px 50px' }}>
        {wedges.map((_, i) => (
          <polygon
            key={i}
            points="50,50 50,4 72,14"
            fill={C.gold}
            opacity={0.9}
            style={{
              transformOrigin: '50px 50px',
              transform: `rotate(${i * 60}deg) scale(${open})`,
              transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)',
            }}
          />
        ))}
        <circle cx="50" cy="50" r="6" fill={C.ink} stroke={C.gold} strokeWidth="1.5" />
      </g>
    </svg>
  );
}

function Eyebrow({ children }) {
  return (
    <div className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '12px', opacity: 0 }}>
      <Aperture size={14} />
      <span style={{ fontFamily: F.mono, fontSize: '11px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: C.gold }}>{children}</span>
    </div>
  );
}

function splitWords(text) {
  return text.split(' ').map((w, i) => (
    <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', marginRight: '0.3em' }}>
      <span className="mask-word" style={{ display: 'inline-block' }}>{w}</span>
    </span>
  ));
}

function MaskHeading({ as: Tag = 'h2', text, style }) {
  return (
    <Tag className="mask-heading" style={style}>
      {splitWords(text)}
    </Tag>
  );
}

// ThreadRail — the persistent left-edge scroll spine. Desktop only.
// A literal thread running the length of the page, with a travelling
// bead. This is the page's signature device, echoing the name Tween.
function ThreadRail({ sections }) {
  const dotRef = useRef(null);
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        if (dotRef.current) dotRef.current.style.top = `${self.progress * 100}%`;
      },
    });
    return () => trigger.kill();
  }, []);

  return (
    <div className="thread-rail" style={{ position: 'fixed', left: '32px', top: '96px', bottom: '96px', width: '1px', zIndex: 40, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent, rgba(198,161,91,0.22) 8%, rgba(198,161,91,0.22) 92%, transparent)' }} />
      {sections.map((s, i) => (
        <div key={s} style={{ position: 'absolute', left: '-2px', top: `${(i / (sections.length - 1)) * 100}%`, width: '5px', height: '5px', borderRadius: '50%', background: C.goldDim }} />
      ))}
      <div ref={dotRef} style={{ position: 'absolute', left: '-3px', top: 0, width: '7px', height: '7px', borderRadius: '50%', background: C.gold, boxShadow: `0 0 12px ${C.gold}` }} />
    </div>
  );
}

// SeamDivider — a short horizontal excerpt of the thread, used between
// sections instead of a plain <hr>. Draws itself in on scroll.
function SeamDivider() {
  const pathRef = useRef(null);
  const wrapRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = pathRef.current;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0, ease: 'none',
        scrollTrigger: { trigger: wrapRef.current, start: 'top 90%', end: 'top 40%', scrub: 0.5 },
      });
    }, wrapRef);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={wrapRef} style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 80px)' }}>
      <svg viewBox="0 0 1200 2" preserveAspectRatio="none" style={{ width: '100%', height: '2px', display: 'block' }}>
        <path ref={pathRef} d="M0,1 L1200,1" stroke={C.gold} strokeWidth="1" opacity="0.5" />
      </svg>
    </div>
  );
}

export default function Home() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);

  const heroSceneRef = useRef(null);
  const shutterRef = useRef(null);
  const apertureWrapRef = useRef(null);
  const heroCopyRef = useRef(null);
  const heroBgRef = useRef(null);

  const principlesWrapRef = useRef(null);
  const principlesIndicatorRef = useRef(null);
  const featuresWrapRef = useRef(null);
  const featuresIndicatorRef = useRef(null);

  const mouse = useRef({ x: 0, y: 0 });
  const handleMouse = useCallback((e) => { mouse.current = { x: e.clientX, y: e.clientY }; }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, [handleMouse]);

  // Cursor parallax for hero elements
  useEffect(() => {
    let raf;
    const animate = () => {
      const mx = (mouse.current.x / window.innerWidth - 0.5) * 2;
      const my = (mouse.current.y / window.innerHeight - 0.5) * 2;
      document.querySelectorAll('[data-mouse-parallax]').forEach((el) => {
        const depth = parseFloat(el.dataset.mouseParallax) || 1;
        el.style.transform = `translate3d(${mx * 14 * depth}px, ${my * 10 * depth}px, 0)`;
      });
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.5,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    return () => { lenis.destroy(); };
  }, []);

  // ─── HERO: pinned aperture-shutter reveal ───
  useEffect(() => {
    const ctx = gsap.context(() => {
      const wedges = apertureWrapRef.current
        ? apertureWrapRef.current.querySelectorAll('polygon')
        : [];

      const tl = gsap.timeline({
        scrollTrigger: { trigger: heroSceneRef.current, start: 'top top', end: '+=220%', scrub: 0.4, pin: true },
      });

      // Shutter panels part outward
      tl.to('.shutter-panel-l', { xPercent: -100, ease: 'power2.inOut', duration: 0.3 }, 0.05);
      tl.to('.shutter-panel-r', { xPercent: 100, ease: 'power2.inOut', duration: 0.3 }, 0.05);

      // Aperture wedges bloom open then fade
      tl.to(wedges, { scale: 1.6, transformOrigin: '50px 50px', stagger: 0.02, ease: 'power2.out', duration: 0.25 }, 0.08);
      tl.to(apertureWrapRef.current, { opacity: 0, scale: 2.4, ease: 'power1.in', duration: 0.2 }, 0.3);

      // Background world drifts
      tl.to(heroBgRef.current, { scale: 1.15, y: '-4%', ease: 'none', duration: 1 }, 0);

      // Copy rises in, then dissolves as we near the end of the pin
      tl.fromTo('.hero-mask-word', { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.025, ease: 'power4.out', duration: 0.28 }, 0.12);
      tl.fromTo('.hero-desc', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out' }, 0.30);
      tl.fromTo('.hero-stat-pill', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.18, ease: 'back.out(2)' }, 0.34);

      tl.to(heroCopyRef.current, { opacity: 0, y: -60, filter: 'blur(6px)', ease: 'power2.in', duration: 0.22 }, 0.62);
    });
    return () => ctx.revert();
  }, []);

  // ─── BELOW-FOLD reveal system ───
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.eyebrow').forEach((el) => {
        gsap.to(el, { opacity: 1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
      });

      gsap.utils.toArray('.mask-heading').forEach((h) => {
        gsap.fromTo(h.querySelectorAll('.mask-word'),
          { yPercent: 130, opacity: 0, rotateZ: 3 },
          { yPercent: 0, opacity: 1, rotateZ: 0, duration: 0.9, stagger: 0.035, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 85%' } }
        );
      });

      gsap.utils.toArray('.reveal-copy').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 22, filter: 'blur(5px)' }, {
          opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
        });
      });

      gsap.utils.toArray('.reveal-group').forEach((g) => {
        gsap.fromTo(g.children, { opacity: 0, y: 30, filter: 'blur(4px)' }, {
          opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.75, stagger: 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: g, start: 'top 85%' },
        });
      });

      gsap.utils.toArray('.reveal-row').forEach((row) => {
        gsap.fromTo(row, { opacity: 0, x: -30, clipPath: 'inset(0 0 0 100%)' }, {
          opacity: 1, x: 0, clipPath: 'inset(0 0 0 0%)', duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 92%' },
        });
      });

      gsap.utils.toArray('.reveal-card').forEach((card, i) => {
        gsap.fromTo(card, { opacity: 0, y: 44, scale: 0.95, rotate: i % 2 === 0 ? -0.5 : 0.5 }, {
          opacity: 1, y: 0, scale: 1, rotate: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 88%' },
        });
      });

      gsap.utils.toArray('.stat-bar').forEach((bar) => {
        gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'power3.out', transformOrigin: 'left', scrollTrigger: { trigger: bar, start: 'top 92%' } });
      });

      const quote = document.querySelector('.quote-mask');
      if (quote) {
        gsap.fromTo(quote.querySelectorAll('.mask-word'),
          { opacity: 0.14, filter: 'blur(3px)' },
          { opacity: 1, filter: 'blur(0px)', duration: 0.5, stagger: 0.03, ease: 'power2.out', scrollTrigger: { trigger: quote, start: 'top 78%', end: 'top 30%', scrub: 0.4 } }
        );
      }

      gsap.to('.cta-aperture', { rotate: 360, duration: 30, repeat: -1, ease: 'none' });

      const setupIndicator = (wrapRef, indicatorRef, rowSelector) => {
        const wrap = wrapRef.current, indicator = indicatorRef.current;
        if (!wrap || !indicator) return;
        wrap.querySelectorAll(rowSelector).forEach((row) => {
          row.addEventListener('mouseenter', () => {
            const wb = wrap.getBoundingClientRect(), rb = row.getBoundingClientRect();
            gsap.to(indicator, { y: rb.top - wb.top, height: rb.height, opacity: 1, duration: 0.45, ease: 'power3.out' });
          });
        });
        wrap.addEventListener('mouseleave', () => gsap.to(indicator, { opacity: 0, duration: 0.35 }));
      };
      setupIndicator(principlesWrapRef, principlesIndicatorRef, '.principle-row');
      setupIndicator(featuresWrapRef, featuresIndicatorRef, '.feature-row');

      gsap.to('.marquee-track', { xPercent: -50, ease: 'none', duration: 22, repeat: -1, id: 'marqueeLoop' });
    });
    return () => ctx.revert();
  }, []);

  const navItems = ['About', 'Principles', 'Capabilities', 'Contact'];
  const railSections = ['hero', 'about', 'principles', 'capabilities', 'features', 'vision', 'contact'];

  return (
    <div className={`${display.variable} ${mono.variable} ${body.variable}`} style={{ background: C.ink }}>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .mask-word { will-change: transform, opacity; }
        .thread-rail { display: none; }
        @media (min-width: 1100px) { .thread-rail { display: block; } }
        .nav-links { display: none; align-items: center; gap: 40px; }
        @media (min-width: 900px) { .nav-links { display: flex; } .hamburger { display: none !important; } }
        .hamburger { display: flex; background: none; border: none; cursor: pointer; }
        .about-grid { display: grid; grid-template-columns: 1fr; gap: 56px; }
        .cap-grid { display: grid; grid-template-columns: 1fr; gap: 32px; }
        .feat-grid { display: grid; grid-template-columns: 1fr; gap: 56px; }
        .testimonial-grid { display: grid; grid-template-columns: 1fr; gap: 48px; }
        .stats-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
        .footer-grid { display: grid; grid-template-columns: 1fr; gap: 48px; }
        @media (min-width: 800px) {
          .about-grid { grid-template-columns: 1.1fr 0.9fr; }
          .cap-grid { grid-template-columns: 0.8fr 1.2fr; }
          .feat-grid { grid-template-columns: 0.8fr 1.2fr; }
          .testimonial-grid { grid-template-columns: 0.5fr 1.5fr; }
          .stats-grid { grid-template-columns: repeat(4, 1fr); }
          .footer-grid { grid-template-columns: 1.4fr 1fr 1fr 1fr; }
        }
      `}</style>

      <ThreadRail sections={railSections} />

      {/* Navigation */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999,
        padding: '0 clamp(24px, 5vw, 80px)', height: '76px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: navScrolled ? 'rgba(10,11,16,0.86)' : 'transparent',
        backdropFilter: navScrolled ? 'blur(18px) saturate(1.3)' : 'none',
        borderBottom: navScrolled ? `1px solid ${C.slateLine}` : '1px solid transparent',
        transition: 'background 0.4s, backdrop-filter 0.4s, border-color 0.4s',
      }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontFamily: F.display, fontSize: '19px', fontWeight: 500, letterSpacing: '-0.01em', color: C.paper }}>
          <Aperture size={20} />
          Tween<span style={{ color: C.gold, fontStyle: 'italic' }}>Tech</span>
        </a>
        <div className="nav-links">
          {navItems.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} data-cursor-hover style={{ fontFamily: F.mono, fontSize: '12px', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.muted, transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.target.style.color = C.gold}
              onMouseLeave={(e) => e.target.style.color = C.muted}
            >{l}</a>
          ))}
          <MagneticButton>
            <a href="#contact" data-cursor-hover style={{ padding: '10px 26px', background: C.gold, borderRadius: '2px', fontFamily: F.mono, fontSize: '12px', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.ink, display: 'inline-block' }}>
              Start a Project
            </a>
          </MagneticButton>
        </div>
        <button className="hamburger" onClick={() => setMobileNav(!mobileNav)} style={{ flexDirection: 'column', gap: '5px', padding: '8px' }}>
          <span style={{ display: 'block', width: '22px', height: '1px', background: C.paper, transition: 'transform 0.3s', transform: mobileNav ? 'rotate(45deg) translateY(4.5px)' : 'none' }} />
          <span style={{ display: 'block', width: '22px', height: '1px', background: C.paper, transition: 'opacity 0.3s', opacity: mobileNav ? 0 : 1 }} />
          <span style={{ display: 'block', width: '22px', height: '1px', background: C.paper, transition: 'transform 0.3s', transform: mobileNav ? 'rotate(-45deg) translateY(-4.5px)' : 'none' }} />
        </button>
      </nav>

      {mobileNav && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9998, background: 'rgba(10,11,16,0.97)', backdropFilter: 'blur(20px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '32px' }}>
          {navItems.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMobileNav(false)} style={{ fontFamily: F.display, fontSize: '30px', fontWeight: 300, color: C.paper }}>{l}</a>
          ))}
        </div>
      )}

      {/* ═══ HERO — pinned aperture-shutter reveal ═══ */}
      <div id="hero" ref={heroSceneRef} style={{ height: '100vh', position: 'relative', overflow: 'hidden', background: C.ink }}>
        <div ref={heroBgRef} style={{ position: 'absolute', inset: '-8%', zIndex: 0 }}>
          <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 30%, ${C.slate} 0%, ${C.ink} 65%)` }} />
          <div style={{ position: 'absolute', inset: 0, zIndex: 1, opacity: 0.85 }}>
            <Hero3D />
          </div>
        </div>

        {/* Shutter panels — part outward on scroll */}
        <div className="shutter-panel-l" style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '50%', background: C.ink, zIndex: 20, borderRight: `1px solid ${C.slateLine}` }} />
        <div className="shutter-panel-r" style={{ position: 'absolute', top: 0, right: 0, height: '100%', width: '50%', background: C.ink, zIndex: 20, borderLeft: `1px solid ${C.slateLine}` }} />

        {/* Aperture, centered, blooms open */}
        <div ref={apertureWrapRef} style={{ position: 'absolute', inset: 0, zIndex: 21, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
          <Aperture size={120} />
        </div>

        {/* Hero copy */}
        <div ref={heroCopyRef} style={{ position: 'absolute', inset: 0, zIndex: 30, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'clamp(24px, 5vw, 80px)', pointerEvents: 'none' }}>
          <div style={{ maxWidth: '780px' }}>
            <div style={{ marginBottom: '28px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ width: '28px', height: '1px', background: C.gold, display: 'inline-block' }} />
              <span style={{ fontFamily: F.mono, fontSize: '11px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.gold }}>{CONTENT.eyebrow}</span>
            </div>
            <h1 style={{ fontFamily: F.display, fontWeight: 300, fontSize: 'clamp(44px, 7vw, 92px)', lineHeight: 1.02, letterSpacing: '-0.02em', color: C.paper }}>
              <div style={{ overflow: 'hidden' }}><span className="hero-mask-word" style={{ display: 'inline-block' }}>{CONTENT.heroLine1}</span></div>
              <div style={{ overflow: 'hidden' }}><span className="hero-mask-word" style={{ display: 'inline-block' }}>{CONTENT.heroLine2}</span></div>
              <div style={{ overflow: 'hidden' }}><span className="hero-mask-word" style={{ display: 'inline-block', fontStyle: 'italic', color: C.gold }}>{CONTENT.heroLine3}</span></div>
            </h1>
            <p className="hero-desc" style={{ marginTop: '28px', fontFamily: F.body, fontWeight: 300, fontSize: 'clamp(15px, 1.4vw, 18px)', lineHeight: 1.7, color: C.muted, maxWidth: '480px', opacity: 0 }}>
              {CONTENT.heroDesc}
            </p>
            <div className="hero-stat-pill" data-mouse-parallax="0.4" style={{ marginTop: '40px', display: 'inline-flex', alignItems: 'center', gap: '20px', padding: '14px 26px', borderRadius: '999px', background: 'rgba(237,234,227,0.05)', border: `1px solid ${C.slateLine}`, opacity: 0, pointerEvents: 'auto' }}>
              <div style={{ fontFamily: F.display, fontSize: '22px', fontWeight: 400, color: C.paper }}>500+</div>
              <div style={{ fontFamily: F.mono, fontSize: '10px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.muted }}>Projects<br />Delivered</div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div
        style={{ width: '100%', background: C.ink2, borderTop: `1px solid ${C.slateLine}`, borderBottom: `1px solid ${C.slateLine}`, overflow: 'hidden', padding: '20px 0', position: 'relative' }}
        onMouseEnter={() => { const tw = gsap.getById('marqueeLoop'); if (tw) tw.timeScale(0.15); }}
        onMouseLeave={() => { const tw = gsap.getById('marqueeLoop'); if (tw) tw.timeScale(1); }}
      >
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${C.ink2} 0%, transparent 8%, transparent 92%, ${C.ink2} 100%)`, zIndex: 2, pointerEvents: 'none' }} />
        <div className="marquee-track" style={{ display: 'inline-flex', whiteSpace: 'nowrap', width: 'max-content', gap: '56px' }}>
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{ display: 'flex', gap: '56px', alignItems: 'center' }}>
              {['Data Science', 'Software Engineering', 'Training & Mentorship', 'Consumer Products', 'Systems Design', 'Applied AI'].map((t, j) => (
                <span key={j} style={{ fontFamily: F.mono, fontSize: '12px', fontWeight: 400, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.mutedDim, display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <Aperture size={10} />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <SeamDivider />

      {/* ─── About ─── */}
      <section id="about" style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: C.ink2, position: 'relative' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ marginBottom: '20px' }}><Eyebrow>Who We Are</Eyebrow></div>
          <div className="about-grid">
            <div>
              <MaskHeading text="Engineering durable technology, from Accra outward." style={{ fontFamily: F.display, fontWeight: 300, fontSize: 'clamp(36px, 5.5vw, 68px)', lineHeight: 1.05, letterSpacing: '-0.02em', color: C.paper, marginBottom: '48px' }} />
              <div className="reveal-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '36px', borderTop: `1px solid ${C.slateLine}`, paddingTop: '36px' }}>
                {STATS.map((s, i) => (
                  <div key={i}>
                    <div style={{ fontFamily: F.display, fontSize: 'clamp(32px, 3.6vw, 48px)', fontWeight: 400, color: C.paper, letterSpacing: '-0.01em' }}>{s.val}</div>
                    <div style={{ fontFamily: F.mono, fontSize: '10px', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.muted, marginTop: '8px' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal-copy">
              <p style={{ fontFamily: F.body, fontSize: 'clamp(17px, 1.9vw, 22px)', fontWeight: 300, lineHeight: 1.6, color: C.paper }}>{CONTENT.mission}</p>
              <div style={{ width: '44px', height: '1px', background: C.gold, margin: '24px 0' }} />
              <p style={{ fontFamily: F.body, fontSize: '15px', fontWeight: 300, lineHeight: 1.8, color: C.muted }}>{CONTENT.missionSub}</p>
            </div>
          </div>
        </div>
      </section>

      <SeamDivider />

      {/* ─── Principles ─── */}
      <section id="principles" style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: C.ink2 }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ marginBottom: '20px' }}><Eyebrow>Core Principles</Eyebrow></div>
          <MaskHeading text="What drives everything we build." style={{ fontFamily: F.display, fontWeight: 300, fontSize: 'clamp(32px, 4.6vw, 56px)', lineHeight: 1.05, letterSpacing: '-0.02em', color: C.paper, marginBottom: '64px' }} />
          <div ref={principlesWrapRef} style={{ position: 'relative' }}>
            <div ref={principlesIndicatorRef} style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 0, opacity: 0, background: 'linear-gradient(90deg, rgba(198,161,91,0.06), transparent)', borderLeft: `2px solid ${C.gold}`, pointerEvents: 'none' }} />
            {PRINCIPLES.map((p, i) => (
              <div key={i} className="principle-row reveal-row" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '48px 1fr', gap: '32px', padding: '36px 24px', borderBottom: `1px solid ${C.slateLine}`, cursor: 'pointer' }}>
                <span style={{ fontFamily: F.mono, fontSize: '13px', color: C.gold, paddingTop: '4px' }}>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 style={{ fontFamily: F.display, fontSize: 'clamp(22px, 2.6vw, 32px)', fontWeight: 400, color: C.paper, marginBottom: '10px' }}>{p.title}</h3>
                  <p style={{ fontFamily: F.body, fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: C.muted, maxWidth: '640px' }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Capabilities (AI / tech solutions) ─── */}
      <section id="capabilities" style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: C.ink, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-260px', left: '50%', transform: 'translateX(-50%)', width: '640px', height: '640px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(46,134,255,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="cap-grid" style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ position: 'sticky', top: '128px', alignSelf: 'start' }}>
            <div style={{ marginBottom: '24px' }}><Eyebrow>What We Do</Eyebrow></div>
            <MaskHeading text="Three disciplines, one studio." style={{ fontFamily: F.display, fontWeight: 300, fontSize: 'clamp(28px, 3.6vw, 44px)', lineHeight: 1.12, letterSpacing: '-0.01em', color: C.paper }} />
            <p className="reveal-copy" style={{ fontFamily: F.body, fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: C.muted, marginTop: '22px', maxWidth: '320px' }}>
              Data, software, and people — the three inputs every one of our engagements actually needs.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {CAPABILITIES.map((card, i) => (
              <TiltCard key={i}>
                <div className="reveal-card" style={{ padding: 'clamp(28px, 3vw, 44px)', border: `1px solid ${C.slateLine}`, background: C.slate, borderRadius: '2px', transition: 'border-color 0.4s' }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = C.goldDim}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = C.slateLine}
                >
                  <span style={{ fontFamily: F.mono, fontSize: '10px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.gold, border: `1px solid ${C.goldDim}`, padding: '5px 12px', display: 'inline-block', borderRadius: '2px' }}>{card.tag}</span>
                  <h3 style={{ fontFamily: F.display, fontSize: 'clamp(22px, 2.6vw, 30px)', fontWeight: 400, color: C.paper, margin: '18px 0 12px' }}>{card.title}</h3>
                  <p style={{ fontFamily: F.body, fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: C.muted, marginBottom: '20px' }}>{card.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingTop: '16px', borderTop: `1px solid ${C.slateLine}` }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: C.signal }} />
                    <span style={{ fontFamily: F.mono, fontSize: '11px', color: C.mutedDim }}>{card.meta}</span>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <SeamDivider />

      {/* ─── Features ─── */}
      <section id="features" style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: C.ink2 }}>
        <div className="feat-grid" style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div>
            <div style={{ marginBottom: '24px' }}><Eyebrow>Core Capabilities</Eyebrow></div>
            <MaskHeading text="Where the work actually happens." style={{ fontFamily: F.display, fontWeight: 300, fontSize: 'clamp(30px, 4vw, 48px)', lineHeight: 1.08, letterSpacing: '-0.02em', color: C.paper, marginBottom: '20px' }} />
            <p className="reveal-copy" style={{ fontFamily: F.body, fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: C.muted, maxWidth: '380px' }}>
              Best-of-breed solutions that respect what already works while improving the parts that don't.
            </p>
            <div className="reveal-group" style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', gap: '26px' }}>
              {[{ label: 'Delivery Confidence', value: 'High', pct: 92 }, { label: 'Client Satisfaction', value: '99.9%', pct: 99 }].map((s, i) => (
                <div key={i}>
                  <div style={{ height: '1px', background: C.slateLine, position: 'relative', marginBottom: '12px' }}>
                    <div className="stat-bar" style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${s.pct}%`, background: i === 0 ? C.gold : C.paper, opacity: i === 0 ? 1 : 0.3 }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: F.mono, fontSize: '10px', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.muted }}>{s.label}</span>
                    <span style={{ fontFamily: F.mono, fontSize: '10px', fontWeight: 500, color: C.paper }}>{s.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div ref={featuresWrapRef} style={{ position: 'relative' }}>
            <div ref={featuresIndicatorRef} style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 0, opacity: 0, background: 'linear-gradient(90deg, rgba(198,161,91,0.05), transparent)', borderLeft: `2px solid ${C.gold}`, pointerEvents: 'none' }} />
            {FEATURES.map((f, i) => (
              <div key={i} className="feature-row reveal-row" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '40px 1fr', gap: '28px', padding: '32px 20px', borderBottom: `1px solid ${C.slateLine}` }}>
                <span style={{ fontFamily: F.mono, fontSize: '12px', color: C.gold, paddingTop: '4px' }}>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 style={{ fontFamily: F.display, fontSize: 'clamp(20px, 2.2vw, 28px)', fontWeight: 400, color: C.paper, marginBottom: '8px' }}>{f.title}</h3>
                  <p style={{ fontFamily: F.body, fontSize: '13px', fontWeight: 300, lineHeight: 1.7, color: C.muted, maxWidth: '460px' }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Vision ─── */}
      <section id="vision" style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: C.ink, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '-8%', transform: 'translateY(-50%) scale(3)', opacity: 0.5 }}>
          <div style={{ animation: 'spin 60s linear infinite' }}><Aperture size={80} open={0.8} /></div>
        </div>
        <div className="testimonial-grid" style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div className="reveal-copy">
            <div style={{ fontFamily: F.display, fontSize: '52px', fontWeight: 300, color: C.paper }}>01<span style={{ fontSize: '20px', color: C.mutedDim }}>/08</span></div>
            <div style={{ marginTop: '32px' }}>
              <div style={{ fontFamily: F.body, fontSize: '14px', fontWeight: 500, color: C.paper }}>Stephens Edem</div>
              <div style={{ fontFamily: F.mono, fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: C.muted, marginTop: '6px' }}>Designer, TweenTech</div>
            </div>
          </div>
          <div>
            <div style={{ marginBottom: '32px' }}><Eyebrow>Our Vision</Eyebrow></div>
            <h3 className="quote-mask" style={{ fontFamily: F.display, fontStyle: 'italic', fontSize: 'clamp(24px, 3.2vw, 38px)', fontWeight: 400, lineHeight: 1.4, color: C.paper }}>
              {'A world where technology and innovation work hand in hand with humanity to improve quality of life, every day.'.split(' ').map((w, i) => (
                <span key={i} className="mask-word" style={{ marginRight: '0.28em' }}>{w}</span>
              ))}
            </h3>
            <div style={{ marginTop: '32px', width: '40px', height: '1px', background: C.gold }} />
          </div>
        </div>
      </section>

      {/* ─── Stats ─── */}
      <section style={{ padding: 'clamp(90px, 11vw, 140px) clamp(24px, 5vw, 80px)', background: C.ink2 }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}><Eyebrow>By The Numbers</Eyebrow></div>
          <div className="stats-grid">
            {[{ value: 500, suffix: '+', label: 'Projects Delivered' }, { value: 12, suffix: '', label: 'Countries Reached' }, { value: 98, suffix: '%', label: 'Client Retention' }, { value: 50, suffix: 'M+', label: 'Users Served' }].map((stat, i) => (
              <TiltCard key={i}>
                <div className="reveal-card" style={{ textAlign: 'center', padding: 'clamp(36px, 4vw, 52px) 20px', border: `1px solid ${C.slateLine}`, borderRadius: '2px' }}>
                  <div style={{ fontFamily: F.display, fontSize: 'clamp(36px, 4.6vw, 56px)', fontWeight: 400, color: C.gold, marginBottom: '12px' }}>
                    <CounterAnimation end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div style={{ fontFamily: F.mono, fontSize: '10px', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.muted }}>{stat.label}</div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section id="contact" style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: C.ink, position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div className="cta-aperture" style={{ display: 'inline-block', marginBottom: '32px' }}><Aperture size={40} /></div>
          <MaskHeading as="h2" text="Let's build something that lasts." style={{ fontFamily: F.display, fontWeight: 300, fontSize: 'clamp(32px, 5vw, 60px)', lineHeight: 1.08, letterSpacing: '-0.02em', color: C.paper, marginBottom: '24px' }} />
          <p className="reveal-copy" style={{ fontFamily: F.body, fontSize: '16px', fontWeight: 300, lineHeight: 1.7, color: C.muted, maxWidth: '460px', margin: '0 auto 44px' }}>
            Tell us what you're trying to build. We'll tell you honestly whether we're the right studio for it.
          </p>
          <MagneticButton>
            <a href="mailto:hello@tweentech.com" data-cursor-hover style={{ padding: '18px 56px', background: C.gold, borderRadius: '2px', fontFamily: F.mono, fontSize: '13px', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.ink, display: 'inline-block' }}>
              Start a Project
            </a>
          </MagneticButton>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer style={{ padding: '72px clamp(24px, 5vw, 80px) 40px', borderTop: `1px solid ${C.slateLine}`, background: C.ink2 }}>
        <div className="footer-grid reveal-group" style={{ maxWidth: '1400px', margin: '0 auto', marginBottom: '64px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontFamily: F.display, fontSize: '20px', fontWeight: 500, color: C.paper, marginBottom: '18px' }}>
              <Aperture size={18} /> Tween<span style={{ color: C.gold, fontStyle: 'italic' }}>Tech</span>
            </div>
            <p style={{ fontFamily: F.body, fontSize: '13px', fontWeight: 300, lineHeight: 1.7, color: C.muted, maxWidth: '300px' }}>
              A Ghanaian technology studio in data science, software development, and training.
            </p>
            <div style={{ marginTop: '28px', display: 'flex', gap: '14px' }}>
              {['Twitter', 'LinkedIn', 'GitHub'].map((s) => (
                <MagneticButton key={s}>
                  <a href="#" style={{ width: '34px', height: '34px', borderRadius: '50%', border: `1px solid ${C.slateLine}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontFamily: F.mono, fontSize: '10px', color: C.muted }}>{s[0]}</span>
                  </a>
                </MagneticButton>
              ))}
            </div>
          </div>
          {[{ title: 'Company', links: ['About', 'Careers', 'Press'] }, { title: 'Services', links: ['Data Science', 'Software', 'Training'] }, { title: 'Connect', links: ['Twitter', 'LinkedIn', 'Contact'] }].map((col) => (
            <div key={col.title}>
              <h4 style={{ fontFamily: F.mono, fontSize: '10px', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.paper, marginBottom: '20px' }}>{col.title}</h4>
              {col.links.map((l) => (
                <a key={l} href="#" style={{ display: 'block', fontFamily: F.body, fontSize: '13px', fontWeight: 300, color: C.muted, marginBottom: '12px' }}>{l}</a>
              ))}
            </div>
          ))}
        </div>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'space-between', alignItems: 'center', paddingTop: '24px', borderTop: `1px solid ${C.slateLine}` }}>
          <span style={{ fontFamily: F.mono, fontSize: '10px', fontWeight: 300, color: C.mutedDim }}>© 2026 TweenTech, Accra. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy', 'Terms'].map((l) => (
              <a key={l} href="#" style={{ fontFamily: F.mono, fontSize: '10px', fontWeight: 300, color: C.mutedDim }}>{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
