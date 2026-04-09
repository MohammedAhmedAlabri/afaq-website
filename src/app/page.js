'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Footer from '@/components/Footer';
import Logo from '../../public/pics/logo.png';
import Image from 'next/image';

// ─── Palette ────────────────────────────────────────────────────────────────────
const C = {
  bg:     '#1B3C53',   // page background & deepest surfaces
  card:   '#234C6A',   // elevated card / panel fill
  border: '#456882',   // borders, dividers, muted UI
  sand:   '#D2C1B6',   // primary text & warm highlights
};

// ─── Page-level variants ────────────────────────────────────────────────────────
const pageVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const sectionVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', damping: 28, stiffness: 180 },
  },
};

// ─── Homepage ───────────────────────────────────────────────────────────────────
export default function Homepage() {
  return (
    <div
      className="w-full font-main h-screen flex flex-col overflow-hidden"
      style={{ background: C.bg }}
      dir="rtl"
      lang="ar"
    >
      <motion.main
        className="flex flex-1 min-h-0 gap-3 p-3"
        style={{ direction: 'ltr' }}
        variants={pageVariants}
        initial="hidden"
        animate="visible"
      >
        {/* ══ LEFT PANEL ══ */}
        <motion.div variants={sectionVariant} className="flex-[3] flex flex-col gap-3 min-w-0 min-h-0 p-4 pr-2">
          <div
            className="grid grid-cols-2 gap-2 flex-1 min-h-0"
            style={{ gridTemplateRows: '1fr 1fr 1fr 1fr' }}
          >
            <BentoCard
              className="row-span-2"
              img="https://8upload.com/image/68d4fdd584b7f/red-dead-redemption-2_cMylixL.jpg"
              logo="https://8upload.com/image/68d4e7abc80b6/RDR1_AR_White.png"
              title="Red Dead Redemption"
              date="8 من أغسطس 2025"
            />
            <BentoCard
              img="https://8upload.com/image/68d4fdd5d56cc/1076165.png"
              logo="https://8upload.com/image/68d4e1a0a2f0e/MAX_PAYNE2_White.png"
              title="Max Payne 2"
              date="24 من أبريل 2025"
            />
            <BentoCard
              img="https://8upload.com/image/68d171b250ab2/main_img012.jpg"
              logo="https://8upload.com/image/68d1711cc8a49/7975b25ea615ca52.png"
              title="Devil May Cry"
              date="20 من يونيو 2025"
            />
            <BentoCard
              className="col-span-2"
              img="https://8upload.com/image/68d4fdd457a74/9679615-new-report-with-rockstar-games-shares.jpg"
              logo="https://8upload.com/image/68d4e7ab5ea57/Bully.png"
              title="Bully"
              date="25 من يوليو 2025"
            />
            <BentoCard
              className="col-span-2"
              img="https://8upload.com/image/68d4e7abe2997/wolf.jpg"
              logo="https://8upload.com/image/68d4e1a274736/logo.png"
              title="The Wolf Among Us"
              date="31 من أكتوبر 2023"
            />
          </div>

          {/* Browse strip */}
          <div className="shrink-0 h-[120px]">
            <BrowseCard />
          </div>
        </motion.div>

        {/* ══ RIGHT PANEL ══ */}
        <motion.div
          variants={sectionVariant}
          className="flex-[2] flex flex-col gap-3 min-h-0 min-w-0 p-4 pr-2"
          style={{ direction: 'rtl' }}
        >
          <div className="flex-1 min-h-0">
            <TeamCard />
          </div>
          <div className="shrink-0 h-[120px]">
            <SupportCard />
          </div>
        </motion.div>
      </motion.main>

      <Footer />
    </div>
  );
}

// ─── useCardToggle ──────────────────────────────────────────────────────────────
function useCardToggle() {
  const [active, setActive] = useState(null);
  const bind = (id) => ({
    onMouseEnter: () => setActive(id),
    onMouseLeave: () => setActive(null),
    onTouchStart: (e) => {
      if (active !== id) { e.preventDefault(); setActive(id); }
    },
  });
  return { bind, isActive: (id) => active === id };
}

