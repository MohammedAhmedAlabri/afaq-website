"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, EffectFade } from "swiper/modules"
import { useState } from "react"
import Image from "next/image"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/effect-fade"

export default function GameGallery({ GAME }) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!GAME.screenshots.length) {
    return (
      <div className="w-full h-full flex items-center justify-center" style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>
        لا توجد لقطات شاشة
      </div>
    )
  }

  return (
    
    <div
      className="relative w-full h-[300px] md:h-full"
      dir="rtl"
      style={{
        background: "#0c0c12",
        boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)",
      }}
    >
      {/* group lives on the fill layer so hover shows/hides nav buttons */}
      <div className="group absolute inset-0">
        <Swiper
          className="h-full"
          modules={[Navigation, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          navigation={{ prevEl: ".btn-prev", nextEl: ".btn-next" }}
          onSlideChange={(s) => setActiveIndex(s.realIndex)}
          style={{ width: "100%", height: "100%" }}
        >
          {GAME.screenshots.map((src, i) => (
            <SwiperSlide key={i} style={{ width: "100%", height: "100%" }}>
              <div className="relative w-full h-full">
                <Image
                  src={src}
                  alt={`Screenshot ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 80vw"
                  style={{ objectFit: "cover" }}
                  priority={i === 0}
                />
                {/* vignette */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)" }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Nav — always slightly visible on touch, hover-only on desktop */}
        <button
          className="btn-prev absolute top-1/2 right-3 z-10 -translate-y-1/2
            flex items-center justify-center rounded-full
            transition-all duration-300 hover:scale-110 active:scale-95
            opacity-60 hover:opacity-100 md:opacity-0 md:group-hover:opacity-100"
          style={{ width: 40, height: 40, background: "rgba(255,255,255,0.1)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.15)" }}
          aria-label="Previous"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        <button
          className="btn-next absolute top-1/2 left-3 z-10 -translate-y-1/2
            flex items-center justify-center rounded-full
            transition-all duration-300 hover:scale-110 active:scale-95
            opacity-60 hover:opacity-100 md:opacity-0 md:group-hover:opacity-100"
          style={{ width: 40, height: 40, background: "rgba(255,255,255,0.1)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.15)" }}
          aria-label="Next"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Progress dots */}
        <div className="absolute bottom-3 left-0 right-0 z-10 flex justify-center gap-1.5 pointer-events-none">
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