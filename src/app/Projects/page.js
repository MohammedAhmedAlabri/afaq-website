'use client'
import { useState, useEffect, Suspense } from "react";
import Navbar from "@/components/navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useSearchParams } from 'next/navigation';
import { createClient } from '@/utils/Superbase/client';
import Image from "next/image";

// ─── Palette ──────────────────────────────────────────────────────────────────
const C = {
  bg:     '#1B3C53',
  card:   '#234C6A',
  border: '#456882',
  sand:   '#D2C1B6',
};

const FILTERS = ["الكل", "هاوي", "رسمي"];

// Show 12 on large screens (4×3), 8 on medium (4×2), 6 on small (3×2)
function useItemsPerPage() {
  const [items, setItems] = useState(12);
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w > 1920)      setItems(12); // xl: 4×3
      else if (w >= 900)  setItems(8);  // md: 4×2
      else                setItems(6);  // sm: 3×2
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return items;
}

// ─── Variants ─────────────────────────────────────────────────────────────────
const pageVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const slideDown = {
  hidden: { opacity: 0, y: -14 },
  show:   { opacity: 1, y: 0, transition: { type: "spring", damping: 30, stiffness: 200 } },
};

const filterBarVariants = {
  hidden: { opacity: 0, y: -8 },
  show: {
    opacity: 1, y: 0,
    transition: { type: "spring", damping: 30, stiffness: 200, staggerChildren: 0.04, delayChildren: 0.05 },
  },
};

const chipVariant = {
  hidden: { opacity: 0, scale: 0.88 },
  show:   { opacity: 1, scale: 1, transition: { type: "spring", damping: 25, stiffness: 300 } },
};

const gridVariants = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.05, delayChildren: 0.02 } },
  exit:   { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};

const cardVariant = {
  hidden: { opacity: 0, scale: 0.94 },
  show:   { opacity: 1, scale: 1, transition: { type: "spring", damping: 25, stiffness: 200 } },
  exit:   { opacity: 0, scale: 0.94, transition: { duration: 0.14, ease: [0.4, 0, 1, 1] } },
};

const paginationVariant = {
  hidden: { opacity: 0, y: 10 },
  show:   { opacity: 1, y: 0, transition: { type: "spring", damping: 30, stiffness: 200 } },
  exit:   { opacity: 0, y: 6, transition: { duration: 0.15 } },
};

// ─── Skeleton Card ─────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <>
      <style>{`
        @keyframes skeletonShimmer {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .skeleton-shimmer { animation: none !important; }
        }
      `}</style>
      <div
        className="relative w-full h-full rounded-2xl overflow-hidden"
        style={{ background: C.card, border: `1px solid ${C.border}35` }}
      >
        <div
          className="skeleton-shimmer absolute inset-0 z-10"
          style={{
            background: `linear-gradient(105deg, transparent 35%, ${C.border}22 50%, transparent 65%)`,
            backgroundSize: '200% 100%',
            animation: 'skeletonShimmer 1.6s ease-in-out infinite',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-3/4" style={{ background: `${C.border}25` }} />
        <div
          className="absolute inset-x-0 bottom-0 h-1/4 p-3 flex flex-col justify-center gap-2"
          style={{ background: `linear-gradient(to top, ${C.card} 0%, ${C.card}EE 60%, transparent 100%)` }}
        >
          <div className="h-3 rounded-full w-3/5" style={{ background: `${C.border}35` }} />
          <div className="flex justify-between items-center gap-2">
            <div className="h-2 rounded-full w-1/4" style={{ background: `${C.border}28` }} />
            <div className="h-2 rounded-full w-1/5" style={{ background: `${C.border}28` }} />
          </div>
        </div>
      </div>
    </>
  );
}

