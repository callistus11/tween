'use client';
import { useState } from 'react';
import Navigation from '../../components/Navigation';
import PageEffects from '../../components/PageEffects';
import GradientText from '../../components/GradientText';
import MagneticButton from '../../components/MagneticButton';

const CONTACT_INFO = [
  { label: 'Email', value: 'hello@tweentech.com', icon: '@' },
  { label: 'Phone', value: '+233 (0) 302 123 456', icon: '#' },
  { label: 'Location', value: 'Accra, Ghana', icon: '*' },
];

const OFFICES = [
  { city: 'Accra', country: 'Ghana', type: 'Headquarters', address: '14 Independence Ave, Accra', timezone: 'GMT+0' },
  { city: 'Lagos', country: 'Nigeria', type: 'Regional Office', address: '22 Adeola Odeku St, Victoria Island', timezone: 'GMT+1' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageEffects>
      <Navigation activePage="contact" />

      {/* ─── Hero ─── */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', padding: '0 clamp(24px, 5vw, 80px)' }}>
        <div className="glow-bg" style={{ bottom: '-200px', left: '-200px' }} />
        <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', paddingTop: '72px' }}>
          <div data-gsap="fade-up" style={{ marginBottom: '16px' }}>
            <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
              Get In Touch
            </span>
          </div>
          <h1 data-gsap="clip-reveal" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(52px, 8vw, 120px)', fontWeight: 200, lineHeight: 0.9, letterSpacing: '-0.04em', color: '#f0f4f8', marginBottom: '40px' }}>
            Let&apos;s start a<br /><GradientText>conversation</GradientText>.
          </h1>
          <p data-gsap="fade-up" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: 'clamp(18px, 2vw, 24px)', fontWeight: 300, lineHeight: 1.6, color: '#94a3b8', maxWidth: '640px' }}>
            We envision a world where technology and innovation work hand in hand with humanity. Let&apos;s create that synergy together.
          </p>
        </div>
      </section>

      {/* ─── Contact Form + Info ─── */}
      <section style={{ padding: 'clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px)', background: '#0a0e1a', position: 'relative' }}>
        <div className="contact-grid" style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(40px, 6vw, 80px)' }}>
          {/* Left — Form */}
          <div data-gsap="fade-left">
            <span className="bf-label" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
              <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
              Send a Message
            </span>

            {submitted ? (
              <div style={{ padding: '80px 0', textAlign: 'center' }}>
                <div data-gsap="scale-in" style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'linear-gradient(135deg, rgba(0,60,176,0.3), rgba(62,157,255,0.2))', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3e9dff" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                </div>
                <h3 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '28px', fontWeight: 200, color: '#f0f4f8', marginBottom: '16px' }}>Message Sent</h3>
                <p style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '15px', fontWeight: 300, color: '#64748b' }}>We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {[
                  { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name' },
                  { key: 'email', label: 'Email Address', type: 'email', placeholder: 'you@company.com' },
                  { key: 'company', label: 'Company', type: 'text', placeholder: 'Company name (optional)' },
                ].map((f) => (
                  <div key={f.key}>
                    <label style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#64748b', display: 'block', marginBottom: '8px' }}>{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      style={{ width: '100%', padding: '14px 16px', background: 'rgba(13,19,33,0.6)', border: '1px solid rgba(62,157,255,0.08)', borderRadius: '4px', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '15px', fontWeight: 300, color: '#f0f4f8', outline: 'none', transition: 'border-color 0.3s' }}
                      onFocus={(e) => e.target.style.borderColor = 'rgba(62,157,255,0.2)'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(62,157,255,0.08)'}
                    />
                  </div>
                ))}
                <div>
                  <label style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#64748b', display: 'block', marginBottom: '8px' }}>Service Interest</label>
                  <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                    style={{ width: '100%', padding: '14px 16px', background: 'rgba(13,19,33,0.6)', border: '1px solid rgba(62,157,255,0.08)', borderRadius: '4px', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '15px', fontWeight: 300, color: form.service ? '#f0f4f8' : '#64748b', outline: 'none', transition: 'border-color 0.3s', appearance: 'none', cursor: 'pointer' }}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(62,157,255,0.2)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(62,157,255,0.08)'}
                  >
                    <option value="" disabled>Select a service</option>
                    <option value="data-science">Data Science</option>
                    <option value="software">Software Development</option>
                    <option value="training">Training &amp; Mentorship</option>
                    <option value="cloud">Cloud Infrastructure</option>
                    <option value="consulting">Consulting</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#64748b', display: 'block', marginBottom: '8px' }}>Message</label>
                  <textarea rows={5} placeholder="Tell us about your project..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{ width: '100%', padding: '14px 16px', background: 'rgba(13,19,33,0.6)', border: '1px solid rgba(62,157,255,0.08)', borderRadius: '4px', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '15px', fontWeight: 300, color: '#f0f4f8', outline: 'none', transition: 'border-color 0.3s', resize: 'vertical' }}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(62,157,255,0.2)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(62,157,255,0.08)'}
                  />
                </div>
                <div data-gsap="scale-in">
                  <MagneticButton>
                    <button type="submit" data-cursor-hover style={{ padding: '18px 56px', background: 'linear-gradient(135deg, #003cb0, #3e9dff)', borderRadius: '4px', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#fff', display: 'inline-block', boxShadow: '0 8px 40px rgba(0,60,176,0.25)', transition: 'box-shadow 0.5s, transform 0.3s', cursor: 'pointer' }}
                      onMouseEnter={(e) => e.target.style.boxShadow = '0 12px 60px rgba(62,157,255,0.35)'}
                      onMouseLeave={(e) => e.target.style.boxShadow = '0 8px 40px rgba(0,60,176,0.25)'}
                    >Send Message</button>
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>

          {/* Right — Contact Info */}
          <div data-gsap="fade-right">
            <span className="bf-label" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3e9dff', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
              <span style={{ width: '32px', height: '1px', background: '#3e9dff' }} />
              Contact Information
            </span>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', marginBottom: '64px' }}>
              {CONTACT_INFO.map((c, i) => (
                <div key={i} data-gsap="slide-in" className="process-row" style={{ padding: '24px 0', borderBottom: '1px solid rgba(62,157,255,0.06)', position: 'relative' }}>
                  <div className="row-glow" style={{ position: 'absolute', inset: 0, opacity: 0, transition: 'opacity 0.3s', pointerEvents: 'none' }} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px', position: 'relative', zIndex: 1 }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid rgba(62,157,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '14px', fontWeight: 300, color: '#3e9dff' }}>{c.icon}</span>
                    </div>
                    <div>
                      <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#64748b', marginBottom: '4px' }}>{c.label}</div>
                      <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '16px', fontWeight: 300, color: '#f0f4f8' }}>{c.value}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h3 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#f0f4f8', marginBottom: '32px' }}>Offices</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }} className="offices-grid">
                {OFFICES.map((o, i) => (
                  <div key={i} data-gsap="slide-in" className="stat-card" style={{ padding: '28px', background: 'rgba(13,19,33,0.3)', border: '1px solid rgba(62,157,255,0.04)', borderRadius: '4px', position: 'relative', overflow: 'hidden', transition: 'border-color 0.4s' }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(62,157,255,0.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(62,157,255,0.04)'}
                  >
                    <div className="card-glow" style={{ position: 'absolute', inset: 0, opacity: 0, transition: 'opacity 0.4s', pointerEvents: 'none' }} />
                    <div style={{ position: 'relative', zIndex: 1 }}>
                      <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '18px', fontWeight: 300, color: '#f0f4f8', marginBottom: '4px' }}>{o.city}</div>
                      <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '12px', fontWeight: 400, color: '#3e9dff', marginBottom: '12px' }}>{o.type}</div>
                      <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '13px', fontWeight: 300, color: '#64748b', lineHeight: 1.6 }}>{o.address}</div>
                      <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 400, color: '#64748b', marginTop: '8px', letterSpacing: '0.08em' }}>{o.timezone}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '48px' }}>
              <h3 style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '11px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#f0f4f8', marginBottom: '20px' }}>Follow Us</h3>
              <div style={{ display: 'flex', gap: '16px' }}>
                {['Twitter', 'LinkedIn', 'GitHub'].map((s) => (
                  <a key={s} href="#" style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid rgba(62,157,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'border-color 0.3s, background 0.3s' }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.2)'; e.currentTarget.style.background = 'rgba(62,157,255,0.04)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(62,157,255,0.08)'; e.currentTarget.style.background = 'transparent'; }}
                  >
                    <span style={{ fontSize: '12px', fontWeight: 500, color: '#64748b' }}>{s[0]}</span>
                  </a>
                ))}
              </div>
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
