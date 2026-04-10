"use client"

import { motion, AnimatePresence } from "framer-motion"

const PLATFORM_ICONS = {
  "itch.io":       "https://cdn.simpleicons.org/itchdotio/white",
  "google drive":  "https://cdn.simpleicons.org/googledrive/white",
  "mediafire":     "https://cdn.simpleicons.org/mediafire/white",
  "github":        "https://cdn.simpleicons.org/github/white",
  "gamejolt":      "https://cdn.simpleicons.org/gamejolt/white",
  "discord":       "https://cdn.simpleicons.org/discord/white",
  "mega":          "https://cdn.simpleicons.org/mega/white",
  "dropbox":       "https://cdn.simpleicons.org/dropbox/white",
}

function getPlatformIcon(name = "") {
  const key = name.toLowerCase().trim()
  return PLATFORM_ICONS[key] ?? null
}

export default function DownloadModal({ open, onClose, platforms, links, C }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-50"
            style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

<motion.div
  key="modal"
  className="fixed z-50 inset-0 flex items-center justify-center p-4"
  initial={{ opacity: 0, scale: 0.94, y: 16 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  exit={{ opacity: 0, scale: 0.94, y: 16 }}
  transition={{ type: "spring", stiffness: 340, damping: 26 }}
  onClick={onClose}  // ← clicks on the empty area around the card close it
>
  <div
    dir="rtl"
    className="relative w-full max-w-sm rounded-2xl overflow-hidden flex flex-col"
    style={{
      background: C.card,
      border: `1px solid ${C.border}50`,
      boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
    }}
    onClick={(e) => e.stopPropagation()}  // ← clicks inside the card don't bubble up
  >
              {/* Header */}
              <div
                className="px-5 py-4 flex items-center justify-between shrink-0"
                style={{ borderBottom: `1px solid ${C.border}30` }}
              >
                <span className="text-base font-semibold tracking-wide" style={{ color: C.sand }}>
                  روابط التحميل
                </span>
                <button
                  onClick={onClose}
                  className="w-7 h-7 flex items-center justify-center rounded-full transition-all hover:scale-110 active:scale-95"
                  style={{ background: `${C.border}30`, color: "rgba(255,255,255,0.5)" }}
                  aria-label="Close"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Links */}
              <div className="flex flex-col gap-2 p-4">
                {platforms.map((platform, i) => {
                  const icon = getPlatformIcon(platform)
                  return (
                    <motion.a
                      key={i}
                      href={links[i]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all"
                      style={{
                        background: `${C.border}20`,
                        border: `1px solid ${C.border}30`,
                      }}
                      whileHover={{ scale: 1.02, background: `${C.border}40` }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 340, damping: 22 }}
                    >
                      {/* Icon */}
                      <div className="w-7 h-7 flex items-center justify-center shrink-0">
                        {icon ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={icon} alt={platform} width={22} height={22} />
                        ) : (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                          </svg>
                        )}
                      </div>

                      {/* Platform name */}
                      <span className="flex-1 text-sm font-medium text-white/80">{platform}</span>

                      {/* Arrow */}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </motion.a>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}