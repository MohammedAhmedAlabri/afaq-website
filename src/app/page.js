'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Footer from '@/components/Footer';
import Logo from '../../public/pics/logo.png';
import Image from 'next/image';
import { createClient } from '@/utils/Superbase/client';

// ─── Palette ──────────────────────────────────────────────────────────────────
const C = {
  bg:     '#1B3C53',
  card:   '#234C6A',
  border: '#456882',
  sand:   '#D2C1B6',
};


const FEATURED = [
  { id: 7, className: 'row-span-2' },
  { id: 12, className: '' },
  { id: 13, className: '' },
  { id: 17, className: 'col-span-2' },
  { id: 8, className: 'col-span-2' },
];

// ─── Page-level variants ──────────────────────────────────────────────────────
const pageVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const sectionVariant = {
  hidden:   { opacity: 0, y: 20 },
  visible:  { opacity: 1, y: 0, transition: { type: 'spring', damping: 28, stiffness: 180 } },
};

// ─── Skeleton BentoCard ───────────────────────────────────────────────────────
function BentoSkeleton({ className = '' }) {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden animate-pulse ${className}`}
      style={{ background: `${C.border}25`, border: `1px solid ${C.border}35` }}
    />
  );
}

// ─── Homepage ─────────────────────────────────────────────────────────────────
export default function Homepage() {
  const [featuredGames, setFeaturedGames] = useState([]);
  const [loading, setLoading]             = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      const supabase = createClient();
      const ids = FEATURED.map((f) => f.id);

const { data, error } = await supabase
  .from('Projects')
  .select('id, EnName, ArName, Cardbackground, ReleaseDate, Logo, slug')
  .in('id', ids);

      if (!error && data) {
        // Merge Supabase data with the className config, preserving FEATURED order
        const merged = FEATURED.map((slot) => ({
          ...slot,
          game: data.find((g) => g.id === slot.id) ?? null,
        }));
        setFeaturedGames(merged);
      }
      setLoading(false);
    };
    fetchFeatured();
  }, []);

  return (
    <div
      className="w-full font-main min-h-screen lg:h-screen lg:overflow-hidden flex flex-col"
      style={{ background: C.bg }}
      dir="rtl"
      lang="ar"
    >
      <motion.main
        className="flex flex-1 flex-col lg:flex-row gap-3 p-3 lg:min-h-0"
        style={{ direction: 'ltr' }}
        variants={pageVariants}
        initial="hidden"
        animate="visible"
      >
        {/* ══ LEFT PANEL ══ */}
        <motion.div
          variants={sectionVariant}
          className="order-last lg:order-first flex-[3] flex flex-col gap-3 min-w-0 p-2 lg:p-4 lg:pr-2 lg:min-h-0"
        >
          <div
            className="grid grid-cols-2 gap-2 min-h-[560px] lg:flex-1 lg:min-h-0"
            style={{ gridTemplateRows: '1fr 1fr 1fr 1fr' }}
          >
            {loading
              ? FEATURED.map((slot) => (
                  <BentoSkeleton key={slot.id} className={slot.className} />
                ))
              : featuredGames.map((slot) =>
                  slot.game ? (
                    <BentoCard
                      key={slot.id}
                      className={slot.className}
                      img={slot.game.Cardbackground}
                      logo={slot.game.Logo ?? ''}
                      title={slot.game.ArName}
                      date={slot.game.ReleaseDate ?? ''}
                      href={`/Projects/${slot.game.slug}`}
                    />
                  ) : (
                    <BentoSkeleton key={slot.id} className={slot.className} />
                  )
                )}
          </div>

          <div className="shrink-0 h-[130px] sm:h-[120px]">
            <BrowseCard />
          </div>
        </motion.div>

        {/* ══ RIGHT PANEL ══ */}
        <motion.div
          variants={sectionVariant}
          className="order-first lg:order-last flex-[2] flex flex-col gap-3 lg:min-h-0 min-w-0 p-2 lg:p-4 lg:pr-2"
          style={{ direction: 'rtl' }}
        >
          <div className="lg:flex-1 lg:min-h-0">
            <TeamCard />
          </div>
          <div className="shrink-0 h-[130px] sm:h-[120px]">
            <SupportCard />
          </div>
        </motion.div>
      </motion.main>

      <Footer />
    </div>
  );
}

// ─── useCardToggle ─────────────────────────────────────────────────────────────
function useCardToggle() {
  const [active, setActive] = useState(null);
  const bind = (id) => ({
    onMouseEnter: () => setActive(id),
    onMouseLeave: () => setActive(null),
    onTouchStart: (e) => {
      if (active === id) { setActive(null); }
      else { e.preventDefault(); setActive(id); }
    },
  });
  return { bind, isActive: (id) => active === id };
}

const LINKS = [
  {
    sub: 'تعريبات', label: 'رسمية', href: '/Projects?filter=رسمي',
    color: '#D2C1B6', bg: '#1B3C53',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0 3.42 3.42 0 0 0 1.946.806 3.42 3.42 0 0 1 3.138 3.138 3.42 3.42 0 0 0 .806 1.946 3.42 3.42 0 0 1 0 4.438 3.42 3.42 0 0 0-.806 1.946 3.42 3.42 0 0 1-3.138 3.138 3.42 3.42 0 0 0-1.946.806 3.42 3.42 0 0 1-4.438 0 3.42 3.42 0 0 0-1.946-.806 3.42 3.42 0 0 1-3.138-3.138 3.42 3.42 0 0 0-.806-1.946 3.42 3.42 0 0 1 0-4.438 3.42 3.42 0 0 0 .806-1.946 3.42 3.42 0 0 1 3.138-3.138z" />
      </svg>
    ),
  },
  {
    sub: 'تعريبات', label: 'كلاسيكية', href: '/Projects?filter=كلاسيكي',
    color: '#D2C1B6', bg: '#1B3C53',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    sub: 'تعريبات', label: 'هاوية', href: '/Projects?filter=هاوي',
    color: '#D2C1B6', bg: '#1B3C53',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09zM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456z" />
      </svg>
    ),
  },
  {
    sub: 'كل', label: 'التعريبات', href: '/Projects',
    color: '#D2C1B6', bg: '#1B3C53',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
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

// ─── TeamCard ─────────────────────────────────────────────────────────────────
function TeamCard() {
  const NAV_ITEMS = [
    { label: 'من نحن',    href: '/Aboutus' },
    { label: 'تواصل معنا', href: '/Aboutus#contact' },
  ];

  return (
    <div
      className="group relative rounded-xl overflow-hidden h-auto lg:h-full w-full flex flex-col items-center justify-center py-10 lg:py-0"
      style={{
        background: `linear-gradient(145deg, ${C.card} 0%, ${C.bg} 100%)`,
        border: `1px solid ${C.border}40`,
      }}
    >
      <div className="absolute inset-0" style={{ background: `radial-gradient(circle at center, ${C.border}28 0%, transparent 70%)` }} />
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${C.border}80, transparent)` }} />

      <div className="relative z-10 flex flex-col items-center gap-4 px-4">
        <motion.div
          className="relative w-[clamp(60px,16cqi,140px)] aspect-square"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.08, rotate: 2 }}
        >
          <Image src={Logo} alt="Logo" fill className="object-contain" />
        </motion.div>

        <div className="text-center">
          <p className="text-2xl sm:text-4xl font-extrabold" style={{ color: C.sand }}>فريق آفاق التعريب</p>
          <p className="text-base sm:text-xl mt-2 sm:mt-4 mb-2 text-white/80">حيث تتحدث الألعاب لغتك</p>
        </div>

        <div className="flex gap-2.5 lg:opacity-0 lg:translate-y-2 lg:pointer-events-none lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:pointer-events-auto transition-all duration-300 ease-out">
          {NAV_ITEMS.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="px-4 py-2 rounded-full text-base sm:text-[18px] font-bold backdrop-blur-md transition-all duration-200 hover:scale-110"
              style={{ color: C.sand, background: `${C.border}22`, border: `1px solid ${C.border}55` }}
              onMouseEnter={(e) => { e.currentTarget.style.background = `${C.border}44`; e.currentTarget.style.borderColor = `${C.border}99`; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = `${C.border}22`; e.currentTarget.style.borderColor = `${C.border}55`; }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── BrowseCard ───────────────────────────────────────────────────────────────
function BrowseCard() {
  const { bind, isActive } = useCardToggle();
  const active = isActive('browse');

  return (
    <div
      className="relative rounded-xl overflow-hidden h-full w-full cursor-pointer"
      style={{ background: C.card, border: `1px solid ${C.border}40`, WebkitTapHighlightColor: 'transparent' }}
      {...bind('browse')}
      dir="rtl"
    >
      <div className="absolute top-0 inset-x-0 h-[1px]" style={{ background: `linear-gradient(90deg, transparent, ${C.border}90, transparent)` }} />
      <div className="hidden sm:block">
        <Layer visible={!active}>
          <div className="flex items-center gap-[clamp(10px,3cqi,20px)]">
            <IconCircle color="#fb923c">
              <svg className="w-[55%] h-[55%]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </IconCircle>
            <p className="text-[clamp(0.9rem,2.6cqi,1.4rem)] font-extrabold" style={{ color: C.sand }}>تصفح تعريباتنا</p>
          </div>
        </Layer>
      </div>
      <div className={`absolute inset-0 grid grid-cols-2 sm:grid-cols-4 transition-all duration-[260ms] ease-in-out pointer-events-auto ${!active ? 'opacity-100 scale-100 sm:opacity-0 sm:scale-[0.94] sm:pointer-events-none' : 'opacity-100 scale-100'}`}>
        {LINKS.map((item, idx) => (
          <Link
            key={idx}
            href={item.href}
            className="flex flex-col items-center justify-center no-underline relative overflow-hidden gap-[clamp(2px,0.8cqi,5px)] p-[clamp(6px,2cqi,10px)] transition-[background] duration-200"
            style={{ borderRight: idx % 2 === 0 ? `1px solid ${C.border}40` : 'none', borderBottom: idx < 2 ? `1px solid ${C.border}40` : 'none', WebkitTapHighlightColor: 'transparent' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = item.bg)}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: item.color }} />
            <div className="w-[clamp(22px,5cqi,32px)] aspect-square shrink-0" style={{ color: item.color }}>{item.icon}</div>
            <div className="text-center leading-tight">
              <p className="text-[clamp(0.6rem,1.1cqi,1rem)] text-white/80">{item.sub}</p>
              <p className="text-[clamp(0.65rem,1.4cqi,1rem)] font-extrabold mt-0.5" style={{ color: C.sand }}>{item.label}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ─── SupportCard ──────────────────────────────────────────────────────────────
function SupportCard() {
  const { bind, isActive } = useCardToggle();

  return (
    <div
      className="relative rounded-xl overflow-hidden h-full w-full cursor-pointer"
      style={{ background: C.card, border: `1px solid ${C.border}40`, WebkitTapHighlightColor: 'transparent' }}
      {...bind('support')}
    >
      <div className="absolute top-0 inset-x-0 h-[1px]" style={{ background: `linear-gradient(90deg, transparent, ${C.border}90, transparent)` }} />
      <Layer visible={!isActive('support')}>
        <div className="flex items-center gap-[clamp(10px,3cqi,20px)]">
          <IconCircle color="#f472b6" alpha="0.55" bgAlpha="0.08">
            <svg className="w-[55%] h-[55%]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </IconCircle>
          <div className="text-right">
            <p className="text-[clamp(0.9rem,2.6cqi,1.4rem)] font-extrabold" style={{ color: C.sand }}>ادعم الفريق</p>
            <p className="text-sm mt-0.5 font-medium text-white/80">دعمك يساعدنا على الاستمرار</p>
          </div>
        </div>
      </Layer>
      <Layer visible={isActive('support')} style={{ background: `linear-gradient(135deg, ${C.bg} 0%, ${C.card} 100%)` }}>
        <div className="flex items-center gap-[clamp(12px,3cqi,22px)]">
          <div className="w-[clamp(32px,8cqi,46px)] aspect-square rounded-full shrink-0 flex items-center justify-center" style={{ border: '2px solid rgba(236,72,153,0.45)', background: 'rgba(236,72,153,0.1)' }}>
            <svg className="w-1/2 h-1/2 text-pink-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <div className="flex gap-[clamp(6px,2cqi,12px)]">
            <PayBtn href="https://ko-fi.com" bg="#ff5e5b">Ko-fi</PayBtn>
            <PayBtn href="https://paypal.com" bg="#003087">PayPal</PayBtn>
          </div>
        </div>
      </Layer>
    </div>
  );
}

// ─── BentoCard ────────────────────────────────────────────────────────────────
function BentoCard({ img, logo, title, date, href, className = '' }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`relative rounded-2xl overflow-hidden cursor-pointer ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => setTimeout(() => setHovered(false), 800)}
      style={{
        border: `1px solid ${hovered ? C.border + '70' : C.border + '35'}`,
        transition: 'transform 420ms cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 420ms ease, border-color 300ms ease',
        boxShadow: hovered
          ? `0 2px 4px rgba(0,0,0,0.2), 0 12px 40px rgba(27,60,83,0.6), 0 0 0 1px ${C.border}30`
          : `0 1px 3px rgba(0,0,0,0.12)`,
      }}
    >
      <Link href={href} className="block w-full h-full absolute inset-0">
        {img ? (
          <img
            src={img}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ transform: hovered ? 'scale(1.09)' : 'scale(1)', transition: 'transform 700ms cubic-bezier(0.25,0.46,0.45,0.94)' }}
          />
        ) : (
          <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${C.card}, ${C.bg})` }} />
        )}

        <div
          className="absolute inset-0"
          style={{
            background: hovered
              ? `linear-gradient(to top, rgba(27,60,83,0.92) 0%, rgba(27,60,83,0.38) 55%, rgba(27,60,83,0.08) 100%)`
              : `linear-gradient(to top, rgba(27,60,83,0.78) 0%, rgba(27,60,83,0.08) 60%, transparent 100%)`,
            transition: 'background 400ms ease',
          }}
        />

        {logo && (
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
              style={{ maxHeight: '55%', height: 'auto', filter: 'drop-shadow(0 6px 20px rgba(0,0,0,0.6))' }}
            />
          </div>
        )}

        <div
          className="absolute bottom-0 inset-x-0 p-3 sm:p-4"
          style={{ transform: hovered ? 'translateY(0)' : 'translateY(3px)', transition: 'transform 360ms ease' }}
        >
          <h3 className="font-bold text-[14px] sm:text-[16px] leading-snug" dir="rtl" style={{ color: C.sand, opacity: hovered ? 1 : 0.88, transition: 'opacity 300ms ease' }}>
            {title}
          </h3>
          <p className="text-[12px] sm:text-[14px] font-semibold mt-0.5 text-white/80" dir="rtl">
            {date}
          </p>
        </div>
      </Link>
    </div>
  );
}