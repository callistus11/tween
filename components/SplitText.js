'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function SplitText({ text, as = 'div', delay = 0, style = {}, charStyle = {} }) {
  const containerRef = useRef(null);
  const Tag = as;

  useEffect(() => {
    const chars = containerRef.current.querySelectorAll('.split-char');
    gsap.fromTo(chars, {
      opacity: 0,
      y: 30,
      rotateX: -60,
    }, {
      opacity: 1,
      y: 0,
      rotateX: 0,
      duration: 0.8,
      stagger: 0.015,
      ease: 'back.out(1.4)',
      delay,
    });
  }, [text, delay]);

  return (
    <Tag ref={containerRef} style={{ perspective: '600px', ...style }}>
      {text.split('').map((char, i) => (
        <span
          key={i}
          className="split-char"
          style={{
            display: 'inline-block',
            transformOrigin: 'bottom center',
            ...charStyle,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </Tag>
  );
}
