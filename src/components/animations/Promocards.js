'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Section from '@/components/Section';
import Logo from '../../../public/pics/logo.png';

/* ─── touch-safe toggle hook ──────────────────────────────────────────
   Desktop : hover in/out as normal
   Mobile  : first tap opens the hover panel; links/buttons inside then work
             tapping outside any card closes all panels
──────────────────────────────────────────────────────────────────────── */
function useCardToggle() {
    const [active, setActive] = useState(null);

    const bind = (id) => ({
        onMouseEnter: () => setActive(id),
        onMouseLeave: () => setActive(null),
        onTouchStart: (e) => {
            if (active !== id) {
                e.preventDefault();   // stop mouse-event emulation
                setActive(id);
            }
            // if already active, let children handle their own taps normally
        },
    });

    return { bind, isActive: (id) => active === id };
}

/* ─── shared data ─────────────────────────────────────────────────── */

const LINKS = [
    {
        sub: 'تعريبات', label: 'رسمية', href: '/translations/official',
        color: '#3b82f6', bg: 'rgba(59,130,246,0.13)',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0 3.42 3.42 0 0 0 1.946.806 3.42 3.42 0 0 1 3.138 3.138 3.42 3.42 0 0 0 .806 1.946 3.42 3.42 0 0 1 0 4.438 3.42 3.42 0 0 0-.806 1.946 3.42 3.42 0 0 1-3.138 3.138 3.42 3.42 0 0 0-1.946.806 3.42 3.42 0 0 1-4.438 0 3.42 3.42 0 0 0-1.946-.806 3.42 3.42 0 0 1-3.138-3.138 3.42 3.42 0 0 0-.806-1.946 3.42 3.42 0 0 1 0-4.438 3.42 3.42 0 0 0 .806-1.946 3.42 3.42 0 0 1 3.138-3.138z" />
            </svg>
        ),
    },
    {
        sub: 'تعريبات', label: 'كلاسيكية', href: '/translations/classic',
        color: '#a78bfa', bg: 'rgba(167,139,250,0.13)',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
            </svg>
        ),
    },
    {
        sub: 'تعريبات', label: 'حديثة', href: '/translations/modern',
        color: '#34d399', bg: 'rgba(52,211,153,0.13)',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                <path d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09zM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456z" />
            </svg>
        ),
    },
    {
        sub: 'كل', label: 'التعريبات', href: '/translations',
        color: '#fb923c', bg: 'rgba(251,146,60,0.13)',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
        ),
    },
];

const SOCIALS = [
    {
        label: 'YouTube', href: '#', color: '#ff0000',
        icon: (
            <svg style={{ width: '52%', height: '52%' }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
            </svg>
        ),
    },
    {
        label: 'X', href: '#', color: '#e5e7eb',
        icon: <span style={{ fontSize: 'clamp(0.5rem,1.5cqi,0.7rem)', fontWeight: 800, lineHeight: 1, color: '#e5e7eb' }}>𝕏</span>,
    },
    {
        label: 'Facebook', href: '#', color: '#1877f2',
        icon: (
            <svg style={{ width: '52%', height: '52%' }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
        ),
    },
];

/* ─── helpers ─────────────────────────────────────────────────────── */

/** Absolute fill layer with opacity transition */
const Layer = ({ visible, children, style = {} }) => (
    <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: '5%', padding: '5%',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.26s ease',
        pointerEvents: visible ? 'auto' : 'none',
        ...style,
    }}>
        {children}
    </div>
);

