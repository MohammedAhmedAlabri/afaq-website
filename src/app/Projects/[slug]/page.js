'use client'

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { createClient } from '@/utils/Superbase/client';
import Navbar from "@/components/navigation";
import Footer from "@/components/Footer";
import GameGallery from "@/components/Gameslider";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import DownloadModal from "@/components/DownloadModal";


const C = {
  bg:     '#1B3C53',
  card:   '#234C6A',
  border: '#456882',
  sand:   '#D2C1B6',
};

function Skeleton({ className, style }) {
  return (
    <div className={`rounded-xl overflow-hidden relative ${className}`} style={{ background: `${C.border}22`, ...style }}>
      <motion.div
        className="absolute inset-0"
        style={{ background: `linear-gradient(105deg, transparent 30%, ${C.border}55 50%, transparent 70%)`, backgroundSize: '200% 100%' }}
        animate={{ backgroundPositionX: ['200%', '-200%'] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}

function PageSkeleton() {
  return (
    <motion.div className="flex flex-col flex-1 min-h-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
      <div className="flex items-center justify-between px-4 md:px-8 py-4 md:py-6 shrink-0">
        <Skeleton className="h-4 w-20 md:w-28" />
        <Skeleton className="h-8 md:h-9 w-36 md:w-52" />
      </div>
      <div className="flex flex-col md:flex-row gap-4 px-4 md:px-8 flex-1 min-h-0">
        <div className="flex-1 rounded-xl overflow-hidden relative flex flex-col" style={{ background: C.card, border: `1px solid ${C.border}50` }}>
          <Skeleton className="flex-1 rounded-none" />
          <div className="flex gap-2 p-3 shrink-0">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-10 md:h-14 flex-1 rounded-lg" />)}
          </div>
        </div>
        <div className="w-full md:w-[340px] rounded-xl flex flex-col shrink-0" style={{ background: C.card, border: `1px solid ${C.border}50` }}>
          <div className="px-5 py-4 flex justify-center shrink-0" style={{ borderBottom: `1px solid ${C.border}30` }}><Skeleton className="h-5 w-36" /></div>
          <div className="flex-1 p-5 flex flex-col gap-5">
            {[...Array(3)].map((_, i) => <div key={i} className="flex flex-col gap-2"><Skeleton className="h-4 w-24" /><Skeleton className="h-4 w-40" /></div>)}
          </div>
          <div className="px-4 pb-4 flex justify-center"><Skeleton className="h-9 w-32 rounded-full" /></div>
        </div>
      </div>
      {/* Bottom skeleton — only shown at 1920px+ */}
      <div className="hidden min-[1920px]:flex flex-col md:flex-row gap-4 px-4 md:px-8 pt-2 pb-4 shrink-0">
        <div className="flex-1 rounded-xl flex flex-col" style={{ background: C.card, border: `1px solid ${C.border}50` }}>
          <div className="px-6 py-3 shrink-0" style={{ borderBottom: `1px solid ${C.border}30` }}><Skeleton className="h-5 w-36" /></div>
          <div className="px-6 py-4 grid grid-cols-3 gap-x-8 gap-y-4">
            {[...Array(6)].map((_, i) => <div key={i} className="flex flex-col gap-2"><Skeleton className="h-3 w-14" /><Skeleton className="h-4 w-20" /></div>)}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const pageVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } },
};

export default function GamePage({ params }) {
  const { id } = useParams();
  const { slug } = useParams();
  const [game, setGame]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const [expanded, setExpanded]   = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [downloadOpen, setDownloadOpen] = useState(false);

  const ease     = [0.4, 0, 0.2, 1];
  const duration = 0.6;

  useEffect(() => {
    const fetchGame = async () => {
      const supabase = createClient();
      const { data, error } = await supabase.from("Projects").select("*").eq("slug", slug).single();
      if (error) setError(error.message);
      else setGame(data);
      setLoading(false);
    };
    fetchGame();
  }, [slug]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const screenshots       = Array.isArray(game?.Screenshot)        ? game.Screenshot        : game?.Screenshot        ? [game.Screenshot]        : [];
  const credit_type       = Array.isArray(game?.credit_type)       ? game.credit_type       : game?.credit_type       ? [game.credit_type]       : [];
  const creditee          = Array.isArray(game?.Creditee)          ? game.Creditee          : game?.Creditee          ? [game.Creditee]          : [];
  const DownloadLink      = Array.isArray(game?.DownloadLink)      ? game.DownloadLink      : game?.DownloadLink      ? [game.DownloadLink]      : [];
  const Download_Platform = Array.isArray(game?.Download_Platform) ? game.Download_Platform : game?.Download_Platform ? [game.Download_Platform] : [];

const GAME = game ? {
    name: game.EnName, nameAr: game.ArName,
    version: game.Status ?? "—", year: game.Year ?? "—", platform: game.Platform ?? "—",
    status: game.Status ?? "—", size: game.Size ?? "—", team: game.Team ?? "—",
    description: game.Description ?? "", article: game.Article ?? "",
    screenshots, credit_type, creditee, DownloadLink, Download_Platform,
    youtubeId: game.youtubeId ?? null,  // ← just pass the ID directly
  } : null;

  return (
    <div
      className="font-main flex flex-col min-h-dvh md:h-dvh md:overflow-hidden w-screen"
      style={{ background: C.bg, color: C.sand }}
    >
      <Navbar />

      {/* Scrollable on mobile, overflow-hidden on desktop */}
      <div className="flex flex-col flex-1 min-h-0 overflow-y-auto md:overflow-hidden mb-4">

        {error && (
          <div className="flex-1 flex items-center justify-center text-sm px-4 text-center" style={{ color: '#e57373' }}>
            حدث خطأ أثناء التحميل: {error}
          </div>
        )}

        <AnimatePresence mode="wait">
          {loading ? (
            <PageSkeleton key="skeleton" />
          ) : GAME && (
            <motion.div
              key="content"
              className="flex flex-col flex-1 min-h-0"
              variants={pageVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Top bar */}
              <motion.div
                variants={itemVariants}
                className="flex items-baseline justify-between px-4 md:px-8 py-4 md:py-6 shrink-0 gap-3"
              >
                <span className="text-xs md:text-sm lg:text-base tracking-widest uppercase shrink-0" style={{ color: C.sand }}>
                  {GAME.platform} · {GAME.year}
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-none" style={{ color: C.sand }}>
                  {GAME.nameAr}
                </h1>
              </motion.div>

              {/* Main row */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col md:flex-row md:flex-nowrap gap-4 px-4 md:px-8 flex-1 min-h-0"
              >
                {/* Gallery */}
                <motion.div
                  initial={{ flexGrow: 1, maxWidth: 2100, opacity: 1 }}
                  animate={{
                    flexGrow: (!isMobile && expanded) ? 0 : 1,
                    maxWidth: (!isMobile && expanded) ? 0 : "100%",
                    opacity:  (!isMobile && expanded) ? 0 : 1,
                  }}
                  transition={{ duration, ease }}
                  className="relative flex flex-col rounded-xl overflow-hidden grain min-w-0 min-h-0 h-full w-full"
                >
                  <GameGallery GAME={GAME} />
                </motion.div>

                {/* Info panel — now includes download at the bottom */}
                <motion.div
                  dir="rtl"
                  initial={false}
                  animate={{
                    flex: expanded ? "1 0" : "1 400px"
                  }}
                  transition={{ duration, ease }}
                  className="relative flex flex-col rounded-xl min-w-0 overflow-hidden grain"
                  style={{ background: C.card, border: `1px solid ${C.border}50` }}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  {/* Panel header */}
                  <div className="px-3 py-3 shrink-0 text-center">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={expanded ? "exp" : "col"}
                        initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -2 }}
                        transition={{ duration: 0.2, ease }}
                        className="tracking-[0.2em] text-base md:text-xl"
                        style={{ color: C.sand }}
                      >
                        {expanded ? "مقال المشروع" : "عمل على المشروع"}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  {/* Scrollable credits / article */}
                  <div className="flex-1 overflow-y-auto p-4 md:p-5 flex flex-col gap-4 scrollbar-hide">
                    <AnimatePresence initial={false}>
                      {!expanded && (
                        <motion.div
                          key="credits"
                          initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease }}
                          className="flex flex-col gap-4 overflow-hidden"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3">
                            {GAME.credit_type.map((type, i) => (
                              <div key={i} className="flex flex-col gap-0.5">
                                <p className="text-sm md:text-base lg:text-lg leading-relaxed text-white/60">{type}</p>
                                <p className="text-sm md:text-base lg:text-lg leading-relaxed text-white/80 font-medium">{GAME.creditee[i]}</p>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <AnimatePresence initial={false}>
                      
                      {expanded && (
                        <motion.div
                          key="article"
                          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                          transition={{ delay: 0.2, duration: 0.25 }}
                          className="pt-4 flex flex-col gap-3"
                          style={{ borderTop: `1px solid ${C.border}40` }}
                        >
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3">
                            {GAME.credit_type.map((type, i) => (
                              <div key={i} className="flex flex-col-1 gap-4">
                                <p className="text-sm md:text-base lg:text-lg leading-relaxed text-white/60">{type}:</p>
                                <p className="text-sm md:text-base lg:text-lg leading-relaxed text-white/80 font-medium">{GAME.creditee[i]}</p>
                              </div>
                            ))}
                          </div>
                          {GAME.article
                            ? <p className="text-base md:text-lg font-medium leading-loose whitespace-pre-wrap text-white/80">{GAME.article}</p>
                            : <p className="text-sm text-white/40 text-center pt-4">لا يوجد مقال لهذا المشروع</p>
                          }
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Expand button */}
                  <div className="relative shrink-0">
                    <div className="absolute -top-10 left-0 right-0 h-10 pointer-events-none"
                      style={{ background: `linear-gradient(to top, ${C.card}, transparent)` }} />
                    <div className="px-4 pt-2 pb-2 flex justify-center">
                      <motion.button
                        onClick={() => setExpanded(p => !p)}
                        className="relative flex items-center gap-2.5 px-5 py-2 rounded-full overflow-hidden cursor-pointer select-none"
                        style={{ border: `1px solid ${C.border}70` }}
                        whileHover={{ scale: 1.05, borderColor: C.sand }}
                        whileTap={{ scale: 0.92 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      >
                        <motion.span
                          className="absolute inset-0 rounded-full"
                          style={{ background: C.sand, originX: expanded ? "left" : "right" }}
                          animate={{ scaleX: expanded ? 0 : 1 }}
                          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                        />
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={expanded ? "less" : "more"}
                            initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.15 }}
                            className="relative z-10 text-xs tracking-widest font-semibold uppercase"
                            style={{ color: expanded ? C.sand : C.bg }}
                          >
                            {expanded ? "عرض أقل" : "عرض المزيد"}
                          </motion.span>
                        </AnimatePresence>
                        <motion.span
                          className="relative z-10 text-xs leading-none"
                          animate={{ rotate: expanded ? 180 : 0, color: expanded ? C.sand : C.bg }}
                          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                        >↑</motion.span>
                      </motion.button>
                    </div>
                  </div>

                  {/* ── Download — merged into info panel ── */}
                  <div
                    className="shrink-0 px-4 pb-4 pt-3 flex items-center justify-center gap-3"
                    style={{ borderTop: `1px solid ${C.border}30` }}
                  >
                    {GAME.DownloadLink.length > 0 ? (
                      <>
                        <motion.button
                          onClick={() => setDownloadOpen(true)}
                          whileHover={{ scale: 1.04, boxShadow: `0 8px 24px rgba(210,193,182,0.2)` }}
                          whileTap={{ scale: 0.96 }}
                          transition={{ type: "spring", stiffness: 340, damping: 22 }}
                          className="text-sm md:text-base font-bold px-5 md:px-6 py-2 md:py-2.5 rounded-lg flex items-center gap-2 whitespace-nowrap"
                          style={{ background: C.sand, color: C.bg }}
                          onMouseEnter={e => e.currentTarget.style.background = "#C4B3A8"}
                          onMouseLeave={e => e.currentTarget.style.background = C.sand}
                        >
                          <span>⬇</span><span>تحميل التعريب</span>
                        </motion.button>
                        <DownloadModal
                          open={downloadOpen}
                          onClose={() => setDownloadOpen(false)}
                          platforms={GAME.Download_Platform}
                          links={GAME.DownloadLink}
                          C={C}
                        />
                      </>
                    ) : (
                      <span className="text-sm text-white/40">رابط التحميل غير متوفر</span>
                    )}
                    {game.DownloadLink && (
                      <Link href="https://www.youtube.com/watch?v=LjyijG9vDz8" target="_blank" rel="noopener noreferrer">
                        <motion.button
                          whileHover={{ scale: 1.04, borderColor: C.sand, color: C.sand }}
                          whileTap={{ scale: 0.96 }}
                          transition={{ type: "spring", stiffness: 340, damping: 22 }}
                          className="text-sm md:text-base px-3 md:px-4 py-2 rounded-lg whitespace-nowrap transition-all"
                          style={{ border: `1px solid ${C.border}80`, color: C.sand, background: 'transparent' }}
                        >
                          لكيفية التثبيت
                        </motion.button>
                      </Link>
                    )}
                  </div>
                </motion.div>
              </motion.div>

              {/* ── Bottom row — extra info only, visible at 1920px+ ── */}
              <motion.div
                variants={itemVariants}
                className="hidden min-[1920px]:flex flex-row gap-4 px-8 pt-2 pb-4 shrink-0 h-[210px]"
              >
                <div
                  className="relative flex flex-col rounded-xl overflow-hidden grain flex-1"
                  style={{ background: C.card, border: `1px solid ${C.border}50` }}
                >
                  <div className="px-6 py-3 shrink-0" style={{ borderBottom: `1px solid ${C.border}30` }} dir="rtl">
                    <span className="text-xl tracking-[0.2em] uppercase" style={{ color: C.sand }}>معلومات إضافية</span>
                  </div>
                  <div className="overflow-y-auto px-6 py-3 flex items-center flex-1" dir="rtl">
                    <div className="grid grid-cols-3 gap-x-8 gap-y-4 w-full">
                      {[
                        { label: "المنصة",   value: GAME.platform },
                        { label: "الإصدار",  value: GAME.version  },
                        { label: "الحجم",    value: GAME.size     },
                        { label: "الحالة",   value: GAME.status   },
                        { label: "السنة",    value: GAME.year     },
                        { label: "عمل عليه", value: GAME.team     },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex flex-col gap-1.5">
                          <span className="text-xs uppercase tracking-widest opacity-60">{label}</span>
                          <span className="text-sm font-bold text-white/80">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Footer />
    </div>
  );
}

