'use client';
import Navigation from '../../components/Navigation';
import PageEffects from '../../components/PageEffects';
import GradientText from '../../components/GradientText';
import MagneticButton from '../../components/MagneticButton';

const TIMELINE = [
  { year: '2014', title: 'Founded', desc: 'TweenTech launched as Tween Technologies, driven by a passion for data science and innovation in Ghana.' },
  { year: '2017', title: 'First 100 Projects', desc: 'Reached the milestone of 100 delivered projects spanning software development and data analytics.' },
  { year: '2019', title: 'Global Expansion', desc: 'Expanded operations across 12 countries, bringing African tech innovation to the world stage.' },
  { year: '2021', title: 'AI & Cloud Pivot', desc: 'Integrated artificial intelligence and cloud infrastructure into our core service offerings.' },
  { year: '2024', title: '500+ Projects', desc: 'Surpassed 500 delivered projects with a 99% client retention rate across all verticals.' },
  { year: '2026', title: 'Rebrand', desc: 'Launched TweenTech — a bold new identity reflecting our evolution into a full-spectrum technology company.' },
];

const TEAM = [
  { name: 'Stephens Edem', role: 'Lead Designer', focus: 'Visual Identity & UX' },
  { name: 'Kwame Asante', role: 'CTO', focus: 'Architecture & Infrastructure' },
  { name: 'Ama Mensah', role: 'Head of Data Science', focus: 'ML & Analytics' },
  { name: 'Kofi Darko', role: 'Lead Engineer', focus: 'Full-Stack Development' },
];

const VALUES = [
  { num: '01', title: 'Best-of-Breed Solutions', desc: 'We deliver the finest technological and scientific solutions that help maintain traditional methods while improving existing ones to the best advantage of mankind.' },
  { num: '02', title: 'Human-Tech Synergy', desc: 'Creating genuine synergy between man and technology, driven by the desire to make the world better through innovation.' },
  { num: '03', title: 'Innovation & Empowerment', desc: 'Building a thriving ecosystem for technology and innovation that empowers businesses and consumers to create new value.' },
];

const STATS = [
  { value: '10+', label: 'Years Active' },
  { value: '500+', label: 'Projects Delivered' },
  { value: '42', label: 'Global Awards' },
  { value: '99%', label: 'Client Retention' },
];

