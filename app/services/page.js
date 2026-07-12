'use client';
import Navigation from '../../components/Navigation';
import PageEffects from '../../components/PageEffects';
import GradientText from '../../components/GradientText';
import MagneticButton from '../../components/MagneticButton';

const SERVICES = [
  { num: '01', title: 'Data Science', desc: 'Advanced analytics, machine learning, and data-driven insights that power smarter business decisions. We transform raw data into actionable intelligence.', features: ['Predictive Analytics', 'Machine Learning Models', 'Business Intelligence', 'Data Visualization'], pct: 95 },
  { num: '02', title: 'Software Development', desc: 'Custom software solutions built for scalability, performance, and reliability. From web applications to enterprise systems — engineered to last.', features: ['Full-Stack Development', 'Cloud Architecture', 'API Integration', 'Mobile Applications'], pct: 92 },
  { num: '03', title: 'Training & Mentorship', desc: 'Empowering the next generation of tech talent through hands-on programs. Personalized pathways that unlock human potential at scale.', features: ['Technical Workshops', '1-on-1 Mentorship', 'Corporate Training', 'Certification Programs'], pct: 88 },
  { num: '04', title: 'Cloud Infrastructure', desc: 'Enterprise-grade cloud solutions that scale with your ambition. Secure, distributed, and optimized for performance.', features: ['AWS & Azure Migration', 'DevOps Automation', 'Container Orchestration', 'Security Compliance'], pct: 90 },
];

const PROCESS = [
  { num: '01', title: 'Discovery', desc: 'We listen, research, and analyze your business landscape to understand the challenges and opportunities that lie ahead.' },
  { num: '02', title: 'Strategy', desc: 'Our team architects a tailored roadmap with clear milestones, technology choices, and deliverables.' },
  { num: '03', title: 'Build', desc: 'Iterative development with continuous feedback loops. We ship fast, test thoroughly, and refine relentlessly.' },
  { num: '04', title: 'Scale', desc: 'Post-launch optimization, monitoring, and scaling to ensure your solution grows with your business.' },
];

const TECH_STACK = [
  { category: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'Go', 'Rust'] },
  { category: 'Frameworks', items: ['React', 'Next.js', 'Node.js', 'Django', 'FastAPI'] },
  { category: 'Cloud & DevOps', items: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform'] },
  { category: 'Data & AI', items: ['TensorFlow', 'PyTorch', 'PostgreSQL', 'MongoDB', 'Redis'] },
];

