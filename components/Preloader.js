'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const counterRef = useRef(null);
  const barRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.inOut',
          onComplete,
        });
      },
    });

    tl.to(counterRef.current, {
      innerText: 100,
      duration: 2.2,
      snap: { innerText: 1 },
      ease: 'power3.inOut',
    });

    tl.to(barRef.current, {
      scaleX: 1,
      duration: 2.2,
      ease: 'power3.inOut',
    }, 0);

    tl.fromTo(textRef.current, {
      opacity: 0,
      y: 20,
    }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
    }, 0);
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0a0e1a',
      }}
    >
      <div
        ref={textRef}
        style={{
          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
          fontSize: '14px',
          fontWeight: 300,
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          color: '#3e9dff',
          marginBottom: '48px',
        }}
      >
        TweenTech
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '32px' }}>
        <span
          ref={counterRef}
          style={{
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            fontSize: '48px',
            fontWeight: 200,
            color: '#f0f4f8',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          0
        </span>
        <span style={{
          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
          fontSize: '14px',
          fontWeight: 300,
          color: '#64748b',
          letterSpacing: '0.05em',
        }}>%</span>
      </div>

      <div style={{
        width: '200px',
        height: '1px',
        background: 'rgba(62, 157, 255, 0.1)',
        overflow: 'hidden',
        borderRadius: '1px',
      }}>
        <div
          ref={barRef}
          style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(90deg, #003cb0, #3e9dff)',
            transformOrigin: 'left',
            transform: 'scaleX(0)',
          }}
        />
      </div>
    </div>
  );
}
