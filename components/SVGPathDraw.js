'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SVGPathDraw({ paths = [], width = 800, height = 100, viewBox, style = {} }) {
  const svgRef = useRef(null);

  useEffect(() => {
    const pathElements = svgRef.current.querySelectorAll('path');
    pathElements.forEach((path) => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: svgRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 0.5,
        },
      });
    });
  }, []);

  return (
    <svg
      ref={svgRef}
      width="100%"
      height={height}
      viewBox={viewBox || `0 0 ${width} ${height}`}
      fill="none"
      style={style}
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          stroke="url(#pathGradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ))}
      <defs>
        <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#003cb0" />
          <stop offset="50%" stopColor="#3e9dff" />
          <stop offset="100%" stopColor="#00d4ff" />
        </linearGradient>
      </defs>
    </svg>
  );
}
