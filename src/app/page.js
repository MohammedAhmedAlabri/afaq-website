'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/navigation';
import PromoCards from '@/components/Promocards';
import Footer from '@/components/Footer';



const SLIDES = [
  { bg: 'linear-gradient(135deg,#e8e0d5,#d4c9bc 50%,#c8bba8)', text: <><span className="text-blue-600">Max</span> Payne 2</>, cls: 'text-3xl sm:text-4xl md:text-5xl xl:text-6xl fi' },
  { bg: 'linear-gradient(135deg,#f5f0eb,#e8ddd0)', text: <><span>Red Dead </span><span className="text-blue-600">Redemption</span></>, cls: 'text-3xl sm:text-4xl md:text-5xl' },
  { bg: 'linear-gradient(135deg,#ede8e3,#d9cfc4)', text: <><span></span><span className="text-blue-600">Bully</span></>, cls: 'text-3xl sm:text-4xl md:text-5xl' },
];

function HeroSlider() {
  const [s, setS] = useState(0);
  useEffect(() => { const t = setInterval(() => setS(x => (x + 1) % 3), 4000); return () => clearInterval(t); }, []);
  return (
    <div className="relative overflow-hidden w-full" style={{ aspectRatio: '42 / 9' }}>
      {SLIDES.map(({ bg, text, cls, extra }, i) => (
        <div key={i} className="absolute inset-0 transition-opacity duration-700" style={{ opacity: s === i ? 1 : 0 }}>
          <div className="w-full h-full relative overflow-hidden" style={{ background: bg }}>
            {extra && <>
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to right,rgba(200,190,180,.6),transparent)' }}>
                <div className="relative h-full w-2/5 sm:w-1/3">
                  {[[24, 'h-72', 16], [20, 'h-60', 36], [20, 'h-64', 52]].map(([w, h, l], j) => (
                    <div key={j} className={`w-${w} ${h} bg-gradient-to-t from-gray-700 to-gray-500 rounded-t-full opacity-20 absolute bottom-0`} style={{ left: `${l * 4}px` }} />
                  ))}
                </div>
              </div>
              <div className="hero-bg absolute inset-0" />
              <div className="absolute top-0 left-0 right-0 h-24 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 19px,rgba(100,80,60,.3) 20px),repeating-linear-gradient(90deg,transparent,transparent 19px,rgba(100,80,60,.3) 20px)' }} />
            </>}
            <div className="absolute inset-0 flex items-center justify-end px-6 sm:px-12 lg:px-20 xl:px-28">
              <h1 className={`${cls} font-bold text-gray-900 leading-tight text-right max-w-xl`}>{text}</h1>
            </div>
          </div>
        </div>
      ))}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {[0, 1, 2].map(i => <button key={i} onClick={() => setS(i)} className="dot" style={{ background: s === i ? '#2563eb' : '#9ca3af' }} />)}
      </div>
    </div>
  );
}





export default function Homepage() {
  return (
    <>
      <div className=" bg-white w-full  font-main" dir="rtl" lang="ar">
        <Navbar />
        <main className="flex flex-col flex-1 w-full">
          <HeroSlider />
          <PromoCards />
        </main>
      </div>
              <Footer />

    </>
  );
}