/** Icon circle */
const IconCircle = ({ color, children, size = '16%', border = '1.5px', alpha = '0.55', bgAlpha = '0.08' }) => (
    <div style={{
        width: size, aspectRatio: '1', borderRadius: '50%', flexShrink: 0,
        border: `${border} solid ${color}${Math.round(parseFloat(alpha) * 255).toString(16).padStart(2, '0')}`,
        background: `${color}${Math.round(parseFloat(bgAlpha) * 255).toString(16).padStart(2, '0')}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color,
    }}>
        {children}
    </div>
);

/** Payment / action button */
const PayBtn = ({ href, bg, children }) => {
    const [pressed, setPressed] = useState(false);
    return (
        <a
            href={href} target="_blank" rel="noopener noreferrer"
            style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '6%', background: bg, borderRadius: '999px',
                color: '#fff', fontWeight: 800, textDecoration: 'none',
                fontSize: 'clamp(0.52rem,1.75cqi,0.82rem)',
                padding: 'clamp(5px,1.8cqi,9px) clamp(10px,3.6cqi,20px)',
                minHeight: '44px',  /* iOS minimum tap target */
                transition: 'filter .15s, transform .15s',
                whiteSpace: 'nowrap', WebkitTapHighlightColor: 'transparent',
                filter: pressed ? 'brightness(1.2)' : 'brightness(1)',
                transform: pressed ? 'scale(1.05)' : 'scale(1)',
            }}
            onMouseEnter={() => setPressed(true)}
            onMouseLeave={() => setPressed(false)}
            onTouchStart={() => setPressed(true)}
            onTouchEnd={() => setTimeout(() => setPressed(false), 260)}
        >
            {children}
        </a>
    );
};

/* ─── main component ──────────────────────────────────────────────── */

export default function PromoCards() {
    const { bind, isActive } = useCardToggle();

    return (
        <Section id="cards-featured" background="transparent" padding="sm" containerSize="full">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                {/* ════════════════════════════════════════════════
            Card 1 – Browse Translations
        ════════════════════════════════════════════════ */}
                <div
                    className="relative rounded-xl overflow-hidden bg-black"
                    style={{ aspectRatio: '16/9', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
                    {...bind('browse')}
                >
                    {/* Default face */}
                    <Layer visible={!isActive('browse')}>
                        <IconCircle color="#fb923c">
                            <svg style={{ width: '55%', height: '55%' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
                                <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
                            </svg>
                        </IconCircle>
                        <div style={{ fontSize: 'clamp(0.75rem,2.4cqi,1.15rem)', fontWeight: 800, color: '#fff', textAlign: 'center' }}>
                            تصفح تعريباتنا
                        </div>
                    </Layer>

                    {/* Hover face – 2×2 grid */}
                    <div style={{
                        position: 'absolute', inset: 0,
                        display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr',
                        opacity: isActive('browse') ? 1 : 0,
                        transition: 'opacity 0.26s ease',
                        pointerEvents: isActive('browse') ? 'auto' : 'none',
                    }}>
                        {LINKS.map((item, idx) => (
                            <Link
                                key={idx}
                                href={item.href}
                                style={{
                                    display: 'flex', flexDirection: 'column', alignItems: 'center',
                                    justifyContent: 'center', gap: '8%', padding: '7%',
                                    textDecoration: 'none', background: 'transparent',
                                    transition: 'background .2s',
                                    position: 'relative', overflow: 'hidden',
                                    borderRight: (idx % 2 === 0) ? '1px solid rgba(255,255,255,0.07)' : 'none',
                                    borderBottom: (idx < 2) ? '1px solid rgba(255,255,255,0.07)' : 'none',
                                    WebkitTapHighlightColor: 'transparent',
                                    /* min 44px tap target handled by the card's full-height rows */
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = item.bg}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                onTouchStart={e => e.currentTarget.style.background = item.bg}
                                onTouchEnd={e => setTimeout(() => { e.currentTarget.style.background = 'transparent'; }, 300)}
                            >
                                {/* coloured top bar */}
                                <div style={{
                                    position: 'absolute', top: 0, left: 0, right: 0,
                                    height: '2.5px', background: item.color,
                                }} />

                                {/* icon */}
                                <div style={{
                                    width: 'clamp(24px,8cqi,40px)', aspectRatio: '1', borderRadius: '50%', flexShrink: 0,
                                    border: `1.5px solid ${item.color}55`, background: item.bg,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color,
                                }}>
                                    <div style={{ width: '52%', height: '52%' }}>{item.icon}</div>
                                </div>

                                {/* label */}
                                <div style={{ textAlign: 'center', lineHeight: 1.25 }}>
                                    <div style={{ fontSize: 'clamp(0.4rem,1.25cqi,0.58rem)', color: '#6b7280' }}>{item.sub}</div>
                                    <div style={{ fontSize: 'clamp(0.52rem,1.7cqi,0.78rem)', fontWeight: 800, color: '#fff', marginTop: '3%' }}>{item.label}</div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>


                {/* ════════════════════════════════════════════════
            Card 2 – Team / Contact
        ════════════════════════════════════════════════ */}
                <div
                    className="relative rounded-xl overflow-hidden bg-black"
                    style={{ aspectRatio: '16/9', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
                    {...bind('team')}
                >
                    {/* Default face */}
                    <Layer visible={!isActive('team')}>
                        <div style={{ position: 'relative', width: '28%', aspectRatio: '1', flexShrink: 0 }}>
                            <Image src={Logo} alt="Logo" fill className="object-contain" />
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: 'clamp(0.75rem,2.4cqi,1.15rem)', fontWeight: 800, color: '#fff' }}>فريق آفاق التعريب</div>
                            <div style={{ fontSize: 'clamp(0.42rem,1.4cqi,0.64rem)', color: '#6b7280', marginTop: '4%', fontWeight: 500 }}>حيث تتحدث الألعاب لغتك</div>
                        </div>
                    </Layer>

                    {/* Hover face – Contact */}
                    <Layer visible={isActive('team')} style={{ background: 'linear-gradient(135deg,#0f0f1a,#000)', gap: '5%' }}>
                        <div style={{
                            width: 'clamp(30px,10.5cqi,50px)', aspectRatio: '1', borderRadius: '50%', flexShrink: 0,
                            border: '2px solid rgba(99,102,241,0.45)', background: 'rgba(99,102,241,0.1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#818cf8',
                        }}>
                            <svg style={{ width: '50%', height: '50%' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                            </svg>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: 'clamp(0.75rem,2.4cqi,1.15rem)', fontWeight: 800, color: '#fff' }}>تواصل معنا</div>
                            <div style={{ fontSize: 'clamp(0.4rem,1.3cqi,0.6rem)', color: '#6b7280', marginTop: '4%' }}>نحن هنا للإجابة على استفساراتك</div>
                        </div>

                        {/* Social icons */}
                        <div style={{ display: 'flex', gap: 'clamp(5px,2cqi,12px)' }}>
                            {SOCIALS.map(s => (
                                <a
                                    key={s.label} href={s.href} aria-label={s.label}
                                    style={{
                                        width: 'clamp(26px,7.5cqi,36px)', aspectRatio: '1', borderRadius: '50%',
                                        border: `1.5px solid ${s.color}55`, background: `${s.color}18`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: s.color, flexShrink: 0, textDecoration: 'none',
                                        transition: 'transform .15s', WebkitTapHighlightColor: 'transparent',
                                        minWidth: '44px', minHeight: '44px',   /* iOS tap target */
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.12)'}
                                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                    onTouchStart={e => e.currentTarget.style.transform = 'scale(1.1)'}
                                    onTouchEnd={e => setTimeout(() => { e.currentTarget.style.transform = 'scale(1)'; }, 250)}
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </Layer>
                </div>


                {/* ════════════════════════════════════════════════
            Card 3 – Support
        ════════════════════════════════════════════════ */}
                <div
                    className="relative rounded-xl overflow-hidden bg-black"
                    style={{ aspectRatio: '16/9', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
                    {...bind('support')}
                >
                    {/* Default face */}
                    <Layer visible={!isActive('support')}>
                        <IconCircle color="#f472b6" alpha="0.55" bgAlpha="0.08">
                            <svg style={{ width: '55%', height: '55%' }} fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                            </svg>
                        </IconCircle>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: 'clamp(0.75rem,2.4cqi,1.15rem)', fontWeight: 800, color: '#fff' }}>ادعم الفريق</div>
                            <div style={{ fontSize: 'clamp(0.42rem,1.4cqi,0.64rem)', color: '#6b7280', marginTop: '4%', fontWeight: 500 }}>دعمك يساعدنا على الاستمرار</div>
                        </div>
                    </Layer>

                    {/* Hover face – Payment */}
                    <Layer visible={isActive('support')} style={{ background: 'linear-gradient(135deg,#1a0010,#000)', gap: '5%' }}>
                        <div style={{
                            width: 'clamp(30px,10.5cqi,50px)', aspectRatio: '1', borderRadius: '50%', flexShrink: 0,
                            border: '2px solid rgba(236,72,153,0.45)', background: 'rgba(236,72,153,0.1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                            <svg style={{ width: '50%', height: '50%', color: '#f472b6' }} fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                            </svg>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: 'clamp(0.75rem,2.4cqi,1.15rem)', fontWeight: 800, color: '#fff' }}>ادعم الفريق</div>
                            <div style={{ fontSize: 'clamp(0.4rem,1.3cqi,0.6rem)', color: '#9ca3af', marginTop: '4%' }}>اختر طريقة الدعم المفضلة</div>
                        </div>

                        <div style={{ display: 'flex', gap: 'clamp(6px,2.5cqi,14px)', justifyContent: 'center' }}>
                            <PayBtn href="https://ko-fi.com" bg="#ff5e5b">
                                <svg style={{ width: '1.15em', height: '1.15em', flexShrink: 0 }} viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M23.881 8.948c-.773-4.085-4.859-4.593-4.859-4.593H.723c-.604 0-.679.798-.679.798s-.082 7.324-.022 11.822c.164 2.424 2.586 2.672 2.586 2.672s8.267-.023 11.966-.049c2.438-.426 2.683-2.566 2.658-3.734 4.352.24 7.422-2.831 6.649-6.916zm-11.062 3.511c-1.246 1.453-4.011 3.976-4.011 3.976s-.121.119-.31.023c-.076-.057-.108-.09-.108-.09-.443-.441-3.218-2.448-4.011-3.335-.791-.887-1.02-2.479-.166-3.641.853-1.162 2.653-1.183 3.911-.265l.358.304.358-.304c1.258-.918 3.059-.897 3.911.265.855 1.162.626 2.754-.932 3.267z" />
                                </svg>
                                Ko-fi
                            </PayBtn>
                            <PayBtn href="https://paypal.com" bg="#003087">
                                <svg style={{ width: '1.15em', height: '1.15em', flexShrink: 0 }} viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z" />
                                </svg>
                                PayPal
                            </PayBtn>
                        </div>
                    </Layer>
                </div>

            </div>
        </Section>
    );
}