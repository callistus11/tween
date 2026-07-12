'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxLayer({ children, speed = 0.5, style = {} }) {
  const ref = useRef(null);

  useEffect(() => {
    gsap.to(ref.current, {
      y: (1 - speed) * 200,
      ease: 'none',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.5,
      },
    });
  }, [speed]);

  return (
    <div ref={ref} style={style}>
      {children}
    </div>
  );
}