export default function ServicesPage() {
  return (
    <PageEffects>
      <Navigation activePage="services" />

      {/* ─── Hero ─── */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', padding: '0 clamp(24px, 5vw, 80px)' }}>
        <div className="glow-bg" style={{ top: '20%', left: '-200px' }} />
        <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', paddingTop: '72px' }}>
          <div data-gsap="fade-up" style={{ marginBottom: '16px' }}>
            <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
              Our Services
            </span>
          </div>
          <h1 data-gsap="clip-reveal" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(52px, 8vw, 120px)', fontWeight: 200, lineHeight: 0.9, letterSpacing: '-0.04em', color: '#f0f4f8', marginBottom: '40px' }}>
            Solutions that<br /><span style={{ color: '#3e9dff' }}>move industries</span><br />forward.
          </h1>
          <p data-gsap="fade-up" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(18px, 2vw, 24px)', fontWeight: 300, lineHeight: 1.6, color: '#94a3b8', maxWidth: '640px' }}>
            From data science to cloud infrastructure, we deliver best-of-breed technological solutions that help maintain traditional methods while improving existing ones.
          </p>
        </div>
      </section>

      {/* ─── Services Detail ─── */}
      <section style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: '#0a0e1a', position: 'relative' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div data-gsap="fade-up" style={{ marginBottom: '80px' }}>
            <span className="bf-label" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
              What We Do
            </span>
            <h2 data-gsap="clip-reveal" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 0.95, letterSpacing: '-0.03em', color: '#f0f4f8' }}>
              Four pillars of<br /><GradientText>excellence</GradientText>.
            </h2>
          </div>
          <div>
            {SERVICES.map((s, i) => (
              <div key={i} data-gsap="slide-in" className="process-row" style={{ display: 'grid', gridTemplateColumns: '80px 1fr 2fr', gap: '40px', padding: '48px 0', borderBottom: '1px solid rgba(62,157,255,0.06)', position: 'relative' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(62,157,255,0.01)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
              >
                <div className="row-glow" style={{ position: 'absolute', inset: 0, opacity: 0, transition: 'opacity 0.3s', pointerEvents: 'none' }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, color: '#3e9dff' }}>{s.num}</span>
                </div>
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <h3 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(28px, 3vw, 42px)', fontWeight: 200, color: '#f0f4f8', marginBottom: '16px' }}>{s.title}</h3>
                  <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: '#94a3b8', maxWidth: '400px' }}>{s.desc}</p>
                </div>
                <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '12px' }}>
                  {s.features.map((f, fi) => (
                    <div key={fi} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#3e9dff', opacity: 0.5 }} />
                      <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '13px', fontWeight: 300, color: '#64748b' }}>{f}</span>
                    </div>
                  ))}
                  <div style={{ marginTop: '8px' }}>
                    <div style={{ height: '1px', background: 'rgba(62,157,255,0.08)', position: 'relative' }}>
                      <div data-gsap="bar-fill" data-bar-pct={`${s.pct}%`} style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${s.pct}%`, background: 'linear-gradient(90deg, #3e9dff, #003cb0)', transformOrigin: 'left' }} />
                    </div>
                    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, color: '#64748b', marginTop: '6px' }}>Expertise: {s.pct}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Process ─── */}
      <section style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: '#050810', position: 'relative', overflow: 'hidden' }}>
        <div className="glow-bg" style={{ top: '-300px', left: '50%', transform: 'translateX(-50%)' }} />
        <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div data-gsap="fade-up" style={{ marginBottom: '80px', textAlign: 'center' }}>
            <span className="bf-label" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
              How We Work
              <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
            </span>
            <h2 data-gsap="clip-reveal" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 0.95, letterSpacing: '-0.03em', color: '#f0f4f8' }}>
              From vision to<br />reality, <span style={{ color: '#3e9dff' }}>systematically</span>.
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }} className="process-grid">
            {PROCESS.map((p, i) => (
              <div key={i} data-gsap="slide-in" className="stat-card" style={{ padding: 'clamp(32px, 3vw, 40px)', background: 'rgba(13,19,33,0.4)', border: '1px solid rgba(62,157,255,0.04)', borderRadius: '4px', position: 'relative', overflow: 'hidden', transition: 'border-color 0.5s, box-shadow 0.5s' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.12)'; e.currentTarget.style.boxShadow = '0 8px 60px rgba(0,60,176,0.08)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.04)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div className="card-glow" style={{ position: 'absolute', inset: 0, opacity: 0, transition: 'opacity 0.4s', pointerEvents: 'none' }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, color: '#3e9dff', marginBottom: '24px', display: 'block' }}>{p.num}</span>
                  <h3 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(22px, 2.5vw, 28px)', fontWeight: 200, color: '#f0f4f8', marginBottom: '16px' }}>{p.title}</h3>
                  <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: '#64748b' }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Tech Stack ─── */}
      <section style={{ padding: 'clamp(100px, 14vw, 180px) clamp(24px, 5vw, 80px)', background: '#0a0e1a', position: 'relative' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div data-gsap="fade-up" style={{ marginBottom: '80px' }}>
            <span className="bf-label" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
              Technology Stack
            </span>
            <h2 data-gsap="clip-reveal" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 200, lineHeight: 0.95, letterSpacing: '-0.03em', color: '#f0f4f8' }}>
              Built with the<br /><span style={{ color: '#3e9dff' }}>best tools</span>.
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }} className="tech-grid">
            {TECH_STACK.map((cat, i) => (
              <div key={i} data-gsap="slide-in">
                <h3 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#3e9dff', marginBottom: '24px' }}>{cat.category}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {cat.items.map((item, ii) => (
                    <div key={ii} style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '16px', fontWeight: 200, color: '#94a3b8', padding: '12px 0', borderBottom: '1px solid rgba(62,157,255,0.04)', transition: 'color 0.3s, padding-left 0.3s' }}
                      onMouseEnter={(e) => { e.target.style.color = '#f0f4f8'; e.target.style.paddingLeft = '8px'; }}
                      onMouseLeave={(e) => { e.target.style.color = '#94a3b8'; e.target.style.paddingLeft = '0'; }}
                    >{item}</div>
                  ))}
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
              Ready to <GradientText>transform</GradientText><br />your business?
            </h2>
            <p data-gsap="fade-up" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '16px', fontWeight: 300, lineHeight: 1.7, color: '#94a3b8', maxWidth: '480px', margin: '0 auto 48px' }}>
              Let&apos;s discuss how our services can help you achieve your goals. From concept to deployment, we&apos;re with you every step.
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
