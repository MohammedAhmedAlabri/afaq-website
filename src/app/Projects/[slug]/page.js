import { notFound } from 'next/navigation';
import ProjectClient from './ProjectClient';
import JsonLd from '@/components/JsonLd';
import { getAllProjects, getProjectBySlug, first } from '@/lib/projects';
import { SITE, absoluteUrl, socialMeta, toMetaDescription } from '@/lib/site';

export const revalidate = 3600;

// Pre-render every project at build; new slugs are rendered on first request (dynamicParams default).
export async function generateStaticParams() {
  const games = await getAllProjects();
  return games.map((g) => ({ slug: g.slug }));
}

// Best preview image: wide card art, then a screenshot, then the logo.
const pickImage = (game) => first(game.Cardbackground) || first(game.Screenshot) || first(game.Logo);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const game = await getProjectBySlug(slug);

  if (!game) {
    return { title: 'مشروع غير موجود', robots: { index: false, follow: false } };
  }

  const title = `تحميل تعريب ${game.EnName} (${game.ArName})`;
  const description = toMetaDescription(
    game.Description || `حمّل تعريب ${game.ArName} (${game.EnName}) من فريق ${SITE.name} مع شرح طريقة التثبيت.`
  );
  const path = `/Projects/${game.slug}`;
  const image = pickImage(game);

  return {
    title,
    description,
    keywords: [
      game.ArName, game.EnName, `تعريب ${game.ArName}`, `تعريب ${game.EnName}`,
      `تحميل تعريب ${game.EnName}`, game.Platform, 'تعريب ألعاب', SITE.name,
    ].filter(Boolean),
    alternates: { canonical: path },
    ...socialMeta({
      title: `${title} | ${SITE.name}`,
      description,
      path,
      images: image ? [image] : undefined,
    }),
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const game = await getProjectBySlug(slug);
  // A real 404 status (not a soft 404) so Google drops removed projects from the index.
  if (!game) notFound();

  const path = `/Projects/${game.slug}`;
  const image = pickImage(game);
  const description = toMetaDescription(game.Description, 300);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': absoluteUrl(path),
        url: absoluteUrl(path),
        name: `تحميل تعريب ${game.EnName} (${game.ArName})`,
        description,
        inLanguage: 'ar',
        isPartOf: { '@id': absoluteUrl('/#website') },
        ...(game.ReleaseDate ? { datePublished: game.ReleaseDate } : {}),
        ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: image } } : {}),
        about: {
          '@type': 'VideoGame',
          name: game.EnName,
          alternateName: game.ArName,
          ...(game.Platform ? { gamePlatform: game.Platform } : {}),
          ...(game.Year ? { datePublished: String(game.Year) } : {}),
          ...(image ? { image } : {}),
          inLanguage: 'ar',
        },
        publisher: { '@id': absoluteUrl('/#organization') },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE.name, item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'المشاريع', item: absoluteUrl('/Projects') },
          { '@type': 'ListItem', position: 3, name: game.ArName, item: absoluteUrl(path) },
        ],
      },
    ],
  };

  return (
<<<<<<< HEAD
    <>
      <JsonLd data={jsonLd} />
      <ProjectClient initialGame={game} />
    </>
=======
    <div
      className="font-main flex flex-col min-h-dvh md:h-dvh md:overflow-hidden w-screen"
      style={{ background: C.bg, color: C.sand }}
    >
      <Navbar />

      {/* Scrollable on mobile, overflow-hidden on desktop */}
      <div className="flex flex-col flex-1 min-h-0 overflow-y-auto md:overflow-hidden mb-4">

        {error && (
          <div className="flex-1 flex items-center justify-center text-sm px-4 text-center" style={{ color: '#e57373' }}>
            حدث خطأ أثناء التحميل: {error}
          </div>
        )}

        <AnimatePresence mode="wait">
          {loading ? (
            <PageSkeleton key="skeleton" />
          ) : GAME && (
            <motion.div
              key="content"
              className="flex flex-col flex-1 min-h-0"
              variants={pageVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Top bar */}
              <motion.div
                variants={itemVariants}
                className="flex items-baseline justify-between px-4 md:px-8 py-4 md:py-6 shrink-0 gap-3"
              >
                <span className="text-xs md:text-sm lg:text-base tracking-widest uppercase shrink-0" style={{ color: C.sand }}>
                  {GAME.platform} · {GAME.year}
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-none" style={{ color: C.sand }}>
                  {GAME.nameAr}
                </h1>
              </motion.div>

              {/* Main row */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col md:flex-row md:flex-nowrap gap-4 px-4 md:px-8 flex-1 min-h-0"
              >
                {/* Gallery */}
                <motion.div
                  initial={{ flexGrow: 1, maxWidth: 2100, opacity: 1 }}
                  animate={{
                    flexGrow: (!isMobile && expanded) ? 0 : 1,
                    maxWidth: (!isMobile && expanded) ? 0 : "100%",
                    opacity:  (!isMobile && expanded) ? 0 : 1,
                  }}
                  transition={{ duration, ease }}
                  className="relative flex flex-col rounded-xl overflow-hidden grain min-w-0 min-h-0 h-full w-full"
                >
                  <GameGallery GAME={GAME} />
                </motion.div>

                {/* Info panel — now includes download at the bottom */}
                <motion.div
                  dir="rtl"
                  initial={false}
                  animate={{
                    flex: expanded ? "1 0" : "1 400px"
                  }}
                  transition={{ duration, ease }}
                  className="relative flex flex-col rounded-xl min-w-0 overflow-hidden grain"
                  style={{ background: C.card, border: `1px solid ${C.border}50` }}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  {/* Panel header */}
                  <div className="px-3 py-3 shrink-0 text-center">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={expanded ? "exp" : "col"}
                        initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -2 }}
                        transition={{ duration: 0.2, ease }}
                        className="tracking-[0.2em] text-base font-semibold md:text-xl"
                        style={{ color: C.sand }}
                      >
                        {expanded ? "مقال المشروع" : "وصف المشروع"}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  {/* Scrollable credits / article */}
                  <div className="flex-1 overflow-y-auto p-4 md:p-5 flex flex-col gap-4 scrollbar-hide">
                    <AnimatePresence initial={false}>
                      {!expanded && (
                        <motion.div
                          key="credits"
                          initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease }}
                          className="flex flex-col gap-4 overflow-hidden"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3 leading-loose">
                            {GAME.description}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <AnimatePresence initial={false}>
                      
                      {expanded && (
                        <motion.div
                          key="article"
                          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                          transition={{ delay: 0.2, duration: 0.25 }}
                          className="pt-4 flex flex-col gap-3"
                          style={{ borderTop: `1px solid ${C.border}40` }}
                        >
                                                    {GAME.article
                            ? <p className="text-base md:text-lg font-medium leading-loose whitespace-pre-wrap text-white/80">{GAME.article}</p>
                            : <p className="text-sm text-white/40 text-center pt-4">لا يوجد
                             مقال لهذا المشروع
                            </p>
                          }
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3">
                               <p className="text-xl md:text-xl lg:text-xl leading-relaxed text-white mt-4">عمل على المشروع</p>

                            {GAME.credit_type.map((type, i) => (
                              <div key={i} className="flex flex-col-1 gap-4">
                                <p className="text-sm md:text-base lg:text-lg leading-relaxed text-white/60">{type}:</p>
                                <p className="text-sm md:text-base lg:text-lg leading-relaxed text-white/80 font-medium">{GAME.creditee[i]}</p>
                              </div>
                            ))}
                          </div>

                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Expand button */}
                  <div className="relative shrink-0">
                    <div className="absolute -top-10 left-0 right-0 h-10 pointer-events-none"
                      style={{ background: `linear-gradient(to top, ${C.card}, transparent)` }} />
                    <div className="px-4 pt-2 pb-2 flex justify-center">
                      <motion.button
                        onClick={() => setExpanded(p => !p)}
                        className="relative flex items-center gap-2.5 px-5 py-2 rounded-full overflow-hidden cursor-pointer select-none"
                        style={{ border: `1px solid ${C.border}70` }}
                        whileHover={{ scale: 1.05, borderColor: C.sand }}
                        whileTap={{ scale: 0.92 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      >
                        <motion.span
                          className="absolute inset-0 rounded-full"
                          style={{ background: C.sand, originX: expanded ? "left" : "right" }}
                          animate={{ scaleX: expanded ? 0 : 1 }}
                          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                        />
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={expanded ? "less" : "more"}
                            initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.15 }}
                            className="relative z-10 text-xs tracking-widest font-semibold uppercase"
                            style={{ color: expanded ? C.sand : C.bg }}
                          >
                            {expanded ? "عرض أقل" : "عرض المزيد"}
                          </motion.span>
                        </AnimatePresence>
                      </motion.button>
                    </div>
                  </div>

                  {/* ── Download — merged into info panel ── */}
                  <div
                    className="shrink-0 px-4 pb-4 pt-3 flex items-center justify-center gap-3"
                    style={{ borderTop: `1px solid ${C.border}30` }}
                  >
                    {GAME.DownloadLink.length > 0 ? (
                      <>
                        <motion.button
                          onClick={() => setDownloadOpen(true)}
                          whileHover={{ scale: 1.04, boxShadow: `0 8px 24px rgba(210,193,182,0.2)` }}
                          whileTap={{ scale: 0.96 }}
                          transition={{ type: "spring", stiffness: 340, damping: 22 }}
                          className="text-sm md:text-base font-bold px-5 md:px-6 py-2 md:py-2.5 rounded-lg flex items-center gap-2 whitespace-nowrap"
                          style={{ background: C.sand, color: C.bg }}
                          onMouseEnter={e => e.currentTarget.style.background = "#C4B3A8"}
                          onMouseLeave={e => e.currentTarget.style.background = C.sand}
                        >
                          <span>⬇</span><span>تحميل التعريب</span>
                        </motion.button>
<DownloadModal
  projectId={game.id}
  open={downloadOpen}
  onClose={() => setDownloadOpen(false)}
  platforms={GAME.Download_Platform}
  links={GAME.DownloadLink}
  gameName={GAME.name}
  C={C}
  installMethod={game.installMethod}
  guideSteps={game.guideSteps}
  videoUrl={game.videourl}
/>
                      </>
                    ) : (
                      <span className="text-sm text-white/40">رابط التحميل غير متوفر</span>
                    )}
                  </div>
                </motion.div>
              </motion.div>

              {/* ── Bottom row — extra info only, visible at 1920px+ ── */}
              <motion.div
                variants={itemVariants}
                className="hidden min-[1920px]:flex flex-row gap-4 px-8 pt-2 pb-4 shrink-0 h-[210px]"
              >
                <div
                  className="relative flex flex-col rounded-xl overflow-hidden grain flex-1"
                  style={{ background: C.card, border: `1px solid ${C.border}50` }}
                >
                  <div className="px-6 py-3 shrink-0" style={{ borderBottom: `1px solid ${C.border}30` }} dir="rtl">
                    <span className="text-xl tracking-[0.2em] uppercase" style={{ color: C.sand }}>معلومات إضافية</span>
                  </div>
                  <div className="overflow-y-auto px-6 py-3 flex items-center flex-1" dir="rtl">
                    <div className="grid grid-cols-3 gap-x-8 gap-y-4 w-full">
                      {[
                        { label: "المنصة",   value: GAME.platform },
                        { label: "الإصدار",  value: GAME.releaseDate  },
                        { label: "الحجم",    value: GAME.size     },
                        { label: "الحالة",   value: GAME.status   },
                        { label: "السنة",    value: GAME.year     },
                        { label: "عمل عليه", value: GAME.team     },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex flex-col gap-1.5">
                          <span className="text-xs uppercase tracking-widest opacity-60">{label}</span>
                          <span className="text-sm font-bold text-white/80">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Footer />
    </div>
>>>>>>> cc19c6d4026c4eb93d10bf9107eac60458eb31da
  );
}