// ─── GameCard ─────────────────────────────────────────────────────────────────
function GameCard({ game }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative w-full h-full rounded-2xl overflow-hidden cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => setTimeout(() => setHovered(false), 800)}
      style={{
        background: C.card,
        border: `1px solid ${hovered ? C.border + '80' : C.border + '35'}`,
        transition: 'border-color 300ms ease',
        boxShadow: hovered
          ? `0 2px 4px rgba(0,0,0,0.2), 0 20px 40px rgba(27,60,83,0.6), 0 0 0 1px ${C.border}30`
          : `0 1px 3px rgba(0,0,0,0.12)`,
      }}
    >
      <Link href={`/Projects/${game.slug}`} className="absolute inset-0 block w-full h-full">
        <Image
          fill
          src={game.Cardbackground}
          alt={game.EnName || "game cover"}
          className="object-cover"
          style={{
            transform: hovered ? 'scale(1.09)' : 'scale(1)',
            filter:    hovered ? 'grayscale(0)' : 'grayscale(0.4)',
            transition: 'transform 700ms cubic-bezier(0.25,0.46,0.45,0.94), filter 500ms ease',
          }}
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: hovered
              ? `linear-gradient(to top, ${C.bg}EC 0%, ${C.bg}60 50%, ${C.bg}10 100%)`
              : `linear-gradient(to top, ${C.bg}CC 0%, ${C.bg}44 50%, transparent 100%)`,
            transition: 'background 400ms ease',
          }}
        />

        {/* Logo overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center backdrop-blur-[2px]"
          style={{
            background: `${C.bg}70`,
            opacity:   hovered ? 1 : 0,
            transform: hovered ? 'scale(1)' : 'scale(0.96)',
            transition: hovered
              ? 'opacity 280ms ease, transform 420ms cubic-bezier(0.34,1.56,0.64,1)'
              : 'opacity 200ms ease, transform 200ms ease',
          }}
        >
          <img
            src={game.Logo}
            className="w-2/3 object-contain"
            alt="logo"
            style={{
              maxHeight: '55%',
              height: 'auto',
              filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.5))',
              transform: hovered ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.88)',
              transition: hovered
                ? 'transform 420ms cubic-bezier(0.34,1.56,0.64,1)'
                : 'transform 200ms ease',
            }}
          />
        </div>

        {/* Bottom Info Panel */}
        <div
          className="absolute bottom-0 inset-x-0 p-3 flex flex-col"
          style={{
            background: `linear-gradient(to top, ${C.card} 0%, ${C.card}EE 60%, transparent 100%)`,
            transform: hovered ? 'translateY(100%)' : 'translateY(0)',
            transition: 'transform 360ms cubic-bezier(0.25,0.46,0.45,0.94)',
          }}
        >
          <h3 className="text-sm font-black leading-tight truncate mt-1" style={{ color: C.sand }}>
            {game.EnName}
          </h3>
          <div className="flex justify-between items-center mt-1">
            <span className="text-[12px] font-bold uppercase text-white/80">{game.Genre}</span>
            <span className="text-[12px] font-bold text-white/80">{game.ReleaseDate}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ─── Inner Content ─────────────────────────────────────────────────────────────