const LINKS = [
  {
    sub: 'تعريبات', label: 'رسمية', href: '/Projects?filter=رسمي',
    color: '#D2C1B6', bg: '#456882',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0 3.42 3.42 0 0 0 1.946.806 3.42 3.42 0 0 1 3.138 3.138 3.42 3.42 0 0 0 .806 1.946 3.42 3.42 0 0 1 0 4.438 3.42 3.42 0 0 0-.806 1.946 3.42 3.42 0 0 1-3.138 3.138 3.42 3.42 0 0 0-1.946.806 3.42 3.42 0 0 1-4.438 0 3.42 3.42 0 0 0-1.946-.806 3.42 3.42 0 0 1-3.138-3.138 3.42 3.42 0 0 0-.806-1.946 3.42 3.42 0 0 1 0-4.438 3.42 3.42 0 0 0 .806-1.946 3.42 3.42 0 0 1 3.138-3.138z" />
      </svg>
    ),
  },
  {
    sub: 'تعريبات', label: 'كلاسيكية', href: '/Projects?filter=كلاسيكي',
    color: '#D2C1B6', bg: '#456882',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    sub: 'تعريبات', label: 'هاوية', href: '/Projects?filter=هاوي',
    color: '#D2C1B6', bg: '#456882',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09zM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456z" />
      </svg>
    ),
  },
  {
    sub: 'كل', label: 'التعريبات', href: '/Projects',
    color: '#D2C1B6', bg: '#456882',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
];

