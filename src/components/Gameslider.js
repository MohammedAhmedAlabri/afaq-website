"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, EffectFade } from "swiper/modules"
import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import "swiper/css"
import "swiper/css/effect-fade"

export default function GameGallery({ GAME }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const swiperRef = useRef(null)
  const activeThumbRef = useRef(null)

  useEffect(() => {
    activeThumbRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
  }, [activeIndex])

  if (!GAME.screenshots.length) {
    return (
      <div className="w-full h-full flex items-center justify-center" style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>
        لا توجد لقطات شاشة
      </div>
    )
  }

  return (
<div
  className="relative w-full h-[300px] md:h-full md:min-h-[400px] flex"
  dir="rtl"
  style={{
    background: "#1B3C53",
    boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)",
  }}
>
{/* ── Thumbnail strip ── */}
<div
  className="hidden md:flex flex-col gap-2 overflow-y-auto py-2 px-1.5 shrink-0"
  style={{
    width: 120,                              // 90 → 120
    background: "rgba(0,0,0,0.4)",
    borderLeft: "1px solid rgba(255,255,255,0.07)",  // subtle divider
    scrollbarWidth: "none",
    msOverflowStyle: "none",
    minHeight: 0,                            // lets flexbox shrink it correctly
  }}
>
        {GAME.screenshots.map((src, i) => (
          <button
            key={i}
            ref={activeIndex === i ? activeThumbRef : null}
            onClick={() => {
              swiperRef.current?.slideTo(i)
              swiperRef.current?.autoplay.start() // restart timer on manual click
            }}
            className="relative shrink-0 rounded overflow-hidden"
            style={{
              width: "100%",
              aspectRatio: "16/9",
              flexShrink: 0,
              opacity: activeIndex === i ? 1 : 0.45,
              border: activeIndex === i
                ? "2px solid rgba(255,255,255,0.85)"
                : "2px solid rgba(255,255,255,0.08)",
              transform: activeIndex === i ? "scale(1)" : "scale(0.96)",
              transition: "all 0.25s ease",
            }}
          >
            <Image
              src={src}
              alt={`Thumbnail ${i + 1}`}
              fill
              sizes="90px"
              className="object-cover"
            />

            {/* Progress bar on active thumbnail */}
            {activeIndex === i && (
              <div
                className="absolute bottom-0 left-0 right-0"
                style={{ height: 2, background: "rgba(255,255,255,0.15)" }}
              >
                <div
                  key={activeIndex} // re-mounts to restart animation
                  style={{
                    height: "100%",
                    background: "white",
                    animation: "thumbProgress 5s linear forwards",
                  }}
                />
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Mobile progress dots */}
      <style>{`
        @keyframes thumbProgress { from { width: 0% } to { width: 100% } }
      `}</style>

      {/* ── Main Swiper ── */}
      <div className="relative flex-1 min-w-0">
        <Swiper
          className="h-full"
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          onSwiper={(swiper) => { swiperRef.current = swiper }}
          onSlideChange={(s) => setActiveIndex(s.realIndex)}
          style={{ width: "100%", height: "100%" }}
        >
          {GAME.screenshots.map((src, i) => (
            <SwiperSlide key={i} className="!w-full !h-full">
              <div className="relative w-full h-full">
                <Image
                  src={src}
                  alt={`Screenshot ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 80vw"
                  className="object-contain"
                  priority={i === 0}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)",
                  }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Mobile dots */}
        <div className="absolute bottom-3 left-0 right-0 z-10 flex md:hidden justify-center gap-1.5 pointer-events-none">
          {GAME.screenshots.map((_, i) => (
            <div
              key={i}
              className="rounded-full transition-all duration-300"
              style={{
                width: activeIndex === i ? "20px" : "6px",
                height: "4px",
                background: activeIndex === i ? "white" : "rgba(255,255,255,0.25)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}