'use client';

export default function MorphingBackground({ style = {} }) {
  return (
    <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0, ...style }}>
      <div style={{
        position: 'absolute',
        width: '500px',
        height: '500px',
        borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
        background: 'radial-gradient(circle, rgba(0, 60, 176, 0.12) 0%, transparent 70%)',
        top: '10%',
        left: '20%',
        animation: 'morph1 12s ease-in-out infinite',
        filter: 'blur(80px)',
      }} />
      <div style={{
        position: 'absolute',
        width: '600px',
        height: '600px',
        borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
        background: 'radial-gradient(circle, rgba(62, 157, 255, 0.08) 0%, transparent 70%)',
        bottom: '20%',
        right: '10%',
        animation: 'morph2 15s ease-in-out infinite',
        filter: 'blur(100px)',
      }} />
      <style jsx global>{`
        @keyframes morph1 {
          0%, 100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; transform: rotate(0deg) scale(1); }
          33% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; transform: rotate(120deg) scale(1.1); }
          66% { border-radius: 50% 50% 30% 70% / 50% 70% 30% 50%; transform: rotate(240deg) scale(0.95); }
        }
        @keyframes morph2 {
          0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; transform: rotate(0deg) scale(1); }
          50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; transform: rotate(180deg) scale(1.05); }
        }
      `}</style>
    </div>
  );
}
