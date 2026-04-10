'use client'

import Navbar from "@/components/navigation";
import Footer from "@/components/Footer";
import GameGallery from "@/components/Gameslider";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Palette ────────────────────────────────────────────────────────────────────
const C = {
  bg:     '#1B3C53',
  card:   '#234C6A',
  border: '#456882',
  sand:   '#D2C1B6',
};

const GAME = {
  name: "Red Dead Redemption",
  nameAr: "ريد ديد ريدمبشن",
  version: "1.0",
  year: "2010",
  platform: "PC",
  status: "مكتمل",
  size: "2.4 GB",
  team: "فريق آفاق التعريب",
  description:
    "تعريب كامل للعبة Red Dead Redemption، يشمل ترجمة جميع الحوارات والقوائم والنصوص داخل اللعبة إلى اللغة العربية الفصحى مع مراعاة السياق الثقافي.",
  screenshots: [
    "https://8upload.com/image/68d4e7abe2997/wolf.jpg",
    "https://8upload.com/image/68d4fdd457a74/9679615-new-report-with-rockstar-games-shares.jpg",
    "https://placehold.co/320x180/black/e8c96d?text=Screenshot+3",
    "https://placehold.co/320x180/black/e8c96d?text=Screenshot+4",
  ],
};

export default function GamePage() {
  const [expanded, setExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const ease = [0.4, 0, 0.2, 1];
  const duration = 0.6;

  return (
    <div
      className="font-main h-screen w-screen flex flex-col overflow-hidden"
      style={{ background: C.bg, color: C.sand }}
    >
      <Navbar />

      {/* ── Top bar ── */}
      <div className="flex items-baseline justify-between p-8 shrink-0">
        <span
          className="text-l tracking-widest uppercase"
          style={{ color: C.sand }}
        >
          {GAME.platform} · {GAME.year}
        </span>
        <div className="flex flex-col items-end">
          <h1
            className="text-4xl font-bold leading-none"
            style={{ color: C.sand }}
          >
            {GAME.nameAr}
          </h1>
        </div>
      </div>

      {/* ── Main row ── */}
      <div className="flex gap-4 px-8 flex-1 min-h-0 overflow-hidden scrollbar-hide">

        {/* Gallery */}
        <motion.div
          initial={{ flexGrow: 1, maxWidth: 2100, opacity: 1 }}
          animate={{
            flexGrow: expanded ? 0 : 1,
            maxWidth: expanded ? 0 : 2100,
            opacity: expanded ? 0 : 1,
          }}
          transition={{ duration, ease }}
          className="relative flex flex-col rounded-xl overflow-hidden grain min-w-0"
          style={{
            background: C.card,
            border: `1px solid ${C.border}50`,
          }}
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
          style={{
            background: C.card,
            border: `1px solid ${C.border}50`,
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Header */}
          <div
            className="px-3 py-3 shrink-0 text-center"
            style={{ borderBottom: `1px solid ${C.border}30` }}
          >
            <span
              className="tracking-[0.2em] text-xl"
              style={{ color: C.sand }}
            >
              معلومات المشروع
            </span>
          </div>

          {/* Scrollable body */}
          <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 scrollbar-hide">

            {/* Description — fades out when expanded */}
            <AnimatePresence initial={false}>
              {!expanded && (
                <motion.p
                  key="description"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease }}
                  className="text-lg leading-relaxed overflow-hidden text-white/75"

>
                  {GAME.description}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: expanded ? 1 : 0, y: expanded ? 0 : 10 }}
              transition={{ delay: expanded ? 0.2 : 0, duration: 0.25 }}
              className="pt-4 flex flex-col gap-3"
              style={{ borderTop: `1px solid ${C.border}40` }}
            >
<p className="p-4 text-lg font-bold">مرحبا</p>
            </motion.div>
          </div>

          {/* Bottom button — visible on hover OR when expanded */}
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
                {/* Gradient fade above button */}
                <div
                  className="absolute -top-10 left-0 right-0 h-10 pointer-events-none"
                  style={{
                    background: `linear-gradient(to top, ${C.card}, transparent)`,
                  }}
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
                    {/* Sliding sand fill */}
                    <motion.span
                      className="absolute inset-0 rounded-full"
                      style={{ background: C.sand }}
                      initial={{ scaleX: 1 }}
                      animate={{ scaleX: expanded ? 0 : 1 }}
                      // originX flips so it slides the right direction
                      // eslint-disable-next-line react/jsx-no-duplicate-props
                      {...{ style: {
                        background: C.sand,
                        originX: expanded ? "left" : "right",
                      }}}
                      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                    />

                    {/* Swapping label */}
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

                    {/* Rotating arrow */}
                    <motion.span
                      className="relative z-10 text-xs leading-none"
                      animate={{
                        rotate: expanded ? 180 : 0,
                        color: expanded ? C.sand : C.bg,
                      }}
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
      </div>

      {/* ── Bottom row ── */}
      <div className="flex gap-4 px-8 pt-2 pb-4 h-[210px] shrink-0">

        {/* Additional info */}
        <div
          className="relative flex flex-col rounded-xl overflow-hidden grain flex-1"
          style={{
            background: C.card,
            border: `1px solid ${C.border}50`,
          }}
        >
          <div
            className="px-6 py-3 shrink-0"
            style={{ borderBottom: `1px solid ${C.border}30` }}
            dir="rtl"
          >
            <span
              className="text-xl tracking-[0.2em] uppercase"
              style={{ color: C.sand }}
            >
              معلومات إضافية
            </span>
          </div>

          <div
            className="flex-1 overflow-y-auto px-6 py-3 flex flex-col justify-center"
            dir="rtl"
          >
            <div className="grid grid-cols-3 gap-x-8 gap-y-4">
              {[
                { label: "المنصة",  value: GAME.platform },
                { label: "الإصدار", value: GAME.version  },
                { label: "الحجم",   value: GAME.size     },
                { label: "الحالة",  value: GAME.status   },
                { label: "السنة",   value: GAME.year     },
                { label: "عمل عليه", value: GAME.team   },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <span
                    className="text-xs uppercase tracking-widest"
                  >
                    {label}
                  </span>
                  <span
                    className="text-sm font-bold text-white/80"
                    >
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Download section */}
        <div
          className="relative flex flex-col rounded-xl items-center overflow-hidden grain w-[340px]"
          style={{
            background: C.card,
            border: `1px solid ${C.border}50`,
          }}
        >
          <div
            className="px-6 py-3 shrink-0 text-center w-full"
            style={{ borderBottom: `1px solid ${C.border}30` }}
            dir="rtl"
          >
            <span
              className="text-2xl tracking-[0.2em] uppercase"
              style={{ color: C.sand }}
            >
              تحميل التعريب
            </span>
          </div>

          <div className="flex-1 flex items-center gap-3 px-5" dir="rtl">
            {/* Primary download button */}
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: `0 8px 24px rgba(210,193,182,0.2)` }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 340, damping: 22 }}
              className="dl-btn text-base font-bold px-6 py-2.5 rounded-lg flex items-center gap-2 whitespace-nowrap transition-all"
              style={{
                background: C.sand,
                color: C.bg,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#C4B3A8')}
              onMouseLeave={(e) => (e.currentTarget.style.background = C.sand)}
            >
              <span>⬇</span>
              <span>تحميل</span>
            </motion.button>

            {/* Tutorial link button */}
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
                style={{
                  border: `1px solid ${C.border}80`,
                  color: C.sand,
                  background: 'transparent',
                }}
              >
                لكيفية التثبيت
              </motion.button>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}