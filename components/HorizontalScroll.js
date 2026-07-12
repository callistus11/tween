'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalScroll({ children, style = {} }) {
  const containerRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    const totalWidth = inner.scrollWidth - container.offsetWidth;

    gsap.to(inner, {
      x: -totalWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: `+=${totalWidth}`,
        scrub: 0.5,
        pin: true,
      },
    });
  }, []);

  return (
    <div ref={containerRef} style={{ overflow: 'hidden', ...style }}>
      <div ref={innerRef} style={{ display: 'flex', width: 'fit-content' }}>
        {children}
      </div>
    </div>
  );
}
