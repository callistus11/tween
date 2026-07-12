'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import MagneticButton from '../components/MagneticButton';
import TiltCard from '../components/TiltCard';
import CounterAnimation from '../components/CounterAnimation';
import GradientText from '../components/GradientText';

const Hero3D = dynamic(() => import('../components/Hero3D'), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  { number: '01', title: 'Digital Heritage', desc: 'Preserving cultural legacy through immersive digital experiences. We blend tradition with technology to create lasting impact.', tag: 'Preservation' },
  { number: '02', title: 'Smart Commerce', desc: 'Intelligent platforms that connect communities to global markets. Data-driven solutions for the modern economy.', tag: 'Commerce' },
  { number: '03', title: 'Future Learning', desc: 'Training and mentorship programs powered by technology. Personalized pathways that unlock human potential at scale.', tag: 'Education' },
  { number: '04', title: 'Cloud Infrastructure', desc: 'Enterprise-grade software development and cloud infrastructure. Scalable, secure, and globally distributed.', tag: 'Infrastructure' },
];

const CATEGORIES = [
  { num: '01', name: 'Immersive Experiences', count: 174 },
  { num: '02', name: 'AI Platforms', count: 361 },
  { num: '03', name: 'Digital Commerce', count: 368 },
];

const AI_CARDS = [
  { tag: 'Generation', title: 'AI Asset Creation', desc: 'Instantly generate highly detailed 3D models, intricate environments, and immersive worlds from simple prompts.', prompt: '> Prompt: Cyberpunk alleyway, neon signs', meta: 'WorldGen v2.1' },
  { tag: 'Animation', title: 'Character Design & Motion', desc: 'Bring digital humans to life with AI-assisted rigging, fluid animations, and procedural motion capture.', prompt: '> Animation sequence baked.', meta: 'Motion Sync Override' },
  { tag: 'Acceleration', title: 'Rapid Prototyping', desc: 'Move from concept to playable prototype in days. Optimized real-time rendering workflows with AI integration.', prompt: '> Concept & Greybox', meta: 'Pipeline Active' },
];

const PRINCIPLES = [
  { num: '01', title: 'Best-of-Breed Solutions', desc: 'Delivering the finest technological and scientific solutions for the advantage of mankind.' },
  { num: '02', title: 'Human-Tech Synergy', desc: 'Creating synergy between man and technology, driven by the desire to make the world better.' },
  { num: '03', title: 'Innovation & Empowerment', desc: 'Building a thriving ecosystem for technology that empowers businesses and consumers to create new value.' },
];

const FEATURES = [
  { num: '01', title: 'Data Science', desc: 'Advanced analytics and data-driven insights powering smarter business decisions.' },
  { num: '02', title: 'Software Development', desc: 'Custom software solutions built for scalability, performance, and reliability.' },
  { num: '03', title: 'Training & Mentorship', desc: 'Empowering the next generation of tech talent through hands-on programs.' },
];

// Helper — wraps each word in an overflow-hidden span so GSAP can reveal
// line-by-line with a clip-path mask instead of a flat opacity fade.
function splitWords(text, className) {
  return text.split(' ').map((w, i) => (
    <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', marginRight: '0.28em' }}>
      <span className={className} style={{ display: 'inline-block' }}>{w}</span>
    </span>
  ));
}

// Signature motif — a thin circuit-trace divider that draws itself as the
// user scrolls past it, with a glowing node travelling the path. This is
// the connective tissue between sections: kente-line geometry rendered as
// a circuit trace, tying the brand's Ghanaian identity to its tech identity.
function CircuitDivider({ flip }) {
  const pathRef = useRef(null);
  const nodeRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = pathRef.current;
      if (!path) return;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: wrapRef.current, start: 'top 85%', end: 'top 25%', scrub: 0.6 },
      });
      tl.to(path, { strokeDashoffset: 0, ease: 'none' }, 0);
      if (nodeRef.current) {
        // Node glows in once the trace reaches its junction point.
        tl.fromTo(nodeRef.current, { opacity: 0, scale: 0.3 }, { opacity: 0.9, scale: 1, ease: 'power2.out' }, 0.35);
      }
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} style={{ width: '100%', padding: '0 clamp(24px, 5vw, 80px)', background: 'inherit' }}>
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '40px', display: 'block', transform: flip ? 'scaleX(-1)' : 'none' }}
      >
        <path
          ref={pathRef}
          d="M0,20 L440,20 L470,4 L500,20 L1200,20"
          fill="none"
          stroke="#3e9dff"
          strokeWidth="1"
          opacity="0.35"
        />
        <circle ref={nodeRef} cx="470" cy="4" r="3" fill="#3e9dff" opacity="0.9" />
      </svg>
    </div>
  );
}

