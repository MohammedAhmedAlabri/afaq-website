
"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

// ─── Pay Button ─────────────────────────────────────────────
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

// ─── Support Section ────────────────────────────────────────
function SupportSection({ C }) {
  return (
    <div
      className="mx-4 mb-4 rounded-2xl overflow-hidden"
    >
      <div className="h-px w-full" />

      <div className="p-4 flex flex-col items-center text-center" dir="rtl">
        <div className="flex items-center gap-3 mb-3">
          <div>
            <p className="text-sm mt-0.5" style={{ color: "rgba(255,255,255,0.55)" }}>دعمك يساعدنا على الاستمرار والتطور</p>
          </div>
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

// ─── Download Modal ─────────────────────────────────────────
export default function DownloadModal({ open, onClose, platforms, links, C }) {
  return (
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

          {/* Modal wrapper — full viewport, scrollable on small screens */}
          <motion.div
            key="modal"
            className="fixed z-50 inset-0 flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 18 }}
            transition={{ type: "spring", stiffness: 340, damping: 26 }}
            onClick={onClose}
          >
            <div
              className="relative w-full max-w-4xl rounded-2xl overflow-hidden
                          flex flex-col sm:flex-row"
              style={{
                background: C.card,
                border: `1px solid ${C.border}50`,
                boxShadow: "0 32px 80px rgba(0,0,0,0.7)",
                maxHeight: "calc(100dvh - 2rem)",
                overflowY: "auto",
              }}
              onClick={(e) => e.stopPropagation()}
            >

              {/* ══ LEFT / TOP column: header + download links + support ══ */}
              <div dir="rtl" className="flex flex-col flex-1 min-w-0">

                {/* Header */}
                <div
                  className="px-5 py-4 flex items-center justify-between shrink-0 sticky top-0 z-10"
                  style={{
                    borderBottom: `1px solid ${C.border}30`,
                    background: C.card,
                  }}
                >
                  
                  <span className="text-base font-semibold tracking-wide" style={{ color: C.sand }}>
                    روابط التحميل
                  </span>

                </div>

                {/* Download links */}
                <div className="flex flex-col gap-2 p-4">
                  {platforms.map((platform, i) => (
                    <motion.a
                      key={i}
                      href={links[i]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl"
                      style={{
                        background: `${C.border}18`,
                        border: `1px solid ${C.border}28`,
                      }}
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

                {/* Support — pinned to bottom on desktop, natural flow on mobile */}
                <div className="mt-auto">
                  <SupportSection C={C} />
                </div>
              </div>

              {/* ══ Divider: vertical on desktop, horizontal on mobile ══ */}
              <div
                className="shrink-0 sm:w-px sm:h-auto h-px w-auto self-stretch"
                style={{ background: `${C.border}22` }}
              />
<div className="flex flex-col sm:w-[540px] shrink-0 w-full">
                {/* Video header */}
                <div
                  className="px-4 py-4 flex items-center gap-2 shrink-0"
                  style={{ borderBottom: `1px solid ${C.border}30` }}
                >
                  <span className="text-base font-semibold tracking-wide" style={{ color: C.sand }}>
                    طريقة التثبيت
                  </span>
                
                </div>

                <div className="relative flex-1 min-h-0 hidden sm:block" style={{ minHeight: "480px"   }}>
                  <iframe
                    src="https://www.youtube.com/embed/LjyijG9vDz8"
                    title="طريقة التثبيت"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                    style={{ display: "block", border: "none" }}
                  />
                </div>

                {/* Mobile-only: 16:9 aspect ratio iframe */}
                <div className="sm:hidden relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    src="https://www.youtube.com/embed/LjyijG9vDz8"
                    title="طريقة التثبيت"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                    style={{ display: "block", border: "none" }}
                  />
                </div>

              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
