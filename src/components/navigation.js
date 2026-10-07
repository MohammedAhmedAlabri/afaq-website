'use client'
import { useState, useEffect, useRef } from 'react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navigation = [
  { name: 'الصفحة الرئيسية', href: '/' },
  { name: 'المشاريع',         href: '/Projects' },
  { name: 'من نحن',           href: '/Aboutus'  },
]
const logo =
  "https://i.8upload.com/image/40cdad2de09de665/untitled.webp";
const SPRING = { type: 'spring', stiffness: 340, damping: 30 }

const DESKTOP_H = 64   // single fixed desktop height
const MOBILE_H  = 64

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled,   setScrolled]   = useState(false)
  const [isDesktop,  setIsDesktop]  = useState(false)

  const mobilePillRef = useRef(null)
  const pathname      = usePathname()

  // Detect desktop breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    setIsDesktop(mq.matches)
    const handler = (e) => setIsDesktop(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Close menus on navigation
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile pill on outside click
  useEffect(() => {
    if (!mobileOpen) return
    const handler = (e) => {
      if (mobilePillRef.current && !mobilePillRef.current.contains(e.target))
        setMobileOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [mobileOpen])

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  const headerH = isDesktop ? DESKTOP_H : MOBILE_H

  return (
    <div dir="rtl" className="relative z-50">

      {/* ─── Header ─────────────────────────────────────────────────────── */}
      <motion.header
        animate={{ height: headerH }}
        transition={SPRING}
        className={[
          'fixed top-0 inset-x-0 z-50 overflow-hidden',
          'transition-[background-color,box-shadow] duration-300 ease-in-out',
          scrolled
            ? 'bg-[#1a3a52]/95 backdrop-blur-xl shadow-lg shadow-black/20'
            : 'bg-[#234C6A]',
        ].join(' ')}
        style={{ willChange: 'height' }}
      >
        <div className="h-full mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* ── Left slot: desktop nav OR mobile pill ─────────────────── */}
          <div className="flex items-center flex-1 justify-start">

            {/* Desktop nav links — always visible */}
            <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={[
                    'block px-4 py-2 rounded-full font-medium text-sm xl:text-base',
                    'transition-all duration-200 active:scale-95',
                    isActive(item.href)
                      ? 'text-white bg-white/15'
                      : 'text-white/80 hover:text-white hover:bg-white/10',
                  ].join(' ')}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Mobile pill */}
            <div ref={mobilePillRef} className="flex lg:hidden">
              <motion.div
                layout
                transition={SPRING}
                whileHover={!mobileOpen ? {
                  boxShadow: '0 0 0 2px rgba(255,255,255,0.15), 0 4px 20px rgba(0,0,0,0.25)',
                  scale: 1.03,
                } : {}}
                className="flex items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md overflow-hidden cursor-pointer select-none"
              >
                <button
                  type="button"
                  aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
                  aria-expanded={mobileOpen}
                  onClick={() => setMobileOpen((v) => !v)}
                  className="flex items-center justify-center w-10 h-10 flex-shrink-0 text-white/90 hover:text-white transition-colors"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={mobileOpen ? 'close' : 'open'}
                      initial={{ rotate: -60, opacity: 0 }}
                      animate={{ rotate: 0,   opacity: 1 }}
                      exit={{    rotate:  60, opacity: 0 }}
                      transition={{ duration: 0.18, ease: 'easeInOut' }}
                      className="flex"
                    >
                      {mobileOpen
                        ? <XMarkIcon className="w-[18px] h-[18px]" aria-hidden="true" />
                        : <Bars3Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                      }
                    </motion.span>
                  </AnimatePresence>
                </button>

                {/* Expanded mobile links */}
                <AnimatePresence initial={false}>
                  {mobileOpen && (
                    <motion.div
                      key="mobile-links"
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 'auto', opacity: 1 }}
                      exit={{    width: 0,    opacity: 0 }}
                      transition={{ width: SPRING, opacity: { duration: 0.18, delay: 0.04 } }}
                      className="flex items-center overflow-hidden"
                    >
                      <span className="w-px h-5 bg-white/20 flex-shrink-0 mx-0.5" />
                      <div className="flex items-center gap-0.5 px-1.5">
                        {navigation.map((item, i) => (
                          <motion.div
                            key={item.name}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.07 + i * 0.06, duration: 0.2 }}
                          >
                            <Link
                              href={item.href}
                              onClick={() => setMobileOpen(false)}
                              className={[
                                'block px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap',
                                'transition-all duration-150 active:scale-95',
                                isActive(item.href)
                                  ? 'text-white bg-white/20'
                                  : 'text-white/70 hover:text-white hover:bg-white/10',
                              ].join(' ')}
                            >
                              {item.name}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

          </div>

          {/* ── Center: Logo ─────────────────────────────────────────── */}
          <div className="flex-shrink-0 px-6 sm:px-10 lg:px-14">
            <Link
              href="/"
              aria-label="الصفحة الرئيسية"
              className="group block outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg"
            >
              <Image
                src={logo}
                alt="شعار آفاق التعريب"
                priority
                width={48}
                height={48}
                quality={100}
                className="h-8 sm:h-9 lg:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* ── Right slot: CTA ──────────────────────────────────────── */}
          <div className="flex items-center flex-1 justify-end">
            <Link
              href="/Aboutus#contact"
              className={[
                'hidden sm:inline-flex items-center gap-2',
                'px-4 py-2 rounded-full font-medium border border-white/25',
                'text-white/90 hover:bg-white hover:text-[#234C6A] hover:border-transparent',
                'transition-all duration-200 active:scale-95 text-sm lg:text-base',
              ].join(' ')}
            >
              <span>تواصل معنا</span>
              <svg
                className="w-4 h-4 rotate-180"
                fill="none" viewBox="0 0 24 24"
                stroke="currentColor" strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

        </div>
      </motion.header>

      {/* ─── Spacer ──────────────────────────────────────────────────── */}
      <div
        style={{ height: isDesktop ? DESKTOP_H : MOBILE_H }}
        aria-hidden="true"
      />
    </div>
  )
}