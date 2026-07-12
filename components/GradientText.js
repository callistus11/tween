'use client';

export default function GradientText({ children, style = {}, gradient }) {
  const bg = gradient || 'linear-gradient(135deg, #3e9dff, #00d4ff, #003cb0, #3e9dff)';

  return (
    <span
      style={{
        background: bg,
        backgroundSize: '200% auto',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        animation: 'shimmer 4s linear infinite',
        ...style,
      }}
    >
      {children}
    </span>
  );
}
