'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GlitchText({ children, style = {} }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const glitch = () => {
      gsap.to(el, {
        textShadow: '2px 0 #3e9dff, -2px 0 #003cb0',
        duration: 0.05,
        onComplete: () => {
          gsap.to(el, {
            textShadow: '0 0 transparent',
            duration: 0.05,
          });
        },
      });
    };

    const interval = setInterval(() => {
      glitch();
    }, 3000 + Math.random() * 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span ref={ref} style={{ display: 'inline-block', ...style }}>
      {children}
    </span>
  );
}
