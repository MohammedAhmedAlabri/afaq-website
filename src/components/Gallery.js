'use client'
import { useState, useEffect, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"

// ─── Data ─────────────────────────────────────────────────────────────────────

const projects = [
  { id: 1,  title: "Red Dead Redemption",  date: "8 من أغسطس 2025",   accent: "#c0392b",
    image: "https://8upload.com/image/68d4fdd584b7f/red-dead-redemption-2_cMylixL.jpg",
    logo:  "https://8upload.com/image/68d4e7abc80b6/RDR1_AR_White.png" },
  { id: 2,  title: "Max Payne 2",          date: "24 من أبريل 2025",  accent: "#2c3e50",
    image: "https://8upload.com/image/68d4fdd5d56cc/1076165.png",
    logo:  "https://8upload.com/image/68d4e1a0a2f0e/MAX_PAYNE2_White.png" },
  { id: 3,  title: "Bully",                date: "25 من يوليو 2025",  accent: "#e67e22",
    image: "https://8upload.com/image/68d4fdd457a74/9679615-new-report-with-rockstar-games-shares.jpg",
    logo:  "https://8upload.com/image/68d4e7ab5ea57/Bully.png" },
  { id: 4,  title: "The Wolf Among Us",    date: "31 من أكتوبر 2023", accent: "#8e44ad",
    image: "https://8upload.com/image/68d4e7abe2997/wolf.jpg",
    logo:  "https://8upload.com/image/68d4e1a274736/logo.png" },
  { id: 5,  title: "Devil May Cry",        date: "20 من يونيو 2025",  accent: "#c0392b",
    image: "https://8upload.com/image/68d171b250ab2/main_img012.jpg",
    logo:  "https://8upload.com/image/68d1711cc8a49/7975b25ea615ca52.png" },
  { id: 6,  title: "Red Dead Redemption",  date: "8 من أغسطس 2025",   accent: "#c0392b",
    image: "https://8upload.com/image/68d4fdd584b7f/red-dead-redemption-2_cMylixL.jpg",
    logo:  "https://8upload.com/image/68d4e7abc80b6/RDR1_AR_White.png" },
  { id: 7,  title: "Max Payne 2",          date: "24 من أبريل 2025",  accent: "#2c3e50",
    image: "https://8upload.com/image/68d4fdd5d56cc/1076165.png",
    logo:  "https://8upload.com/image/68d4e1a0a2f0e/MAX_PAYNE2_White.png" },
  { id: 8,  title: "Bully",                date: "25 من يوليو 2025",  accent: "#e67e22",
    image: "https://8upload.com/image/68d4fdd457a74/9679615-new-report-with-rockstar-games-shares.jpg",
    logo:  "https://8upload.com/image/68d4e7ab5ea57/Bully.png" },
  { id: 9,  title: "The Wolf Among Us",    date: "31 من أكتوبر 2023", accent: "#8e44ad",
    image: "https://8upload.com/image/68d4e7abe2997/wolf.jpg",
    logo:  "https://8upload.com/image/68d4e1a274736/logo.png" },
  { id: 10, title: "Devil May Cry",        date: "20 من يونيو 2025",  accent: "#c0392b",
    image: "https://8upload.com/image/68d171b250ab2/main_img012.jpg",
    logo:  "https://8upload.com/image/68d1711cc8a49/7975b25ea615ca52.png" },
  { id: 11, title: "Red Dead Redemption",  date: "8 من أغسطس 2025",   accent: "#c0392b",
    image: "https://8upload.com/image/68d4fdd584b7f/red-dead-redemption-2_cMylixL.jpg",
    logo:  "https://8upload.com/image/68d4e7abc80b6/RDR1_AR_White.png" },
  { id: 12, title: "Max Payne 2",          date: "24 من أبريل 2025",  accent: "#2c3e50",
    image: "https://8upload.com/image/68d4fdd5d56cc/1076165.png",
    logo:  "https://8upload.com/image/68d4e1a0a2f0e/MAX_PAYNE2_White.png" },
]

const PER_PAGE = 9

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function ProjectsGallery() {
  const [page, setPage]   = useState(0)
  const bottomSentinel    = useRef(null)
  const galleryRef        = useRef(null)
  const isChanging        = useRef(false)

  const totalPages = Math.ceil(projects.length / PER_PAGE)
  const pageItems  = projects.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE)

  // ── Page navigation ──────────────────────────────────────────────────────────
  const goTo = useCallback((next) => {
    if (next < 0 || next >= totalPages || isChanging.current) return
    isChanging.current = true
    setPage(next)
    // Scroll back to top of gallery after state update
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
      setTimeout(() => { isChanging.current = false }, 700)
    }, 60)
  }, [totalPages])

  // ── Scroll-DOWN sentinel → next page ────────────────────────────────────────
  useEffect(() => {
    const el = bottomSentinel.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) goTo(page + 1) },
      { threshold: 1.0 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [page, goTo])

  // ── Scroll-UP at page-top → previous page ───────────────────────────────────
  // We listen to the native `wheel` event. When the user scrolls UP (deltaY < 0)
  // while already at the very top of the window, we flip to the previous page.
  useEffect(() => {
    const handleWheel = (e) => {
      if (isChanging.current) return
      const atTop = window.scrollY <= 5
      if (e.deltaY < -30 && atTop && page > 0) {
        goTo(page - 1)
      }
    }
    window.addEventListener("wheel", handleWheel, { passive: true })
    return () => window.removeEventListener("wheel", handleWheel)
  }, [page, goTo])

  // ── Touch support: swipe-up at top → previous page ──────────────────────────
  useEffect(() => {
    let touchStartY = 0
    const handleTouchStart = (e) => { touchStartY = e.touches[0].clientY }
    const handleTouchEnd   = (e) => {
      if (isChanging.current) return
      const delta = touchStartY - e.changedTouches[0].clientY  // positive = swipe up
      const atTop = window.scrollY <= 5
      if (delta < -60 && atTop && page > 0) goTo(page - 1)   // swipe DOWN gesture = scroll up
    }
    window.addEventListener("touchstart", handleTouchStart, { passive: true })
    window.addEventListener("touchend",   handleTouchEnd,   { passive: true })
    return () => {
      window.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchend",   handleTouchEnd)
    }
  }, [page, goTo])

  // ── Animation variants ───────────────────────────────────────────────────────
  const cardVariants = {
    hidden:  { opacity: 0, y: 20, scale: 0.97 },
    visible: (i) => ({
      opacity: 1, y: 0, scale: 1,
      transition: { duration: 0.35, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] },
    }),
    exit: { opacity: 0, y: -12, scale: 0.97, transition: { duration: 0.2 } },
  }

  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;700;900&display=swap"
      />

      <div
        ref={galleryRef}
        dir="rtl"
        className="min-h-screen bg-[#080808] text-white"
        style={{ fontFamily: "'Tajawal', sans-serif" }}
      >
        {/* ── Header ── */}
        <header className="flex items-end justify-between px-6 sm:px-10 pt-10 pb-6 border-b border-white/[0.07]">
          <div>
            <p className="text-[10px] font-bold tracking-[0.22em] text-white/30 uppercase mb-1.5">
              مكتبة الألعاب
            </p>
            <h1 className="text-4xl sm:text-5xl font-black leading-none bg-gradient-to-br from-white via-white to-white/40 bg-clip-text text-transparent">
              المشاريع
            </h1>
          </div>
          <div className="flex items-center gap-3 pb-1">
            <span className="text-2xl font-black">{String(page + 1).padStart(2, "0")}</span>
            <span className="w-7 h-px bg-white/25 block" />
            <span className="text-base font-light text-white/30">{String(totalPages).padStart(2, "0")}</span>
          </div>
        </header>

        {/* ── Scroll-up hint (only on pages > 0) ── */}
        {page > 0 && (
          <div className="flex items-center justify-center py-2 text-white/20 text-xs gap-1.5 select-none">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 9V3M3 6l3-3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            اسحب للأعلى للعودة
          </div>
        )}

        {/* ── Grid ── */}
        <main className="px-4 sm:px-6 lg:px-10 pt-4 pb-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              className="grid grid-cols-3 gap-2.5 sm:gap-3"
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {pageItems.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={page * PER_PAGE + i}
                  variants={cardVariants}
                  custom={i}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* ── Pagination bar ── */}
        <nav className="flex items-center justify-center gap-4 py-5 px-6">
          <button
            onClick={() => goTo(page - 1)}
            disabled={page === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/10 bg-white/[0.04] text-white/70 text-xs font-bold backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:text-white hover:border-white/25 hover:-translate-y-px disabled:opacity-20 disabled:cursor-not-allowed"
          >
            <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
              <path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            السابق
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`الصفحة ${i + 1}`}
                className={`h-1.5 rounded-full border-0 transition-all duration-300 cursor-pointer ${
                  i === page ? "w-6 bg-white" : "w-1.5 bg-white/20 hover:bg-white/45"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => goTo(page + 1)}
            disabled={page === totalPages - 1}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/10 bg-white/[0.04] text-white/70 text-xs font-bold backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:text-white hover:border-white/25 hover:-translate-y-px disabled:opacity-20 disabled:cursor-not-allowed"
          >
            التالي
            <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
              <path d="M11 4L6 9l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </nav>

        {/* ── Scroll-down hint ── */}
        {page < totalPages - 1 && (
          <div className="flex items-center justify-center pb-3 text-white/20 text-xs gap-1.5 select-none">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 3v6M3 6l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            اسحب للأسفل للصفحة التالية
          </div>
        )}

        {/* ── Bottom sentinel — triggers next page on scroll ── */}
        {page < totalPages - 1 && (
          <div ref={bottomSentinel} className="h-px pointer-events-none" aria-hidden="true" />
        )}
      </div>
    </>
  )
}

// ─── Card ─────────────────────────────────────────────────────────────────────

function ProjectCard({ project, index, variants, custom }) {
  return (
    <motion.div
      custom={custom}
      variants={variants}
      className="group relative rounded-xl overflow-hidden aspect-[15/15] cursor-pointer bg-[#111] shadow-[0_3px_16px_rgba(0,0,0,0.55)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:scale-[1.025] hover:shadow-[0_12px_36px_rgba(0,0,0,0.75)]"
    >
      {/* Background image */}
      <img
        src={project.image}
        alt={project.title}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover select-none transition-transform duration-500 ease-out group-hover:scale-[1.08]"
      />

      {/* Accent overlay */}
      <div
        className="absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-95"
        style={{
          background: `linear-gradient(to top, ${project.accent} 0%, rgba(0,0,0,0.45) 50%, transparent 100%)`,
        }}
      />

      {/* Logo on hover */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-[2]">
        <img
          src={project.logo}
          alt={`${project.title} logo`}
          className="w-[52%] max-w-[120px] object-contain drop-shadow-[0_3px_10px_rgba(0,0,0,0.7)] scale-90 transition-transform duration-300 group-hover:scale-100"
        />
      </div>

      {/* Text */}
      <div className="absolute bottom-2.5 right-2.5 left-2.5 z-[3] flex flex-col gap-0.5">
        <span
          className="text-[9px] font-bold tracking-[0.14em]"
          style={{ color: project.accent, filter: "brightness(1.8)" }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <h2 className="text-[12px] font-bold text-white leading-snug [text-shadow:0_1px_5px_rgba(0,0,0,0.6)]">
          {project.title}
        </h2>
        <p className="text-[10px] text-white/50">{project.date}</p>
      </div>
    </motion.div>
  )
}