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

// ─── Palette ────────────────────────────────────────────────────────────────────
const C = {
  bg:     '#1B3C53',
  card:   '#234C6A',
  border: '#456882',
  sand:   '#D2C1B6',
};

const SUBJECTS = [
  { label: "اقتراح" },
  { label: "مشكلة تقنية" },
  { label: "طلب تعاون"},
  { label: "ترجمة لعبة"},
  { label: "أخرى"},
];

const STATS = [
  { value: 0,   suffix: "",  label: "مشروع رسمي" },
  { value: 18,  suffix: "+", label: "لعبة مُعرَّبة" },
  { value: 15,   suffix: "",  label: "محركات عملنا عليها" },
  { value: 100, suffix: "%", label: "شغف حقيقي" },
];

const SERVICES = [
  { icon: "💬", title: "ترجمة النصوص",  desc: "حوارات، قوائم، مهام، وكل نص داخل اللعبة" },
  { icon: "🖼️", title: "تعريب الصور",   desc: "واجهات مخصصة وشعارات معربة بالكامل" },
  { icon: "🔤", title: "دعم الخطوط",    desc: "خطوط عربية متوافقة مع كل محرك" },
  { icon: "🛠️", title: "صيانة مستمرة", desc: "تحديثات ودعم بعد إصدار التعريب" },
];

const SOCIALS = [
  { id: "x",       label: "X",       href: "https://x.com/ArabizaHorizons" },
  { id: "discord", label: "Discord", href: "https://discord.gg/vVk86U7Yjk" },
];

const CONTACT_EMAIL = "arhorizonscontact@gmail.com";

// ─── Shared Variants ────────────────────────────────────────────────────────────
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

// ─── Animated Counter ──────────────────────────────────────────────────────────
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

// ─── Tilt Card ─────────────────────────────────────────────────────────────────
function TiltCard({ children, className }) {
  const ref = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 200, damping: 30 });
  const springY = useSpring(rawY, { stiffness: 200, damping: 30 });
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

// ─── Step Dots ─────────────────────────────────────────────────────────────────
function StepDots({ total, current }) {
  return (
    <div className="flex gap-2 items-center">
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            width: i === current ? 24 : 8,
            opacity: i <= current ? 1 : 0.25,
            backgroundColor: i <= current ? C.sand : C.border,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className="h-2 rounded-full"
        />
      ))}
    </div>
  );
}

// ─── Floating Input ────────────────────────────────────────────────────────────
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
        className="peer w-full px-4 pt-6 pb-3 lg:pt-[2.4vh] lg:pb-[1vh] lg:px-[1.1vw] text-sm sm:text-base lg:text-[clamp(0.9rem,2vh,1.1rem)] rounded-xl outline-none transition-all duration-200"
        style={{
          background: focused ? `${C.card}DD` : `${C.card}99`,
          border: `1.5px solid ${focused ? C.border + 'CC' : C.border + '50'}`,
          color: C.sand,
          caretColor: C.sand,
          backdropFilter: 'blur(12px)',
          boxShadow: focused ? `0 8px 24px rgba(27,60,83,0.35)` : 'none',
        }}
      />
      <label
        className="absolute right-4 lg:right-[1.1vw] pointer-events-none transition-all
          peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm sm:peer-placeholder-shown:text-base lg:peer-placeholder-shown:top-[1.6vh] lg:peer-placeholder-shown:text-[clamp(0.9rem,2vh,1.1rem)]
          peer-focus:top-2 peer-focus:text-xs lg:peer-focus:top-[0.7vh] lg:peer-focus:text-[clamp(0.7rem,1.5vh,0.85rem)] top-2 text-xs"
        style={{ color: focused ? `${C.sand}CC` : `${C.border}` }}
      >
        {label}
      </label>
    </motion.div>
  );
}

