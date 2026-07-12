'use client';
import { useEffect } from 'react';

export default function CursorTrail() {
  useEffect(() => {
    const dots = [];
    const maxDots = 20;

    const createDot = (x, y) => {
      const dot = document.createElement('div');
      dot.style.cssText = `
        position: fixed; left: ${x}px; top: ${y}px;
        width: 4px; height: 4px; border-radius: 50%;
        background: #3e9dff; pointer-events: none; z-index: 99997;
        box-shadow: 0 0 8px rgba(62, 157, 255, 0.5);
        transform: translate(-50%, -50%);
      `;
      document.body.appendChild(dot);
      dots.push(dot);

      if (dots.length > maxDots) {
        const old = dots.shift();
        old.remove();
      }

      dots.forEach((d, i) => {
        const scale = (i + 1) / dots.length;
        const opacity = (i + 1) / dots.length * 0.5;
        d.style.transform = `translate(-50%, -50%) scale(${scale})`;
        d.style.opacity = opacity;
      });
    };

    let throttled = false;
    const onMouseMove = (e) => {
      if (throttled) return;
      throttled = true;
      setTimeout(() => { throttled = false; }, 30);
      createDot(e.clientX, e.clientY);
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      dots.forEach((d) => d.remove());
    };
  }, []);

  return null;
}
