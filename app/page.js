'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import MagneticButton from '../components/MagneticButton';

const Hero3D = dynamic(() => import('../components/Hero3D'), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const sceneRef = useRef(null);
  const curtainLRef = useRef(null);
  const curtainRRef = useRef(null);
  const seamRef = useRef(null);
  const portalRef = useRef(null);
  const heroRef = useRef(null);
  const worldRef = useRef(null);
  const ctaRef = useRef(null);
  const morphServicesRef = useRef(null);
  const morphCategoriesRef = useRef(null);
  const scrollCueRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });

  const handleMouse = useCallback((e) => {
    mouse.current = { x: e.clientX, y: e.clientY };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, [handleMouse]);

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

  useEffect(() => {
    const ctx = gsap.context(() => {
      const S = gsap.timeline({
        scrollTrigger: { trigger: sceneRef.current, start: 'top top', end: '100% top', scrub: 0.3 },
      });

      S.fromTo('nav', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' }, 0);

      S.to(curtainLRef.current, { x: '-105%', duration: 0.20, ease: 'power2.inOut' }, 0);
      S.to(curtainRRef.current, { x: '105%', duration: 0.20, ease: 'power2.inOut' }, 0);
      S.to(portalRef.current, { scale: 6, opacity: 0, duration: 0.20, ease: 'power1.in' }, 0);
      S.to(worldRef.current, { scale: 1.25, y: '-6%', duration: 0.94, ease: 'none' }, 0);
      S.to(scrollCueRef.current, { opacity: 0, y: 24, duration: 0.08, ease: 'power1.in' }, 0);

      // Digital seam flash — brief glimpse between parting curtains
      S.fromTo(seamRef.current, { opacity: 0 }, { opacity: 1, duration: 0.04, ease: 'power2.in' }, 0.01);
      S.to(seamRef.current, { opacity: 0, duration: 0.08, ease: 'power2.out' }, 0.14);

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

      S.to(heroRef.current, { opacity: 0, y: -80, scale: 0.93, duration: 0.16, ease: 'power2.in' }, 0.22);

      S.fromTo(morphServicesRef.current,
        { opacity: 0, y: 60, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: 'power2.out' }, 0.34);
      S.fromTo('.morph-service-card',
        { opacity: 0, y: 40, rotation: 2, scale: 0.88 },
        { opacity: 1, y: 0, rotation: 0, scale: 1, duration: 0.14, stagger: 0.04, ease: 'power3.out' }, 0.36);

      S.to(morphServicesRef.current, { opacity: 0, y: -60, scale: 0.96, duration: 0.10, ease: 'power2.in' }, 0.56);

      S.fromTo(morphCategoriesRef.current,
        { opacity: 0, x: -40, scale: 0.93 },
        { opacity: 1, x: 0, scale: 1, duration: 0.16, ease: 'power2.out' }, 0.62);
      S.fromTo('.morph-cat-item',
        { opacity: 0, x: -30, clipPath: 'inset(0 100% 0 0)' },
        { opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0)', duration: 0.10, stagger: 0.04, ease: 'power3.out' }, 0.64);

      S.to(morphCategoriesRef.current, { opacity: 0, y: -50, duration: 0.08, ease: 'power2.in' }, 0.80);

      S.fromTo(ctaRef.current,
        { opacity: 0, scale: 0.88 },
        { opacity: 1, scale: 1, duration: 0.10, ease: 'power2.out' }, 0.86);

      S.to(worldRef.current, { x: '-2%', duration: 0.34, ease: 'power1.inOut' }, 0.22);
      S.to(worldRef.current, { x: '2%', duration: 0.26, ease: 'power1.inOut' }, 0.56);
      S.to(worldRef.current, { x: '0%', duration: 0.16, ease: 'power1.inOut' }, 0.82);

      const G = document.querySelector('.morph-glow');
      if (G) {
        S.fromTo(G, { opacity: 0 }, { opacity: 0.6, duration: 0.10, ease: 'power1.in' }, 0.34);
        S.to(G, { opacity: 0, duration: 0.10, ease: 'power1.out' }, 0.46);
        S.fromTo(G, { opacity: 0 }, { opacity: 0.4, duration: 0.10, ease: 'power1.in' }, 0.62);
        S.to(G, { opacity: 0, duration: 0.10, ease: 'power1.out' }, 0.74);
      }
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const glow = document.querySelector('.cursor-glow');
    if (!glow) return;
    let cx = window.innerWidth / 2, cy = window.innerHeight / 2, tx = cx, ty = cy;
    const onMove = (e) => { tx = e.clientX; ty = e.clientY; };
    window.addEventListener('mousemove', onMove, { passive: true });
    let raf;
    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      glow.style.left = cx + 'px';
      glow.style.top = cy + 'px';
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('mousemove', onMove); };
  }, []);

  // GSAP scroll animations for all homepage sections
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stats strip
      gsap.fromTo('.hp-stat-item', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-stats', start: 'top 85%' },
      });

      // About section
      gsap.fromTo('.hp-about-label', { x: -30, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-about', start: 'top 80%' },
      });
      gsap.fromTo('.hp-about-title', { clipPath: 'inset(0 0 100% 0)', opacity: 0 }, {
        clipPath: 'inset(0 0 0% 0)', opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-about-title', start: 'top 80%' },
      });
      gsap.fromTo('.hp-about-text', { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-about-text', start: 'top 85%' },
      });
      gsap.fromTo('.hp-about-link', { x: -20, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-about-link', start: 'top 90%' },
      });
      gsap.fromTo('.hp-about-visual', { x: 40, opacity: 0 }, {
        x: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-about-visual', start: 'top 80%' },
      });

      // Services section
      gsap.fromTo('.hp-services-label', { x: -30, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-services', start: 'top 80%' },
      });
      gsap.fromTo('.hp-services-title', { clipPath: 'inset(0 0 100% 0)', opacity: 0 }, {
        clipPath: 'inset(0 0 0% 0)', opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-services-title', start: 'top 80%' },
      });
      gsap.fromTo('.hp-service-card', { y: 50, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-services-grid', start: 'top 80%' },
      });

      // Work section
      gsap.fromTo('.hp-work-label', { x: -30, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-work', start: 'top 80%' },
      });
      gsap.fromTo('.hp-work-title', { clipPath: 'inset(0 0 100% 0)', opacity: 0 }, {
        clipPath: 'inset(0 0 0% 0)', opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-work-title', start: 'top 80%' },
      });
      gsap.fromTo('.hp-work-card', { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-work-grid', start: 'top 80%' },
      });

      // Testimonial
      gsap.fromTo('.hp-testimonial-mark', { scale: 0.5, opacity: 0 }, {
        scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-testimonial', start: 'top 80%' },
      });
      gsap.fromTo('.hp-testimonial-text', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-testimonial-text', start: 'top 85%' },
      });
      gsap.fromTo('.hp-testimonial-author', { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-testimonial-author', start: 'top 90%' },
      });

      // CTA
      gsap.fromTo('.hp-cta-title', { clipPath: 'inset(0 0 100% 0)', opacity: 0 }, {
        clipPath: 'inset(0 0 0% 0)', opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-cta', start: 'top 75%' },
      });
      gsap.fromTo('.hp-cta-desc', { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.hp-cta-desc', start: 'top 85%' },
      });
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
        <Link href="/" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '18px', fontWeight: 600, letterSpacing: '-0.02em', color: '#f0f4f8' }}>
          <span style={{ color: '#3e9dff' }}>Tween</span>Tech
        </Link>
        <div className="nav-links">
          {['About', 'Services', 'Work', 'Contact'].map((l) => (
            <Link key={l} href={`/${l.toLowerCase()}`} data-cursor-hover style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '13px', fontWeight: 400, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#94a3b8', transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.target.style.color = '#3e9dff'}
              onMouseLeave={(e) => e.target.style.color = '#94a3b8'}
            >{l}</Link>
          ))}
          <MagneticButton>
            <Link href="/contact" data-cursor-hover style={{ padding: '10px 28px', background: 'linear-gradient(135deg, #003cb0, #3e9dff)', borderRadius: '6px', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '13px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#fff', display: 'inline-block', transition: 'box-shadow 0.3s' }}
              onMouseEnter={(e) => e.target.style.boxShadow = '0 4px 24px rgba(62, 157, 255, 0.3)'}
              onMouseLeave={(e) => e.target.style.boxShadow = 'none'}
            >Get Started</Link>
          </MagneticButton>
        </div>
        <button className="hamburger" onClick={() => setMobileNav(!mobileNav)} style={{ flexDirection: 'column', gap: '5px', padding: '8px' }}>
          <span style={{ display: 'block', width: '24px', height: '1.5px', background: '#f0f4f8', transition: 'transform 0.3s', transform: mobileNav ? 'rotate(45deg) translateY(4.5px)' : 'none' }} />
          <span style={{ display: 'block', width: '24px', height: '1.5px', background: '#f0f4f8', transition: 'opacity 0.3s', opacity: mobileNav ? 0 : 1 }} />
          <span style={{ display: 'block', width: '24px', height: '1.5px', background: '#f0f4f8', transition: 'transform 0.3s', transform: mobileNav ? 'rotate(-45deg) translateY(-4.5px)' : 'none' }} />
        </button>
      </nav>

      {mobileNav && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9998, background: 'rgba(10, 14, 26, 0.97)', backdropFilter: 'blur(20px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '32px' }}>
          {['About', 'Services', 'Work', 'Contact'].map((l) => (
            <Link key={l} href={`/${l.toLowerCase()}`} onClick={() => setMobileNav(false)} style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '28px', fontWeight: 200, letterSpacing: '-0.02em', color: '#f0f4f8', transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.target.style.color = '#3e9dff'}
              onMouseLeave={(e) => e.target.style.color = '#f0f4f8'}
            >{l}</Link>
          ))}
        </div>
      )}

      {/* Cinematic Sticky Scene - 800vh */}
      <div ref={sceneRef} style={{ height: '800vh', position: 'relative' }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100%', overflow: 'hidden' }}>
          <div ref={worldRef} style={{ position: 'absolute', inset: '-10%', zIndex: 0, willChange: 'transform' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #0a0e1a 0%, #001a4d 40%, #0a0e1a 100%)' }} />
            <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
              <Hero3D />
            </div>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 0%, rgba(10,14,26,0.4) 50%, rgba(10,14,26,0.8) 100%)', zIndex: 2 }} />
          </div>

          <div ref={portalRef} style={{ position: 'absolute', inset: '-10%', zIndex: 10, transformOrigin: '50% 45%', willChange: 'transform' }}>
            <svg width="100%" height="100%" viewBox="0 0 1000 1000" fill="none" style={{ opacity: 0.15 }}>
              <circle cx="500" cy="500" r="400" stroke="#3e9dff" strokeWidth="0.5" />
              <circle cx="500" cy="500" r="350" stroke="#003cb0" strokeWidth="0.3" strokeDasharray="8 4" />
              <circle cx="500" cy="500" r="300" stroke="#3e9dff" strokeWidth="0.2" />
              <line x1="500" y1="100" x2="500" y2="900" stroke="#3e9dff" strokeWidth="0.2" opacity="0.3" />
              <line x1="100" y1="500" x2="900" y2="500" stroke="#3e9dff" strokeWidth="0.2" opacity="0.3" />
            </svg>
          </div>

          <div ref={curtainLRef} style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '50%', zIndex: 20, willChange: 'transform', background: 'linear-gradient(135deg, #0a0e1a 0%, #001a4d 100%)' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(62,157,255,0.03) 80px, rgba(62,157,255,0.03) 81px)' }} />
            <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '1px', background: 'rgba(62,157,255,0.1)' }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '40px', pointerEvents: 'none' }}>
              <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '10px', fontWeight: 400, letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(62,157,255,0.5)', marginBottom: '24px' }}>Established 2015</span>
              <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(20px, 2.5vw, 32px)', fontWeight: 200, letterSpacing: '-0.02em', color: 'rgba(240,244,248,0.2)', lineHeight: 1.2, textAlign: 'center' }}>Data Science<br />&amp; Software</span>
              <div style={{ width: '40px', height: '1px', background: 'rgba(62,157,255,0.25)', margin: '24px 0' }} />
              <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '9px', fontWeight: 300, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(100,116,139,0.5)', textAlign: 'center' }}>Ghana<br />West Africa</span>
            </div>
          </div>

          <div ref={curtainRRef} style={{ position: 'absolute', top: 0, right: 0, height: '100%', width: '50%', zIndex: 20, willChange: 'transform', background: 'linear-gradient(225deg, #0a0e1a 0%, #001a4d 100%)' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(62,157,255,0.03) 80px, rgba(62,157,255,0.03) 81px)' }} />
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '1px', background: 'rgba(62,157,255,0.1)' }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '40px', pointerEvents: 'none' }}>
              <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '10px', fontWeight: 400, letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(62,157,255,0.5)', marginBottom: '24px' }}>Innovation Studio</span>
              <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(20px, 2.5vw, 32px)', fontWeight: 200, letterSpacing: '-0.02em', color: 'rgba(240,244,248,0.2)', lineHeight: 1.2, textAlign: 'center' }}>Training &amp;<br />Mentorship</span>
              <div style={{ width: '40px', height: '1px', background: 'rgba(62,157,255,0.25)', margin: '24px 0' }} />
              <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '9px', fontWeight: 300, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(100,116,139,0.5)', textAlign: 'center' }}>500+ Projects<br />12 Countries</span>
            </div>
          </div>

          {/* Digital seam — flashes briefly between curtains as they part */}
          <div ref={seamRef} style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', height: '100%', width: '3px', zIndex: 21, overflow: 'hidden', opacity: 0, pointerEvents: 'none' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 0%, rgba(62,157,255,0.6) 30%, rgba(0,60,176,0.8) 50%, rgba(62,157,255,0.6) 70%, transparent 100%)', filter: 'blur(1px)' }} />
          </div>

          <div className="morph-glow" style={{ position: 'absolute', inset: 0, zIndex: 25, pointerEvents: 'none', opacity: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(62,157,255,0.08) 0%, transparent 60%)' }} />

          <div ref={heroRef} className="hero-grid" style={{ position: 'absolute', inset: 0, zIndex: 30, padding: 'clamp(100px, 12vh, 160px) clamp(24px, 5vw, 80px) clamp(40px, 6vh, 80px)', pointerEvents: 'none' }}>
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
              {[
                { number: '01', title: 'Digital Heritage', desc: 'Preserving cultural legacy through immersive digital experiences.', tag: 'Preservation' },
                { number: '02', title: 'Smart Commerce', desc: 'Intelligent platforms connecting communities to global markets.', tag: 'Commerce' },
                { number: '03', title: 'Future Learning', desc: 'Training and mentorship programs powered by technology.', tag: 'Education' },
                { number: '04', title: 'Cloud Infrastructure', desc: 'Enterprise-grade software and cloud infrastructure.', tag: 'Infrastructure' },
              ].map((s) => (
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
              {[
                { num: '01', name: 'Immersive Experiences', count: 174 },
                { num: '02', name: 'AI Platforms', count: 361 },
                { num: '03', name: 'Digital Commerce', count: 368 },
              ].map((cat, i) => (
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

          <div ref={scrollCueRef} style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>Descend</span>
            <div style={{ width: '34px', height: '34px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'bobUp 1.8s ease-in-out infinite' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Stats Strip ─── */}
      <section className="hp-section hp-stats">
        <div className="hp-container hp-stats-grid">
          {[
            { num: '500+', label: 'Projects Delivered', desc: 'Across 12 countries worldwide' },
            { num: '150+', label: 'Happy Clients', desc: 'Long-term partnerships built on trust' },
            { num: '12', label: 'Countries', desc: 'Global reach, local expertise' },
            { num: '10+', label: 'Years Experience', desc: 'Driving innovation since 2015' },
          ].map((s, i) => (
            <div key={i} className="hp-stat-item">
              <div className="hp-stat-num">{s.num}</div>
              <div className="hp-stat-label">{s.label}</div>
              <div className="hp-stat-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── About Preview ─── */}
      <section className="hp-section hp-about">
        <div className="glow-bg" style={{ top: '10%', left: '-200px' }} />
        <div className="hp-container hp-about-grid">
          <div className="hp-about-left">
            <span className="hp-section-label hp-about-label">
              <span className="hp-label-line" />
              About Us
            </span>
            <h2 className="hp-section-title hp-about-title">
              Creating synergy between<br /><span style={{ color: '#3e9dff' }}>man & technology</span>
            </h2>
            <p className="hp-about-text">
              TweenTech is a Ghana-based technology company specialising in data science, software development, and digital training. Founded by Stephens Edem, we partner with businesses and institutions across Africa to build intelligent systems that solve real problems.
            </p>
            <p className="hp-about-text">
              From predictive analytics platforms to enterprise web applications and workforce upskilling programs — our work sits at the intersection of innovation and impact.
            </p>
            <div className="hp-about-highlights">
              {[
                'Data Science & AI',
                'Software Engineering',
                'Digital Training',
                'Cloud & DevOps',
              ].map((item) => (
                <span key={item} className="hp-about-highlight">{item}</span>
              ))}
            </div>
            <Link href="/about" className="hp-link-arrow hp-about-link" data-cursor-hover>
              Learn More
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </div>
          <div className="hp-about-right">
            <div className="hp-about-visual">
              <div className="hp-about-visual-border" />
              <div className="hp-about-visual-accent hp-about-visual-accent--tl" />
              <div className="hp-about-visual-accent hp-about-visual-accent--br" />
              <div className="hp-about-cards-grid">
                {[
                  { icon: '⬡', title: 'Founded', desc: '2015, Ghana' },
                  { icon: '◈', title: 'Founder', desc: 'Stephens Edem' },
                  { icon: '◎', title: 'Focus', desc: 'Impact-driven tech' },
                  { icon: '⬢', title: 'Reach', desc: '12 countries, 500+ projects' },
                ].map((item, i) => (
                  <div key={i} className="hp-about-card">
                    <div className="hp-about-card-icon">{item.icon}</div>
                    <div className="hp-about-card-title">{item.title}</div>
                    <div className="hp-about-card-desc">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Services Preview ─── */}
      <section className="hp-section hp-services">
        <div className="hp-container">
          <div className="hp-section-header">
            <div>
              <span className="hp-section-label hp-services-label">
                <span className="hp-label-line" />
                What We Do
              </span>
              <h2 className="hp-section-title hp-services-title">
                Services built for<br /><span style={{ color: '#64748b' }}>the future</span>
              </h2>
            </div>
            <Link href="/services" className="hp-link-arrow hp-services-link" data-cursor-hover>
              All Services
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </div>
          <div className="hp-services-grid">
            {[
              { num: '01', title: 'Data Science & AI', desc: 'Machine learning, predictive analytics, and intelligent automation solutions.', tag: 'Analytics' },
              { num: '02', title: 'Software Development', desc: 'Custom web, mobile, and enterprise platforms built for scale.', tag: 'Engineering' },
              { num: '03', title: 'Training & Mentorship', desc: 'Upskilling teams and individuals in cutting-edge technologies.', tag: 'Education' },
              { num: '04', title: 'Cloud Infrastructure', desc: 'DevOps, cloud migration, and enterprise-grade infrastructure.', tag: 'Infrastructure' },
            ].map((s) => (
              <div key={s.num} className="hp-service-card" data-cursor-hover>
                <span className="hp-tag">{s.tag}</span>
                <div className="hp-service-num">[{s.num}]</div>
                <h3 className="hp-service-title">{s.title}</h3>
                <p className="hp-service-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Work ─── */}
      <section className="hp-section hp-work">
        <div className="glow-bg" style={{ bottom: '-200px', right: '-200px' }} />
        <div className="hp-container">
          <div className="hp-section-header">
            <div>
              <span className="hp-section-label hp-work-label">
                <span className="hp-label-line" />
                Our Work
              </span>
              <h2 className="hp-section-title hp-work-title">
                Featured<br /><span style={{ color: '#64748b' }}>projects</span>
              </h2>
            </div>
            <Link href="/work" className="hp-link-arrow hp-work-link" data-cursor-hover>
              View All
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </div>
          <div className="hp-work-grid">
            {[
              { num: '01', title: 'Heritage Vault', desc: 'Digital preservation platform for Ghanaian cultural archives.', category: 'Data Science', gradient: 'linear-gradient(135deg, #001a4d22, #001a4d08)' },
              { num: '02', title: 'MarketForge', desc: 'E-commerce engine powering 50,000+ merchants across West Africa.', category: 'Software Dev', gradient: 'linear-gradient(135deg, #3e9dff22, #3e9dff08)' },
              { num: '03', title: 'CodePath Academy', desc: 'EdTech platform training 2,000+ students in software engineering.', category: 'Training', gradient: 'linear-gradient(135deg, #003cb022, #003cb008)' },
            ].map((p) => (
              <Link key={p.num} href="/work" className="hp-work-card" data-cursor-hover>
                <div className="hp-work-card-img" style={{ background: p.gradient }}>
                  <div className="hp-work-card-pattern" />
                  <span className="hp-work-card-num">{p.num}</span>
                </div>
                <div className="hp-work-card-body">
                  <span className="hp-tag">{p.category}</span>
                  <h3 className="hp-work-card-title">{p.title}</h3>
                  <p className="hp-work-card-desc">{p.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonial ─── */}
      <section className="hp-section hp-testimonial">
        <div className="hp-container hp-testimonial-inner">
          <div className="hp-testimonial-mark">&ldquo;</div>
          <blockquote className="hp-testimonial-text">
            TweenTech transformed our data infrastructure and trained our team to be self-sufficient. Their expertise in AI and software development is unmatched in West Africa.
          </blockquote>
          <div className="hp-testimonial-author">
            <div className="hp-testimonial-avatar">KA</div>
            <div>
              <div className="hp-testimonial-name">Kwame Asante</div>
              <div className="hp-testimonial-role">CTO, Ghana Fintech Corp</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="hp-section hp-cta">
        <div className="hp-cta-bg" />
        <div className="hp-cta-lines" />
        <div className="hp-container hp-cta-inner">
          <h2 className="hp-section-title hp-cta-title">
            Ready to build<br />something <span style={{ color: '#3e9dff' }}>great</span>?
          </h2>
          <p className="hp-cta-desc">
            Let's start a conversation about your next project. We'd love to hear your ideas and show you what's possible.
          </p>
          <div className="hp-cta-buttons">
            <MagneticButton>
              <Link href="/contact" className="hp-btn hp-btn--primary" data-cursor-hover>Get in Touch</Link>
            </MagneticButton>
            <Link href="/work" className="hp-btn hp-btn--outline" data-cursor-hover>
              View Our Work
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer style={{ padding: '80px clamp(24px, 5vw, 80px) 48px', borderTop: '1px solid rgba(62,157,255,0.04)', background: '#0a0e1a' }}>
        <div className="footer-grid" style={{ maxWidth: '1400px', margin: '0 auto', marginBottom: '80px' }}>
          <div className="footer-col">
            <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '22px', fontWeight: 600, letterSpacing: '-0.02em', color: '#f0f4f8', marginBottom: '20px' }}>
              <span style={{ color: '#3e9dff' }}>Tween</span>Tech
            </div>
            <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: '#64748b', maxWidth: '320px' }}>
              Enthused by data science, software development, training, mentorship and consumer services.
            </p>
            <div style={{ marginTop: '32px', display: 'flex', gap: '16px' }}>
              {['Twitter', 'LinkedIn', 'GitHub'].map((s) => (
                <a key={s} href="#" style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid rgba(62,157,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'border-color 0.3s, background 0.3s' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.2)'; e.currentTarget.style.background = 'rgba(62,157,255,0.04)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.08)'; e.currentTarget.style.background = 'transparent'; }}
                >
                  <span style={{ fontSize: '10px', fontWeight: 500, color: '#64748b', letterSpacing: '0.05em' }}>{s[0]}</span>
                </a>
              ))}
            </div>
          </div>
          {[
            { title: 'Company', links: ['About', 'Careers', 'Press', 'Blog'] },
            { title: 'Services', links: ['Data Science', 'Software Dev', 'Training', 'Consulting'] },
            { title: 'Connect', links: ['Twitter', 'LinkedIn', 'GitHub', 'Contact'] },
          ].map((col) => (
            <div key={col.title} className="footer-col">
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
          <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 300, color: '#64748b' }}>&copy; 2026 TweenTech. All rights reserved.</span>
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
