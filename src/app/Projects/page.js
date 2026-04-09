'use client'
import { useState } from "react";
import Navbar from "@/components/navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { useSearchParams } from 'next/navigation';

const FILTERS = ["All", "هاوي", "كلاسيكي", "رسمي"];
const ITEMS_PER_PAGE = 12;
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
  },  { 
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
  },  { 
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
  },  { 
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
  },  { 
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
  },  { 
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
  { 
    id: 2, 
    title: "ماكس بين 2", 
    genre: "كلاسيكي", 
    year: "2022", 
    rating: "8.4",
    img: "https://8upload.com/image/68d4fdd5d56cc/1076165.png",
    logo: "https://8upload.com/image/68d4e1a0a2f0e/MAX_PAYNE2_White.png"
  },  { 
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
  },  { 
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
  },  { 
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
  },  { 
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
  },  { 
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

const pageVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const slideDown = {
  hidden: { opacity: 0, y: -14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", damping: 30, stiffness: 200 },
  },
};

const filterBarVariants = {
  hidden: { opacity: 0, y: -8 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 30,
      stiffness: 200,
      staggerChildren: 0.04,
      delayChildren: 0.05,
    },
  },
};

const chipVariant = {
  hidden: { opacity: 0, scale: 0.88 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", damping: 25, stiffness: 300 },
  },
};

// Grid re-fires stagger every time its key changes (filter / search / page)
const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.02 } },
  exit:  { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};

const cardVariant = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", damping: 25, stiffness: 200 },
  },
  exit: {
    opacity: 0,
    scale: 0.94,
    transition: { duration: 0.14, ease: [0.4, 0, 1, 1] },
  },
};

