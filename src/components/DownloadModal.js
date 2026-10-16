"use client"
import { useState, useEffect, useRef, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { trackDownload } from '@/utils/Superbase/trackDownload'
// ─── Shimmer Keyframe ─────────────────────────────────────────
const shimmerStyle = `
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position:  200% 0; }
}
.skeleton {
  background: linear-gradient(
    90deg,
    rgba(255,255,255,0.04) 25%,
    rgba(255,255,255,0.10) 50%,
    rgba(255,255,255,0.04) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
  border-radius: 0.5rem;
}
`

function SkeletonBlock({ className = "", style = {} }) {
  return <div className={`skeleton ${className}`} style={style} />
}

// ─── Skeleton layout ──────────────────────────────────────────
function ModalSkeleton({ C }) {
  return (
    <div
      className="relative w-full max-w-4xl rounded-2xl overflow-hidden flex flex-col sm:flex-row"
      style={{
        background: C.card,
        border: `1px solid ${C.border}50`,
        boxShadow: "0 32px 80px rgba(0,0,0,0.7)",
        maxHeight: "calc(100dvh - 2rem)",
      }}
    >
      {/* LEFT column */}
      <div dir="rtl" className="flex flex-col flex-1 min-w-0">
        <div
          className="px-5 py-4 flex items-center justify-between shrink-0"
          style={{ borderBottom: `1px solid ${C.border}30`, background: C.card }}
        >
          <SkeletonBlock style={{ width: 110, height: 18 }} />
        </div>
        <div className="flex flex-col gap-2 p-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{ background: `${C.border}18`, border: `1px solid ${C.border}28` }}
            >
              <SkeletonBlock style={{ flex: 1, height: 14 }} />
              <SkeletonBlock style={{ width: 14, height: 14, borderRadius: "0.25rem" }} />
            </div>
          ))}
        </div>
        <div className="mt-auto mx-4 mb-4 p-4 flex flex-col items-center gap-3">
          <SkeletonBlock style={{ width: 200, height: 13 }} />
          <div className="flex gap-2">
            <SkeletonBlock style={{ width: 88, height: 36, borderRadius: "0.75rem" }} />
            <SkeletonBlock style={{ width: 88, height: 36, borderRadius: "0.75rem" }} />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div
        className="shrink-0 sm:w-px sm:h-auto h-px w-auto self-stretch"
        style={{ background: `${C.border}22` }}
      />

      {/* RIGHT column */}
      <div className="flex flex-col sm:w-[540px] shrink-0 w-full">
        <div
          className="px-4 py-4 flex items-center gap-2 shrink-0"
          style={{ borderBottom: `1px solid ${C.border}30` }}
        >
          <SkeletonBlock style={{ width: 120, height: 18 }} />
        </div>
        <div className="relative flex-1 min-h-0 hidden sm:block" style={{ minHeight: 480 }}>
          <SkeletonBlock style={{ position: "absolute", inset: 0, borderRadius: 0 }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <polygon points="10 8 16 12 10 16 10 8" fill="rgba(255,255,255,0.15)" stroke="none" />
            </svg>
          </div>
        </div>
        <div className="sm:hidden relative w-full" style={{ paddingBottom: "56.25%" }}>
          <SkeletonBlock style={{ position: "absolute", inset: 0, borderRadius: 0 }} />
        </div>
      </div>
    </div>
  )
}

// ─── Pay Button ───────────────────────────────────────────────
function PayBtn({ href, bg, icon, children }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-white text-sm"
      style={{ background: bg }}
      whileHover={{ scale: 1.04, filter: "brightness(1.12)" }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 380, damping: 22 }}
    >
      {icon}
      {children}
    </motion.a>
  )
}

