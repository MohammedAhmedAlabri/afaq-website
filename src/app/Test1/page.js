'use client';
import React, { useState, useRef, useEffect } from "react";
import Navbar from '@/components/navigation';
import Section from '@/components/Section';
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
const GAMES = [
  {
    title: "Cyberpunk 2077",
    image: "https://images.unsplash.com/photo-1605902711622-cfb43c44367f",
  },
  {
    title: "Red Dead Redemption 2",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e",
  },
  {
    title: "Elden Ring",
    image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "Cyberpunk 2077",
    image: "https://images.unsplash.com/photo-1605902711622-cfb43c44367f",
  },
  {
    title: "Red Dead Redemption 2",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e",
  },
  {
    title: "Elden Ring",
    image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
];


export default function Homepage() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"])
  return (
    <>
      <div className="bm bg-white w-full overflow-y-hidden" dir="rtl" lang="ar">
        <div className="h-screen flex flex-col overflow-hidden px-4 sm:px-8 py-6">
          <Navbar />
          <Section id="featured" background="transparent" padding="sm" containerSize="full" className="">
            <h1 className="text-4xl font-bold text-black text-center">تعريباتنا</h1>
          </Section>
          {/* Search Bar */}
          <Section id="featured" background="transparent" padding="none" containerSize="full" className="">
            <div className="bg-slate-800/30 backdrop-blur-md rounded-2xl p-6 mb-4 border border-slate-700/50 flex-shrink-0">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex-1 w-full md:max-w-md">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="ابحث عن مشروع..."
                      className="w-full px-4 py-3 pr-12 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Section>
          {/* Posters Grid  */}
          <div ref={containerRef} className="overflow-x-auto overflow-x-hidden h-full">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">

              {GAMES.map((game, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 60, opacity: 0 }}        // ← changed x to y
                  animate={{ y: 0, opacity: 1 }}          // ← changed x to y
                  transition={{ delay: i * 0.15, duration: 0.7, ease: "easeOut" }}
                  whileHover={{ scale: 1.04 }}
                  style={{ x, display: "flex", gap: 20 }}
                  className="relative rounded-2xl overflow-hidden aspect-[4/4]"  // ← fixed aspect ratio instead of h-full
                >
                  <img src={game.image} alt={game.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-4 right-4">
                    <h2 className="text-white text-xl md:text-2xl font-bold leading-tight">
                      {game.title}
                    </h2>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}