// ─── Floating Textarea ─────────────────────────────────────────────────────────
function FloatingTextarea({ label, value, onChange, onFocus }) {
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
        value={value}
        onChange={onChange}
        onFocus={() => { setFocused(true); onFocus?.(); }}
        onBlur={() => setFocused(false)}
        className="peer w-full px-4 pt-6 pb-3 lg:pt-[2.4vh] lg:pb-[1vh] lg:px-[1.1vw] text-sm sm:text-base lg:text-[clamp(0.9rem,2vh,1.1rem)] rounded-xl outline-none resize-none transition-all duration-200 lg:h-[10vh]"
        style={{
          background: focused ? `${C.card}DD` : `${C.card}99`,
          border: `1.5px solid ${focused ? C.border + 'CC' : C.border + '50'}`,
          color: C.sand,
          caretColor: C.sand,
          backdropFilter: 'blur(12px)',
          boxShadow: focused ? `0 8px 24px rgba(27,60,83,0.35)` : 'none',
        }}
      />
      <label
        className="absolute right-4 lg:right-[1.1vw] pointer-events-none transition-all
          peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm lg:peer-placeholder-shown:top-[1.6vh] lg:peer-placeholder-shown:text-[clamp(0.9rem,2vh,1.1rem)]
          peer-focus:top-2 peer-focus:text-xs lg:peer-focus:top-[0.7vh] lg:peer-focus:text-[clamp(0.7rem,1.5vh,0.85rem)] top-2 text-xs"
        style={{ color: focused ? `${C.sand}CC` : C.border }}
      >
        {label}
      </label>
    </motion.div>
  );
}

// ─── Subject Chip ──────────────────────────────────────────────────────────────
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
      className="px-3 py-1.5 sm:px-4 sm:py-2 lg:px-[1vw] lg:py-[0.7vh] rounded-full text-sm sm:text-base lg:text-[clamp(0.85rem,1.8vh,1.05rem)] transition-colors duration-200"
      style={{
        background: active ? C.sand : `${C.card}99`,
        color: active ? C.bg : C.sand,
        border: `1.5px solid ${active ? C.sand : C.border + '55'}`,
        fontWeight: active ? 700 : 400,
        backdropFilter: 'blur(8px)',
        boxShadow: active ? `0 4px 16px rgba(210,193,182,0.2)` : 'none',
      }}
    >
      {s.label}
    </motion.button>
  );
}

// ─── Social Icon ────────────────────────────────────────────────────────────────
function SocialIcon({ id }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "w-full h-full",
  };
  if (id === "x") {
    return (
      <svg {...common}>
        <path d="M5 5l14 14M19 5L5 19" />
      </svg>
    );
  }
  if (id === "discord") {
    return (
      <svg {...common}>
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    );
  }
  if (id === "email") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }
  return null;
}

