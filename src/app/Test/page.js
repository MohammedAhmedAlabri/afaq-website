'use client';
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/navigation';
import logo from '../../../public/pics/logo.png';
import Image from 'next/image';
import CardLayout from '@/components/Projectcard';
const PROJECTS = [
  {
    img: 'https://8upload.com/image/68d4fdd584b7f/red-dead-redemption-2_cMylixL.jpg',
    logo: 'https://8upload.com/image/68d4e7abc80b6/RDR1_AR_White.png',
    title: 'Red Dead Redemption',
    date: '8 من أغسطس 2025',
    span: 'row-span-2',
  },
  {
    img: 'https://8upload.com/image/68d4fdd5d56cc/1076165.png',
    logo: 'https://8upload.com/image/68d4e1a0a2f0e/MAX_PAYNE2_White.png',
    title: 'Max Payne 2',
    date: '24 من أبريل 2025',
  },
  {
    img: 'https://8upload.com/image/68d171b250ab2/main_img012.jpg',
    logo: 'https://8upload.com/image/68d1711cc8a49/7975b25ea615ca52.png',
    title: 'Devil May Cry',
    date: '20 من يونيو 2025',
  },
  {
    img: 'https://8upload.com/image/68d4fdd457a74/9679615-new-report-with-rockstar-games-shares.jpg',
    logo: 'https://8upload.com/image/68d4e7ab5ea57/Bully.png',
    title: 'Bully',
    date: '25 من يوليو 2025',
    span: 'col-span-2',
  },
  {
    img: 'https://8upload.com/image/68d4e7abe2997/wolf.jpg',
    logo: 'https://8upload.com/image/68d4e1a274736/logo.png',
    title: 'The Wolf Among Us',
    date: '31 من أكتوبر 2023',
    span: 'col-span-2',
  },
];

const SOCIALS = [
  {
    label: 'YouTube',
    href: '#',
    color: 'bg-red-500 hover:bg-red-600',
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
      </svg>
    ),
  },
  {
    label: 'X',
    href: '#',
    color: 'bg-black hover:bg-gray-800',
    icon: <span className="text-xs font-black text-white">𝕏</span>,
  },
  {
    label: 'Facebook',
    href: '#',
    color: 'bg-blue-600 hover:bg-blue-700',
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'Discord',
    href: '#',
    color: 'bg-indigo-500 hover:bg-indigo-600',
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.03.056a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
      </svg>
    ),
  },
];

