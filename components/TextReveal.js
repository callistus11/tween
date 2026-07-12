'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TextReveal({ children, as = 'div', delay = 0, style = {}, className = '' }) {
  const containerRef = useRef(null);
  const Tag = as;

  useEffect(() => {
    const words = containerRef.current.querySelectorAll('.reveal-word');
    gsap.fromTo(words, {
      yPercent: 110,
      opacity: 0,
    }, {
      yPercent: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.06,
      ease: 'power3.out',
      delay,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    });
  }, [delay]);

  const text = typeof children === 'string' ? children : '';
  const words = text.split(' ');

  return (
    <Tag ref={containerRef} style={{ overflow: 'hidden', ...style }} className={className}>
      {words.map((word, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden' }}>
          <span
            className="reveal-word"
            style={{
              display: 'inline-block',
              transform: 'translateY(110%)',
              marginRight: '0.3em',
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
