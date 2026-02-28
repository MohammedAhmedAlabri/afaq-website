'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/navigation';
import Section from '@/components/Section';
import Logo from '../../../public/pics/logo.png';
import Image from 'next/image';
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap');
  .bm * { font-family:'Tajawal',sans-serif; box-sizing:border-box; }
  .bm { min-height:100vh; display:flex; flex-direction:column; }
  .hero-bg { background:linear-gradient(to left,rgba(0,0,0,0.01),rgba(0,0,0,0.35) 60%); }
  .dot { width:10px; height:10px; border-radius:2px; cursor:pointer; }
  .nl { position:relative; }
  .nl::after { content:''; position:absolute; bottom:-2px; left:0; right:0; height:2px; background:#2563eb; transform:scaleX(0); transition:transform .2s; }
  .nl:hover::after { transform:scaleX(1); }
  .ic { border:1.5px solid #2563eb; border-radius:50%; width:52px; height:52px; display:flex; align-items:center; justify-content:center; transition:background .2s; }
  @media(min-width:640px){ .ic{ width:62px; height:62px; } }
  .si { width:28px; height:28px; border:1px solid #aaa; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:11px; color:#555; cursor:pointer; }
  @keyframes fi { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
  .fi { animation:fi .8s ease forwards; }
  .ql:hover .ic { background:#2563eb; }
  .ql:hover .ic svg { stroke:white!important; color:white!important; }
  .mmenu { display:none; flex-direction:column; position:absolute; top:100%; left:0; right:0; background:#fff; border-top:1px solid #e5e7eb; padding:1rem; z-index:100; box-shadow:0 4px 12px rgba(0,0,0,.1); }
  .mmenu.open { display:flex; }
`;



const SLIDES = [
  { bg: 'linear-gradient(135deg,#e8e0d5,#d4c9bc 50%,#c8bba8)', text: <><span className="text-blue-600">Max</span> Payne 2</>, cls: 'text-3xl sm:text-4xl md:text-5xl xl:text-6xl fi' },
  { bg: 'linear-gradient(135deg,#f5f0eb,#e8ddd0)', text: <><span>Red Dead </span><span className="text-blue-600">Redemption</span></>, cls: 'text-3xl sm:text-4xl md:text-5xl' },
  { bg: 'linear-gradient(135deg,#ede8e3,#d9cfc4)', text: <><span></span><span className="text-blue-600">Bully</span></>, cls: 'text-3xl sm:text-4xl md:text-5xl' },
];

function HeroSlider() {
  const [s, setS] = useState(0);
  useEffect(() => { const t = setInterval(() => setS(x => (x + 1) % 3), 4000); return () => clearInterval(t); }, []);
  return (
    <div className="relative overflow-hidden w-full" style={{ height: 'clamp(200px,32vw,400px)' }}>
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

const LINKS = [
  {
    sub: 'تعريبات', label: 'رسمية',
    d: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0 3.42 3.42 0 0 0 1.946.806 3.42 3.42 0 0 1 3.138 3.138 3.42 3.42 0 0 0 .806 1.946 3.42 3.42 0 0 1 0 4.438 3.42 3.42 0 0 0-.806 1.946 3.42 3.42 0 0 1-3.138 3.138 3.42 3.42 0 0 0-1.946.806 3.42 3.42 0 0 1-4.438 0 3.42 3.42 0 0 0-1.946-.806 3.42 3.42 0 0 1-3.138-3.138 3.42 3.42 0 0 0-.806-1.946 3.42 3.42 0 0 1 0-4.438 3.42 3.42 0 0 0 .806-1.946 3.42 3.42 0 0 1 3.138-3.138z'
  },

  {
    sub: 'تعريبات', label: 'كلاسيكية',
    rect: [],
    extra: 'M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25'
  },

  {
    sub: 'تعريبات', label: 'حديثة',
    rect: [],
    extra: 'M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09zM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456z'
  },

  {
    sub: 'كل', label: 'التعريبات',
    rect: [{ x: 3, y: 3, w: 7, h: 7, r: 1 }, { x: 14, y: 3, w: 7, h: 7, r: 1 }, { x: 3, y: 14, w: 7, h: 7, r: 1 }, { x: 14, y: 14, w: 7, h: 7, r: 1 }],
    extra: ''
  },
];
function QuickLinks() {
  return (
    <Section id="Links" background="transparent" padding="" containerSize="full">
      <div className="bg-white border-b border-gray-100 shadow-sm py-4 sm:py-6 w-full">
        <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-4 gap-2 sm:gap-6">
          {LINKS.map(({ sub, label, d, rect, extra }) => (
            <Link key={label} href="#" className="ql flex flex-col items-center gap-1.5 sm:gap-2 group py-1">
              <div className="ic">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  {rect?.map((r, i) => <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} rx={r.r} />)}
                  {d && d.split('M').filter(Boolean).map((seg, i) => <path key={i} strokeLinecap="round" strokeLinejoin="round" d={`M${seg}`} />)}
                  {extra && extra.split('M').filter(Boolean).map((seg, i) => <path key={i} strokeLinecap="round" strokeLinejoin="round" d={`M${seg}`} />)}
                </svg>
              </div>
              <div className="text-center">
                <div className="text-xs text-gray-500 hidden sm:block">{sub}</div>
                <div className="text-xs sm:text-sm font-bold text-gray-800">{label}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}



function PromoCards() {
  return (
    <Section id="cards-featured" background="transparent" padding="sm" containerSize="full">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div
          className={`relative rounded-xl overflow-hidden cursor-pointer group bg-black`}
          style={{ aspectRatio: '16 / 9' }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
            {/* Icon */}
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-pink-500 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 text-pink-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            {/* Text */}
            <div className="flex flex-col items-center gap-1">
              <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-white text-center leading-tight">ادعم الفريق</h2>
              <h4 className="text-xs sm:text-sm font-bold text-white text-center opacity-70">دعمك يساعدنا على الاستمرار</h4>
            </div>
            {/* Buttons */}
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <a
                href="https://ko-fi.com/abdulhaq"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold text-white transition-all"
                style={{ background: '#FF5E5B' }}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M23.881 8.948c-.773-4.085-4.859-4.593-4.859-4.593H.723c-.604 0-.679.798-.679.798s-.082 7.324-.022 11.822c.164 2.424 2.586 2.672 2.586 2.672s8.267-.023 11.966-.049c2.438-.426 2.683-2.566 2.658-3.734 4.352.24 7.422-2.831 6.649-6.916zm-11.062 3.511c-1.246 1.453-4.011 3.976-4.011 3.976s-.121.119-.31.023c-.076-.057-.108-.09-.108-.09-.443-.441-3.218-2.448-4.011-3.335-.791-.887-1.020-2.479-.166-3.641.853-1.162 2.653-1.183 3.911-.265l.358.304.358-.304c1.258-.918 3.059-.897 3.911.265.855 1.162.626 2.754-.932 3.267z" /></svg>
                Ko-fi
              </a>
              <a
                href="https://paypal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold text-white transition-all"
                style={{ background: '#003087' }}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z" /></svg>
                PayPal
              </a>
            </div>
          </div>
        </div>
        <div
          className={`relative rounded-xl overflow-hidden group bg-black`}
          style={{ aspectRatio: '16 / 9' }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-4">
            <div className="relative w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 flex-shrink-0">
              <Image src={Logo} alt="Logo" fill className="object-contain" />
            </div>
            <div className="flex flex-col items-center gap-1">
              <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-white text-center leading-tight">فريق آفاق التعريب</h2>
              <h4 className="text-sm sm:text-lg font-bold text-white text-center opacity-80">حيث تتحدث الألعاب لغتك</h4>
            </div>
          </div>
        </div>
        <div
          className={`relative rounded-xl overflow-hidden cursor-pointer group bg-black`}
          style={{ aspectRatio: '16 / 9' }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
            {/* Icon */}
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-blue-500 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
            </div>
            <div className="flex flex-col items-center gap-1">
              <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-white text-center leading-tight">تواصل معنا</h2>
              <h4 className="text-xs sm:text-sm font-bold text-white text-center opacity-70">نحن هنا للإجابة على استفساراتك</h4>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

const SOCIALS = [
  { label: 'YouTube', icon: <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" /></svg> },
  { label: 'X', icon: <span className="text-xs font-bold">𝕏</span> },
  { label: 'Facebook', icon: <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg> },
];

const FLINKS = ['إخلاء المسؤولية', 'إشعار الخصوصية', 'سياسة المحتوى'];

function Footer() {
  const SocialRow = () => <div className="flex items-center gap-2 flex-wrap">{SOCIALS.map(s => <button key={s.label} className="si" aria-label={s.label}>{s.icon}</button>)}</div>;
  const LinkRow = ({ cls = '' }) => (
    <div className={`flex items-center gap-3 xl:gap-5 text-xs text-gray-500 flex-wrap ${cls}`}>
      {FLINKS.map(l => <Link key={l} href="#" className="hover:text-blue-600 transition-colors whitespace-nowrap">{l}</Link>)}
    </div>
  );
  return (
    <footer className="bg-white border-t border-gray-200 pt-5 pb-4 w-full mt-auto">
      <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="hidden sm:flex items-center justify-between flex-wrap gap-3"><SocialRow /><LinkRow cls="justify-end" /></div>
        <div className="sm:hidden space-y-4"><div className="flex justify-center"><SocialRow /></div><LinkRow cls="justify-center" /></div>
      </div>
      <div className="fixed bottom-6 left-6 z-50">
        <button className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-700 transition-colors" aria-label="Accessibility">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><circle cx="12" cy="4" r="2" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2M9 12H5M19 12h-4" /></svg>
        </button>
      </div>
    </footer>
  );
}

export default function Homepage() {
  return (
    <>
      <style>{css}</style>
      <div className="bm bg-white w-full overflow-x-hidden" dir="rtl" lang="ar">
        <Navbar />
        <main className="flex flex-col flex-1 w-full">
          <HeroSlider />
          <QuickLinks />
          <PromoCards />
        </main>
        <Footer />
      </div>
    </>
  );
}