// ─── Support Section ──────────────────────────────────────────
function SupportSection({ C }) {
  return (
    <div className="mx-4 mb-4 rounded-2xl overflow-hidden">
      <div className="h-px w-full" />
      <div className="p-4 flex flex-col items-center text-center" dir="rtl">
        <div className="flex items-center gap-3 mb-3">
          <p className="text-sm mt-0.5" style={{ color: "rgba(255,255,255,0.55)" }}>
            دعمك يساعدنا على الاستمرار والتطور
          </p>
        </div>
        <div className="flex gap-2 flex-wrap justify-center">
          <PayBtn
            href="https://ko-fi.com"
            bg="linear-gradient(135deg, #ff6b6b, #ff4757)"
            icon={
              <svg viewBox="0 0 24 24" width="16" height="16" fill="white">
                <path d="M23.881 8.948c-.773-4.085-4.859-4.593-4.859-4.593H.723c-.604 0-.679.798-.679.798s-.082 7.324-.022 11.822c.164 2.424 2.586 2.672 2.586 2.672s8.267-.023 11.966-.049c2.438-.426 2.683-2.566 2.658-3.734 4.352.24 7.422-2.831 6.649-6.916zm-11.062 3.511c-1.246 1.453-4.011 3.976-4.011 3.976s-.121.119-.31.023c-.076-.057-.108-.09-.108-.09-.443-.441-3.368-3.049-4.034-3.954-.709-.965-1.041-2.7-.091-3.71.951-1.01 3.005-1.086 4.363.407 0 0 1.565-1.782 3.468-.963 1.904.82 1.832 3.011.723 4.311zm6.173.478c-.928.116-1.682.028-1.682.028V7.284h1.77s1.971.551 1.971 2.638c0 1.913-.985 2.667-2.059 3.015z" />
              </svg>
            }
          >Ko-fi</PayBtn>
          <PayBtn
            href="https://paypal.com"
            bg="linear-gradient(135deg, #009cde, #003087)"
            icon={
              <svg viewBox="0 0 24 24" width="16" height="16" fill="white">
                <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 3.217a.641.641 0 0 1 .634-.546h6.827c2.504 0 4.408.745 5.3 2.099.849 1.291.953 2.872.298 4.605l-.018.05c-.916 2.437-2.965 3.765-5.77 3.765H9.738a.64.64 0 0 0-.632.535l-.79 4.994a.642.642 0 0 1-.632.546H7.076z" />
                <path d="M20.898 8.517c-.26 1.693-1.148 2.947-2.636 3.724-1.3.684-2.965.986-4.842.986h-.764c-.448 0-.825.326-.893.77l-.89 5.648-.252 1.597a.527.527 0 0 0 .521.611h3.661a.561.561 0 0 0 .554-.477l.228-1.442.46-2.919a.561.561 0 0 1 .554-.476h.348c2.268 0 4.043-.921 4.561-3.587.217-1.117.105-2.049-.41-2.704a2.24 2.24 0 0 0-.2-.231z" />
              </svg>
            }
          >PayPal</PayBtn>
        </div>
      </div>
    </div>
  )
}

