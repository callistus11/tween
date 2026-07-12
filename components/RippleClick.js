'use client';
import { useEffect } from 'react';

export default function RippleClick() {
  useEffect(() => {
    const onClick = (e) => {
      const ripple = document.createElement('div');
      ripple.style.cssText = `
        position: fixed; left: ${e.clientX}px; top: ${e.clientY}px;
        width: 10px; height: 10px; border-radius: 50%;
        border: 1px solid rgba(62, 157, 255, 0.4);
        pointer-events: none; z-index: 99996;
        transform: translate(-50%, -50%);
      `;
      document.body.appendChild(ripple);

      ripple.animate([
        { width: '10px', height: '10px', opacity: 0.6 },
        { width: '120px', height: '120px', opacity: 0 },
      ], {
        duration: 600,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }).onfinish = () => ripple.remove();
    };

    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, []);

  return null;
}