/* ─── Bento Card ────────────────────────────────────────────── */
function BentoCard({ img, logo, title, date, span = '' }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className={`relative rounded-xl overflow-hidden cursor-pointer ${span} border border-black/10 transition-shadow duration-300`}
      style={{ boxShadow: hovered ? '0 8px 24px rgba(0,0,0,0.18)' : '0 1px 4px rgba(0,0,0,0.06)' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={img}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
        style={{ transform: hovered ? 'scale(1.06)' : 'scale(1)' }}
        alt={title}
      />
      <div
        className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity duration-300"
        style={{ opacity: hovered ? 1 : 0 }}
      >
        <img src={logo} className="w-100 object-contain drop-shadow-lg" alt="logo" />
      </div>
      <div className="absolute bottom-0 inset-x-0 px-3 py-2 bg-gradient-to-t from-black/75 to-transparent">
        <p className="text-white font-bold text-xs leading-tight" dir="rtl">{title}</p>
        <p className="text-white/55 text-[9px]" dir="rtl">{date}</p>
      </div>
    </div>
  );
}

const FLINKS = ['إخلاء المسؤولية', 'إشعار الخصوصية', 'سياسة المحتوى'];

function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-3 w-full shrink-0">
      <div className="w-full max-w-screen-2xl mx-auto px-6 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          {SOCIALS.map((s) => (
            <Link key={s.label} href={s.href} aria-label={s.label}
              className={`w-7 h-7 flex items-center justify-center rounded-lg text-white transition-all ${s.color}`}>
              {s.icon}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4 text-[11px] text-gray-400">
          {FLINKS.map((l) => (
            <Link key={l} href="#" className="hover:text-amber-500 transition-colors whitespace-nowrap">{l}</Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function Homepage() {
  return (
    <div className="font-main bg-white w-full h-screen flex flex-col overflow-hidden" dir="rtl" lang="ar">
      <Navbar />

      <main className="flex flex-1 min-h-0 overflow-hidden">

<div className="hidden lg:flex flex-col w-[34%] shrink-0 bg-gradient-to-b from-amber-400 to-amber-500 px-8 py-10 gap-8 relative overflow-hidden">
  
  {/* Decorative Background Element (Optional - subtle faded logo or circle) */}
  <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />

  {/* 1. Header Section */}
  <div className="relative z-10">
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/10 text-black text-[10px] font-bold mb-4 tracking-wide uppercase">
      <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse" />
      فريق رسمي
    </div>
    
    <Image 
      src={logo} 
      className="h-20 w-auto object-contain drop-shadow-sm mb-6" 
      alt="Afaq Logo" 
    />
    
    <h1 className="text-4xl xl:text-5xl font-black text-black leading-tight">
      فريق آفاق <br /> 
      <span className="text-white drop-shadow-sm">التعريب</span>
    </h1>
    
    <p className="text-black/60 font-medium mt-3 max-w-[280px] leading-relaxed">
      نطمح لتقريب العوالم الرقمية إليك، لتكون التجربة أعمق بلسانك العربي.
    </p>
  </div>

{/* 2. Action Bento Grid */}
<div className="grid grid-cols-2 gap-2 relative z-10">

  {/* Card 1 — Full width top */}
  <Link href="#"
    className="group col-span-2 relative flex items-center gap-3 bg-black rounded-2xl p-4 overflow-hidden transition-all duration-300 hover:scale-[1.02]"
  >
    <div className="absolute inset-0 bg-gradient-to-l from-amber-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <div className="w-10 h-10 rounded-xl bg-amber-400 flex items-center justify-center shrink-0">
      <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
      </svg>
    </div>
    <div className="flex-1 relative z-10">
      <p className="font-black text-white text-sm">جميع التعريبات</p>
      <p className="text-white/40 text-[10px] font-medium mt-0.5">تصفّح أرشيفنا الكامل</p>
    </div>
    <svg className="w-4 h-4 text-white/30 group-hover:text-amber-400 -translate-x-1 group-hover:translate-x-0 transition-all duration-300 relative z-10" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  </Link>

  {/* Card 2 — Half */}
  <Link href="#"
    className="group relative flex flex-col justify-between bg-white/20 hover:bg-white/35 border border-white/25 rounded-2xl p-3.5 overflow-hidden transition-all duration-300 hover:scale-[1.03]"
  >
    <div className="w-9 h-9 rounded-xl bg-black/15 group-hover:bg-black/25 flex items-center justify-center transition-colors mb-3">
      <svg className="w-4.5 h-4.5 text-black w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    </div>
    <div>
      <p className="font-black text-black text-xs leading-tight">تواصل معنا</p>
      <p className="text-black/45 text-[9px] font-medium mt-0.5 leading-tight">اقتراح أو انضمام</p>
    </div>
  </Link>

  {/* Card 3 — Half, dark accent */}
  <Link href="#"
    className="group relative flex flex-col justify-between bg-black/20 hover:bg-black/30 border border-black/10 rounded-2xl p-3.5 overflow-hidden transition-all duration-300 hover:scale-[1.03]"
  >
    {/* Subtle animated pulse behind icon */}
    <div className="absolute top-2 right-2 w-16 h-16 bg-red-500/10 rounded-full blur-xl group-hover:bg-red-500/20 transition-colors duration-500" />
    <div className="w-9 h-9 rounded-xl bg-black/20 flex items-center justify-center mb-3 relative z-10">
      <svg className="w-[18px] h-[18px] text-black" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    </div>
    <div className="relative z-10">
      <p className="font-black text-black text-xs leading-tight">ادعم الفريق</p>
      <p className="text-black/45 text-[9px] font-medium mt-0.5 leading-tight">ساهم في استمراريتنا</p>
    </div>
  </Link>
</div>

  {/* 3. Bottom Utility (Optional) */}
  <div className="mt-auto border-t border-black/5 pt-6 relative z-10">
     <div className="flex items-center justify-between text-xs font-bold text-black/40 px-2">
        <span>إصدار الموقع 2.0</span>
        <span className="hover:text-black cursor-pointer transition-colors">عن الفريق</span>
     </div>
  </div>
</div>

        {/* ── RIGHT BENTO PANEL ── */}
        <div className="flex flex-col flex-1 min-w-0 min-h-0 p-5 overflow-hidden">
          <div
            className="grid grid-cols-2 gap-2 h-full"
            style={{ gridTemplateRows: 'repeat(4, 1fr)' }}
          >
            {PROJECTS.map((p) => (
              <BentoCard key={p.title} {...p} />
            ))}
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}