// ─── Guided Steps (text-based install instructions from DB) ──
function GuideSteps({ steps, C }) {
  return (
    <div
      className="flex-1 min-h-0 overflow-y-auto p-4 flex flex-col gap-3"
      dir="rtl"
      style={{ minHeight: 480 }}
    >
      {steps.map((step, i) => (
        <div
          key={i}
          className="flex gap-3 p-3 rounded-xl"
          style={{ background: `${C.border}18`, border: `1px solid ${C.border}28` }}
        >
          <span
            className="flex items-center justify-center shrink-0 rounded-full text-xs font-bold"
            style={{
              width: 24,
              height: 24,
              background: C.sand,
              color: C.card,
            }}
          >
            {i + 1}
          </span>
          <div className="flex flex-col gap-1 min-w-0">
            {step.title && (
              <span className="text-sm font-semibold text-white/85">{step.title}</span>
            )}
            {step.text && (
              <span className="text-sm text-white/60 leading-relaxed">{step.text}</span>
            )}
            {step.image && (
              <img
                src={step.image}
                alt={step.title || `خطوة ${i + 1}`}
                className="mt-2 rounded-lg w-full object-cover"
                style={{ border: `1px solid ${C.border}28` }}
              />
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── YouTube embed URL ────────────────────────────────────────
// YouTube refuses to load watch pages inside an iframe, so any link
// (watch?v=, youtu.be/, shorts/, live/, embed/) or a bare ID becomes /embed/ID.
function toYouTubeEmbed(url) {
  const value = url?.trim()
  if (!value) return null
  const id =
    value.match(/(?:[?&]v=|youtu\.be\/|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/)?.[1] ??
    (/^[\w-]{11}$/.test(value) ? value : null)
  return id ? `https://www.youtube.com/embed/${id}` : value
}

// ─── Install guides ───────────────────────────────────────────
// `installGuides` (jsonb) holds one entry per platform:
//   [{ platform: "PC",  type: "video", videoUrl: "..." },
//    { platform: "PS4", type: "guide", steps: [{ title, text, image }] }]
// Projects without it show the default install video.
function normalizeGuides(installGuides) {
  let list = installGuides
  if (typeof list === "string") {
    try { list = JSON.parse(list) } catch { list = null }
  }
  list = Array.isArray(list) ? list.filter(Boolean) : []

  if (!list.length) return [{ type: "video" }]

  return list.map((g) => ({
    ...g,
    type: g.type ?? (Array.isArray(g.steps) && !g.videoUrl ? "guide" : "video"),
    steps: Array.isArray(g.steps) ? g.steps : [],
  }))
}

const samePlatform = (a, b) =>
  typeof a === "string" && typeof b === "string" && a.trim().toLowerCase() === b.trim().toLowerCase()

// ─── Download Modal ───────────────────────────────────────────
export default function DownloadModal({
  open,
  onClose,
  platforms,
  links,
  projectId,
  gameName,
  C,
  installGuides, // per-platform guides, see normalizeGuides
}) {
  const guides = useMemo(() => normalizeGuides(installGuides), [installGuides])
  const [activeIndex, setActiveIndex] = useState(0)
  const guide = guides[activeIndex] ?? guides[0]
  const isVideo = guide.type === "video"

  // The skeleton only covers the first paint after opening; switching tabs later doesn't bring it back.
  const [iframeLoaded, setIframeLoaded] = useState(guides[0].type !== "video")
  const iframeRef = useRef(null)

  async function handleDownloadClick(index) {
    const match = guides.findIndex((g) => samePlatform(g.platform, platforms[index]))
    if (match !== -1) setActiveIndex(match)
    await trackDownload(projectId, platforms[index], gameName)
  }

  // Reset to the first guide every time modal opens
  const firstIsVideo = guides[0].type === "video"
  useEffect(() => {
    if (open) {
      setActiveIndex(0)
      setIframeLoaded(!firstIsVideo)
    }
  }, [open, firstIsVideo])

  const embedSrc = toYouTubeEmbed(guide.videoUrl) || "https://www.youtube.com/embed/LjyijG9vDz8"

  return (
    <>
      <style>{shimmerStyle}</style>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-50"
              style={{ background: "rgba(0,0,0,0.72)", backdropFilter: "blur(8px)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={onClose}
            />

            {/* Modal wrapper */}
            <motion.div
              key="modal"
              className="fixed z-50 inset-0 flex items-center justify-center p-4 sm:p-6"
              initial={{ opacity: 0, scale: 0.93, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 18 }}
              transition={{ type: "spring", stiffness: 340, damping: 26 }}
              onClick={onClose}
            >
              {/* ── Skeleton overlays the modal until content is ready ── */}
              <AnimatePresence>
                {!iframeLoaded && (
                  <motion.div
                    key="skeleton"
                    className="absolute inset-0 flex items-center justify-center p-4 sm:p-6 z-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ModalSkeleton C={C} />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── Real modal ── */}
              <div
                className="relative w-full max-w-4xl rounded-2xl overflow-hidden flex flex-col sm:flex-row"
                style={{
                  background: C.card,
                  border: `1px solid ${C.border}50`,
                  boxShadow: "0 32px 80px rgba(0,0,0,0.7)",
                  maxHeight: "calc(100dvh - 2rem)",
                  overflowY: "auto",
                  opacity: iframeLoaded ? 1 : 0,
                  transition: "opacity 0.3s ease",
                  pointerEvents: iframeLoaded ? "auto" : "none",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* LEFT column */}
                <div dir="rtl" className="flex flex-col flex-1 min-w-0">
                  <div
                    className="px-5 py-4 flex items-center justify-between shrink-0 sticky top-0 z-10"
                    style={{ borderBottom: `1px solid ${C.border}30`, background: C.card }}
                  >
                    <span className="text-base font-semibold tracking-wide" style={{ color: C.sand }}>
                      روابط التحميل
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 p-4">
                    {platforms.map((platform, i) => (
                      <motion.a
                        key={i}
                        href={links[i]}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleDownloadClick(i)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl"
                        style={{ background: `${C.border}18`, border: `1px solid ${C.border}28` }}
                        whileHover={{ scale: 1.02, background: `${C.border}38` }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: "spring", stiffness: 340, damping: 22 }}
                      >
                        <span className="flex-1 text-sm font-medium text-white/80">{platform}</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="7" y1="17" x2="17" y2="7" />
                          <polyline points="7 7 17 7 17 17" />
                        </svg>
                      </motion.a>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <SupportSection C={C} />
                  </div>
                </div>

                {/* Divider */}
                <div
                  className="shrink-0 sm:w-px sm:h-auto h-px w-auto self-stretch"
                  style={{ background: `${C.border}22` }}
                />

                {/* RIGHT column */}
                <div className="flex flex-col sm:w-[540px] shrink-0 w-full">
                  <div
                    dir="rtl"
                    className="px-4 py-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 shrink-0"
                    style={{ borderBottom: `1px solid ${C.border}30`, minHeight: 57 }}
                  >
                    <span className="text-base font-semibold tracking-wide" style={{ color: C.sand }}>
                      طريقة التثبيت
                    </span>

                    {/* Single guide: static platform badge */}
                    {guides.length === 1 && (guide.label || guide.platform) && (
                      <span
                        className="px-3 py-1 rounded-full text-xs font-semibold"
                        style={{ background: C.sand, color: C.card }}
                      >
                        {guide.label || guide.platform}
                      </span>
                    )}

                    {/* Platform tabs — only when there's more than one guide */}
                    {guides.length > 1 && (
                      <div className="flex gap-1.5 flex-wrap">
                        {guides.map((g, i) => {
                          const active = i === activeIndex
                          return (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setActiveIndex(i)}
                              className="px-3 py-1 rounded-full text-xs font-semibold cursor-pointer"
                              style={{
                                background: active ? C.sand : "transparent",
                                color: active ? C.card : "rgba(255,255,255,0.65)",
                                border: `1px solid ${active ? C.sand : `${C.border}70`}`,
                                transition: "background 0.25s ease, color 0.25s ease, border-color 0.25s ease",
                              }}
                            >
                              {g.label || g.platform || `دليل ${i + 1}`}
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeIndex}
                    className="flex flex-col flex-1 min-h-0"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                  {isVideo ? (
                    <>
                      {/* Desktop iframe */}
                      <div className="relative flex-1 min-h-0 hidden sm:block" style={{ minHeight: "480px" }}>
                        <iframe
                          key={embedSrc}
                          ref={iframeRef}
                          src={embedSrc}
                          title="طريقة التثبيت"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="absolute inset-0 w-full h-full"
                          style={{ display: "block", border: "none" }}
                          onLoad={() => setIframeLoaded(true)}
                        />
                      </div>

                      {/* Mobile iframe */}
                      <div className="sm:hidden relative w-full" style={{ paddingBottom: "56.25%" }}>
                        <iframe
                          key={embedSrc}
                          src={embedSrc}
                          title="طريقة التثبيت"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="absolute inset-0 w-full h-full"
                          style={{ display: "block", border: "none" }}
                          onLoad={() => setIframeLoaded(true)}
                        />
                      </div>
                    </>
                  ) : (
                    <GuideSteps steps={guide.steps} C={C} />
                  )}
                  </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}