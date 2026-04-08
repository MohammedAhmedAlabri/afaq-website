'use client'
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import Navbar from "@/components/navigation";
import Footer from "@/components/Footer";
import logo from "../../../public/pics/logo.png";
import Image from "next/image";
const SUBJECTS = [
  { label: "اقتراح", emoji: "💡" },
  { label: "مشكلة تقنية", emoji: "🔧" },
  { label: "طلب تعاون", emoji: "🤝" },
  { label: "ترجمة لعبة", emoji: "🎮" },
  { label: "أخرى", emoji: "✨" },
];

const STATS = [
      { value: 1,    suffix: "",  label: "مشروع رسمي" },
  { value: 25,   suffix: "+", label: "لعبة مُعرَّبة" },
  { value: 3,    suffix: "",  label: "محركات عملنا عليها" },
  { value: 100,  suffix: "%", label: "شغف حقيقي" },
  
];


const SERVICES = [
  { icon: "💬", title: "ترجمة النصوص",   desc: "حوارات، قوائم، مهام، وكل نص داخل اللعبة" },
  { icon: "🖼️", title: "تعريب الصور",    desc: "واجهات مخصصة وشعارات معربة بالكامل" },
  { icon: "🔤", title: "دعم الخطوط",     desc: "خطوط عربية متوافقة مع كل محرك" },
  { icon: "🛠️", title: "صيانة مستمرة",  desc: "تحديثات ودعم بعد إصدار التعريب" },
];


/* ── Counter animation ── */
function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return <span>{count}{suffix}</span>;
}

/* ── Tilt Card ── */
function TiltCard({ children, className }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);


  function handleMouseMove(e) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }
  function handleMouseLeave() { x.set(0); y.set(0); }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Step Dots ── */
