'use client';
import { useRef } from 'react';
import gsap from 'gsap';

export default function TiltCard({ children, style = {} }) {
  const cardRef = useRef(null);
  const shineRef = useRef(null);

  const onMouseMove = (e) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    gsap.to(card, {
      rotateX,
      rotateY,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 800,
    });

    if (shineRef.current) {
      gsap.to(shineRef.current, {
        background: `radial-gradient(circle at ${x}px ${y}px, rgba(62, 157, 255, 0.08) 0%, transparent 60%)`,
        duration: 0.3,
      });
    }
  };

  const onMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        position: 'relative',
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      {children}
      <div
        ref={shineRef}
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
