'use client'
import { useState } from "react";
import Navbar from "@/components/navigation";
import Footer from "@/components/Footer";
import Link from "next/link";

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

export default function GamesPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [page, setPage] = useState(1);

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

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col font-main bg-white text-black">
      <Navbar />

      <main className="relative z-10 flex flex-1 min-h-0 p-8">
<div className="flex flex-col flex-1 min-h-0 min-w-0 px-8 py-6 gap-6" dir="rtl">
          {/* Search Bar */}
          <div className="relative shrink-0">
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="ابحث عن الألعاب..."
              value={search}
              onChange={handleSearchChange}
              className="w-full pr-10 pl-4 py-3 text-sm outline-none transition-all border-2 border-black rounded-xl bg-white text-black placeholder:text-black/30 focus:ring-2 focus:ring-black/5"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0 pr-2 pl-2">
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

<div
  className="grid grid-cols-4 gap-3 flex-1 min-h-0 overflow-hidden"
  style={{ gridTemplateRows: "repeat(3, 1fr)" }}
> {paginatedGames.length > 0 ? (
              paginatedGames.map((game, index) => (
                <GameCard key={`${game.id}-${index}`} game={game} />
              ))
            ) : (
              <p className="col-span-3 text-center text-black/40 mt-10 text-sm">لا توجد نتائج</p>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 shrink-0 pt-2 pb-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-8 h-8 flex items-center justify-center rounded-full border-2 border-black/10 text-black hover:border-black transition-all disabled:opacity-30 disabled:cursor-not-allowed text-sm font-bold"
             >
               ‹
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 flex items-center justify-center rounded-full text-[11px] font-bold transition-all border-2 ${
                    page === p
                      ? "bg-black text-white border-black"
                      : "bg-transparent border-black/10 text-black hover:border-black"
                  }`}
                >
                  {p}
                </button>
              ))}

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}

                className="w-8 h-8 flex items-center justify-center rounded-full border-2 border-black/10 text-black hover:border-black transition-all disabled:opacity-30 disabled:cursor-not-allowed text-sm font-bold"
              >
                 ›
              </button>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}

function GameCard({ game }) {
  const [hovered, setHovered] = useState(false);

  return (
<div
  className="relative w-full h-full rounded-2xl overflow-hidden cursor-pointer group bg-white border border-black/5"
  style={{
    transition: "all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)",
    transform: hovered ? "translateY(-5px)" : "none",
    boxShadow: hovered ? "0 20px 40px rgba(0,0,0,0.12)" : "none",
  }}
  onMouseEnter={() => setHovered(true)}
  onMouseLeave={() => setHovered(false)}
>
      <Link href="/Test3" className="">
        <img
          src={game.img}
          alt={game.title}
          className="absolute inset-0 w-full h-fit object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700"
        />

        {/* Logo Overlay on Hover */}
        <div className={`absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 ${hovered ? "opacity-100" : "opacity-0"}`}>
          <img src={game.logo} className="w-2/3 object-contain" alt="logo" />
        </div>

        {/* Bottom Info */}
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