export default function AboutPage() {
  return (
    <PageEffects>
      <Navigation activePage="about" />

      {/* ─── Hero ─── */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', padding: '0 clamp(24px, 5vw, 80px)' }}>
        <div className="glow-bg" style={{ top: '10%', right: '-200px' }} />
        <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', paddingTop: '72px' }}>
          <div data-gsap="fade-up" style={{ marginBottom: '16px' }}>
            <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
              About Us
            </span>
          </div>
          <h1 data-gsap="clip-reveal" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(52px, 8vw, 120px)', fontWeight: 200, lineHeight: 0.9, letterSpacing: '-0.04em', color: '#f0f4f8', marginBottom: '40px' }}>
            We engineer<br /><span style={{ color: '#3e9dff' }}>new dimensions</span><br />of innovation.
          </h1>
          <p data-gsap="fade-up" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(18px, 2vw, 24px)', fontWeight: 300, lineHeight: 1.6, color: '#94a3b8', maxWidth: '640px' }}>
            TweenTech is a Ghanaian technology company enthused by data science, software development, training and mentorship, and consumer services.
          </p>
        </div>
      </section>

      {/* ─── Mission ─── */}
      <section style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: '#0a0e1a', position: 'relative' }}>
        <div className="about-grid" style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div className="about-left">
            <div data-gsap="fade-up">
              <span className="bf-label" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
                Our Mission
              </span>
            </div>
            <h2 data-gsap="clip-reveal" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 0.95, letterSpacing: '-0.03em', color: '#f0f4f8', marginBottom: '48px' }}>
              Empowering the future<br />through <span style={{ color: '#3e9dff' }}>technology</span>.
            </h2>
            <div data-gsap="stagger-children" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', borderTop: '1px solid rgba(62,157,255,0.08)', paddingTop: '40px' }}>
              {STATS.map((s, i) => (
                <div key={i} className="stat-card" style={{ position: 'relative', overflow: 'hidden' }}>
                  <div className="card-glow" style={{ position: 'absolute', inset: 0, opacity: 0, transition: 'opacity 0.4s', pointerEvents: 'none' }} />
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 4vw, 52px)', fontWeight: 200, color: '#f0f4f8', letterSpacing: '-0.02em', lineHeight: 1 }}>{s.value}</div>
                    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#64748b', marginTop: '8px' }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="about-right">
            <p data-gsap="fade-up" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(18px, 2vw, 24px)', fontWeight: 300, lineHeight: 1.6, color: '#94a3b8' }}>
              Our mission is to create a thriving ecosystem for technology and innovation that empowers businesses and consumers to create new value.
            </p>
            <div data-gsap="bar-fill" data-bar-pct="100%" style={{ width: '48px', height: '1px', background: 'linear-gradient(90deg, #3e9dff, transparent)', margin: '8px 0' }} />
            <p data-gsap="fade-up" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '15px', fontWeight: 300, lineHeight: 1.8, color: '#64748b' }}>
              We believe in delivering the best-of-breed technological and scientific solutions that help maintain traditional methods while improving existing ones to the best advantage of mankind. From data science to software development, training to cloud infrastructure — we build technology that works for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Divider ─── */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 80px)' }}>
        <div style={{ height: '1px', background: 'rgba(62,157,255,0.06)' }} />
      </div>

      {/* ─── Timeline ─── */}
      <section style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: '#0a0e1a', position: 'relative' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div data-gsap="fade-up" style={{ marginBottom: '80px' }}>
            <span className="bf-label" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
              Our Journey
            </span>
            <h2 data-gsap="clip-reveal" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 0.95, letterSpacing: '-0.03em', color: '#f0f4f8' }}>
              A decade of<br /><GradientText>building the future</GradientText>.
            </h2>
          </div>
          <div>
            {TIMELINE.map((t, i) => (
              <div key={i} data-gsap="slide-in" className="process-row" style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '40px', padding: '40px 0', borderBottom: '1px solid rgba(62,157,255,0.06)', cursor: 'pointer', transition: 'padding-left 0.5s cubic-bezier(0.16,1,0.3,1)', position: 'relative' }}
                onMouseEnter={(e) => { e.currentTarget.style.paddingLeft = '24px'; }}
                onMouseLeave={(e) => { e.currentTarget.style.paddingLeft = '0'; }}
              >
                <div className="row-glow" style={{ position: 'absolute', inset: 0, opacity: 0, transition: 'opacity 0.3s', pointerEvents: 'none' }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, color: '#3e9dff' }}>{t.year}</span>
                </div>
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <h3 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(22px, 2.5vw, 32px)', fontWeight: 200, color: '#f0f4f8', marginBottom: '12px' }}>{t.title}</h3>
                  <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: '#64748b', maxWidth: '480px' }}>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Values ─── */}
      <section style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: '#050810', position: 'relative', overflow: 'hidden' }}>
        <div className="glow-bg" style={{ top: '-300px', left: '50%', transform: 'translateX(-50%)' }} />
        <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div data-gsap="fade-up" style={{ marginBottom: '80px', textAlign: 'center' }}>
            <span className="bf-label" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
              Core Values
              <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
            </span>
            <h2 data-gsap="clip-reveal" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 0.95, letterSpacing: '-0.03em', color: '#f0f4f8' }}>
              What drives<br />everything we do.
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }} className="values-grid">
            {VALUES.map((v, i) => (
              <div key={i} data-gsap="slide-in" className="stat-card" style={{ padding: 'clamp(32px, 4vw, 48px)', background: 'rgba(13,19,33,0.4)', border: '1px solid rgba(62,157,255,0.04)', borderRadius: '4px', position: 'relative', overflow: 'hidden', transition: 'border-color 0.5s, box-shadow 0.5s' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.12)'; e.currentTarget.style.boxShadow = '0 8px 60px rgba(0,60,176,0.08)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.04)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div className="card-glow" style={{ position: 'absolute', inset: 0, opacity: 0, transition: 'opacity 0.4s', pointerEvents: 'none' }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, color: '#3e9dff', marginBottom: '24px', display: 'block' }}>{v.num}</span>
                  <h3 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(22px, 2.5vw, 28px)', fontWeight: 200, color: '#f0f4f8', marginBottom: '16px' }}>{v.title}</h3>
                  <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: '#64748b' }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Team ─── */}
      <section style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: '#0a0e1a', position: 'relative' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div data-gsap="fade-up" style={{ marginBottom: '80px' }}>
            <span className="bf-label" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
              The Team
            </span>
            <h2 data-gsap="clip-reveal" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 0.95, letterSpacing: '-0.03em', color: '#f0f4f8' }}>
              The minds behind<br /><span style={{ color: '#3e9dff' }}>TweenTech</span>.
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }} className="team-grid">
            {TEAM.map((t, i) => (
              <div key={i} data-gsap="slide-in" className="stat-card team-card" style={{ padding: 'clamp(32px, 3vw, 40px)', background: 'rgba(13,19,33,0.3)', border: '1px solid rgba(62,157,255,0.04)', borderRadius: '4px', position: 'relative', overflow: 'hidden', transition: 'border-color 0.4s, box-shadow 0.4s' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.1)'; e.currentTarget.style.boxShadow = '0 4px 40px rgba(0,60,176,0.06)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.04)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div className="card-glow" style={{ position: 'absolute', inset: 0, opacity: 0, transition: 'opacity 0.4s', pointerEvents: 'none' }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, rgba(0,60,176,0.3), rgba(62,157,255,0.2))', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '16px', fontWeight: 300, color: '#3e9dff' }}>{t.name[0]}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '18px', fontWeight: 400, color: '#f0f4f8', marginBottom: '4px' }}>{t.name}</h3>
                  <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '13px', fontWeight: 300, color: '#3e9dff', marginBottom: '8px' }}>{t.role}</div>
                  <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '12px', fontWeight: 300, color: '#64748b' }}>{t.focus}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section id="contact" style={{ padding: 'clamp(120px, 16vw, 200px) clamp(24px, 5vw, 80px)', background: '#050810', position: 'relative', overflow: 'hidden' }}>
        <div className="glow-bg" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '1000px', height: '1000px' }} />
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', padding: 'clamp(80px, 8vw, 120px)', borderRadius: '4px', background: 'rgba(13,19,33,0.3)', border: '1px solid rgba(62,157,255,0.06)', position: 'relative', zIndex: 1 }}>
          <div style={{ position: 'relative' }}>
            <h2 data-gsap="clip-reveal" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 1.1, letterSpacing: '-0.03em', color: '#f0f4f8', marginBottom: '24px' }}>
              Let&apos;s build <GradientText>tomorrow</GradientText><br />together
            </h2>
            <p data-gsap="fade-up" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '16px', fontWeight: 300, lineHeight: 1.7, color: '#94a3b8', maxWidth: '480px', margin: '0 auto 48px' }}>
              We envision a world where technology and innovation work hand in hand with humanity. Let&apos;s create that synergy together.
            </p>
            <div data-gsap="scale-in">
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
      <Footer />
    </PageEffects>
  );
}

function Footer() {
  return (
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
        <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 300, color: '#64748b' }}>&copy; 2026 TweenTech. All rights reserved. Client: TweenTech | Project: Visual Identity & Rebranding | Designer: Stephens Edem</span>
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
  );
}
