'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import MagneticButton from './MagneticButton';

const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Contact', href: '/contact' },
];

export default function Navigation({ activePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileNav) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileNav]);

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999,
        padding: '0 clamp(24px, 5vw, 80px)', height: '72px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(10, 14, 26, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(1.4)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(62, 157, 255, 0.06)' : '1px solid transparent',
        transition: 'background 0.4s, backdrop-filter 0.4s, border-color 0.4s',
      }}>
        <Link href="/" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '18px', fontWeight: 600, letterSpacing: '-0.02em', color: '#f0f4f8' }}>
          <span style={{ color: '#3e9dff' }}>Tween</span>Tech
        </Link>
        <div className="nav-links">
          {NAV_LINKS.map((l) => (
            <Link key={l.label} href={l.href} data-cursor-hover style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontSize: '13px', fontWeight: 400, letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: activePage === l.label.toLowerCase() ? '#3e9dff' : '#94a3b8',
              transition: 'color 0.3s',
              position: 'relative',
            }}>
              {l.label}
              {activePage === l.label.toLowerCase() && (
                <span style={{ position: 'absolute', bottom: '-6px', left: 0, right: 0, height: '1px', background: '#3e9dff' }} />
              )}
            </Link>
          ))}
          <MagneticButton>
            <Link href="/contact" data-cursor-hover style={{
              padding: '10px 28px', background: 'linear-gradient(135deg, #003cb0, #3e9dff)',
              borderRadius: '6px', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontSize: '13px', fontWeight: 500, letterSpacing: '0.06em',
              textTransform: 'uppercase', color: '#fff', display: 'inline-block',
              transition: 'box-shadow 0.3s',
            }}>Get Started</Link>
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
          {NAV_LINKS.map((l) => (
            <Link key={l.label} href={l.href} onClick={() => setMobileNav(false)} style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '28px', fontWeight: 200,
              letterSpacing: '-0.02em', color: activePage === l.label.toLowerCase() ? '#3e9dff' : '#f0f4f8',
              transition: 'color 0.3s',
            }}>{l.label}</Link>
          ))}
          <Link href="/contact" onClick={() => setMobileNav(false)} style={{
            marginTop: '16px', padding: '14px 48px', background: 'linear-gradient(135deg, #003cb0, #3e9dff)',
            borderRadius: '6px', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            fontSize: '14px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#fff',
          }}>Get Started</Link>
        </div>
      )}
    </>
  );
}
