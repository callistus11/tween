'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollProgress() {
  const barRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    gsap.to(barRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    });

    gsap.to(glowRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    });
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 2, zIndex: 9999 }}>
      <div
        ref={glowRef}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, #003cb0, #3e9dff)',
          transformOrigin: 'left',
          transform: 'scaleX(0)',
          filter: 'blur(6px)',
          opacity: 0.6,
        }}
      />
      <div
        ref={barRef}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, #003cb0, #3e9dff, #00d4ff)',
          transformOrigin: 'left',
          transform: 'scaleX(0)',
        }}
      />
    </div>
  );
}
