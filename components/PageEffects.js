'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export default function PageEffects({ children }) {
  // Lenis smooth scroll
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

  // Cursor glow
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

  // Mouse-reactive card glow + tilt
  useEffect(() => {
    const onMove = (e) => {
      document.querySelectorAll('.stat-card, .service-card, .team-card, .project-card').forEach(card => {
        const r = card.getBoundingClientRect();
        const g = card.querySelector('.card-glow');
        if (g) { g.style.left = (e.clientX - r.left) + 'px'; g.style.top = (e.clientY - r.top) + 'px'; }
        card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
        card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
      });
      document.querySelectorAll('.feature-row, .process-row').forEach(row => {
        const r = row.getBoundingClientRect();
        row.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        row.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
      document.querySelectorAll('.stat-card').forEach(card => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        if (x < -100 || x > r.width + 100 || y < -100 || y > r.height + 100) { card.style.transform = ''; return; }
        card.style.transform = `perspective(800px) rotateX(${(y - r.height / 2) / (r.height / 2) * -3}deg) rotateY(${(x - r.width / 2) / (r.width / 2) * 3}deg) scale(1.02)`;
      });
    };
    const onLeave = () => {
      document.querySelectorAll('.stat-card').forEach(c => { c.style.transform = ''; });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => { window.removeEventListener('mousemove', onMove); document.removeEventListener('mouseleave', onLeave); };
  }, []);

  // GSAP scroll-triggered animations for all [data-gsap] elements
  useEffect(() => {
    const ctx = gsap.context(() => {
      document.querySelectorAll('[data-gsap="fade-up"]').forEach(el => {
        gsap.fromTo(el, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
      document.querySelectorAll('[data-gsap="fade-left"]').forEach(el => {
        gsap.fromTo(el, { x: -40, opacity: 0 }, {
          x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
      document.querySelectorAll('[data-gsap="fade-right"]').forEach(el => {
        gsap.fromTo(el, { x: 40, opacity: 0 }, {
          x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
      document.querySelectorAll('[data-gsap="clip-reveal"]').forEach(el => {
        gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)', opacity: 0 }, {
          clipPath: 'inset(0 0 0% 0)', opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%' },
        });
      });
      document.querySelectorAll('[data-gsap="scale-in"]').forEach(el => {
        gsap.fromTo(el, { scale: 0.9, opacity: 0 }, {
          scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.4)',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
      document.querySelectorAll('[data-gsap="slide-in"]').forEach((el, i) => {
        gsap.fromTo(el, { y: 50, opacity: 0, scale: 0.95 }, {
          y: 0, opacity: 1, scale: 1, duration: 0.8, delay: i * 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });
      document.querySelectorAll('[data-gsap="bar-fill"]').forEach(el => {
        const pct = el.dataset.barPct || '0%';
        gsap.fromTo(el, { scaleX: 0 }, {
          scaleX: 1, duration: 1.5, ease: 'power3.out', transformOrigin: 'left center',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
      document.querySelectorAll('[data-gsap="stagger-children"]').forEach(parent => {
        gsap.fromTo(parent.children, { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: parent, start: 'top 85%' },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="cursor-glow" />
      {children}
    </>
  );
}
