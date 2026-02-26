'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/navigation';
import Section from '@/components/Section';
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
  useEffect(() => { const t = setInterval(() => setS(x => (x+1)%3), 4000); return () => clearInterval(t); }, []);
  return (
    <div className="relative overflow-hidden w-full" style={{ height:'clamp(200px,32vw,400px)' }}>
      {SLIDES.map(({ bg, text, cls, extra }, i) => (
        <div key={i} className="absolute inset-0 transition-opacity duration-700" style={{ opacity: s===i ? 1 : 0 }}>
          <div className="w-full h-full relative overflow-hidden" style={{ background: bg }}>
            {extra && <>
              <div className="absolute inset-0" style={{ background:'linear-gradient(to right,rgba(200,190,180,.6),transparent)' }}>
                <div className="relative h-full w-2/5 sm:w-1/3">
                  {[[24,'h-72',16],[20,'h-60',36],[20,'h-64',52]].map(([w,h,l],j) => (
                    <div key={j} className={`w-${w} ${h} bg-gradient-to-t from-gray-700 to-gray-500 rounded-t-full opacity-20 absolute bottom-0`} style={{ left:`${l*4}px` }}/>
                  ))}
                </div>
              </div>
              <div className="hero-bg absolute inset-0"/>
              <div className="absolute top-0 left-0 right-0 h-24 opacity-20" style={{ backgroundImage:'repeating-linear-gradient(0deg,transparent,transparent 19px,rgba(100,80,60,.3) 20px),repeating-linear-gradient(90deg,transparent,transparent 19px,rgba(100,80,60,.3) 20px)' }}/>
            </>}
            <div className="absolute inset-0 flex items-center justify-end px-6 sm:px-12 lg:px-20 xl:px-28">
              <h1 className={`${cls} font-bold text-gray-900 leading-tight text-right max-w-xl`}>{text}</h1>
            </div>
          </div>
        </div>
      ))}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {[0,1,2].map(i => <button key={i} onClick={() => setS(i)} className="dot" style={{ background: s===i ? '#2563eb' : '#9ca3af' }}/>)}
      </div>
    </div>
  );
}

const LINKS = [
  { sub:'تعريبات', label:'رسمية',
    d:'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0 3.42 3.42 0 0 0 1.946.806 3.42 3.42 0 0 1 3.138 3.138 3.42 3.42 0 0 0 .806 1.946 3.42 3.42 0 0 1 0 4.438 3.42 3.42 0 0 0-.806 1.946 3.42 3.42 0 0 1-3.138 3.138 3.42 3.42 0 0 0-1.946.806 3.42 3.42 0 0 1-4.438 0 3.42 3.42 0 0 0-1.946-.806 3.42 3.42 0 0 1-3.138-3.138 3.42 3.42 0 0 0-.806-1.946 3.42 3.42 0 0 1 0-4.438 3.42 3.42 0 0 0 .806-1.946 3.42 3.42 0 0 1 3.138-3.138z' },

  { sub:'تعريبات', label:'كلاسيكية',
    rect:[],
    extra:'M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25' },

  { sub:'تعريبات', label:'حديثة',
    rect:[],
    extra:'M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09zM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456z' },

  { sub:'كل', label:'التعريبات',
    rect:[{ x:3,y:3,w:7,h:7,r:1 },{ x:14,y:3,w:7,h:7,r:1 },{ x:3,y:14,w:7,h:7,r:1 },{ x:14,y:14,w:7,h:7,r:1 }],
    extra:'' },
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
                {rect?.map((r,i) => <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} rx={r.r}/>)}
                {d && d.split('M').filter(Boolean).map((seg,i) => <path key={i} strokeLinecap="round" strokeLinejoin="round" d={`M${seg}`}/>)}
                {extra && extra.split('M').filter(Boolean).map((seg,i) => <path key={i} strokeLinecap="round" strokeLinejoin="round" d={`M${seg}`}/>)}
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

const CARDS = [
  { bg: 'linear-gradient(135deg,#e8e0d5,#d4c5b0)', span: '', content: "c" },
  { bg: 'linear-gradient(135deg,#c8b89a,#b5a080)', span: '', content: "A" },
  { bg: 'linear-gradient(135deg,#1a1a2e,#2d2d44)', span: '', content: "B" },
];

function PromoCards() {
  return (
      <Section id="cards-featured" background="transparent" padding="sm" containerSize="full">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {CARDS.map(({ bg, span, content }, i) => (
          <div
            key={i}
            className={`relative rounded-xl overflow-hidden cursor-pointer group ${span}`}
            style={{ background: bg, aspectRatio: '16 / 9' }}
          >
            {content}
          </div>
        ))}
      </div>
    </Section>
  );
}

const SOCIALS = [
  { label:'YouTube', icon:<svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg> },
  { label:'X', icon:<span className="text-xs font-bold">𝕏</span> },
  { label:'Facebook', icon:<svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
];

const FLINKS = ['إخلاء المسؤولية','إشعار الخصوصية','سياسة المحتوى'];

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
        <div className="hidden sm:flex items-center justify-between flex-wrap gap-3"><SocialRow/><LinkRow cls="justify-end"/></div>
        <div className="sm:hidden space-y-4"><div className="flex justify-center"><SocialRow/></div><LinkRow cls="justify-center"/></div>
      </div>
      <div className="fixed bottom-6 left-6 z-50">
        <button className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-700 transition-colors" aria-label="Accessibility">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><circle cx="12" cy="4" r="2"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2M9 12H5M19 12h-4"/></svg>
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
        <Navbar/>
        <main className="flex flex-col flex-1 w-full">
          <HeroSlider/>
          <QuickLinks/>
          <PromoCards/>
        </main>
        <Footer/>
      </div>
    </>
  );
}