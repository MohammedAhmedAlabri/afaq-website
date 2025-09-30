'use client'
import Link from 'next/link';
import { useState, useEffect } from 'react';
import Section from '@/components/Section';
import Footer from '@/components/Footer';
import MinimalNavbar from "@/components/navigation";
import Image from 'next/image';
import GradientBackgroundWithSpatter from '@/components/Gradient';
import FadeIn from '@/components/animations/Fadein';
import SlideIn from '@/components/animations/Slidein';
import ProjectCard from '@/components/Projectcard';
import { Description } from '@headlessui/react';
import { AnimatePresence, motion } from 'framer-motion'

// Sample projects data - replace with your actual data source
const allProjects = [
  {
    id: 1,
    title: "Red Dead Redemption",
    date: "8 من أغسطس 2025",
    image: "https://8upload.com/image/68d4fdd584b7f/red-dead-redemption-2_cMylixL.jpg",
    logo: "https://8upload.com/image/68d4e7abc80b6/RDR1_AR_White.png",
    description: "منتقم في الغرب المتوحش",
    category: "آكشن",
    featured: true,
    isNew: true
  },
  {
    id: 2,
    title: "Max Payne 2: The Fall of Max Payne",
    date: "24 من أبريل 2025",
    image: "https://8upload.com/image/68d4fdd5d56cc/1076165.png",
    logo: "https://8upload.com/image/68d4e1a0a2f0e/MAX_PAYNE2_White.png",
        description: "محقق نيويورك يعود",
    category: "آكشن",
    featured: true
  },
  {
    id: 3,
    title: "Bully",
    date: "25 من يوليو 2025",
    image: "https://8upload.com/image/68d4fdd457a74/9679615-new-report-with-rockstar-games-shares.jpg",
    logo: "https://8upload.com/image/68d4e7ab5ea57/Bully.png",
    
    category: "مغامرات",
    featured: true
  },
  {
    id: 4,
    title: "The Wolf Among Us",
    date: "31 من أكتوبر 2023",
    image: "https://8upload.com/image/68d4e7abe2997/wolf.jpg",
    logo: "https://8upload.com/image/68d4e1a274736/logo.png",
    category: "قصصي",
    featured: false
  },
  {
    id: 5,
    title: "Devil May Cry",
    date: "20 من يونيو 2025",
    image: "https://8upload.com/image/68d171b250ab2/main_img012.jpg",
    logo: "https://8upload.com/image/68d1711cc8a49/7975b25ea615ca52.png",
        keywords: ["الشيطان", "may", "cry", "devil", "dmc", "الشيطان ممكن يعيط"],
    category: "آكشن",
    featured: false
  }
];

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProjects, setFilteredProjects] = useState(allProjects);
  const [selectedCategory, setSelectedCategory] = useState('الكل');

  const categories = ['الكل', 'آكشن', 'مغامرات', 'قصصي'];

  const importantProjects = allProjects.filter(p => p.featured).slice(0, 3);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let filtered = allProjects;

    if (selectedCategory !== 'الكل') {
      filtered = filtered.filter(project => project.category === selectedCategory);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(project =>
        (project.title && project.title.toLowerCase().includes(term)) ||
        (project.keywords && Array.isArray(project.keywords) && project.keywords.some(k => k.toLowerCase().includes(term)))
      );
    }

    setFilteredProjects(filtered);
  }, [searchTerm, selectedCategory]);

  useEffect(() => {
    if (importantProjects.length <= 1) return;
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % importantProjects.length);
    }, 6000);
    return () => clearInterval(id);
  }, [importantProjects.length])

  return (
    <div className="min-h-screen scroll-smooth bg-gradient-to-bl from-[#061826] via-[#0d2a42] via-[#1e4a6b] to-[#2563eb]/20 font-main" dir="rtl">
      <MinimalNavbar />

      {/* Landing Section: Most Important Projects as Slider */}
      <Section id="landing-featured" background="transparent" padding="sm" containerSize="full">

        <div className="relative w-full min-h-[600px] md:min-h-[800px] lg:min-h-[600px]  overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={importantProjects[current].id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0 rounded-none md:rounded-3xl overflow-hidden shadow-2xl group bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 flex flex-col"
              style={{ minHeight: "100%", height: "100%" }}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={importantProjects[current].image}
                  alt={importantProjects[current].title}
                  fill
                  className="object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-500"
                  sizes="100vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-blue-900/40"></div>
              </div>
              {/* Content */}
              <div className="relative z-10 flex flex-col h-full justify-between p-8 md:p-16 min-h-[340px]">
                <div className="flex items-center gap-4 mb-6">
                  <Image
                    src={importantProjects[current].logo}
                    alt={`${importantProjects[current].title} Logo`}
                    width={64}
                    height={40}
                    className="h-10 w-auto rounded bg-white/80 p-1 shadow"
                  />
                  {importantProjects[current].featured && (
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold animate-pulse shadow">
                      مميز
                    </span>
                  )}
                </div>
                <div>
                  <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-2 drop-shadow-lg">
                    {importantProjects[current].title}
                  </h2>
                  <p className="text-blue-100 text-lg md:text-2xl mb-4">{importantProjects[current].description}</p>
                  <div className="flex flex-wrap gap-3 items-center text-sm">
                    <span className="bg-blue-700 text-white px-3 py-1 rounded text-xs">{importantProjects[current].category}</span>
                    <span className="text-blue-200 font-mono">{importantProjects[current].date}</span>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <Link
                    href={`#project-${importantProjects[current].id}`}
                    className="inline-block bg-white text-blue-700 font-bold px-6 py-2 rounded-lg shadow hover:bg-blue-600 hover:text-white transition"
                  >
                    توجه للمشروع
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Indicators */}
          <div className="pointer-events-auto absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
            {importantProjects.map((p, idx) => (
              <button
                key={p.id}
                aria-label={`اذهب إلى الشريحة ${idx + 1}`}
                onClick={() => setCurrent(idx)}
                className={`h-2.5 rounded-full transition-all ${idx === current ? 'w-8 bg-white' : 'w-2.5 bg-white/50 hover:bg-white/80'}`}
              />
            ))}
          </div>
        </div>
              {/* Search and Filter Section */}
        <div className="px-4 sm:px-6 lg:px-8 mt-8 sticky top-15 sm:top-19 z-40">
          
          <FadeIn>
            <div className="bg-slate-800/30 backdrop-blur-md rounded-2xl p-6 mb-12 border border-slate-700/50">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                {/* Search Bar */}
                <div className="flex-1 w-full md:max-w-md">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="ابحث عن مشروع..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full px-4 py-3 pr-12 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Category Filter */}
                <div className="flex gap-2 flex-wrap">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium ${
                        selectedCategory === category
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50 hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
        <Section id="featured" background="transparent" padding="none" containerSize="fluid">
        <ProjectCard items={filteredProjects} />
      </Section>
      </Section>



      <Footer />
    </div>
  );
}