// ─── Helpers ────────────────────────────────────────────────────────────────────
function Layer({ visible, children, style = {} }) {
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center
        gap-[clamp(6px,3cqi,14px)] p-[clamp(10px,3cqi,20px)]
        transition-all duration-[260ms] ease-in-out
        ${visible
          ? 'opacity-100 scale-100 pointer-events-auto'
          : 'opacity-0 scale-[0.94] pointer-events-none'
        }`}
      style={style}
    >
      {children}
    </div>
  );
}

function IconCircle({ color, children, alpha = '0.55', bgAlpha = '0.08' }) {
  return (
    <div
      className="w-[clamp(36px,8cqi,56px)] aspect-square rounded-full shrink-0 flex items-center justify-center"
      style={{
        border: `1.5px solid ${color}${Math.round(parseFloat(alpha) * 255).toString(16).padStart(2, '0')}`,
        background: `${color}${Math.round(parseFloat(bgAlpha) * 255).toString(16).padStart(2, '0')}`,
        color,
      }}
    >
      {children}
    </div>
  );
}

function PayBtn({ href, bg, children }) {
  const [pressed, setPressed] = useState(false);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-1.5 rounded-full font-extrabold no-underline
        text-[clamp(0.7rem,2cqi,1rem)] px-[clamp(12px,3cqi,18px)] py-[clamp(6px,1.5cqi,12px)]
        min-h-[40px] whitespace-nowrap transition-[filter,transform] duration-150"
      style={{
        background: bg,
        color: C.sand,
        WebkitTapHighlightColor: 'transparent',
        filter: pressed ? 'brightness(1.2)' : 'brightness(1)',
        transform: pressed ? 'scale(1.05)' : 'scale(1)',
      }}
      onMouseEnter={() => setPressed(true)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setTimeout(() => setPressed(false), 260)}
    >
      {children}
    </a>
  );
}

// ─── TeamCard ──────────────────────────────────────────────────────────────────
function TeamCard() {
  const NAV_ITEMS = [
    { label: "من نحن", href: "/Aboutus" },
    { label: "تواصل معنا", href: "/Aboutus#contact" },
  ];

  return (
    <div
      className="group relative rounded-xl overflow-hidden h-full w-full flex flex-col items-center justify-center"
      style={{
        background: `linear-gradient(145deg, ${C.card} 0%, ${C.bg} 100%)`,
        border: `1px solid ${C.border}40`,
      }}
    >
      {/* ── Background glow ── */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at center, ${C.border}28 0%, transparent 70%)`,
        }}
      />

      {/* ── Subtle corner accents ── */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(90deg, transparent, ${C.border}80, transparent)` }}
      />

      {/* ── Center Content ── */}
      <div className="relative z-10 flex flex-col items-center gap-5">
        <motion.div
          className="relative w-[clamp(80px,20cqi,140px)] aspect-square"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.08, rotate: 2 }}
        >
          <Image src={Logo} alt="Logo" fill className="object-contain" />
        </motion.div>

        <div className="text-center">
          <p
            className="text-4xl font-extrabold"
            style={{ color: C.sand }}
          >
            فريق آفاق التعريب
          </p>
          <p
            className="text-xl mt-4 mb-2 text-white/80"
          >
            حيث تتحدث الألعاب لغتك
          </p>
        </div>

        {/* ── Navigation ── */}
        <div
          className="flex gap-2.5
            opacity-0 translate-y-2 pointer-events-none
            group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto
            transition-all duration-300 ease-out"
        >
          {NAV_ITEMS.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="px-4 py-2 rounded-full text-[18px] font-bold
                backdrop-blur-md transition-all duration-200 hover:scale-110"
              style={{
                color: C.sand,
                background: `${C.border}22`,
                border: `1px solid ${C.border}55`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${C.border}44`;
                e.currentTarget.style.borderColor = `${C.border}99`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = `${C.border}22`;
                e.currentTarget.style.borderColor = `${C.border}55`;
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── BrowseCard ────────────────────────────────────────────────────────────────
function BrowseCard() {
  const { bind, isActive } = useCardToggle();

  return (
    <div
      className="relative rounded-xl overflow-hidden h-full w-full cursor-pointer"
      style={{
        background: C.card,
        border: `1px solid ${C.border}40`,
        WebkitTapHighlightColor: 'transparent',
      }}
      {...bind('browse')}
      dir="rtl"
    >
      {/* ── Top accent line ── */}
      <div
        className="absolute top-0 inset-x-0 h-[1px]"
        style={{ background: `linear-gradient(90deg, transparent, ${C.border}90, transparent)` }}
      />

      {/* Default face */}
      <Layer visible={!isActive('browse')}>
        <div className="flex items-center gap-[clamp(10px,3cqi,20px)]">
          <IconCircle color="#fb923c">
            <svg className="w-[55%] h-[55%]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
          </IconCircle>
          <p
            className="text-[clamp(0.9rem,2.6cqi,1.4rem)] font-extrabold"
            style={{ color: C.sand }}
          >
            تصفح تعريباتنا
          </p>
        </div>
      </Layer>

      {/* Hover face — 4 links */}
      <div
        className={`absolute inset-0 grid grid-cols-4 transition-all duration-[260ms] ease-in-out
          ${isActive('browse')
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-[0.94] pointer-events-none'
          }`}
      >
        {LINKS.map((item, idx) => (
          <Link
            key={idx}
            href={item.href}
            className="flex flex-col items-center justify-center no-underline relative overflow-hidden
              gap-[clamp(2px,0.8cqi,5px)] p-[clamp(4px,1.5cqi,10px)] transition-[background] duration-200"
            style={{
              borderRight: idx < 3 ? `1px solid ${C.border}40` : 'none',
              WebkitTapHighlightColor: 'transparent',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = item.bg)}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            onTouchStart={(e) => (e.currentTarget.style.background = item.bg)}
            onTouchEnd={(e) => setTimeout(() => { e.currentTarget.style.background = 'transparent'; }, 300)}
          >
            {/* coloured top bar */}
            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: item.color }} />

            {/* icon */}
            <div className="w-[clamp(22px,5cqi,32px)] aspect-square shrink-0" style={{ color: item.color }}>
              {item.icon}
            </div>

            {/* label */}
            <div className="text-center leading-tight">
              <p
                className="text-[clamp(0.5rem,1.1cqi,1rem)] text-white/80"
              >
                {item.sub}
              </p>
              <p
                className="text-[clamp(0.55rem,1.4cqi,1rem)] font-extrabold mt-0.5"
                style={{ color: C.sand }}
              >
                {item.label}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ─── SupportCard ───────────────────────────────────────────────────────────────
function SupportCard() {
  const { bind, isActive } = useCardToggle();

  return (
    <div
      className="relative rounded-xl overflow-hidden h-full w-full cursor-pointer"
      style={{
        background: C.card,
        border: `1px solid ${C.border}40`,
        WebkitTapHighlightColor: 'transparent',
      }}
      {...bind('support')}
    >
      {/* ── Top accent line ── */}
      <div
        className="absolute top-0 inset-x-0 h-[1px]"
        style={{ background: `linear-gradient(90deg, transparent, ${C.border}90, transparent)` }}
      />

      {/* Default face */}
      <Layer visible={!isActive('support')}>
        <div className="flex items-center gap-[clamp(10px,3cqi,20px)]">
          <IconCircle color="#f472b6" alpha="0.55" bgAlpha="0.08">
            <svg className="w-[55%] h-[55%]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </IconCircle>
          <div className="text-right">
            <p
              className="text-[clamp(0.9rem,2.6cqi,1.4rem)] font-extrabold"
              style={{ color: C.sand }}
            >
              ادعم الفريق
            </p>
            <p
              className="text-sm mt-0.5 font-medium text-white/80"
            >
              دعمك يساعدنا على الاستمرار
            </p>
          </div>
        </div>
      </Layer>

      {/* Hover face */}
      <Layer
        visible={isActive('support')}
        style={{
          background: `linear-gradient(135deg, ${C.bg} 0%, ${C.card} 100%)`,
        }}
      >
        <div className="flex items-center gap-[clamp(12px,3cqi,22px)]">
          {/* icon */}
          <div
            className="w-[clamp(32px,8cqi,46px)] aspect-square rounded-full shrink-0 flex items-center justify-center"
            style={{
              border: '2px solid rgba(236,72,153,0.45)',
              background: 'rgba(236,72,153,0.1)',
            }}
          >
            <svg className="w-1/2 h-1/2 text-pink-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          {/* buttons */}
          <div className="flex gap-[clamp(6px,2cqi,12px)]">
            <PayBtn href="https://ko-fi.com" bg="#ff5e5b">
              <svg className="w-[1.1em] h-[1.1em] shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.881 8.948c-.773-4.085-4.859-4.593-4.859-4.593H.723c-.604 0-.679.798-.679.798s-.082 7.324-.022 11.822c.164 2.424 2.586 2.672 2.586 2.672s8.267-.023 11.966-.049c2.438-.426 2.683-2.566 2.658-3.734 4.352.24 7.422-2.831 6.649-6.916zm-11.062 3.511c-1.246 1.453-4.011 3.976-4.011 3.976s-.121.119-.31.023c-.076-.057-.108-.09-.108-.09-.443-.441-3.218-2.448-4.011-3.335-.791-.887-1.02-2.479-.166-3.641.853-1.162 2.653-1.183 3.911-.265l.358.304.358-.304c1.258-.918 3.059-.897 3.911.265.855 1.162.626 2.754-.932 3.267z" />
              </svg>
              Ko-fi
            </PayBtn>
            <PayBtn href="https://paypal.com" bg="#003087">
              <svg className="w-[1.1em] h-[1.1em] shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z" />
              </svg>
              PayPal
            </PayBtn>
          </div>
        </div>
      </Layer>
    </div>
  );
}

// ─── BentoCard ─────────────────────────────────────────────────────────────────
function BentoCard({ img, logo, title, date, className = '' }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`relative rounded-2xl overflow-hidden cursor-pointer ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${hovered ? C.border + '70' : C.border + '35'}`,
        transition: 'transform 420ms cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 420ms ease, border-color 300ms ease',
        boxShadow: hovered
          ? `0 2px 4px rgba(0,0,0,0.2), 0 12px 40px rgba(27,60,83,0.6), 0 0 0 1px ${C.border}30`
          : `0 1px 3px rgba(0,0,0,0.12)`,
        willChange: 'transform',
      }}
    >
      <Link href="/Test3" className="block w-full h-full absolute inset-0">

        {/* ── Background image ── */}
        <img
          src={img}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            transform: hovered ? 'scale(1.09)' : 'scale(1)',
            transition: 'transform 700ms cubic-bezier(0.25,0.46,0.45,0.94)',
          }}
        />

        {/* ── Gradient — navy-tinted overlay ── */}
        <div
          className="absolute inset-0"
          style={{
            background: hovered
              ? `linear-gradient(to top, rgba(27,60,83,0.92) 0%, rgba(27,60,83,0.38) 55%, rgba(27,60,83,0.08) 100%)`
              : `linear-gradient(to top, rgba(27,60,83,0.78) 0%, rgba(27,60,83,0.08) 60%, transparent 100%)`,
            transition: 'background 400ms ease',
          }}
        />

        {/* ── Logo ── */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.88)',
            transition: hovered
              ? 'opacity 280ms ease, transform 420ms cubic-bezier(0.34,1.56,0.64,1)'
              : 'opacity 200ms ease, transform 200ms ease',
          }}
        >
          <img
            src={logo}
            className="object-contain w-125"
            alt="logo"
            style={{
              maxHeight: '55%',
              height: 'auto',
              filter: 'drop-shadow(0 6px 20px rgba(0,0,0,0.6))',
            }}
          />
        </div>

        {/* ── Bottom text ── */}
        <div
          className="absolute bottom-0 inset-x-0 p-4"
          style={{
            transform: hovered ? 'translateY(0)' : 'translateY(3px)',
            transition: 'transform 360ms ease',
          }}
        >
          <h3
            className="font-bold text-[16px] leading-snug"
            dir="rtl"
            style={{
              color: C.sand,
              opacity: hovered ? 1 : 0.88,
              transition: 'opacity 300ms ease',
            }}
          >
            {title}
          </h3>
          <p
            className="text-[14px] font-semibold mt-0.5 text-white/80"
            dir="rtl"
            style={{
              transition: 'color 300ms ease',
            }}
          >
            {date}
          </p>
        </div>

        {/* ── Corner indicator ── */}
        <div
          className="absolute top-3 left-3"
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translate(0,0)' : 'translate(-5px,5px)',
            transition: 'opacity 280ms ease 40ms, transform 320ms cubic-bezier(0.34,1.4,0.64,1) 40ms',
          }}
        >
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center"
            style={{
              background: `${C.border}30`,
              backdropFilter: 'blur(10px)',
              border: `1px solid ${C.border}60`,
            }}
          >
            <svg
              className="w-3.5 h-3.5"
              style={{ color: C.sand }}
              viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth={2.5}
              strokeLinecap="round" strokeLinejoin="round"
            >
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </div>
        </div>

      </Link>
    </div>
  );
}