export default function Home() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const sceneRef = useRef(null);
  const curtainLRef = useRef(null);
  const curtainRRef = useRef(null);
  const portalRef = useRef(null);
  const heroRef = useRef(null);
  const worldRef = useRef(null);
  const ctaRef = useRef(null);
  const morphServicesRef = useRef(null);
  const morphCategoriesRef = useRef(null);
  const scrollCueRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });

  // Refs for the sliding "active row" indicators (Principles + Features)
  const principlesWrapRef = useRef(null);
  const principlesIndicatorRef = useRef(null);
  const featuresWrapRef = useRef(null);
  const featuresIndicatorRef = useRef(null);

  const handleMouse = useCallback((e) => {
    mouse.current = { x: e.clientX, y: e.clientY };
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, [handleMouse]);

  // Parallax mouse on hero elements — direct style writes, no GSAP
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

  // Lenis smooth scroll — buttery inertia
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    return () => { lenis.destroy(); };
  }, []);

  // ────────────────────────────────────────────────────────────────
  // Main cinematic scroll animation — HERO / LANDING SCENE
  // Untouched. Drives the sticky 800vh scene above the fold.
  // ────────────────────────────────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {

      // ─── SINGLE SCROLL TIMELINE (one read, zero lag) ───
      const S = gsap.timeline({
        scrollTrigger: { trigger: sceneRef.current, start: 'top top', end: '100% top', scrub: 0.3 },
      });

      // Nav fades in (0 → 0.06)
      S.fromTo('nav', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' }, 0);

      // Curtains open (0 → 0.20) — slower, more cinematic
      S.to(curtainLRef.current, { x: '-105%', duration: 0.20, ease: 'power2.inOut' }, 0);
      S.to(curtainRRef.current, { x: '105%', duration: 0.20, ease: 'power2.inOut' }, 0);
      S.to(portalRef.current, { scale: 6, opacity: 0, duration: 0.20, ease: 'power1.in' }, 0);
      S.to(worldRef.current, { scale: 1.25, y: '-6%', duration: 0.94, ease: 'none' }, 0);
      S.to(scrollCueRef.current, { opacity: 0, y: 24, duration: 0.08, ease: 'power1.in' }, 0);

      // Hero text entrance — scroll-triggered, fades in as you start scrolling (0 → 0.14)
      S.fromTo('.hero-label',
        { clipPath: 'inset(0 0 100% 0)', opacity: 0 },
        { clipPath: 'inset(0 0 0% 0)', opacity: 1, duration: 0.08, ease: 'power3.out' }, 0.02);
      S.fromTo('.hero-title-line',
        { clipPath: 'inset(0 0 100% 0)', opacity: 0 },
        { clipPath: 'inset(0 0 0% 0)', opacity: 1, stagger: 0.02, duration: 0.10, ease: 'power3.out' }, 0.03);
      S.fromTo('.hero-desc-line',
        { clipPath: 'inset(0 0 100% 0)', opacity: 0 },
        { clipPath: 'inset(0 0 0% 0)', opacity: 1, stagger: 0.015, duration: 0.08, ease: 'power2.out' }, 0.06);
      S.fromTo('.hero-stats-card',
        { opacity: 0, scale: 0.7, y: 16 },
        { opacity: 1, scale: 1, y: 0, duration: 0.10, ease: 'elastic.out(1, 0.6)' }, 0.10);

      // Hero dissolve (0.22 → 0.38) — slower, more breathing room
      S.to(heroRef.current, { opacity: 0, y: -80, scale: 0.93, duration: 0.16, ease: 'power2.in' }, 0.22);

      // Services in (0.34 → 0.52) — slower entrance
      S.fromTo(morphServicesRef.current,
        { opacity: 0, y: 60, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: 'power2.out' }, 0.34);
      S.fromTo('.morph-service-card',
        { opacity: 0, y: 40, rotation: 2, scale: 0.88 },
        { opacity: 1, y: 0, rotation: 0, scale: 1, duration: 0.14, stagger: 0.04, ease: 'power3.out' }, 0.36);

      // Services out (0.56 → 0.66) — slower exit
      S.to(morphServicesRef.current, { opacity: 0, y: -60, scale: 0.96, duration: 0.10, ease: 'power2.in' }, 0.56);

      // Categories in (0.62 → 0.78) — slower entrance
      S.fromTo(morphCategoriesRef.current,
        { opacity: 0, x: -40, scale: 0.93 },
        { opacity: 1, x: 0, scale: 1, duration: 0.16, ease: 'power2.out' }, 0.62);
      S.fromTo('.morph-cat-item',
        { opacity: 0, x: -30, clipPath: 'inset(0 100% 0 0)' },
        { opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0)', duration: 0.10, stagger: 0.04, ease: 'power3.out' }, 0.64);

      // Categories out (0.80 → 0.88) — slower exit
      S.to(morphCategoriesRef.current, { opacity: 0, y: -50, duration: 0.08, ease: 'power2.in' }, 0.80);

      // CTA (0.86 → 0.96) — slower entrance
      S.fromTo(ctaRef.current,
        { opacity: 0, scale: 0.88 },
        { opacity: 1, scale: 1, duration: 0.10, ease: 'power2.out' }, 0.86);

      // Sphere drifts with phases — slower, more fluid
      S.to(worldRef.current, { x: '-2%', duration: 0.34, ease: 'power1.inOut' }, 0.22);
      S.to(worldRef.current, { x: '2%', duration: 0.26, ease: 'power1.inOut' }, 0.56);
      S.to(worldRef.current, { x: '0%', duration: 0.16, ease: 'power1.inOut' }, 0.82);

      // Glow flashes — slower
      const G = document.querySelector('.morph-glow');
      if (G) {
        S.fromTo(G, { opacity: 0 }, { opacity: 0.6, duration: 0.10, ease: 'power1.in' }, 0.34);
        S.to(G, { opacity: 0, duration: 0.10, ease: 'power1.out' }, 0.46);
        S.fromTo(G, { opacity: 0 }, { opacity: 0.4, duration: 0.10, ease: 'power1.in' }, 0.62);
        S.to(G, { opacity: 0, duration: 0.10, ease: 'power1.out' }, 0.74);
      }

      // Marquee
      gsap.fromTo('.marquee-track', { x: 0 }, {
        x: '-50%', ease: 'none', duration: 20, repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

  // ────────────────────────────────────────────────────────────────
  // BELOW-FOLD ANIMATION SYSTEM
  // Everything from here down drives the redesigned sections only.
  // ────────────────────────────────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {

      // Ambient glow orbs — slow independent drift, gives the dark
      // sections a living, atmospheric quality rather than flat black.
      gsap.utils.toArray('.glow-bg').forEach((el, i) => {
        gsap.to(el, {
          x: i % 2 === 0 ? 40 : -40,
          y: 30,
          duration: 8 + i,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // Eyebrow labels — the small "// Who We Are" style tags draw
      // their leading rule from 0 width and fade the text in after.
      gsap.utils.toArray('.eyebrow').forEach((el) => {
        const rule = el.querySelector('.eyebrow-rule');
        gsap.fromTo(rule, { scaleX: 0 }, {
          scaleX: 1, duration: 0.6, ease: 'power3.out', transformOrigin: 'left center',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
        gsap.fromTo(el, { opacity: 0 }, {
          opacity: 1, duration: 0.5, delay: 0.15, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });

      // Word-mask headings — each word rises out of its own overflow
      // clip, staggered, with a slight 3D tilt for depth.
      gsap.utils.toArray('.mask-heading').forEach((heading) => {
        const words = heading.querySelectorAll('.mask-word');
        gsap.fromTo(words,
          { yPercent: 130, rotateZ: 4, opacity: 0 },
          {
            yPercent: 0, rotateZ: 0, opacity: 1, duration: 0.9, stagger: 0.04, ease: 'power4.out',
            scrollTrigger: { trigger: heading, start: 'top 85%' },
          }
        );
      });

      // Body copy — soft blur-to-focus rise, reads as premium rather
      // than a plain fade.
      gsap.utils.toArray('.reveal-copy').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 24, filter: 'blur(6px)' },
          {
            opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          }
        );
      });

      // Generic staggered groups (stat blocks, footer columns, etc.)
      gsap.utils.toArray('.reveal-group').forEach((group) => {
        const children = group.children;
        gsap.fromTo(children,
          { opacity: 0, y: 34, filter: 'blur(4px)' },
          {
            opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, stagger: 0.09, ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 85%' },
          }
        );
      });

      // Row lists (principles / features) — clip-mask sweep from the left
      gsap.utils.toArray('.reveal-row').forEach((row, i) => {
        gsap.fromTo(row,
          { opacity: 0, x: -36, clipPath: 'inset(0 0 0 100%)' },
          {
            opacity: 1, x: 0, clipPath: 'inset(0 0 0 0%)', duration: 0.7, ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 90%' },
          }
        );
      });

      // Cards with a lift + scale-in, slight alternating rotation for
      // a hand-placed rather than grid-stamped feel.
      gsap.utils.toArray('.reveal-card').forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 46, scale: 0.94, rotate: i % 2 === 0 ? -0.6 : 0.6 },
          {
            opacity: 1, y: 0, scale: 1, rotate: 0, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 88%' },
          }
        );
      });

      // Stat bars — width sweep, same signature as the hero's data bars
      gsap.utils.toArray('.stat-bar').forEach((bar) => {
        gsap.fromTo(bar, { scaleX: 0 }, {
          scaleX: 1, duration: 1, ease: 'power3.out', transformOrigin: 'left',
          scrollTrigger: { trigger: bar, start: 'top 90%' },
        });
      });

      // Quote — word by word reveal for the vision statement, a slower
      // more deliberate cadence befitting a mission line.
      const quote = document.querySelector('.quote-mask');
      if (quote) {
        gsap.fromTo(quote.querySelectorAll('.mask-word'),
          { opacity: 0.12, filter: 'blur(3px)' },
          {
            opacity: 1, filter: 'blur(0px)', duration: 0.6, stagger: 0.035, ease: 'power2.out',
            scrollTrigger: { trigger: quote, start: 'top 80%', end: 'top 30%', scrub: 0.4 },
          }
        );
      }

      // CTA — conic gradient ring rotates continuously behind the panel
      gsap.to('.cta-ring', { rotate: 360, duration: 24, repeat: -1, ease: 'none' });

      // Sliding active-row indicators
      const setupIndicator = (wrapRef, indicatorRef, rowSelector) => {
        const wrap = wrapRef.current;
        const indicator = indicatorRef.current;
        if (!wrap || !indicator) return;
        const rows = wrap.querySelectorAll(rowSelector);
        rows.forEach((row) => {
          row.addEventListener('mouseenter', () => {
            const wrapBox = wrap.getBoundingClientRect();
            const rowBox = row.getBoundingClientRect();
            gsap.to(indicator, {
              y: rowBox.top - wrapBox.top,
              height: rowBox.height,
              opacity: 1,
              duration: 0.5,
              ease: 'power3.out',
            });
          });
        });
        wrap.addEventListener('mouseleave', () => {
          gsap.to(indicator, { opacity: 0, duration: 0.4, ease: 'power2.out' });
        });
      };
      setupIndicator(principlesWrapRef, principlesIndicatorRef, '.principle-row');
      setupIndicator(featuresWrapRef, featuresIndicatorRef, '.feature-row');

    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Navigation */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999,
        padding: '0 clamp(24px, 5vw, 80px)', height: '72px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: navScrolled ? 'rgba(10, 14, 26, 0.85)' : 'transparent',
        backdropFilter: navScrolled ? 'blur(20px) saturate(1.4)' : 'none',
        borderBottom: navScrolled ? '1px solid rgba(62, 157, 255, 0.06)' : '1px solid transparent',
        transition: 'background 0.4s, backdrop-filter 0.4s, border-bottom 0.4s',
      }}>
        <a href="#" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '18px', fontWeight: 600, letterSpacing: '-0.02em', color: '#f0f4f8' }}>
          <span style={{ color: '#3e9dff' }}>Tween</span>Tech
        </a>
        <div className="nav-links">
          {['About', 'Services', 'Work', 'Contact'].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} data-cursor-hover style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '13px', fontWeight: 400, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#94a3b8', transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.target.style.color = '#3e9dff'}
              onMouseLeave={(e) => e.target.style.color = '#94a3b8'}
            >{l}</a>
          ))}
          <MagneticButton>
            <a href="#contact" data-cursor-hover style={{ padding: '10px 28px', background: 'linear-gradient(135deg, #003cb0, #3e9dff)', borderRadius: '6px', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '13px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#fff', display: 'inline-block', transition: 'box-shadow 0.3s' }}
              onMouseEnter={(e) => e.target.style.boxShadow = '0 4px 24px rgba(62, 157, 255, 0.3)'}
              onMouseLeave={(e) => e.target.style.boxShadow = 'none'}
            >Get Started</a>
          </MagneticButton>
        </div>
        <button className="hamburger" onClick={() => setMobileNav(!mobileNav)} style={{ flexDirection: 'column', gap: '5px', padding: '8px' }}>
          <span style={{ display: 'block', width: '24px', height: '1.5px', background: '#f0f4f8', transition: 'transform 0.3s', transform: mobileNav ? 'rotate(45deg) translateY(4.5px)' : 'none' }} />
          <span style={{ display: 'block', width: '24px', height: '1.5px', background: '#f0f4f8', transition: 'opacity 0.3s', opacity: mobileNav ? 0 : 1 }} />
          <span style={{ display: 'block', width: '24px', height: '1.5px', background: '#f0f4f8', transition: 'transform 0.3s', transform: mobileNav ? 'rotate(-45deg) translateY(-4.5px)' : 'none' }} />
        </button>
      </nav>

      {/* Mobile Nav Overlay */}
      {mobileNav && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9998, background: 'rgba(10, 14, 26, 0.97)', backdropFilter: 'blur(20px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '32px' }}>
          {['About', 'Services', 'Work', 'Contact'].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMobileNav(false)} style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '28px', fontWeight: 200, letterSpacing: '-0.02em', color: '#f0f4f8', transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.target.style.color = '#3e9dff'}
              onMouseLeave={(e) => e.target.style.color = '#f0f4f8'}
            >{l}</a>
          ))}
        </div>
      )}

      {/* Cinematic Sticky Scene - 800vh — HERO / LANDING, untouched */}
      <div ref={sceneRef} style={{ height: '800vh', position: 'relative' }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100%', overflow: 'hidden' }}>

          {/* World background layer */}
          <div ref={worldRef} style={{ position: 'absolute', inset: '-10%', zIndex: 0, willChange: 'transform' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #0a0e1a 0%, #001a4d 40%, #0a0e1a 100%)' }} />
            <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
              <Hero3D />
            </div>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 0%, rgba(10,14,26,0.4) 50%, rgba(10,14,26,0.8) 100%)', zIndex: 2 }} />
          </div>

          {/* Portal frame */}
          <div ref={portalRef} style={{ position: 'absolute', inset: '-10%', zIndex: 10, transformOrigin: '50% 45%', willChange: 'transform' }}>
            <svg width="100%" height="100%" viewBox="0 0 1000 1000" fill="none" style={{ opacity: 0.15 }}>
              <circle cx="500" cy="500" r="400" stroke="#3e9dff" strokeWidth="0.5" />
              <circle cx="500" cy="500" r="350" stroke="#003cb0" strokeWidth="0.3" strokeDasharray="8 4" />
              <circle cx="500" cy="500" r="300" stroke="#3e9dff" strokeWidth="0.2" />
              <line x1="500" y1="100" x2="500" y2="900" stroke="#3e9dff" strokeWidth="0.2" opacity="0.3" />
              <line x1="100" y1="500" x2="900" y2="500" stroke="#3e9dff" strokeWidth="0.2" opacity="0.3" />
            </svg>
          </div>

          {/* Curtain Left */}
          <div ref={curtainLRef} style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '50%', zIndex: 20, willChange: 'transform', background: 'linear-gradient(135deg, #0a0e1a 0%, #001a4d 100%)' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(62,157,255,0.03) 80px, rgba(62,157,255,0.03) 81px)' }} />
            <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '1px', background: 'rgba(62,157,255,0.1)' }} />
          </div>

          {/* Curtain Right */}
          <div ref={curtainRRef} style={{ position: 'absolute', top: 0, right: 0, height: '100%', width: '50%', zIndex: 20, willChange: 'transform', background: 'linear-gradient(225deg, #0a0e1a 0%, #001a4d 100%)' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(62,157,255,0.03) 80px, rgba(62,157,255,0.03) 81px)' }} />
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '1px', background: 'rgba(62,157,255,0.1)' }} />
          </div>

          {/* Transition glow overlay */}
          <div className="morph-glow" style={{ position: 'absolute', inset: 0, zIndex: 25, pointerEvents: 'none', opacity: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(62,157,255,0.08) 0%, transparent 60%)' }} />

          {/* Hero Content */}
          <div ref={heroRef} className="hero-grid" style={{ position: 'absolute', inset: 0, zIndex: 30, padding: 'clamp(100px, 12vh, 160px) clamp(24px, 5vw, 80px) clamp(40px, 6vh, 80px)', pointerEvents: 'none' }}>
            {/* Left Column */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="hero-label" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '12px', fontWeight: 500, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#3e9dff', marginBottom: '24px', opacity: 0, overflow: 'hidden' }}>
                  <span style={{ display: 'block' }}>// Technology & Innovation Studio</span>
                </div>
                <div style={{ overflow: 'hidden', marginBottom: '8px' }}>
                  <h1 className="hero-title-line" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(60px, 9vw, 140px)', fontWeight: 200, lineHeight: 0.86, letterSpacing: '-0.04em', textTransform: 'uppercase', color: '#f0f4f8' }}>
                    Tweentech
                  </h1>
                </div>
                <div style={{ overflow: 'hidden' }}>
                  <h1 className="hero-title-line" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(60px, 9vw, 140px)', fontWeight: 200, lineHeight: 0.86, letterSpacing: '-0.04em', textTransform: 'uppercase', color: '#f0f4f8' }}>
                    Ghana
                  </h1>
                </div>
              </div>
              <div style={{ marginTop: 'auto', paddingBottom: '40px' }}>
                <div className="hero-desc-line" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '12px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#64748b', marginBottom: '16px', opacity: 0 }}>
                  // DATA SCIENCE & SOFTWARE
                </div>
                <p className="hero-desc-line" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '15px', fontWeight: 300, lineHeight: 1.7, color: '#94a3b8', maxWidth: '320px', opacity: 0 }}>
                  Enthused by data science, software development, training, mentorship and consumer services — creating value for businesses and consumers.
                </p>
              </div>
            </div>

            {/* Right Column */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-end', textAlign: 'right' }}>
              <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
                <div className="hero-desc-line" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '12px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#64748b', opacity: 0 }}>
                  // TRAINING &<br />MENTORSHIP.
                </div>
              </div>
              <div style={{ marginTop: 'auto', paddingBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <div style={{ overflow: 'hidden', marginBottom: '8px' }}>
                  <h1 className="hero-title-line" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(48px, 7vw, 110px)', fontWeight: 200, lineHeight: 0.86, letterSpacing: '-0.04em', textTransform: 'uppercase', color: '#f0f4f8' }}>
                    Innovation
                  </h1>
                </div>
                <div style={{ overflow: 'hidden' }}>
                  <h1 className="hero-title-line" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(48px, 7vw, 110px)', fontWeight: 200, lineHeight: 0.86, letterSpacing: '-0.04em', textTransform: 'uppercase', color: '#f0f4f8' }}>
                    Studio
                  </h1>
                </div>

                {/* Stats card */}
                <div className="hero-stats-card" data-mouse-parallax="0.5" style={{ marginTop: '48px', display: 'flex', alignItems: 'center', gap: '20px', padding: '16px 28px', borderRadius: '60px', background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', opacity: 0, pointerEvents: 'auto' }}>
                  <div style={{ display: 'flex', gap: '-12px' }}>
                    {['#3e9dff', '#003cb0', '#1a2236'].map((c, i) => (
                      <div key={i} style={{ width: '40px', height: '40px', borderRadius: '50%', background: c, border: '2px solid rgba(10,14,26,0.8)', marginLeft: i > 0 ? '-12px' : 0 }} />
                    ))}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '24px', fontWeight: 200, color: '#f0f4f8' }}>500+</div>
                    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '10px', fontWeight: 400, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#64748b' }}>Projects Delivered</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Services morph layer */}
          <div ref={morphServicesRef} style={{ position: 'absolute', inset: 0, zIndex: 30, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'clamp(80px, 10vh, 140px) clamp(24px, 5vw, 80px) clamp(40px, 6vh, 80px)', pointerEvents: 'none', opacity: 0 }}>
            <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '12px', fontWeight: 500, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#3e9dff', marginBottom: '16px' }}>What We Do</p>
            <h2 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 0.95, letterSpacing: '-0.03em', color: '#f0f4f8', marginBottom: 'clamp(32px, 4vw, 60px)' }}>
              Our Mission
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', maxWidth: '1200px' }}>
              {SERVICES.map((s) => (
                <div key={s.number} className="morph-service-card" style={{ padding: '24px', borderRadius: '8px', background: 'rgba(13,19,33,0.6)', border: '1px solid rgba(62,157,255,0.08)', backdropFilter: 'blur(12px)', pointerEvents: 'auto' }}>
                  <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '10px', fontWeight: 400, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#3e9dff', border: '1px solid rgba(62,157,255,0.15)', padding: '4px 10px', borderRadius: '3px', display: 'inline-block', marginBottom: '12px' }}>{s.tag}</div>
                  <h3 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '16px', fontWeight: 500, color: '#f0f4f8', marginBottom: '8px' }}>{s.title}</h3>
                  <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '12px', fontWeight: 300, lineHeight: 1.6, color: '#94a3b8' }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Categories morph layer */}
          <div ref={morphCategoriesRef} style={{ position: 'absolute', inset: 0, zIndex: 30, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'clamp(80px, 10vh, 140px) clamp(24px, 5vw, 80px) clamp(40px, 6vh, 80px)', pointerEvents: 'none', opacity: 0 }}>
            <h2 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 0.95, letterSpacing: '-0.03em', color: '#f0f4f8', marginBottom: '12px' }}>
              Immersive<br /><span style={{ color: '#64748b' }}>realities</span>
            </h2>
            <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: '#64748b', maxWidth: '400px', marginBottom: 'clamp(32px, 4vw, 60px)' }}>
              Our goal is to create a synergy between man and technology, where actions and inventions are driven by the desire to make the world a better place.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0', maxWidth: '800px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', borderBottom: '1px solid rgba(62,157,255,0.08)' }}>
                <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#64748b' }}>[ CATEGORIES ]</span>
              </div>
              {CATEGORIES.map((cat, i) => (
                <div key={i} className="morph-cat-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '24px 0', borderBottom: '1px solid rgba(62,157,255,0.04)' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '24px' }}>
                    <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '13px', fontWeight: 300, color: '#64748b' }}>[{cat.num}]</span>
                    <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(24px, 3vw, 40px)', fontWeight: 200, letterSpacing: '-0.02em', color: '#f0f4f8' }}>{cat.name}</span>
                  </div>
                  <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, color: '#64748b' }}>({cat.count})</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA overlay */}
          <div ref={ctaRef} style={{ position: 'absolute', inset: 0, zIndex: 46, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', opacity: 0 }}>
            <div style={{ textAlign: 'center', padding: '0 24px' }}>
              <h2 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(40px, 7vw, 80px)', fontWeight: 200, letterSpacing: '-0.02em', lineHeight: 1.05, color: '#f0f4f8', textShadow: '0 2px 40px rgba(0,0,0,0.5)' }}>
                Man &<br />Technology
              </h2>
              <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '15px', fontWeight: 300, lineHeight: 1.7, color: '#94a3b8', maxWidth: '400px', margin: '20px auto 0' }}>
                Creating synergy between humanity and innovation to improve quality of life every day.
              </p>
            </div>
          </div>

          {/* Scroll cue */}
          <div ref={scrollCueRef} style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>Descend</span>
            <div style={{ width: '34px', height: '34px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'bobUp 1.8s ease-in-out infinite' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          BELOW FOLD — redesigned, advanced-motion sections
          ═══════════════════════════════════════════════ */}

      {/* Marquee Ticker — edge-faded, pauses on hover, circuit node bullets */}
      <div
        className="marquee-section"
        style={{ width: '100%', background: '#0a0e1a', borderTop: '1px solid rgba(62,157,255,0.06)', borderBottom: '1px solid rgba(62,157,255,0.06)', overflow: 'hidden', padding: '22px 0', position: 'relative' }}
        onMouseEnter={(e) => { const t = e.currentTarget.querySelector('.marquee-track'); if (t) t.style.animationPlayState = 'paused'; }}
        onMouseLeave={(e) => { const t = e.currentTarget.querySelector('.marquee-track'); if (t) t.style.animationPlayState = 'running'; }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #0a0e1a 0%, transparent 8%, transparent 92%, #0a0e1a 100%)', zIndex: 2, pointerEvents: 'none' }} />
        <div className="marquee-track" style={{ display: 'inline-flex', whiteSpace: 'nowrap', width: 'max-content', gap: '64px' }}>
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{ display: 'flex', gap: '64px', alignItems: 'center' }}>
              {['◆ Digital Heritage', '◇ Smart Commerce', '○ Future Learning', '□ Cloud Infrastructure', '◆ Data Science', '◇ Software Dev', '○ Training & Mentorship', '□ Cloud Solutions'].map((t, j) => (
                <span key={j} style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '12px', fontWeight: 400, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64748b', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#3e9dff', opacity: 0.4 }} />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <CircuitDivider />

      {/* ─── About ─── */}
      <section id="about" style={{ padding: 'clamp(120px, 16vw, 200px) clamp(24px, 5vw, 80px)', background: '#0a0e1a', position: 'relative', overflow: 'hidden' }}>
        <div className="glow-bg" style={{ position: 'absolute', top: '-200px', right: '-200px', width: '520px', height: '520px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,60,176,0.10) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div className="eyebrow" style={{ marginBottom: '16px', opacity: 0, display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span className="eyebrow-rule" style={{ width: '32px', height: '1px', background: '#3e9dff', display: 'inline-block' }} />
            <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff' }}>Who We Are</span>
          </div>
          <div className="about-grid">
            <div className="about-left">
              <h2 className="mask-heading" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(42px, 6vw, 80px)', fontWeight: 200, lineHeight: 0.98, letterSpacing: '-0.03em', color: '#f0f4f8', marginBottom: '48px' }}>
                {splitWords('Engineering new dimensions of innovation.', 'mask-word')}
              </h2>
              <div className="reveal-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', borderTop: '1px solid rgba(62,157,255,0.08)', paddingTop: '40px' }}>
                {[
                  { val: '10+', label: 'Years Active' },
                  { val: '500+', label: 'Projects Delivered' },
                  { val: '42', label: 'Global Awards' },
                  { val: '99%', label: 'Client Retention' },
                ].map((s, i) => (
                  <div key={i}>
                    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 4vw, 52px)', fontWeight: 200, color: '#f0f4f8', letterSpacing: '-0.02em', lineHeight: 1 }}>{s.val}</div>
                    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#64748b', marginTop: '8px' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="about-right reveal-copy">
              <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(18px, 2vw, 24px)', fontWeight: 300, lineHeight: 1.6, color: '#94a3b8' }}>
                TweenTech (formerly known as Tween Technologies) is a Ghanaian technology company enthused by data science, the development of software, training and mentorship, and consumer services.
              </p>
              <div style={{ width: '48px', height: '1px', background: 'linear-gradient(90deg, #3e9dff, transparent)', margin: '8px 0' }} />
              <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '15px', fontWeight: 300, lineHeight: 1.8, color: '#64748b' }}>
                Our mission is to create a thriving ecosystem for technology and innovation that empowers businesses and consumers to create new value. We believe in delivering the best-of-breed technological and scientific solutions that help maintain traditional methods while improving existing ones to the best advantage of mankind.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CircuitDivider flip />

      {/* ─── Principles ─── */}
      <section id="principles" style={{ padding: 'clamp(120px, 16vw, 200px) clamp(24px, 5vw, 80px)', background: '#0a0e1a', position: 'relative' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ marginBottom: '80px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: '24px', opacity: 0, display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="eyebrow-rule" style={{ width: '32px', height: '1px', background: '#3e9dff', display: 'inline-block' }} />
                <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff' }}>Core Principles</span>
              </div>
              <h2 className="mask-heading" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 0.98, letterSpacing: '-0.03em', color: '#f0f4f8' }}>
                {splitWords('What drives everything we do.', 'mask-word')}
              </h2>
            </div>
          </div>
          <div ref={principlesWrapRef} style={{ position: 'relative' }}>
            <div ref={principlesIndicatorRef} style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 0, opacity: 0, background: 'linear-gradient(90deg, rgba(62,157,255,0.06), transparent)', borderLeft: '2px solid #3e9dff', pointerEvents: 'none', zIndex: 0 }} />
            {PRINCIPLES.map((p, i) => (
              <div key={i} className="principle-row reveal-row" style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '40px 24px', borderBottom: '1px solid rgba(62,157,255,0.06)', cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
                  <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, color: '#3e9dff', width: '32px' }}>{p.num}</span>
                  <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 200, letterSpacing: '-0.01em', color: '#94a3b8', transition: 'color 0.4s' }}
                    onMouseEnter={(e) => e.target.style.color = '#f0f4f8'}
                    onMouseLeave={(e) => e.target.style.color = '#94a3b8'}
                  >{p.title}</span>
                </div>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3e9dff" strokeWidth="1.5" style={{ opacity: 0.3, transition: 'opacity 0.3s, transform 0.3s', flexShrink: 0 }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translate(4px, -4px)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.3'; e.currentTarget.style.transform = 'none'; }}
                >
                  <path d="M7 7h10v10M7 17l10-10" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AI Services ─── */}
      <section id="ai-services" style={{ padding: 'clamp(120px, 16vw, 200px) clamp(24px, 5vw, 80px)', background: '#050810', position: 'relative', overflow: 'hidden' }}>
        <div className="glow-bg" style={{ position: 'absolute', top: '-300px', left: '50%', transform: 'translateX(-50%)', width: '700px', height: '700px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,60,176,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="ai-grid" style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div className="ai-sidebar" style={{ position: 'sticky', top: '128px', alignSelf: 'start' }}>
            <div className="eyebrow" style={{ marginBottom: '32px', opacity: 0, display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className="eyebrow-rule" style={{ width: '32px', height: '1px', background: '#3e9dff', display: 'inline-block' }} />
              <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff' }}>AI Solutions</span>
            </div>
            <h2 className="mask-heading" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 200, lineHeight: 1.08, letterSpacing: '-0.02em', color: '#f0f4f8' }}>
              {splitWords('Next-Gen AI Solutions Powered By Spatial AI.', 'mask-word')}
            </h2>
            <p className="reveal-copy" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: '#64748b', marginTop: '24px', maxWidth: '320px' }}>
              Discover how our studio blends artificial intelligence with spatial computing to craft breathtaking digital experiences at unprecedented speeds.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {AI_CARDS.map((card, i) => (
              <TiltCard key={i}>
                <div className="ai-card reveal-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', border: '1px solid rgba(62,157,255,0.04)', background: 'rgba(13,19,33,0.4)', overflow: 'hidden', transition: 'border-color 0.5s, box-shadow 0.5s' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.12)'; e.currentTarget.style.boxShadow = '0 8px 60px rgba(0,60,176,0.08)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.04)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <div style={{ order: i % 2 === 0 ? 1 : 2, padding: 'clamp(32px, 4vw, 56px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px' }}>
                    <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '10px', fontWeight: 400, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#3e9dff', border: '1px solid rgba(62,157,255,0.12)', padding: '5px 14px', display: 'inline-block', width: 'fit-content', borderRadius: '2px' }}>{card.tag}</span>
                    <h3 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(22px, 2.5vw, 32px)', fontWeight: 200, letterSpacing: '-0.01em', color: '#f0f4f8' }}>{card.title}</h3>
                    <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: '#94a3b8' }}>{card.desc}</p>
                  </div>
                  <div style={{ order: i % 2 === 0 ? 2 : 1, background: '#080c15', padding: 'clamp(24px, 3vw, 48px)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(0,60,176,0.05) 0%, transparent 60%)' }} />
                    <div style={{ position: 'relative', width: '100%', maxWidth: '280px', background: '#0a0e1a', border: '1px solid rgba(62,157,255,0.06)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '13px', fontWeight: 300, color: '#94a3b8' }}>{card.prompt}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingTop: '14px', borderTop: '1px solid rgba(62,157,255,0.06)' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#3e9dff', animation: 'pulse 2s ease-in-out infinite' }} />
                        <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', color: '#64748b' }}>{card.meta}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <CircuitDivider />

      {/* ─── Features / Core Capabilities ─── */}
      <section id="features" style={{ padding: 'clamp(120px, 16vw, 200px) clamp(24px, 5vw, 80px)', background: '#0a0e1a', color: '#f0f4f8', position: 'relative', overflow: 'hidden' }}>
        <div className="glow-bg" style={{ position: 'absolute', bottom: '-300px', left: '-200px', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,60,176,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="features-grid" style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div className="feat-left">
            <div className="eyebrow" style={{ marginBottom: '32px', opacity: 0, display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className="eyebrow-rule" style={{ width: '32px', height: '1px', background: '#3e9dff', display: 'inline-block' }} />
              <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff' }}>Core Capabilities</span>
            </div>
            <h2 className="mask-heading" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 0.98, letterSpacing: '-0.03em', color: '#f0f4f8', marginBottom: '24px' }}>
              {splitWords('Our Core Capabilities.', 'mask-word')}
            </h2>
            <p className="reveal-copy" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: '#64748b', maxWidth: '400px' }}>
              Our core capabilities span data science, software development, and training — delivering best-of-breed solutions that help maintain traditional methods while improving existing ones.
            </p>
            <div className="reveal-group" style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
              {[
                { label: 'Data Science', value: 'Advanced', pct: 92 },
                { label: 'Client Satisfaction', value: '99.99%', pct: 99 },
              ].map((s, i) => (
                <div key={i}>
                  <div style={{ height: '1px', background: 'rgba(62,157,255,0.08)', position: 'relative', marginBottom: '14px' }}>
                    <div className="stat-bar" style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${s.pct}%`, background: i === 0 ? 'linear-gradient(90deg, #3e9dff, #003cb0)' : 'rgba(240,244,248,0.3)', transformOrigin: 'left' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#64748b' }}>{s.label}</span>
                    <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 500, color: '#f0f4f8' }}>{s.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div ref={featuresWrapRef} style={{ position: 'relative' }}>
            <div ref={featuresIndicatorRef} style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 0, opacity: 0, background: 'linear-gradient(90deg, rgba(62,157,255,0.05), transparent)', borderLeft: '2px solid #3e9dff', pointerEvents: 'none', zIndex: 0 }} />
            {FEATURES.map((f, i) => (
              <div key={i} className="feature-row reveal-row" style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '36px 24px', borderBottom: '1px solid rgba(62,157,255,0.04)', cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '36px' }}>
                  <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, color: '#3e9dff', width: '32px' }}>{f.num}</span>
                  <div>
                    <h3 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(22px, 2.5vw, 36px)', fontWeight: 200, letterSpacing: '-0.01em', color: '#f0f4f8', display: 'flex', alignItems: 'center', gap: '16px' }}>
                      {f.title}
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3e9dff" strokeWidth="1.5" style={{ opacity: 0, transform: 'translate(-8px, 8px)', transition: 'opacity 0.3s, transform 0.3s' }}>
                        <path d="M7 7h10v10M7 17l10-10" />
                      </svg>
                    </h3>
                  </div>
                </div>
                <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '13px', fontWeight: 300, color: '#64748b', maxWidth: '280px', textAlign: 'right' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Vision / Testimonial ─── */}
      <section id="testimonial" style={{ padding: 'clamp(120px, 16vw, 200px) clamp(24px, 5vw, 80px)', background: '#050810', position: 'relative', overflow: 'hidden' }}>
        <div className="glow-bg" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '800px', height: '800px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(62,157,255,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
        {/* Rotating circuit ring behind the quote mark — the signature motif, echoed */}
        <svg viewBox="0 0 400 400" style={{ position: 'absolute', top: '50%', left: '8%', width: '360px', height: '360px', transform: 'translateY(-50%)', opacity: 0.08, animation: 'rotate 40s linear infinite' }}>
          <circle cx="200" cy="200" r="180" fill="none" stroke="#3e9dff" strokeWidth="1" strokeDasharray="2 10" />
          <circle cx="200" cy="200" r="140" fill="none" stroke="#3e9dff" strokeWidth="1" />
        </svg>
        <div className="testimonial-grid" style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div className="reveal-copy">
            <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '64px', fontWeight: 200, color: '#f0f4f8', lineHeight: 1 }}>01<span style={{ fontSize: '24px', color: '#64748b' }}>/08</span></div>
            <div style={{ marginTop: '40px' }}>
              <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '15px', fontWeight: 400, color: '#f0f4f8' }}>[Stephens Edem]</div>
              <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#64748b', marginTop: '6px' }}>Designer, TweenTech</div>
            </div>
          </div>
          <div>
            <div className="eyebrow" style={{ marginBottom: '40px', opacity: 0, display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className="eyebrow-rule" style={{ width: '32px', height: '1px', background: '#3e9dff', display: 'inline-block' }} />
              <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff' }}>Vision</span>
            </div>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-40px', left: '-32px', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '72px', fontWeight: 200, color: 'rgba(62,157,255,0.2)', lineHeight: 1 }}>&ldquo;</div>
              <h3 className="quote-mask" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(26px, 3.5vw, 42px)', fontWeight: 200, lineHeight: 1.35, letterSpacing: '-0.01em', color: '#f0f4f8' }}>
                {'We envision a world where technology and innovation work hand in hand with humanity to improve our quality of life every day.'.split(' ').map((w, i) => (
                  <span key={i} className="mask-word" style={{ marginRight: '0.28em' }}>{w}</span>
                ))}
              </h3>
            </div>
            <div style={{ marginTop: '40px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '48px', height: '1px', background: 'linear-gradient(90deg, #3e9dff, transparent)' }} />
              <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '12px', fontWeight: 400, color: '#64748b', letterSpacing: '0.06em' }}>Our goal is to create a synergy between man and technology.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats ─── */}
      <section id="stats-section" style={{ padding: 'clamp(100px, 12vw, 160px) clamp(24px, 5vw, 80px)', background: '#0a0e1a', position: 'relative' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <span className="eyebrow" style={{ opacity: 0, fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
              <span className="eyebrow-rule" style={{ width: '32px', height: '1px', background: '#3e9dff', display: 'inline-block' }} />
              By The Numbers
              <span className="eyebrow-rule" style={{ width: '32px', height: '1px', background: '#3e9dff', display: 'inline-block' }} />
            </span>
          </div>
          <div className="stats-grid">
            {[
              { value: 500, suffix: '+', label: 'Projects Delivered' },
              { value: 12, suffix: '', label: 'Countries Worldwide' },
              { value: 98, suffix: '%', label: 'Client Retention' },
              { value: 50, suffix: 'M+', label: 'Users Served' },
            ].map((stat, i) => (
              <TiltCard key={i}>
                <div className="stat-card reveal-card" style={{ textAlign: 'center', padding: 'clamp(40px, 4vw, 56px) 24px', borderRadius: '4px', background: 'rgba(13,19,33,0.3)', border: '1px solid rgba(62,157,255,0.04)', transition: 'border-color 0.4s, box-shadow 0.4s' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.1)'; e.currentTarget.style.boxShadow = '0 4px 40px rgba(0,60,176,0.06)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.04)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 200, color: '#3e9dff', lineHeight: 1, marginBottom: '16px' }}>
                    <CounterAnimation end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#64748b' }}>{stat.label}</div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section id="contact" style={{ padding: 'clamp(120px, 16vw, 200px) clamp(24px, 5vw, 80px)', background: '#050810', position: 'relative', overflow: 'hidden' }}>
        <div className="glow-bg" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '1000px', height: '1000px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,60,176,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="cta-final" style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ position: 'relative', padding: '2px', borderRadius: '6px', overflow: 'hidden' }}>
            <div className="cta-ring" style={{ position: 'absolute', top: '50%', left: '50%', width: '160%', height: '160%', background: 'conic-gradient(from 0deg, transparent 0%, #3e9dff 8%, transparent 18%, transparent 100%)', transformOrigin: 'center', marginTop: '-80%', marginLeft: '-80%', opacity: 0.5 }} />
            <div style={{ position: 'relative', textAlign: 'center', padding: 'clamp(80px, 8vw, 120px)', borderRadius: '4px', background: '#050810' }}>
              <h2 className="mask-heading" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 1.1, letterSpacing: '-0.03em', color: '#f0f4f8', marginBottom: '24px' }}>
                {splitWords("Let's build tomorrow together", 'mask-word')}
              </h2>
              <p className="reveal-copy" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '16px', fontWeight: 300, lineHeight: 1.7, color: '#94a3b8', maxWidth: '480px', margin: '0 auto 48px' }}>
                We envision a world where technology and innovation work hand in hand with humanity. Let&apos;s create that synergy together.
              </p>
              <MagneticButton>
                <a href="mailto:hello@tweentech.com" data-cursor-hover style={{ padding: '20px 64px', background: 'linear-gradient(135deg, #003cb0, #3e9dff)', borderRadius: '4px', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#fff', display: 'inline-block', boxShadow: '0 8px 40px rgba(0,60,176,0.25)', transition: 'box-shadow 0.5s, transform 0.3s' }}
                  onMouseEnter={(e) => e.target.style.boxShadow = '0 12px 60px rgba(62,157,255,0.35)'}
                  onMouseLeave={(e) => e.target.style.boxShadow = '0 8px 40px rgba(0,60,176,0.25)'}
                >Start a Project</a>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer style={{ padding: '80px clamp(24px, 5vw, 80px) 48px', borderTop: '1px solid rgba(62,157,255,0.04)', background: '#0a0e1a', position: 'relative' }}>
        <div className="footer-grid reveal-group" style={{ maxWidth: '1400px', margin: '0 auto', marginBottom: '80px' }}>
          <div>
            <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '22px', fontWeight: 600, letterSpacing: '-0.02em', color: '#f0f4f8', marginBottom: '20px' }}>
              <span style={{ color: '#3e9dff' }}>Tween</span>Tech
            </div>
            <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: '#64748b', maxWidth: '320px' }}>
              Enthused by data science, software development, training, mentorship and consumer services.
            </p>
            <div style={{ marginTop: '32px', display: 'flex', gap: '16px' }}>
              {['Twitter', 'LinkedIn', 'GitHub'].map((s) => (
                <MagneticButton key={s}>
                  <a href="#" style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid rgba(62,157,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'border-color 0.3s, background 0.3s' }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.2)'; e.currentTarget.style.background = 'rgba(62,157,255,0.04)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.08)'; e.currentTarget.style.background = 'transparent'; }}
                  >
                    <span style={{ fontSize: '10px', fontWeight: 500, color: '#64748b', letterSpacing: '0.05em' }}>{s[0]}</span>
                  </a>
                </MagneticButton>
              ))}
            </div>
          </div>
          {[
            { title: 'Company', links: ['About', 'Careers', 'Press', 'Blog'] },
            { title: 'Services', links: ['Data Science', 'Software Dev', 'Training', 'Consulting'] },
            { title: 'Connect', links: ['Twitter', 'LinkedIn', 'GitHub', 'Contact'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#f0f4f8', marginBottom: '24px' }}>{col.title}</h4>
              {col.links.map((l) => (
                <a key={l} href="#" style={{ display: 'block', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '13px', fontWeight: 300, color: '#64748b', marginBottom: '14px', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#3e9dff'}
                  onMouseLeave={(e) => e.target.style.color = '#64748b'}
                >{l}</a>
              ))}
            </div>
          ))}
        </div>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '28px', borderTop: '1px solid rgba(62,157,255,0.04)' }}>
          <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 300, color: '#64748b' }}>© 2026 TweenTech. All rights reserved. Client: TweenTech | Project: Visual Identity & Rebranding | Designer: Stephens Edem</span>
          <div style={{ display: 'flex', gap: '28px' }}>
            {['Privacy', 'Terms', 'Cookies'].map((l) => (
              <a key={l} href="#" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 300, color: '#64748b', transition: 'color 0.3s' }}
                onMouseEnter={(e) => e.target.style.color = '#3e9dff'}
                onMouseLeave={(e) => e.target.style.color = '#64748b'}
              >{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
