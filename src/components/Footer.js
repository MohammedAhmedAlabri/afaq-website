"use client"

import { useState } from "react"
import LegalModal from "@/components/LegalModal" // adjust path

const SOCIALS = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Arabization-Horizons",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58Z" />
        <path d="M9.75 15.02 15.5 12 9.75 8.98v6.04Z" fill="white" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/ArabizaHorizons",
    icon: <span aria-hidden="true" className="text-xs font-semibold leading-none">𝕏</span>,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/%D8%A2%D9%81%D8%A7%D9%82-%D8%A7%D9%84%D8%AA%D8%B9%D8%B1%D9%8A%D8%A8-Arabization-Horizons/61560317938219/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2Z" />
      </svg>
    ),
  },
];

const LEGAL_LINKS = [
  { label: "إخلاء المسؤولية",  type: "disclaimer"      },
  { label: "إشعار الخصوصية",   type: "privacy"         },
  { label: "سياسة المحتوى",    type: "content-policy"  },
]

export default function Footer() {
  const [activeModal, setActiveModal] = useState(null)

  return (
    <>
      <footer dir="rtl" className="mt-auto bg-[#234C6A]">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-3">

            {/* Social icons — unchanged */}
            <div className="flex items-center gap-1">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-gray-400 transition hover:bg-[#234C6A] hover:text-[#D2C1B6] focus:outline-none focus:ring-2 focus:ring-gray-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>

            {/* Legal links — same look, modal behavior */}
            <nav aria-label="روابط قانونية">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => setActiveModal(link.type)}
                      className="text-xs text-gray-400 transition hover:text-[#D2C1B6] bg-transparent border-none p-0 cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

          </div>
        </div>
      </footer>

      {/* Single modal instance, swaps content via `type` */}
      <LegalModal
        open={activeModal !== null}
        onClose={() => setActiveModal(null)}
        type={activeModal}
      />
    </>
  )
}