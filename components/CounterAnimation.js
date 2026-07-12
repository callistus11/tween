'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CounterAnimation({ end, suffix = '', prefix = '', duration = 2 }) {
  const ref = useRef(null);
  const valueRef = useRef(null);

  useEffect(() => {
    const obj = { val: 0 };
    gsap.to(obj, {
      val: end,
      duration,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      onUpdate: () => {
        if (valueRef.current) {
          valueRef.current.innerText = prefix + Math.floor(obj.val) + suffix;
        }
      },
    });
  }, [end, suffix, prefix, duration]);

  return (
    <span ref={ref}>
      <span ref={valueRef}>{prefix}0{suffix}</span>
    </span>
  );
}
