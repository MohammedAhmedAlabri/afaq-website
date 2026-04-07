"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Thumbs, Navigation, EffectFade } from "swiper/modules"
import { useState, useRef } from "react"

import "swiper/css"
import "swiper/css/thumbs"
import "swiper/css/navigation"
import "swiper/css/effect-fade"

export default function GameGallery({ GAME }) {
  const [thumbsSwiper, setThumbsSwiper] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const total = GAME.screenshots.length

  return (
    <div
      className="relative rounded-2xl overflow-hidden flex flex-col h-full"
      dir="rtl"
      style={{
        background: "#0c0c12",
        boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)",
      }}
    >
      {/* ── Main Slider ── */}
      <div className="relative group flex-1 min-h-0">
        <Swiper
          modules={[Thumbs, Navigation, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          thumbs={{ swiper: thumbsSwiper }}
          navigation={{
            prevEl: ".btn-prev",
            nextEl: ".btn-next",
          }}
          onSlideChange={(s) => setActiveIndex(s.realIndex)}
          className="w-full h-full"
          style={{ height: "100%" }}
        >
          {GAME.screenshots.map((src, i) => (
            <SwiperSlide key={i} style={{ height: "100%" }}>
              <div className="relative w-full h-full">
                <img
                  src={src}
                  alt={`Screenshot ${i + 1}`}
                  className="w-full h-full object-cover"
                />
                {/* subtle vignette */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)",
                  }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Nav Buttons */}
        <button
          className="btn-prev absolute top-1/2 right-4 z-10 -translate-y-1/2
            w-10 h-10 rounded-full flex items-center justify-center
            opacity-0 group-hover:opacity-100 transition-all duration-300
            hover:scale-110 active:scale-95"
          style={{
            background: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
        <button
          className="btn-next absolute top-1/2 left-4 z-10 -translate-y-1/2
            w-10 h-10 rounded-full flex items-center justify-center
            opacity-0 group-hover:opacity-100 transition-all duration-300
            hover:scale-110 active:scale-95"
          style={{
            background: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>


      </div>


      {/* Progress Dots */}
      <div className="flex justify-center gap-1.5 pb-3">
        {GAME.screenshots.map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: activeIndex === i ? "20px" : "6px",
              height: "4px",
              background: activeIndex === i ? "white" : "rgba(255,255,255,0.2)",
            }}
          />
        ))}
      </div>
    </div>
  )
}