/* ══════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════ */
export default function ContactAboutPage() {
  // ── All states grouped together ──
  const [subject, setSubject]             = useState("");
  const [customSubject, setCustomSubject] = useState("");
  const [formStep, setFormStep]           = useState(0);
  const [sent, setSent]                   = useState(false);
  const [hoveredSocial, setHoveredSocial] = useState(null);
  const [emailOpen, setEmailOpen]         = useState(false);
  const [emailCopied, setEmailCopied]     = useState(false);
  const [name, setName]                   = useState('');
  const [email, setEmail]                 = useState('');
  const [message, setMessage]             = useState('');
  const [loading, setLoading]             = useState(false);
  const [error, setError]                 = useState('');

  const totalSteps = 3;

  function handleEmailClick() {
    if (!emailOpen) {
      setEmailOpen(true);
      return;
    }
    navigator.clipboard?.writeText(CONTACT_EMAIL).then(() => {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 1600);
    });
  }

  // ── Single handleSend (removed the old duplicate) ──
  async function handleSend(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (res.ok) {
        setSent(true);
      } else {
        setError('حدث خطأ، حاول مجدداً');
      }
    } catch {
      setError('تعذّر الاتصال بالخادم');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="relative w-full flex flex-col font-main min-h-dvh lg:h-dvh lg:overflow-hidden"
      style={{ background: C.bg, color: C.sand }}
      dir="rtl"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 40%, ${C.border}18 0%, transparent 65%)`,
        }}
      />

      <div className="shrink-0">
        <Navbar />
      </div>

      <main className="relative z-10 flex flex-1 flex-col lg:flex-row lg:min-h-0">

        {/* ══ LEFT — ABOUT US ══ */}
        <section className="w-full lg:flex-[0.52] flex items-center justify-center
                            px-5 sm:px-8 lg:px-12 py-8 lg:py-[1.6vh] lg:min-h-0 lg:overflow-hidden">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6 lg:gap-[1.6vh] w-full max-w-[480px] lg:max-w-[460px] items-center text-center"
          >
            <motion.div variants={itemVariants} className="flex flex-col items-center">
              <motion.h1
                className="text-4xl sm:text-5xl lg:text-[clamp(2rem,4.2vh,3.2rem)] font-black leading-tight tracking-tight"
                style={{ color: C.sand }}
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", damping: 26, stiffness: 160, delay: 0.05 }}
              >
                من نحن
              </motion.h1>
              <motion.p
                className="text-sm sm:text-base lg:text-[clamp(0.9rem,1.9vh,1.1rem)] mt-3 lg:mt-[0.8vh] leading-relaxed max-w-xs text-white/80"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.5 }}
              >
                فريق متخصص في تعريب الألعاب الإلكترونية بأعلى معايير الجودة
              </motion.p>
            </motion.div>

            <motion.div variants={scaleIn} className="w-full">
              <TiltCard>
                <div
                  className="rounded-3xl p-5 sm:p-6 lg:p-[1.6vh] shadow-xl"
                  style={{
                    background: `${C.card}CC`,
                    border: `1px solid ${C.border}50`,
                    backdropFilter: 'blur(16px)',
                    boxShadow: `0 16px 40px rgba(27,60,83,0.4)`,
                  }}
                >
                  <div className="flex items-center justify-center gap-3 mb-3 sm:mb-4 lg:mb-[0.8vh]">
                    <h2 className="font-black text-base sm:text-lg lg:text-[clamp(1.1rem,2.3vh,1.4rem)]" style={{ color: C.sand }}>
                      مهمتنا
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base lg:text-[clamp(0.9rem,1.8vh,1.05rem)] leading-relaxed lg:leading-snug text-white/80">
نرى أن للاعب العربي حق في تجربة كاملة بسلقيته التي نشأ عليها وصبا نحوها. وشأننا في أمرنا هذا، العمل على تنصيب الهوّة بين المطور والجمهور العربي، فعطفنا بهذا النسق على ترجمة تحافظ على أصل اللعبة،  مبقية نية المطور بما لا يتعارض مع مبادئنا.
                  </p>
                </div>
              </TiltCard>
            </motion.div>

            <motion.div variants={itemVariants} className="w-full">
              <motion.div
                whileHover={{ y: -3, boxShadow: `0 12px 32px rgba(27,60,83,0.5)` }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="rounded-3xl p-5 sm:p-6 lg:p-[1.6vh] text-center"
                style={{
                  background: `${C.card}99`,
                  border: `1px solid ${C.border}45`,
                  backdropFilter: 'blur(12px)',
                }}
              >
                <h2 className="font-black text-base sm:text-lg lg:text-[clamp(1.1rem,2.3vh,1.4rem)] mb-2 sm:mb-3 lg:mb-[0.6vh]" style={{ color: C.sand }}>
                  رؤيتنا
                </h2>
                <p className="text-sm sm:text-base lg:text-[clamp(0.9rem,1.8vh,1.05rem)] leading-relaxed lg:leading-snug text-white/80">
ألا يصبح اللاعب العربي غريبًا في عالم الألعاب، وألا يشعر بأنه يلعب نسخة منقوصة وتكون اللعبة كأنما كانت منشوءة له مألوفة. كذلك نسعى لأن يكون التعريب بلغة عليَّة على فطرتها الأصلية والسجية الجِبلية، حيث نعتقد أن الترجمة بهية السبك من محاسن حُلى اللعبة. فنكون بذلك متمين مقصدنا للصواب في هذا الظرف.
                </p>
              </motion.div>
            </motion.div>

            <motion.div variants={itemVariants} className="w-full">
              <motion.div
                className="grid grid-cols-2 sm:grid-cols-4 gap-2 lg:gap-[0.8vh]"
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
                    className="rounded-2xl p-3 lg:p-[1vh] text-center cursor-default"
                    style={{
                      background: `${C.card}99`,
                      border: `1px solid ${C.border}45`,
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <div className="text-lg sm:text-xl lg:text-[clamp(1.1rem,2.6vh,1.5rem)] font-black" style={{ color: C.sand }}>
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-[10px] sm:text-sm lg:text-[clamp(0.7rem,1.4vh,0.85rem)] mt-0.5 leading-tight text-white/80">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div variants={itemVariants} className="w-full">
              <motion.h2
                className="text-base sm:text-lg lg:text-[clamp(1.1rem,2.1vh,1.3rem)] font-black uppercase tracking-widest mb-3 lg:mb-[0.8vh] text-center"
                style={{ color: C.sand }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4 }}
              >
                خدماتنا
              </motion.h2>
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 lg:gap-[0.8vh]"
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
                    whileHover={{ scale: 1.04, backgroundColor: `${C.card}EE` }}
                    transition={{ duration: 0.2 }}
                    className="rounded-2xl p-4 lg:p-[1vh] flex flex-col gap-1.5 lg:gap-[0.3vh] cursor-default text-center"
                    style={{
                      background: `${C.card}88`,
                      border: `1px solid ${C.border}40`,
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <span className="text-sm sm:text-base lg:text-[clamp(0.85rem,1.8vh,1.05rem)] font-bold" style={{ color: C.sand }}>
                      {srv.title}
                    </span>
                    <span className="text-[11px] lg:text-[clamp(0.7rem,1.3vh,0.85rem)] leading-tight text-white/80">
                      {srv.desc}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* ── Divider ── */}
        <div className="flex lg:flex-col items-center justify-center mx-5 sm:mx-8 lg:mx-0 lg:my-[1.6vh] my-0">
          <motion.div
            className="lg:flex-1 lg:w-px w-full h-px lg:h-auto"
            style={{
              background: `linear-gradient(to right, transparent, ${C.sand}50, transparent)`,
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        {/* ══ RIGHT — CONTACT ══ */}
        <section id="contact" className="w-full lg:flex-[0.52] flex items-center justify-center
                            px-5 sm:px-8 lg:px-12 py-8 lg:py-[1.6vh] lg:min-h-0 lg:overflow-hidden">
          <AnimatePresence mode="wait">

            {sent ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.80, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.90, y: -10 }}
                transition={{ type: "spring", stiffness: 200, damping: 22 }}
                className="flex flex-col items-center gap-5 lg:gap-[1.2vh] text-center py-12 lg:py-0"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
                  className="text-6xl sm:text-7xl lg:text-[clamp(3rem,7vh,4.5rem)]"
                >
                  ✅
                </motion.div>
                <motion.div
                  className="absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full"
                  style={{ border: `4px solid ${C.border}40` }}
                  initial={{ scale: 0.5, opacity: 0.8 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                />
                <motion.h2
                  className="text-2xl sm:text-3xl lg:text-[clamp(1.6rem,3.4vh,2.4rem)] font-black"
                  style={{ color: C.sand }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                >
                  تم الإرسال!
                </motion.h2>
                <motion.p
                  className="text-sm sm:text-base lg:text-[clamp(0.9rem,1.9vh,1.1rem)] text-white/80"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                >
                  سنرد عليك في أقرب وقت ممكن
                </motion.p>
              </motion.div>

            ) : (

              <motion.div
                key="form"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
                className="w-full max-w-[480px] lg:max-w-lg flex flex-col gap-5 sm:gap-6 lg:gap-[1.3vh]"
              >
                <motion.div variants={itemVariants} className="flex items-end justify-between">
                  <div>
                    <h2 className="text-3xl sm:text-4xl lg:text-[clamp(1.8rem,3.6vh,2.6rem)] font-black" style={{ color: C.sand }}>
                      تواصل معنا
                    </h2>
                    <p className="text-sm sm:text-base lg:text-[clamp(0.9rem,1.8vh,1.05rem)] pt-3 lg:pt-[0.6vh] pr-2" style={{ color: C.border }}>
                      خلنا نسمع منك
                    </p>
                  </div>
                  <div className="pb-1">
                    <StepDots total={totalSteps} current={formStep} />
                  </div>
                </motion.div>

                <form onSubmit={handleSend} className="flex flex-col gap-3 sm:gap-4 lg:gap-[1.1vh]">

                  <motion.div
                    variants={itemVariants}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-[1.1vh]"
                  >
                    <FloatingInput
                      label="الاسم"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onFocus={() => setFormStep(0)}
                    />
                    <FloatingInput
                      label="البريد الإلكتروني"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFormStep(0)}
                    />
                  </motion.div>

                  <motion.div variants={itemVariants} className="flex flex-col gap-2 lg:gap-[0.6vh]">
                    <span className="text-xs lg:text-[clamp(0.7rem,1.5vh,0.85rem)] pr-1" style={{ color: C.border }}>
                      الموضوع
                    </span>
                    <motion.div
                      className="flex flex-wrap gap-2 lg:gap-[0.6vh]"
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

                  <motion.div variants={itemVariants}>
                    <FloatingTextarea
                      label="الرسالة"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onFocus={() => setFormStep(2)}
                    />
                  </motion.div>

                  {error && (
                    <p className="text-sm lg:text-[clamp(0.8rem,1.6vh,0.95rem)] text-center" style={{ color: '#e57373' }}>{error}</p>
                  )}

                  <motion.div variants={itemVariants}>
                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={{ scale: loading ? 1 : 1.02, boxShadow: `0 12px 40px rgba(210,193,182,0.2)` }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 300, damping: 22 }}
                      className="w-full py-3.5 sm:py-4 lg:py-[1.3vh] rounded-xl text-sm sm:text-base lg:text-[clamp(0.9rem,2vh,1.1rem)] font-bold shadow-lg relative overflow-hidden group"
                      style={{
                        background: C.sand,
                        color: C.bg,
                        opacity: loading ? 0.7 : 1,
                      }}
                    >
                      <span className="relative z-10">
                        {loading ? 'جارٍ الإرسال...' : 'إرسال الرسالة'}
                      </span>
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ background: `linear-gradient(to left, #C4B3A8, #D2C1B6)` }}
                      />
                    </motion.button>
                  </motion.div>
                </form>

                <motion.div
                  variants={itemVariants}
                  className="flex flex-col items-center gap-3 lg:gap-[1vh]"
                >
                  <span
                    className="text-[10px] lg:text-[clamp(0.6rem,1.1vh,0.7rem)] tracking-widest font-bold text-white/70"
                  >
                    تواصل مباشر
                  </span>

                  <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-[0.7vw]">
                    {SOCIALS.map((s, i) => (
                      <motion.a
                        key={s.id}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 22,
                          delay: 0.55 + i * 0.07,
                        }}
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        onHoverStart={() => setHoveredSocial(s.id)}
                        onHoverEnd={() => setHoveredSocial(null)}
                        className="flex items-center gap-2 lg:gap-[0.4vw] px-4 sm:px-5 lg:px-[1vw] py-2 sm:py-2.5 lg:py-[0.7vh] rounded-full text-xs sm:text-sm lg:text-[clamp(0.8rem,1.5vh,0.9rem)] font-bold transition-colors duration-200"
                        style={{
                          background: hoveredSocial === s.id ? C.sand : `${C.card}88`,
                          color: hoveredSocial === s.id ? C.bg : C.sand,
                          border: `1.5px solid ${hoveredSocial === s.id ? C.sand : C.border + '45'}`,
                          backdropFilter: 'blur(8px)',
                        }}
                      >
                        {s.label}
                      </motion.a>
                    ))}

                    <motion.button
                      type="button"
                      layout
                      onClick={handleEmailClick}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        layout: { type: "spring", stiffness: 320, damping: 28 },
                        opacity: { delay: 0.55 + 2 * 0.07 },
                        y: { type: "spring", stiffness: 260, damping: 22, delay: 0.55 + 2 * 0.07 },
                      }}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 lg:gap-[0.4vw] px-4 sm:px-5 lg:px-[1vw] py-2 sm:py-2.5 lg:py-[0.7vh] rounded-full text-xs sm:text-sm lg:text-[clamp(0.8rem,1.5vh,0.9rem)] font-bold transition-colors duration-200"
                      style={{
                        background: emailOpen ? C.sand : `${C.card}88`,
                        color: emailOpen ? C.bg : C.sand,
                        border: `1.5px solid ${emailOpen ? C.sand : C.border + '45'}`,
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      <span className="w-4 h-4 lg:w-[1.8vh] lg:h-[1.8vh] shrink-0">
                        <SocialIcon id="email" />
                      </span>
                      <AnimatePresence mode="wait" initial={false}>
                        {emailOpen ? (
                          <motion.span
                            key={emailCopied ? "copied" : "email"}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="whitespace-nowrap"
                            dir="ltr"
                          >
                            {emailCopied ? "تم النسخ ✓" : CONTACT_EMAIL}
                          </motion.span>
                        ) : (
                          <motion.span
                            key="label"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="whitespace-nowrap"
                          >
                            راسلنا
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <div className="shrink-0">
        <Footer />
      </div>
    </div>
  );
}