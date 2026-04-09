'use client'
import { useState, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useSpring,
  useInView,
} from "framer-motion";
import Navbar from "@/components/navigation";
import Footer from "@/components/Footer";


const SUBJECTS = [
  { label: "اقتراح",       emoji: "💡" },
  { label: "مشكلة تقنية", emoji: "🔧" },
  { label: "طلب تعاون",   emoji: "🤝" },
  { label: "ترجمة لعبة",  emoji: "🎮" },
  { label: "أخرى",        emoji: "✨" },
];

const STATS = [
  { value: 1,   suffix: "",  label: "مشروع رسمي" },
  { value: 25,  suffix: "+", label: "لعبة مُعرَّبة" },
  { value: 3,   suffix: "",  label: "محركات عملنا عليها" },
  { value: 100, suffix: "%", label: "شغف حقيقي" },
];

const SERVICES = [
  { icon: "💬", title: "ترجمة النصوص",  desc: "حوارات، قوائم، مهام، وكل نص داخل اللعبة" },
  { icon: "🖼️", title: "تعريب الصور",   desc: "واجهات مخصصة وشعارات معربة بالكامل" },
  { icon: "🔤", title: "دعم الخطوط",    desc: "خطوط عربية متوافقة مع كل محرك" },
  { icon: "🛠️", title: "صيانة مستمرة", desc: "تحديثات ودعم بعد إصدار التعريب" },
];

// ─── Shared Variants ───────────────────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", damping: 28, stiffness: 180 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", damping: 25, stiffness: 200 },
  },
};

// ─── Animated Counter (fires only when scrolled into view) ────────────────────

function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// ─── Tilt Card (actually tilts now) ──────────────────────────────────────────

function TiltCard({ children, className }) {
  const ref = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Spring-smoothed motion values
  const springX = useSpring(rawX, { stiffness: 200, damping: 30 });
  const springY = useSpring(rawY, { stiffness: 200, damping: 30 });

  // Map cursor offset → rotation degrees
  const rotateY = useTransform(springX, [-150, 150], [-10, 10]);
  const rotateX = useTransform(springY, [-100, 100], [8, -8]);

  function handleMouseMove(e) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set(e.clientX - rect.left - rect.width / 2);
    rawY.set(e.clientY - rect.top - rect.height / 2);
  }
  function handleMouseLeave() { rawX.set(0); rawY.set(0); }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Step Dots ────────────────────────────────────────────────────────────────

function StepDots({ total, current }) {
  return (
    <div className="flex gap-2 items-center">
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          animate={{ width: i === current ? 24 : 8, opacity: i <= current ? 1 : 0.25 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className="h-2 rounded-full bg-black"
        />
      ))}
    </div>
  );
}

// ─── Floating Input ───────────────────────────────────────────────────────────