function StepDots({ total, current }) {
  return (
    <div className="flex gap-2 items-center">
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          animate={{ width: i === current ? 24 : 8, opacity: i <= current ? 1 : 0.3 }}
          transition={{ duration: 0.3 }}
          className="h-2 rounded-full bg-black"
        />
      ))}
    </div>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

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

  return (
    <div
      className="relative h-screen w-screen overflow-hidden flex flex-col bg-gradient-to-br from-white via-gray-100 to-gray-400 text-black font-main"
      dir="rtl"
    >
      <Navbar />

      <main className="relative z-10 flex flex-1 min-h-0">

        {/* ══════════════════════════
            LEFT — ABOUT US (scrollable)
        ══════════════════════════ */}
        <section className="flex-[0.52] flex items-center justify-center px-12 overflow-y-auto scrollbar-hide py-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-7 w-full max-w-[440px] items-center text-center"
          >



            {/* ── Hero Header ── */}
            <motion.div variants={itemVariants} className="flex flex-col items-center">
              <h1 className="text-5xl font-black leading-tight tracking-tight">من نحن</h1>
              <p className="text-base text-black/60 mt-2 leading-relaxed max-w-xs">
                فريق متخصص في تعريب الألعاب الإلكترونية بأعلى معايير الجودة
              </p>
            </motion.div>

            {/* ── Mission Card ── */}
            <motion.div variants={itemVariants} className="w-full">
              <TiltCard>
                <div className="rounded-3xl border border-white/40 bg-white/40 backdrop-blur-xl p-6 shadow-xl shadow-black/5">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <div className="text-center">
                      <h2 className="font-black text-base">مهمتنا</h2>
                    </div>
                  </div>
                  <p className="text-base leading-relaxed text-black/70">
                    نؤمن أن كل لاعب عربي يستحق تجربة لعب كاملة بلغته الأم. نعمل على جسر الهوّة بين
                    المطورين العالميين والجمهور العربي، بترجمة تحافظ على روح اللعبة وتعكس نية المطور
                    بأمانة تامة.
                  </p>
                </div>
              </TiltCard>
            </motion.div>

            {/* ── Vision ── */}
            <motion.div variants={itemVariants} className="w-full">
              <div className="rounded-3xl border border-white/40 bg-white/40 backdrop-blur-xl p-6 shadow-md text-center">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <div>
                    <h2 className="font-black text-base">رؤيتنا</h2>
                  </div>
                </div>
                <p className="text-base leading-relaxed text-black/70">
                  أن يصبح اللاعب العربي مواطناً عالمياً في عالم الألعاب، لا يشعر بأنه يلعب نسخة
                  منقوصة. نسعى لأن يكون التعريب معياراً لا استثناءً في صناعة الألعاب العربية.
                </p>
              </div>
            </motion.div>

            {/* ── Stats Row ── */}
            <motion.div variants={itemVariants} className="w-full">
              <div className="grid grid-cols-4 gap-2">
                {STATS.map((stat, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -5, scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="rounded-2xl border border-white/40 bg-white/40 backdrop-blur-md p-3 text-center shadow-sm cursor-default"
                  >
                    <div className="text-xl font-black">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-[9px] text-black/50 mt-0.5 leading-tight">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* ── Services Grid ── */}
            <motion.div variants={itemVariants} className="w-full">
              <h2 className="text-base font-black text-black/40 uppercase tracking-widest mb-3 text-center">خدماتنا</h2>
              <div className="grid grid-cols-2 gap-2.5">
                {SERVICES.map((srv, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.65)" }}
                    transition={{ duration: 0.2 }}
                    className="rounded-2xl border border-white/40 bg-white/35 backdrop-blur-md p-4 flex flex-col gap-1.5 cursor-default text-center"
                  >
                    <span className="text-base font-bold">{srv.title}</span>
                    <span className="text-[11px] text-black/50 leading-tight">{srv.desc}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <div className="h-4" />
          </motion.div>
        </section>

{/* Divider with Logo */}
<div className="relative flex flex-col items-center self-stretch my-8">
  <div className="flex-1 w-px bg-gradient-to-b from-transparent via-black/10 to-transparent" />
  <motion.div
    initial={{ opacity: 0, scale: 0.7 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
    className="my-3 w-64 h-64 rounded-2xl bg-black/40 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-lg shrink-0 hover:bg-black"
  >
    <Image src={logo} alt="Afaq Logo" className="w-full h-full p-2 object-contain" />
  </motion.div>
  <div className="flex-1 w-px bg-gradient-to-b from-transparent via-black/10 to-transparent" />
</div>

        {/* ══════════════════════════
            RIGHT — CONTACT
        ══════════════════════════ */}
        <section className="flex-[0.52] flex items-center justify-center px-12 overflow-y-auto scrollbar-hide py-6">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="flex flex-col items-center gap-5 text-center"
              >
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-7xl"
                >
                  ✅
                </motion.div>
                <h2 className="text-3xl font-black">تم الإرسال!</h2>
                <p className="text-black/60 text-base">سنرد عليك في أقرب وقت ممكن 🚀</p>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSent(false)}
                  className="mt-2 px-6 py-3 rounded-xl bg-black text-white text-base font-bold"
                >
                  إرسال رسالة أخرى
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="w-full max-w-lg flex flex-col gap-6"
              >
                <motion.div variants={itemVariants} className="flex items-end justify-between">
                  <div>
                    <h1 className="text-4xl font-black">تواصل معنا</h1>
                    <p className="text-base text-black/50 pt-4 pr-2">خلنا نسمع منك </p>
                  </div>
                </motion.div>

                <form onSubmit={handleSend} className="flex flex-col gap-4">
                  <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
                    <FloatingInput label="الاسم" onFocus={() => setFormStep(0)} />
                    <FloatingInput label="البريد الإلكتروني" type="email" onFocus={() => setFormStep(1)} />
                  </motion.div>

                  <motion.div variants={itemVariants} className="flex flex-col gap-2">
                    <span className="text-xs text-black/40 pr-1">الموضوع</span>
                    <div className="flex flex-wrap gap-2">
                      {SUBJECTS.map((s) => (
                        <motion.button
                          key={s.label}
                          type="button"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => { setSubject(s.label); setFormStep(1); }}
                          className={`px-4 py-2 rounded-full text-base border transition-all duration-200 ${
                            subject === s.label
                              ? "bg-black font-bold text-white border-black shadow-lg"
                              : "border-white/40 bg-white/40 backdrop-blur-md hover:bg-white/60"
                          }`}
                        >
                    {s.label}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>

                  <AnimatePresence>
                    {subject === "أخرى" && (
                      <motion.div
                        key="custom"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <FloatingInput
                          label="اكتب الموضوع"
                          value={customSubject}
                          onChange={(e) => setCustomSubject(e.target.value)}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.div variants={itemVariants}>
                    <FloatingTextarea label="الرسالة" onFocus={() => setFormStep(2)} />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02, boxShadow: "0 10px 40px rgba(0,0,0,0.2)" }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full py-4 rounded-xl bg-black text-white text-base font-bold shadow-lg relative overflow-hidden group"
                    >
                      <span className="relative z-10">إرسال الرسالة →</span>
                      <motion.div className="absolute inset-0 bg-gradient-to-l from-gray-700 to-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.button>
                  </motion.div>
                </form>

                <motion.div variants={itemVariants} className="flex gap-3 justify-center">
                  {[
                    { label: "Twitter", icon: "𝕏" },
                    { label: "Discord", icon: "🎮" },
                    { label: "Email",   icon: "✉️" },
                  ].map((s) => (
                    <motion.button
                      key={s.label}
                      whileHover={{ y: -3 }}
                      onHoverStart={() => setHoveredSocial(s.label)}
                      onHoverEnd={() => setHoveredSocial(null)}
                      className="px-5 py-2.5 text-xs font-bold border border-white/40 rounded-full bg-white/40 backdrop-blur-md hover:bg-white/70 transition-all shadow"
                    >
                      <span className="ml-1">{s.icon}</span>
                      {hoveredSocial === s.label ? s.label : s.label.split(" ")[0]}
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

/* ── Floating Input ── */
function FloatingInput({ label, type = "text", value, onChange, onFocus }) {
  const [focused, setFocused] = useState(false);
  return (
    <motion.div
      animate={{ scale: focused ? 1.01 : 1 }}
      transition={{ duration: 0.15 }}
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

/* ── Floating Textarea ── */
function FloatingTextarea({ label, onFocus }) {
  const [focused, setFocused] = useState(false);
  return (
    <motion.div
      animate={{ scale: focused ? 1.01 : 1 }}
      transition={{ duration: 0.15 }}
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