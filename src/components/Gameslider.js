"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, EffectFade } from "swiper/modules"
import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import "swiper/css"
import "swiper/css/effect-fade"

export default function GameGallery({ GAME }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [videoPlaying, setVideoPlaying] = useState(false)
  const swiperRef = useRef(null)
  const activeThumbRef = useRef(null)

  // ── Build unified slide list: video first (if present), then screenshots ──
  const hasVideo = !!GAME.youtubeId
  const slides = [
    ...GAME.screenshots.map((src) => ({ type: "image", src })),
        ...(hasVideo ? [{ type: "video", youtubeId: GAME.youtubeId }] : []),

  ]
const VIDEO_IDX = hasVideo ? slides.length - 1 : -1 // video is last if it exists
  useEffect(() => {
    activeThumbRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
  }, [activeIndex])

  // ── Pause autoplay on video slide; resume + reset video on any other slide ──
  useEffect(() => {
    const swiper = swiperRef.current
    if (!swiper) return
    if (activeIndex === VIDEO_IDX) {
      swiper.autoplay.stop()
    } else {
      setVideoPlaying(false) // unmounts iframe → video stops
      swiper.autoplay.start()
    }
  }, [activeIndex]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!slides.length) {
    return (
      <div
        className="w-full h-full flex items-center justify-center"
        style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}
      >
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
          width: 120,
          background: "rgba(0,0,0,0.4)",
          borderLeft: "1px solid rgba(255,255,255,0.07)",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          minHeight: 0,
        }}
      >
        {slides.map((slide, i) => (
          <button
            key={i}
            ref={activeIndex === i ? activeThumbRef : null}
            onClick={() => {
              // slideToLoop uses real index — correct for loop mode
              swiperRef.current?.slideToLoop(i)
              if (i !== VIDEO_IDX) swiperRef.current?.autoplay.start()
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
            {/* ── Video thumbnail ── */}
            {slide.type === "video" ? (
              <>
                <Image
                  src={`https://img.youtube.com/vi/${slide.youtubeId}/mqdefault.jpg`}
                  alt={`فيديو تعريب ${GAME.nameAr ?? GAME.name}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
                {/* YouTube badge */}
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ background: "rgba(0,0,0,0.4)" }}
                >
                  <div
                    style={{
                      background: "#FF0000",
                      borderRadius: 4,
                      width: 28,
                      height: 20,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="white">
                      <path d="M3 2l5 3-5 3V2z" />
                    </svg>
                  </div>
                </div>
              </>
            ) : (
              /* ── Image thumbnail ── */
              <>
                <Image
                  src={slide.src}
                  alt={`مصغّرة لقطة الشاشة ${i + 1} من ${GAME.name}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
                {/* Progress bar — only on active image slides */}
                {activeIndex === i && (
                  <div
                    className="absolute bottom-0 left-0 right-0"
                    style={{ height: 2, background: "rgba(255,255,255,0.15)" }}
                  >
                    <div
                      key={activeIndex}
                      style={{
                        height: "100%",
                        background: "white",
                        animation: "thumbProgress 5s linear forwards",
                      }}
                    />
                  </div>
                )}
              </>
            )}
          </button>
        ))}
      </div>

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
          onSwiper={(swiper) => {
            swiperRef.current = swiper
            // If video is the very first slide, stop autoplay immediately on mount
            if (hasVideo && VIDEO_IDX === 0) swiper.autoplay.stop()
          }}
          onSlideChange={(s) => setActiveIndex(s.realIndex)}
          style={{ width: "100%", height: "100%" }}
        >
          {slides.map((slide, i) => (
            <SwiperSlide key={i} className="!w-full !h-full">
              {slide.type === "video" ? (
                /* ── Video slide ── */
                <div className="relative w-full h-full" style={{ background: "#000" }}>
                  {videoPlaying ? (
                    /* Actual YouTube embed — loads only after user clicks play */
                    <iframe
                      src={`https://www.youtube.com/embed/${slide.youtubeId}?autoplay=1&rel=0&modestbranding=1&color=white`}
                      title="YouTube video player"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                      style={{ border: "none" }}
                    />
                  ) : (
                    /* Click-to-play poster */
                    <button
                      className="relative w-full h-full group"
                      onClick={() => {
                        setVideoPlaying(true)
                        swiperRef.current?.autoplay.stop()
                      }}
                      aria-label="تشغيل الفيديو"
                    >
                      {/* Poster image — tries maxresdefault, falls back silently */}
                      <Image
                        src={`https://img.youtube.com/vi/${slide.youtubeId}/maxresdefault.jpg`}
                        alt={`فيديو تعريب ${GAME.nameAr ?? GAME.name}`}
                        fill
                        className="object-cover"
                      />

                      {/* Dark scrim */}
                      <div
                        className="absolute inset-0"
                        style={{ background: "rgba(0,0,0,0.45)" }}
                      />

                      {/* Play button */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                        <div
                          className="group-hover:scale-110 transition-transform duration-200"
                          style={{
                            width: 80,
                            height: 56,
                            background: "#FF0000",
                            borderRadius: 14,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: "0 6px 24px rgba(0,0,0,0.5)",
                          }}
                        >
                          <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                        <span
                          style={{
                            color: "rgba(255,255,255,0.75)",
                            fontSize: 13,
                            letterSpacing: "0.04em",
                          }}
                        >
                          شاهد الفيديو
                        </span>
                      </div>
                    </button>
                  )}
                </div>
              ) : (
                /* ── Screenshot slide ── */
                <div className="relative w-full h-full">
                  <Image
                    src={slide.src}
                    alt={`لقطة شاشة ${i + 1} من تعريب ${GAME.nameAr ?? GAME.name} - ${GAME.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 80vw"
                    className="object-contain"
                    priority={i === 0}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)",
                    }}
                  />
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Mobile dots — video dot tinted red */}
        <div className="absolute bottom-3 left-0 right-0 z-10 flex md:hidden justify-center gap-1.5 pointer-events-none">
          {slides.map((slide, i) => (
            <div
              key={i}
              className="rounded-full transition-all duration-300"
              style={{
                width: activeIndex === i ? "20px" : "6px",
                height: "4px",
                background:
                  activeIndex === i
                    ? slide.type === "video"
                      ? "#FF4444"
                      : "white"
                    : "rgba(255,255,255,0.25)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}