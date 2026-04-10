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

// ─── Palette ──────────────────────────────────────────────────────────────────
const C = {
  bg:     '#1B3C53',
  card:   '#234C6A',
  border: '#456882',
  sand:   '#D2C1B6',
};

// ─── Shimmer Skeleton ─────────────────────────────────────────────────────────
function Skeleton({ className, style }) {
  return (
    <div
      className={`rounded-xl overflow-hidden relative ${className}`}
      style={{ background: `${C.border}22`, ...style }}
    >
      <motion.div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(105deg, transparent 30%, ${C.border}55 50%, transparent 70%)`,
          backgroundSize: '200% 100%',
        }}
        animate={{ backgroundPositionX: ['200%', '-200%'] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}

// ─── Skeleton Layout ──────────────────────────────────────────────────────────
function PageSkeleton() {
  return (
    <motion.div
      className="flex flex-col flex-1 min-h-0 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-8 py-6 shrink-0">
        <Skeleton className="h-4 w-28" />
        <div className="flex flex-col items-end gap-2">
          <Skeleton className="h-9 w-52" />
        </div>
      </div>

      {/* Main row */}
      <div className="flex gap-4 px-8 flex-1 min-h-0 overflow-hidden">
        {/* Gallery skeleton */}
        <div
          className="flex-1 rounded-xl overflow-hidden relative flex flex-col"
          style={{ background: C.card, border: `1px solid ${C.border}50` }}
        >
          <Skeleton className="flex-1 rounded-none" />
          {/* Thumbnail strip */}
          <div className="flex gap-2 p-3 shrink-0">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-14 flex-1 rounded-lg" />
            ))}
          </div>
        </div>

        {/* Info panel skeleton */}
        <div
          className="w-[340px] rounded-xl flex flex-col"
          style={{ background: C.card, border: `1px solid ${C.border}50` }}
        >
          {/* Header */}
          <div className="px-5 py-4 flex justify-center shrink-0" style={{ borderBottom: `1px solid ${C.border}30` }}>
            <Skeleton className="h-5 w-36" />
          </div>
          {/* Credit rows */}
          <div className="flex-1 p-5 flex flex-col gap-5">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex flex-col gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-40" />
              </div>
            ))}
          </div>
          {/* Button area */}
          <div className="px-4 pb-4 flex justify-center">
            <Skeleton className="h-9 w-32 rounded-full" />
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="flex gap-4 px-8 pt-2 pb-4 h-[210px] shrink-0">
        {/* Additional info skeleton */}
        <div
          className="flex-1 rounded-xl flex flex-col"
          style={{ background: C.card, border: `1px solid ${C.border}50` }}
        >
          <div className="px-6 py-3 shrink-0" style={{ borderBottom: `1px solid ${C.border}30` }}>
            <Skeleton className="h-5 w-36" />
          </div>
          <div className="flex-1 px-6 py-4 grid grid-cols-3 gap-x-8 gap-y-4 content-center">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex flex-col gap-2">
                <Skeleton className="h-3 w-14" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
          </div>
        </div>

        {/* Download skeleton */}
        <div
          className="w-[340px] rounded-xl flex flex-col items-center"
          style={{ background: C.card, border: `1px solid ${C.border}50` }}
        >
          <div className="px-6 py-3 w-full text-center shrink-0" style={{ borderBottom: `1px solid ${C.border}30` }}>
            <Skeleton className="h-6 w-32 mx-auto" />
          </div>
          <div className="flex-1 flex items-center justify-center gap-3">
            <Skeleton className="h-10 w-28 rounded-lg" />
            <Skeleton className="h-10 w-28 rounded-lg" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page Entry Variants ──────────────────────────────────────────────────────
const pageVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
  },
};

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function GamePage() {
  const { id } = useParams();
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
      const { data, error } = await supabase
        .from("Projects")
        .select("*")
        .eq("id", id)
        .single();

      if (error) setError(error.message);
      else setGame(data);
      setLoading(false);
    };
    fetchGame();
  }, [id]);

  const screenshots = Array.isArray(game?.Screenshot)
    ? game.Screenshot
    : game?.Screenshot ? [game.Screenshot] : [];

  const credit_type = Array.isArray(game?.credit_type)
    ? game.credit_type
    : game?.credit_type ? [game.credit_type] : [];

  const creditee = Array.isArray(game?.Creditee)
    ? game.Creditee
    : game?.Creditee ? [game.Creditee] : [];

  const DownloadLink = Array.isArray(game?.DownloadLink)
    ? game.DownloadLink
    : game?.DownloadLink ? [game.DownloadLink] : [];

  const Download_Platform = Array.isArray(game?.Download_Platform)
    ? game.Download_Platform
    : game?.Download_Platform ? [game.Download_Platform] : [];

  const GAME = game ? {
    name:        game.EnName,
    nameAr:      game.ArName,
    version:     game.Status   ?? "—",
    year:        game.Year     ?? "—",
    platform:    game.Platform ?? "—",
    status:      game.Status   ?? "—",
    size:        game.Size     ?? "—",
    team:        game.Team     ?? "—",
    description: game.Description ?? "",
    article:     game.Article     ?? "",
    screenshots,
    credit_type,
    creditee,
    DownloadLink,
    Download_Platform,
  } : null;

  return (
    <div
      className="font-main h-screen w-screen flex flex-col overflow-hidden"
      style={{ background: C.bg, color: C.sand }}
    >
      <Navbar />

      {/* ── Error ── */}
      {error && (
        <div className="flex-1 flex items-center justify-center text-sm" style={{ color: '#e57373' }}>
          حدث خطأ أثناء التحميل: {error}
        </div>
      )}

      {/* ── Skeleton / Content with AnimatePresence swap ── */}
      <AnimatePresence mode="wait">
        {loading ? (
          <PageSkeleton key="skeleton" />
        ) : (
          GAME && (
            <motion.div
              key="content"
              className="flex flex-col flex-1 min-h-0 overflow-hidden"
              variants={pageVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Top bar */}
              <motion.div
                variants={itemVariants}
                className="flex items-baseline justify-between px-8 py-6 shrink-0"
              >
                <span className="text-l tracking-widest uppercase" style={{ color: C.sand }}>
                  {GAME.platform} · {GAME.year}
                </span>
                <div className="flex flex-col items-end">
                  <h1 className="text-4xl font-bold leading-none" style={{ color: C.sand }}>
                    {GAME.nameAr}
                  </h1>
                </div>
              </motion.div>

              {/* Main row */}
              <motion.div
                variants={itemVariants}
                className="flex gap-4 px-8 flex-1 min-h-0 overflow-hidden scrollbar-hide"
              >
                {/* Gallery */}
                <motion.div
                  initial={{ flexGrow: 1, maxWidth: 2100, opacity: 1 }}
                  animate={{
                    flexGrow:  expanded ? 0 : 1,
                    maxWidth:  expanded ? 0 : 2100,
                    opacity:   expanded ? 0 : 1,
                  }}
                  transition={{ duration, ease }}
                  className="relative flex flex-col rounded-xl overflow-hidden grain min-w-0"
                  style={{ background: C.card, border: `1px solid ${C.border}50` }}
                >
                  <GameGallery GAME={GAME} />
                </motion.div>

                {/* Info panel */}
                <motion.div
                  dir="rtl"
                  initial={{ minWidth: 340, maxWidth: 340, flexGrow: 0 }}
                  animate={{
                    flexGrow: expanded ? 1 : 0,
                    minWidth: expanded ? 0 : 340,
                    maxWidth: expanded ? 9999 : 340,
                  }}
                  transition={{ duration, ease }}
                  className="relative flex flex-col rounded-xl overflow-hidden grain"
                  style={{ background: C.card, border: `1px solid ${C.border}50` }}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  {/* Header */}
                  <div className="px-3 py-3 shrink-0 text-center">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={expanded ? "expanded-title" : "collapsed-title"}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease }}
                        className="tracking-[0.2em] text-xl"
                        style={{ color: C.sand }}
                      >
                        {expanded ? "مقال المشروع" : "عمل على المشروع"}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  {/* Scrollable body */}
                  <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 scrollbar-hide">
                    <AnimatePresence initial={false}>
                      {!expanded && (
                        <motion.div
                          key="collapsed-info"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease }}
                          className="flex flex-col gap-4 overflow-hidden"
                        >
                          {GAME.credit_type.map((type, index) => (
                            <div key={index} className="flex flex-col gap-0.5">
                              <p className="text-lg leading-relaxed text-white/75">{type}</p>
                              <p className="text-lg leading-relaxed text-white/75">{GAME.creditee[index]}</p>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          key="expanded-article"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ delay: 0.2, duration: 0.25 }}
                          className="pt-4 flex flex-col gap-3"
                          style={{ borderTop: `1px solid ${C.border}40` }}
                        >
                          {GAME.article ? (
                            <p className="text-base leading-loose whitespace-pre-wrap text-white/80">
                              {GAME.article}
                            </p>
                          ) : (
                            <p className="text-sm text-white/40 text-center pt-4">
                              لا يوجد مقال لهذا المشروع
                            </p>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Expand / Collapse button */}
                  <AnimatePresence>
                    {(isHovered || expanded) && (
                      <motion.div
                        key="btn-footer"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2, ease }}
                        className="relative shrink-0"
                      >
                        <div
                          className="absolute -top-10 left-0 right-0 h-10 pointer-events-none"
                          style={{ background: `linear-gradient(to top, ${C.card}, transparent)` }}
                        />
                        <div className="px-4 pb-4 pt-2 flex justify-center">
                          <motion.button
                            onClick={() => setExpanded((prev) => !prev)}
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
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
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
                            >
                              ↑
                            </motion.span>
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>

              {/* Bottom row */}
              <motion.div
                variants={itemVariants}
                className="flex gap-4 px-8 pt-2 pb-4 h-[210px] shrink-0"
              >
                {/* Additional info */}
                <div
                  className="relative flex flex-col rounded-xl overflow-hidden grain flex-1"
                  style={{ background: C.card, border: `1px solid ${C.border}50` }}
                >
                  <div
                    className="px-6 py-3 shrink-0"
                    style={{ borderBottom: `1px solid ${C.border}30` }}
                    dir="rtl"
                  >
                    <span className="text-xl tracking-[0.2em] uppercase" style={{ color: C.sand }}>
                      معلومات إضافية
                    </span>
                  </div>
                  <div
                    className="flex-1 overflow-y-auto px-6 py-3 flex flex-col justify-center"
                    dir="rtl"
                  >
                    <div className="grid grid-cols-3 gap-x-8 gap-y-4">
                      {[
                        { label: "المنصة",   value: GAME.platform },
                        { label: "الإصدار",  value: GAME.version  },
                        { label: "الحجم",    value: GAME.size     },
                        { label: "الحالة",   value: GAME.status   },
                        { label: "السنة",    value: GAME.year     },
                        { label: "عمل عليه", value: GAME.team     },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex flex-col gap-1.5">
                          <span className="text-xs uppercase tracking-widest">{label}</span>
                          <span className="text-sm font-bold text-white/80">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Download section */}
                <div
                  className="relative flex flex-col rounded-xl items-center overflow-hidden grain w-[340px]"
                  style={{ background: C.card, border: `1px solid ${C.border}50` }}
                >
                  <div
                    className="px-6 py-3 shrink-0 text-center w-full"
                    style={{ borderBottom: `1px solid ${C.border}30` }}
                    dir="rtl"
                  >
                    <span className="text-2xl tracking-[0.2em] uppercase" style={{ color: C.sand }}>
                      تحميل التعريب
                    </span>
                  </div>
                  <div className="flex-1 flex items-center gap-3 px-5" dir="rtl">
                    {GAME.DownloadLink.length > 0 ? (
                      <>
                        <motion.button
                          onClick={() => setDownloadOpen(true)}
                          whileHover={{ scale: 1.04, boxShadow: `0 8px 24px rgba(210,193,182,0.2)` }}
                          whileTap={{ scale: 0.96 }}
                          transition={{ type: "spring", stiffness: 340, damping: 22 }}
                          className="text-base font-bold px-6 py-2.5 rounded-lg flex items-center gap-2 whitespace-nowrap"
                          style={{ background: C.sand, color: C.bg }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = "#C4B3A8")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = C.sand)}
                        >
                          <span>⬇</span>
                          <span>تحميل</span>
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
                      <Link
                        href="https://www.youtube.com/watch?v=LjyijG9vDz8"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <motion.button
                          whileHover={{ scale: 1.04, borderColor: C.sand, color: C.sand }}
                          whileTap={{ scale: 0.96 }}
                          transition={{ type: "spring", stiffness: 340, damping: 22 }}
                          className="text-base px-4 py-2 rounded-lg whitespace-nowrap transition-all"
                          style={{ border: `1px solid ${C.border}80`, color: C.sand, background: 'transparent' }}
                        >
                          لكيفية التثبيت
                        </motion.button>
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}