function FloatingInput({ label, type = "text", value, onChange, onFocus }) {
  const [focused, setFocused] = useState(false);
  return (
    <motion.div
      animate={{ scale: focused ? 1.02 : 1, y: focused ? -2 : 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      className="relative"
    >
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder=" "
        onFocus={() => { setFocused(true); onFocus?.(); }}
        onBlur={() => setFocused(false)}
        className="peer w-full px-5 pt-6 pb-3 text-base border rounded-xl bg-white/40 backdrop-blur-md outline-none transition-all duration-200
          border-white/30 focus:border-black/50 focus:bg-white/60 focus:shadow-lg"
      />
      <label className="absolute right-4 top-2 text-xs text-black/50 pointer-events-none transition-all
        peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-black/30
        peer-focus:top-2 peer-focus:text-xs peer-focus:text-black/70">
        {label}
      </label>
    </motion.div>
  );
}

// ─── Floating Textarea ────────────────────────────────────────────────────────

function FloatingTextarea({ label, onFocus }) {
  const [focused, setFocused] = useState(false);
  return (
    <motion.div
      animate={{ scale: focused ? 1.02 : 1, y: focused ? -2 : 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      className="relative"
    >
      <textarea
        rows={4}
        placeholder=" "
        onFocus={() => { setFocused(true); onFocus?.(); }}
        onBlur={() => setFocused(false)}
        className="peer w-full px-5 pt-6 pb-3 text-base border rounded-xl bg-white/40 backdrop-blur-md outline-none resize-none transition-all duration-200
          border-white/30 focus:border-black/50 focus:bg-white/60 focus:shadow-lg"
      />
      <label className="absolute right-4 top-2 text-xs text-black/50 pointer-events-none transition-all
        peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-black/30
        peer-focus:top-2 peer-focus:text-xs peer-focus:text-black/70">
        {label}
      </label>
    </motion.div>
  );
}

// ─── Subject Chip ─────────────────────────────────────────────────────────────
// Extracted so AnimatePresence can track mount/unmount per chip
function SubjectChip({ s, active, onClick }) {
  return (
    <motion.button
      layout
      type="button"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.93 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-base border transition-colors duration-200 ${
        active
          ? "bg-black font-bold text-white border-black shadow-lg"
          : "border-white/40 bg-white/40 backdrop-blur-md hover:bg-white/60"
      }`}
    >
      {s.label}
    </motion.button>
  );
}

/* ══════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════ */
export default function ContactAboutPage() {
  const [subject, setSubject]             = useState("");
  const [customSubject, setCustomSubject] = useState("");
  const [formStep, setFormStep]           = useState(0);
  const [sent, setSent]                   = useState(false);
  const [hoveredSocial, setHoveredSocial] = useState(null);

  function handleSend(e) {
    e.preventDefault();
    setSent(true);
  }

  // Derived step: 0 = name/email, 1 = subject, 2 = message
  const totalSteps = 3;

  return (
    <div
      className="relative h-screen w-screen overflow-hidden flex flex-col bg-gradient-to-br from-white via-gray-100 to-gray-400 text-black font-main"
      dir="rtl"
    >
      <Navbar />

      <main className="relative z-10 flex flex-1 min-h-0">

        {/* ══════════════════════════
            LEFT — ABOUT US
        ══════════════════════════ */}
        <section className="flex-[0.52] flex items-center justify-center px-12 overflow-y-auto scrollbar-hide py-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-7 w-full max-w-[440px] items-center text-center"
          >

            {/* Hero Header */}
            <motion.div variants={itemVariants} className="flex flex-col items-center">
              <motion.h1
                className="text-5xl font-black leading-tight tracking-tight"
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", damping: 26, stiffness: 160, delay: 0.05 }}
              >
                من نحن
              </motion.h1>
              <motion.p
                className="text-base text-black/60 mt-2 leading-relaxed max-w-xs"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.5 }}
              >
                فريق متخصص في تعريب الألعاب الإلكترونية بأعلى معايير الجودة
              </motion.p>
            </motion.div>

            {/* Mission Card — TiltCard now actually tilts */}
            <motion.div variants={scaleIn} className="w-full">
              <TiltCard>
                <div className="rounded-3xl border border-white/40 bg-white/40 backdrop-blur-xl p-6 shadow-xl shadow-black/5">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <h2 className="font-black text-base">مهمتنا</h2>
                  </div>
                  <p className="text-base leading-relaxed text-black/70">
                    نؤمن أن كل لاعب عربي يستحق تجربة لعب كاملة بلغته الأم. نعمل على جسر الهوّة بين
                    المطورين العالميين والجمهور العربي، بترجمة تحافظ على روح اللعبة وتعكس نية المطور
                    بأمانة تامة.
                  </p>
                </div>
              </TiltCard>
            </motion.div>

            {/* Vision */}
            <motion.div variants={itemVariants} className="w-full">
              <motion.div
                whileHover={{ y: -3, boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="rounded-3xl border border-white/40 bg-white/40 backdrop-blur-xl p-6 shadow-md text-center"
              >
                <h2 className="font-black text-base mb-3">رؤيتنا</h2>
                <p className="text-base leading-relaxed text-black/70">
                  أن يصبح اللاعب العربي مواطناً عالمياً في عالم الألعاب، لا يشعر بأنه يلعب نسخة
                  منقوصة. نسعى لأن يكون التعريب معياراً لا استثناءً في صناعة الألعاب العربية.
                </p>
              </motion.div>
            </motion.div>

            {/* Stats Row — stagger each stat card */}
            <motion.div variants={itemVariants} className="w-full">
              <motion.div
                className="grid grid-cols-4 gap-2"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
                }}
                initial="hidden"
                animate="visible"
              >
                {STATS.map((stat, i) => (
                  <motion.div
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 16, scale: 0.88 },
                      visible: {
                        opacity: 1, y: 0, scale: 1,
                        transition: { type: "spring", stiffness: 280, damping: 24 },
                      },
                    }}
                    whileHover={{ y: -5, scale: 1.07 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="rounded-2xl border border-white/40 bg-white/40 backdrop-blur-md p-3 text-center shadow-sm cursor-default"
                  >
                    <div className="text-xl font-black">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-[9px] text-black/50 mt-0.5 leading-tight">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Services Grid — stagger each service card */}
            <motion.div variants={itemVariants} className="w-full">
              <motion.h2
                className="text-base font-black text-black/40 uppercase tracking-widest mb-3 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4 }}
              >
                خدماتنا
              </motion.h2>
              <motion.div
                className="grid grid-cols-2 gap-2.5"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
                }}
                initial="hidden"
                animate="visible"
              >
                {SERVICES.map((srv, i) => (
                  <motion.div
                    key={i}
                    variants={{
                      hidden: { opacity: 0, scale: 0.9, y: 12 },
                      visible: {
                        opacity: 1, scale: 1, y: 0,
                        transition: { type: "spring", stiffness: 260, damping: 24 },
                      },
                    }}
                    whileHover={{ scale: 1.04, backgroundColor: "rgba(255,255,255,0.65)" }}
                    transition={{ duration: 0.2 }}
                    className="rounded-2xl border border-white/40 bg-white/35 backdrop-blur-md p-4 flex flex-col gap-1.5 cursor-default text-center"
                  >
                    <span className="text-base font-bold">{srv.title}</span>
                    <span className="text-[11px] text-black/50 leading-tight">{srv.desc}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <div className="h-4" />
          </motion.div>
        </section>

        {/* Divider */}
        <div className="relative flex flex-col items-center self-stretch my-8">
          <motion.div
            className="flex-1 w-px bg-gradient-to-b from-transparent via-black/10 to-transparent"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ originY: 0 }}
          />
        </div>

        {/* ══════════════════════════
            RIGHT — CONTACT
        ══════════════════════════ */}
        <section className="flex-[0.52] flex items-center justify-center px-12 overflow-y-auto scrollbar-hide py-6">
          <AnimatePresence mode="wait">

            {/* ── Success State ── */}
            {sent ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.80, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.90, y: -10 }}
                transition={{ type: "spring", stiffness: 200, damping: 22 }}
                className="flex flex-col items-center gap-5 text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
                  className="text-7xl"
                >
                  ✅
                </motion.div>

                {/* Celebration ring */}
                <motion.div
                  className="absolute w-32 h-32 rounded-full border-4 border-black/10"
                  initial={{ scale: 0.5, opacity: 0.8 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                />

                <motion.h2
                  className="text-3xl font-black"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                >
                  تم الإرسال!
                </motion.h2>
                <motion.p
                  className="text-black/60 text-base"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                >
                  سنرد عليك في أقرب وقت ممكن
                </motion.p>
                <motion.button
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => { setSent(false); setFormStep(0); setSubject(""); }}
                  className="mt-2 px-6 py-3 rounded-xl bg-black text-white text-base font-bold"
                >
                  إرسال رسالة أخرى
                </motion.button>
              </motion.div>

            ) : (

              /* ── Form State ── */
              <motion.div
                key="form"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
                className="w-full max-w-lg flex flex-col gap-6"
              >
                {/* Header + Step Dots */}
                <motion.div
                  variants={itemVariants}
                  className="flex items-end justify-between"
                >
                  <div>
                    <h1 className="text-4xl font-black">تواصل معنا</h1>
                    <p className="text-base text-black/50 pt-4 pr-2">خلنا نسمع منك</p>
                  </div>
                  {/* StepDots now actually used */}
                  <div className="pb-1">
                    <StepDots total={totalSteps} current={formStep} />
                  </div>
                </motion.div>

                <form onSubmit={handleSend} className="flex flex-col gap-4">

                  {/* Name + Email */}
                  <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
                    <FloatingInput label="الاسم" onFocus={() => setFormStep(0)} />
                    <FloatingInput label="البريد الإلكتروني" type="email" onFocus={() => setFormStep(0)} />
                  </motion.div>

                  {/* Subject Chips */}
                  <motion.div variants={itemVariants} className="flex flex-col gap-2">
                    <span className="text-xs text-black/40 pr-1">الموضوع</span>
                    <motion.div
                      className="flex flex-wrap gap-2"
                      variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
                      }}
                      initial="hidden"
                      animate="visible"
                    >
                      {SUBJECTS.map((s) => (
                        <SubjectChip
                          key={s.label}
                          s={s}
                          active={subject === s.label}
                          onClick={() => { setSubject(s.label); setFormStep(1); }}
                        />
                      ))}
                    </motion.div>
                  </motion.div>

                  {/* Custom Subject (only for "أخرى") */}
                  <AnimatePresence>
                    {subject === "أخرى" && (
                      <motion.div
                        key="custom"
                        initial={{ opacity: 0, height: 0, y: -6 }}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -4 }}
                        transition={{ type: "spring", damping: 30, stiffness: 220 }}
                        style={{ overflow: "hidden" }}
                      >
                        <FloatingInput
                          label="اكتب الموضوع"
                          value={customSubject}
                          onChange={(e) => setCustomSubject(e.target.value)}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Message */}
                  <motion.div variants={itemVariants}>
                    <FloatingTextarea label="الرسالة" onFocus={() => setFormStep(2)} />
                  </motion.div>

                  {/* Submit */}
                  <motion.div variants={itemVariants}>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02, boxShadow: "0 12px 40px rgba(0,0,0,0.22)" }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 300, damping: 22 }}
                      className="w-full py-4 rounded-xl bg-black text-white text-base font-bold shadow-lg relative overflow-hidden group"
                    >
                      <span className="relative z-10">إرسال الرسالة</span>
                      <motion.div className="absolute inset-0 bg-gradient-to-l from-gray-700 to-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.button>
                  </motion.div>
                </form>

                {/* Social Links */}
                <motion.div
                  variants={itemVariants}
                  className="flex gap-3 justify-center"
                >
                  {[
                    { label: "Twitter", icon: "𝕏" },
                    { label: "Discord", icon: "🎮" },
                    { label: "Email",   icon: "✉️" },
                  ].map((s, i) => (
                    <motion.button
                      key={s.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 22,
                        delay: 0.55 + i * 0.07,
                      }}
                      whileHover={{ y: -4, scale: 1.06 }}
                      whileTap={{ scale: 0.93 }}
                      onHoverStart={() => setHoveredSocial(s.label)}
                      onHoverEnd={() => setHoveredSocial(null)}
                      className="px-5 py-2.5 text-xs font-bold border border-white/40 rounded-full bg-white/40 backdrop-blur-md hover:bg-white/70 transition-colors shadow"
                    >
                      <span className="ml-1">{s.icon}</span>
                      {s.label}
                    </motion.button>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <Footer />
    </div>
  );
}