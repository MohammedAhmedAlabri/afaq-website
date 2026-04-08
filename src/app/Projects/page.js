'use client'
import Head from "next/head";
import { useState } from "react";
import Navbar from "@/components/navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
const FILTERS = ["All", "هاوي", "كلاسيكي", "رسمي"];

const GAMES = [
  { 
    id: 1, 
    title: "ريد ديد ريدمبشن", 
    genre: "هاوي", 
    year: "2023", 
    rating: "9.1",
    img: "https://8upload.com/image/68d4fdd584b7f/red-dead-redemption-2_cMylixL.jpg",
    logo: "https://8upload.com/image/68d4e7abc80b6/RDR1_AR_White.png" 
  },
  { 
    id: 2, 
    title: "ماكس بين 2", 
    genre: "كلاسيكي", 
    year: "2022", 
    rating: "8.4",
    img: "https://8upload.com/image/68d4fdd5d56cc/1076165.png",
    logo: "https://8upload.com/image/68d4e1a0a2f0e/MAX_PAYNE2_White.png"
  },
  // ... rest of your games
];

export default function GamesPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [page, setPage] = useState(1);
  const totalPages = 4;

  const filteredGames = GAMES.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = activeFilter === "All" || game.genre === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <>

      {/* Main Page: White Background */}
      <div className="h-screen w-screen overflow-hidden flex flex-col font-main bg-white text-black">
        <Navbar />

        <main className="relative z-10 flex flex-1 min-h-0 gap-0">
          {/* LEFT PANEL */}
          <div className="flex flex-col flex-1 min-w-0 px-8 py-6 gap-6" dir="rtl">
            
            {/* Search Bar - White Background, Black Border */}
            <div className="relative shrink-0">
              <svg
                className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="ابحث عن الألعاب..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pr-10 pl-4 py-3 text-sm outline-none transition-all border-2 border-black rounded-xl bg-white text-black placeholder:text-black/30 focus:ring-2 focus:ring-black/5"
              />
            </div>

            {/* Filter Buttons - Black/White Contrast */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold text-black/40 tracking-widest uppercase ml-2">تصفية:</span>
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => { setActiveFilter(f); setPage(1); }}
                  className={`px-5 py-1.5 rounded-full text-[10px] font-bold transition-all border-2 ${
                    activeFilter === f
                      ? "bg-black text-white border-black"
                      : "bg-transparent border-black/10 text-black hover:border-black"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Games Grid - Uses filteredGames */}
            <div className="grid grid-cols-3 gap-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
              {filteredGames.map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>

            {/* Pagination - Black Accents */}
            <div className="flex items-center justify-center gap-2 shrink-0 py-4">
              <button className="w-8 h-8 flex items-center justify-center rounded border border-black/10 hover:border-black transition-colors">‹</button>
              {[1, 2, 3, 4].map((p) => (
                <button
                  key={p}
                  className={`w-8 h-8 flex items-center justify-center rounded text-xs font-bold transition-all ${
                    page === p ? "bg-black text-white" : "bg-white text-black border border-black/10"
                  }`}
                >
                  {p}
                </button>
              ))}
              <button className="w-8 h-8 flex items-center justify-center rounded border border-black/10 hover:border-black transition-colors">›</button>
            </div>
          </div>

          {/* DIVIDER */}
          <div className="w-[1px] bg-black/5 my-6" />

          {/* RIGHT PANEL */}
          <div className="flex flex-col py-6 px-6 shrink-0 min-h-0" style={{ width: "40%" }}>
            <div className="grid grid-cols-2 gap-2 flex-1 min-h-0" style={{ gridTemplateRows: "1fr 1fr 1fr 1fr" }}>

              {/* RDR — tall (row-span-2) */}
              <BentoCard
                className="row-span-2"
                img="https://8upload.com/image/68d4fdd584b7f/red-dead-redemption-2_cMylixL.jpg"
                logo="https://8upload.com/image/68d4e7abc80b6/RDR1_AR_White.png"
                title="Red Dead Redemption"
                date="8 من أغسطس 2025"
              />

              {/* Max Payne 2 */}
              <BentoCard
                img="https://8upload.com/image/68d4fdd5d56cc/1076165.png"
                logo="https://8upload.com/image/68d4e1a0a2f0e/MAX_PAYNE2_White.png"
                title="Max Payne 2"
                date="24 من أبريل 2025"
              />

              {/* Devil May Cry */}
              <BentoCard
                img="https://8upload.com/image/68d171b250ab2/main_img012.jpg"
                logo="https://8upload.com/image/68d1711cc8a49/7975b25ea615ca52.png"
                title="Devil May Cry"
                date="20 من يونيو 2025"
              />

              {/* Bully — wide (col-span-2) */}
              <BentoCard
                className="col-span-2"
                img="https://8upload.com/image/68d4fdd457a74/9679615-new-report-with-rockstar-games-shares.jpg"
                logo="https://8upload.com/image/68d4e7ab5ea57/Bully.png"
                title="Bully"
                date="25 من يوليو 2025"
              />

              {/* Wolf Among Us — wide (col-span-2) */}
              <BentoCard
                className="col-span-2"
                img="https://8upload.com/image/68d4e7abe2997/wolf.jpg"
                logo="https://8upload.com/image/68d4e1a274736/logo.png"
                title="The Wolf Among Us"
                date="31 من أكتوبر 2023"
              />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}

function GameCard({ game }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative rounded-2xl overflow-hidden cursor-pointer group bg-white border border-black/5"
      style={{
        aspectRatio: "16/10",
        transition: "all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)",
        transform: hovered ? "translateY(-5px)" : "none",
        boxShadow: hovered ? "0 20px 40px rgba(0,0,0,0.12)" : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
            <Link href="/Test3">

      <img
        src={game.img}
        alt={game.title}
        className="absolute inset-0 w-full h-fit object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700"
      />

      {/* Overlay for Logo */}
      <div className={`absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
        <img src={game.logo} className="w-2/3 object-contain" alt="logo" />
      </div>

      {/* Bottom Text Area - White background for font clarity */}
      <div 
        className="absolute bottom-0 inset-x-0 bg-white p-3 flex flex-col transition-transform duration-300"
        style={{ transform: hovered ? "translateY(100%)" : "translateY(0)" }}
      >
        <h3 className="text-sm font-black text-black leading-tight truncate">{game.title}</h3>
        <div className="flex justify-between items-center mt-1">
          <span className="text-[9px] font-bold uppercase text-black/40">{game.genre}</span>
        </div>
      </div>
      </Link>
    </div>
  );
}

function BentoCard({ img, logo, title, date, className = "" }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div 
      className={`relative rounded-2xl overflow-hidden cursor-pointer ${className} border border-black/5`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ boxShadow: hovered ? "0 15px 30px rgba(0,0,0,0.1)" : "none" }}
    >
      <Link href="/Test3">
      <img src={img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105" alt={title} />
      <div className={`absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity ${hovered ? 'opacity-100' : 'opacity-0'}`}>
        <img src={logo} className="w-1/2 object-contain" alt="logo" />
      </div>
      <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
        <h3 className="text-white font-bold text-sm" dir="rtl">{title}</h3>
        <p className="text-white/60 text-[10px]" dir="rtl">{date}</p>
      </div>
      </Link>
    </div>
  );
}