'use client';
import Navigation from '../../components/Navigation';
import PageEffects from '../../components/PageEffects';
import GradientText from '../../components/GradientText';
import MagneticButton from '../../components/MagneticButton';

const PROJECTS = [
  { num: '01', title: 'Heritage Vault', category: 'Digital Heritage', year: '2025', desc: 'A blockchain-powered digital preservation platform that safeguards cultural artifacts through immersive 3D scanning and decentralized storage.', tags: ['Blockchain', '3D Scanning', 'React'], color: '#003cb0' },
  { num: '02', title: 'AfriMarket AI', category: 'Smart Commerce', year: '2025', desc: 'An AI-driven marketplace connecting West African artisans to global buyers, featuring real-time price optimization and logistics tracking.', tags: ['AI/ML', 'E-Commerce', 'Python'], color: '#3e9dff' },
  { num: '03', title: 'LearnPath', category: 'Future Learning', year: '2024', desc: 'Adaptive learning platform that personalizes technical education pathways using machine learning and behavioral analytics.', tags: ['EdTech', 'TensorFlow', 'Next.js'], color: '#00d4ff' },
  { num: '04', title: 'CloudScale Ghana', category: 'Cloud Infrastructure', year: '2024', desc: 'Enterprise cloud migration and DevOps automation for a leading financial institution, reducing deployment time by 85%.', tags: ['AWS', 'Kubernetes', 'Terraform'], color: '#003cb0' },
  { num: '05', title: 'DataLens Analytics', category: 'Data Science', year: '2023', desc: 'Real-time business intelligence dashboard serving 50,000+ users with predictive analytics and automated reporting.', tags: ['Python', 'PostgreSQL', 'D3.js'], color: '#3e9dff' },
  { num: '06', title: 'NexGen Training Hub', category: 'Training & Mentorship', year: '2023', desc: 'A corporate training platform that has upskilled 2,000+ professionals across 8 African countries in modern technology.', tags: ['LMS', 'Video', 'Assessments'], color: '#00d4ff' },
];

const CATEGORIES = ['All', 'Digital Heritage', 'Smart Commerce', 'Future Learning', 'Cloud Infrastructure', 'Data Science'];

const METRICS = [
  { value: '500+', label: 'Projects Delivered' },
  { value: '12', label: 'Countries' },
  { value: '98%', label: 'Client Retention' },
  { value: '50M+', label: 'Users Served' },
];

export default function WorkPage() {
  return (
    <PageEffects>
      <Navigation activePage="work" />

      {/* ─── Hero ─── */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', padding: '0 clamp(24px, 5vw, 80px)' }}>
        <div className="glow-bg" style={{ top: '10%', right: '-200px' }} />
        <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', paddingTop: '72px' }}>
          <div data-gsap="fade-up" style={{ marginBottom: '16px' }}>
            <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
              Our Work
            </span>
          </div>
          <h1 data-gsap="clip-reveal" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(52px, 8vw, 120px)', fontWeight: 200, lineHeight: 0.9, letterSpacing: '-0.04em', color: '#f0f4f8', marginBottom: '40px' }}>
            Crafted with<br /><span style={{ color: '#3e9dff' }}>precision</span> and<br />purpose.
          </h1>
          <p data-gsap="fade-up" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(18px, 2vw, 24px)', fontWeight: 300, lineHeight: 1.6, color: '#94a3b8', maxWidth: '640px' }}>
            500+ projects delivered across 12 countries. Every solution engineered to create lasting impact.
          </p>
        </div>
      </section>

      {/* ─── Metrics Strip ─── */}
      <section style={{ padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)', background: '#050810', borderTop: '1px solid rgba(62,157,255,0.04)', borderBottom: '1px solid rgba(62,157,255,0.04)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }}>
            {METRICS.map((m, i) => (
              <div key={i} data-gsap="slide-in" style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 200, color: '#3e9dff', lineHeight: 1, marginBottom: '8px' }}>{m.value}</div>
                <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#64748b' }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Project Grid ─── */}
      <section style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: '#0a0e1a', position: 'relative' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div data-gsap="fade-up" style={{ marginBottom: '60px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
            <div>
              <span className="bf-label" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
                Selected Projects
              </span>
              <h2 data-gsap="clip-reveal" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 0.95, letterSpacing: '-0.03em', color: '#f0f4f8' }}>
                Featured <span style={{ color: '#3e9dff' }}>work</span>.
              </h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' }} className="projects-grid">
            {PROJECTS.map((p, i) => (
              <div key={i} data-gsap="slide-in" className="project-card" style={{ border: '1px solid rgba(62,157,255,0.04)', background: 'rgba(13,19,33,0.3)', borderRadius: '4px', overflow: 'hidden', transition: 'border-color 0.5s, box-shadow 0.5s', cursor: 'pointer', position: 'relative' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.12)'; e.currentTarget.style.boxShadow = '0 8px 60px rgba(0,60,176,0.08)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.04)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div className="card-glow" style={{ position: 'absolute', inset: 0, opacity: 0, transition: 'opacity 0.4s', pointerEvents: 'none', zIndex: 0 }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ height: '200px', background: `linear-gradient(135deg, ${p.color}15, ${p.color}05)`, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid rgba(62,157,255,0.04)', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(62,157,255,0.06) 0%, transparent 60%)' }} />
                    <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '48px', fontWeight: 100, color: `${p.color}30`, position: 'relative' }}>{p.num}</span>
                  </div>
                  <div style={{ padding: 'clamp(24px, 3vw, 40px)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '10px', fontWeight: 400, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#3e9dff', border: '1px solid rgba(62,157,255,0.12)', padding: '5px 14px', borderRadius: '2px' }}>{p.category}</span>
                      <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '12px', fontWeight: 300, color: '#64748b' }}>{p.year}</span>
                    </div>
                    <h3 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(22px, 2.5vw, 28px)', fontWeight: 200, color: '#f0f4f8', marginBottom: '12px' }}>{p.title}</h3>
                    <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '13px', fontWeight: 300, lineHeight: 1.7, color: '#94a3b8', marginBottom: '20px' }}>{p.desc}</p>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {p.tags.map((t, ti) => (
                        <span key={ti} style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, color: '#64748b', background: 'rgba(62,157,255,0.04)', padding: '4px 12px', borderRadius: '2px' }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Capabilities ─── */}
      <section style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: '#050810', position: 'relative', overflow: 'hidden' }}>
        <div className="glow-bg" style={{ top: '-300px', left: '50%', transform: 'translateX(-50%)' }} />
        <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div data-gsap="fade-up" style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 data-gsap="clip-reveal" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 0.95, letterSpacing: '-0.03em', color: '#f0f4f8' }}>
              Have a project in <GradientText>mind</GradientText>?
            </h2>
            <p data-gsap="fade-up" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '16px', fontWeight: 300, lineHeight: 1.7, color: '#94a3b8', maxWidth: '480px', margin: '40px auto 0' }}>
              We&apos;re always looking for new challenges. Let&apos;s build something extraordinary together.
            </p>
            <div data-gsap="scale-in" style={{ marginTop: '48px' }}>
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
  );
}