const paginationVariant = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", damping: 30, stiffness: 200 },
  },
  exit: { opacity: 0, y: 6, transition: { duration: 0.15 } },
};

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function GamesPage() {
  const [search, setSearch] = useState("");

const searchParams = useSearchParams();

const [activeFilter, setActiveFilter] = useState("All");

useEffect(() => {
  const filter = searchParams.get("filter");
  if (filter) {
    setActiveFilter(filter);
    setPage(1);
  }
}, [searchParams]);  const [page, setPage] = useState(1);
  const shouldReduceMotion = useReducedMotion(); // respects prefers-reduced-motion

  const filteredGames = GAMES.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = activeFilter === "All" || game.genre === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.max(1, Math.ceil(filteredGames.length / ITEMS_PER_PAGE));

  const paginatedGames = filteredGames.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  // Changing this key tells AnimatePresence to exit old cards and enter new ones
  const gridKey = `${activeFilter}__${search}__${page}`;

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col font-main bg-white text-black">
      <Navbar />

      <main className="relative z-10 flex flex-1 min-h-0 p-8">
        <motion.div
          className="flex flex-col flex-1 min-h-0 min-w-0 px-8 py-6 gap-6"
          dir="rtl"
          variants={pageVariants}
          initial="hidden"
          animate="show"
        >
          {/* ── Search Bar ── */}
          <motion.div className="relative shrink-0" variants={slideDown}>
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="ابحث عن الألعاب..."
              value={search}
              onChange={handleSearchChange}
              className="w-full pr-10 pl-4 py-3 text-sm outline-none transition-all border-2 border-black rounded-xl bg-white text-black placeholder:text-black/30 focus:ring-2 focus:ring-black/5"
            />
          </motion.div>

          {/* ── Filter Buttons ── */}
          <motion.div
            className="flex flex-wrap items-center gap-2 shrink-0 pr-2 pl-2"
            variants={filterBarVariants}
          >
            <motion.span
              variants={chipVariant}
              className="text-[10px] font-bold text-black/40 tracking-widest uppercase ml-2"
            >
              تصفية:
            </motion.span>

            {FILTERS.map((f) => (
              <motion.button
                key={f}
                variants={chipVariant}
                whileHover={shouldReduceMotion ? {} : { scale: 1.06 }}
                whileTap={shouldReduceMotion  ? {} : { scale: 0.94 }}
                onClick={() => { setActiveFilter(f); setPage(1); }}
                className={`px-5 py-1.5 rounded-full text-[10px] font-bold transition-all border-2 ${
                  activeFilter === f
                    ? "bg-black text-white border-black"
                    : "bg-transparent border-black/10 text-black hover:border-black"
                }`}
              >
                {f}
              </motion.button>
            ))}
          </motion.div>

          {/* ── Card Grid ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={gridKey}
              className="grid grid-cols-4 gap-3 flex-1 min-h-0 overflow-hidden"
              style={{ gridTemplateRows: "repeat(3, 1fr)" }}
              variants={gridVariants}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              {paginatedGames.length > 0 ? (
                paginatedGames.map((game, index) => (
                  // Wrap in motion.div so the variant reaches GameCard
                  <motion.div
                    key={`${game.id}-${index}`}
                    variants={cardVariant}
                    className="w-full h-full"
                  >
                    <GameCard game={game} />
                  </motion.div>
                ))
              ) : (
                <motion.p
                  className="col-span-4 text-center text-black/40 mt-10 text-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  لا توجد نتائج
                </motion.p>
              )}
            </motion.div>
          </AnimatePresence>

          {/* ── Pagination ── */}
          <AnimatePresence>
            {totalPages > 1 && (
              <motion.div
                className="flex items-center justify-center gap-2 shrink-0 pt-2 pb-1"
                variants={paginationVariant}
                initial="hidden"
                animate="show"
                exit="exit"
              >
                <motion.button
                  whileHover={shouldReduceMotion ? {} : { scale: 1.12 }}
                  whileTap={shouldReduceMotion  ? {} : { scale: 0.88 }}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="w-8 h-8 flex items-center justify-center rounded-full border-2 border-black/10 text-black hover:border-black transition-all disabled:opacity-30 disabled:cursor-not-allowed text-sm font-bold"
                >
                  ‹
                </motion.button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <motion.button
                    key={p}
                    whileHover={shouldReduceMotion ? {} : { scale: 1.12 }}
                    whileTap={shouldReduceMotion  ? {} : { scale: 0.88 }}
                    onClick={() => setPage(p)}
                    className={`w-8 h-8 flex items-center justify-center rounded-full text-[11px] font-bold transition-all border-2 ${
                      page === p
                        ? "bg-black text-white border-black"
                        : "bg-transparent border-black/10 text-black hover:border-black"
                    }`}
                  >
                    {p}
                  </motion.button>
                ))}

                <motion.button
                  whileHover={shouldReduceMotion ? {} : { scale: 1.12 }}
                  whileTap={shouldReduceMotion  ? {} : { scale: 0.88 }}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="w-8 h-8 flex items-center justify-center rounded-full border-2 border-black/10 text-black hover:border-black transition-all disabled:opacity-30 disabled:cursor-not-allowed text-sm font-bold"
                >
                  ›
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}

// ─── GameCard ──────────────────────────────────────────────────────────────────

function GameCard({ game }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative w-full h-full rounded-2xl overflow-hidden cursor-pointer group bg-white border border-black/5"
      // Replace manual state + style with motion directives
      whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.12)" }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <Link href="/Test3">
        <img
          src={game.img}
          alt={game.title}
          className="absolute inset-0 w-full h-fit object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700"
        />

        {/* Logo Overlay — spring in/out instead of opacity toggle */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]"
          initial={false}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.img
            src={game.logo}
            className="w-2/3 object-contain"
            alt="logo"
            initial={false}
            animate={{
              scale:   hovered ? 1    : 0.82,
              opacity: hovered ? 1    : 0,
            }}
            transition={{
              type:    "spring",
              damping: 20,
              stiffness: 200,
              delay:   hovered ? 0.06 : 0,
            }}
          />
        </motion.div>

        {/* Bottom Info — spring slide instead of CSS transition */}
        <motion.div
          className="absolute bottom-0 inset-x-0 bg-white p-3 flex flex-col"
          initial={false}
          animate={{ y: hovered ? "100%" : "0%" }}
          transition={{ type: "spring", damping: 30, stiffness: 260 }}
        >
          <h3 className="text-sm font-black text-black leading-tight truncate">
            {game.title}
          </h3>
          <div className="flex justify-between items-center mt-1">
            <span className="text-[9px] font-bold uppercase text-black/40">
              {game.genre}
            </span>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
