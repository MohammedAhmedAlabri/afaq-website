"use client"

import { motion, AnimatePresence } from "framer-motion"

const LEGAL_CONTENT = {
  disclaimer: {
    title: "إخلاء المسؤولية",
    body: "هذا الموقع يُقدّم محتوى ترفيهياً لأغراض إعلامية فقط. لا يتحمّل الموقع أي مسؤولية عن دقة المعلومات أو أي أضرار ناتجة عن استخدامها.",
  },
  privacy: {
    title: "إشعار الخصوصية",
    body: "نحن نحترم خصوصيتك. لا نجمع بيانات شخصية إلا بموافقتك الصريحة، ولا نشاركها مع أطراف ثالثة إلا بما تقتضيه متطلبات التشغيل.",
  },
  "content-policy": {
    title: "سياسة المحتوى",
    body: "يلتزم الموقع بتقديم محتوى مناسب لجميع الفئات. يُحظر نشر أي مواد مسيئة أو تنتهك حقوق الملكية الفكرية. نحتفظ بالحق في إزالة أي محتوى يخالف هذه السياسة.",
  },
}

const C = {
  card:   "#111c27",
  border: "#4a7fa5",
  sand:   "#D2C1B6",
}

export default function LegalModal({ open, onClose, type }) {
  const content = LEGAL_CONTENT[type] ?? null

  return (
    <AnimatePresence>
      {open && content && (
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
            onClick={onClose}
          >
            <div
              dir="rtl"
              className="relative w-full max-w-sm rounded-2xl overflow-hidden flex flex-col max-h-[80vh]"
              style={{
                background: C.card,
                border: `1px solid ${C.border}50`,
                boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div
                className="px-5 py-4 flex items-center justify-between shrink-0"
                style={{ borderBottom: `1px solid ${C.border}30` }}
              >
                <span
                  className="text-base font-semibold tracking-wide"
                  style={{ color: C.sand }}
                >
                  {content.title}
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

              {/* Scrollable body */}
              <div className="overflow-y-auto p-5">
                <p className="text-sm leading-relaxed text-white/60">
                  {content.body}
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}