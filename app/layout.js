'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import './globals.css';

const CustomCursor = dynamic(() => import('../components/CustomCursor'), { ssr: false });
const ScrollProgress = dynamic(() => import('../components/ScrollProgress'), { ssr: false });
const Preloader = dynamic(() => import('../components/Preloader'), { ssr: false });

export default function RootLayout({ children }) {
  const [loaded, setLoaded] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    setLoaded(true);
    document.body.style.cursor = 'none';
  }, []);

  return (
    <html lang="en">
      <body>
        {loaded && <CustomCursor />}
        {loaded && !preloaderDone && (
          <Preloader onComplete={() => setPreloaderDone(true)} />
        )}
        {preloaderDone && <ScrollProgress />}
        <div className="film-grain" />
        {children}
      </body>
    </html>
  );
}