function GamesPageContent() {
  const [search, setSearch]             = useState("");
  const [games, setGames]               = useState([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState(null);
  const searchParams                    = useSearchParams();
  const [activeFilter, setActiveFilter] = useState("الكل");
  const [page, setPage]                 = useState(1);
  const shouldReduceMotion              = useReducedMotion();
  const itemsPerPage                    = useItemsPerPage();

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      const supabase = createClient();
      const { data, error } = await supabase
        .from("Projects")
        .select("*")
        .order('ReleaseDate', { ascending: false });
      if (error) setError(error.message);
      else setGames(data ?? []);
      setLoading(false);
    };
    fetchProjects();
  }, []);

  useEffect(() => {
    const filter = searchParams.get("filter");
    if (filter) { setActiveFilter(filter); setPage(1); }
  }, [searchParams]);

  const filteredGames = games.filter((game) => {
    const matchesSearch =
      game.ArName?.toLowerCase().includes(search.toLowerCase()) ||
      game.EnName?.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = activeFilter === "الكل" || game.Genre === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const totalPages     = Math.max(1, Math.ceil(filteredGames.length / itemsPerPage));
  const paginatedGames = filteredGames.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const handleSearchChange = (e) => { setSearch(e.target.value); setPage(1); };
  const gridKey = `${activeFilter}__${search}__${page}`;

  // Determine column count to match useItemsPerPage breakpoints
  const cols = itemsPerPage === 12 ? 4 : itemsPerPage === 8 ? 4 : 3;
  const rows = itemsPerPage / cols; // always an integer

  return (
    // KEY CHANGE: flex-1 + min-h-0 + overflow-hidden so this panel
    // fills the remaining viewport without creating a scrollbar
    <main className="relative z-10 flex flex-1 min-h-0 overflow-hidden p-3 sm:p-4 md:p-5">
      <motion.div
        className="flex flex-col flex-1 min-h-0 min-w-0 gap-3"
        dir="rtl"
        variants={pageVariants}
        initial="hidden"
        animate="show"
      >
{/* ── Search Bar + Filters Row ── */}
<motion.div
  className="flex items-center gap-2 shrink-0"
  variants={filterBarVariants}
>
  {/* Search input — grows to fill remaining space */}
  <motion.div className="relative flex-1" variants={slideDown}>
    <svg
      className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
      style={{ color: C.border }}
      fill="none" stroke="currentColor" viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
    <input
      type="text"
      placeholder="ابحث عن الألعاب..."
      value={search}
      onChange={handleSearchChange}
      className="w-full pr-10 pl-4 py-2.5 text-black/80 text-sm outline-none transition-all rounded-xl bg-[#D2C1B6]"
      style={{ border: `2px solid ${C.border}50`, caretColor: C.sand }}
      onFocus={(e) => (e.currentTarget.style.borderColor = `${C.border}AA`)}
      onBlur={(e)  => (e.currentTarget.style.borderColor = `${C.border}50`)}
    />
    <style>{`input::placeholder { color: ${C.border}; opacity: 0.7; }`}</style>
  </motion.div>

  {/* Divider */}
  <motion.div
    variants={chipVariant}
    className="h-6 w-px shrink-0"
    style={{ background: `${C.border}40` }}
  />

  {/* Filter chips — no label, icons are self-explanatory */}
  {FILTERS.map((f) => (
    <motion.button
      key={f}
      variants={chipVariant}
      whileHover={shouldReduceMotion ? {} : { scale: 1.06 }}
      whileTap={shouldReduceMotion  ? {} : { scale: 0.94 }}
      onClick={() => { setActiveFilter(f); setPage(1); }}
      className="shrink-0 px-3 py-1.5 rounded-full text-[11px] font-bold transition-all whitespace-nowrap"
      style={{
        background: activeFilter === f ? C.sand : 'transparent',
        color:      activeFilter === f ? C.bg   : C.sand,
        border:     `2px solid ${activeFilter === f ? C.sand : C.border + '55'}`,
      }}
      onMouseEnter={(e) => { if (activeFilter !== f) e.currentTarget.style.borderColor = `${C.border}CC`; }}
      onMouseLeave={(e) => { if (activeFilter !== f) e.currentTarget.style.borderColor = `${C.border}55`; }}
    >
      {f}
    </motion.button>
  ))}
</motion.div>

        {/* ── Error State ── */}
        {error && (
          <div
            className="text-center text-sm py-3 rounded-xl shrink-0"
            style={{ color: '#e57373', background: C.card, border: `1px solid #e5737340` }}
          >
            حدث خطأ أثناء تحميل البيانات: {error}
          </div>
        )}

        {/* ── Card Grid ── KEY: flex-1 min-h-0 so it stretches to fill remaining space */}
        <AnimatePresence mode="wait">
          <motion.div
            key={loading ? "loading" : gridKey}
            className="flex-1 min-h-0"
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${cols}, 1fr)`,
              gridTemplateRows: `repeat(${rows}, 1fr)`,
              gap: '8px',
            }}
            variants={gridVariants}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            {loading ? (
              Array.from({ length: itemsPerPage }).map((_, i) => (
                <motion.div key={i} variants={cardVariant} style={{ minHeight: 0 }}>
                  <SkeletonCard />
                </motion.div>
              ))
            ) : paginatedGames.length > 0 ? (
              paginatedGames.map((game, index) => (
                <motion.div
                  key={`${game.id}-${index}`}
                  variants={cardVariant}
                  style={{ minHeight: 0 }}
                >
                  <GameCard game={game} />
                </motion.div>
              ))
            ) : (
              <motion.p
                className="col-span-full flex items-center justify-center text-sm"
                style={{ color: C.border, gridColumn: `1 / -1` }}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                لا توجد نتائج
              </motion.p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* ── Pagination ── */}
        <AnimatePresence>
          {totalPages > 1 && (
            <motion.div
              className="flex flex-wrap items-center justify-center gap-2 shrink-0 py-1"
              variants={paginationVariant} initial="hidden" animate="show" exit="exit"
            >
              <motion.button
                whileHover={shouldReduceMotion ? {} : { scale: 1.12 }}
                whileTap={shouldReduceMotion  ? {} : { scale: 0.88 }}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                aria-label="الصفحة السابقة"
                className="w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ color: C.sand, border: `2px solid ${C.border}55`, background: 'transparent' }}
                onMouseEnter={(e) => { if (page !== 1) e.currentTarget.style.borderColor = `${C.border}CC`; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = `${C.border}55`; }}
              >‹</motion.button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <motion.button
                  key={p}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.12 }}
                  whileTap={shouldReduceMotion  ? {} : { scale: 0.88 }}
                  onClick={() => setPage(p)}
                  className="w-8 h-8 flex items-center justify-center rounded-full text-[11px] font-bold transition-all"
                  style={{
                    background: page === p ? C.sand : 'transparent',
                    color:      page === p ? C.bg   : C.sand,
                    border:     `2px solid ${page === p ? C.sand : C.border + '55'}`,
                  }}
                  onMouseEnter={(e) => { if (page !== p) e.currentTarget.style.borderColor = `${C.border}CC`; }}
                  onMouseLeave={(e) => { if (page !== p) e.currentTarget.style.borderColor = `${C.border}55`; }}
                >{p}</motion.button>
              ))}

              <motion.button
                whileHover={shouldReduceMotion ? {} : { scale: 1.12 }}
                whileTap={shouldReduceMotion  ? {} : { scale: 0.88 }}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                aria-label="الصفحة التالية"
                className="w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ color: C.sand, border: `2px solid ${C.border}55`, background: 'transparent' }}
                onMouseEnter={(e) => { if (page !== totalPages) e.currentTarget.style.borderColor = `${C.border}CC`; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = `${C.border}55`; }}
              >›</motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}

// ─── Page Export ──────────────────────────────────────────────────────────────
export default function GamesPage() {
  return (
    <div
      className="h-screen w-screen overflow-hidden flex flex-col font-main"
      style={{ background: C.bg, color: C.sand }}
    >
      <Navbar />
      <Suspense
        fallback={
          <main className="flex flex-1 items-center justify-center">
            <span className="text-sm animate-pulse" style={{ color: C.border }}>جاري التحميل...</span>
          </main>
        }
      >
        <GamesPageContent />
      </Suspense>
      <Footer />
    </div>
  );
}