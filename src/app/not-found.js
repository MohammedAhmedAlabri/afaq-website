import Link from 'next/link';

export const metadata = {
  title: 'الصفحة غير موجودة',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main
      className="min-h-dvh flex flex-col items-center justify-center gap-6 px-4 text-center font-main"
      style={{ background: '#1B3C53', color: '#D2C1B6' }}
    >
      <h1 className="text-4xl font-black">٤٠٤ — الصفحة غير موجودة</h1>
      <p className="text-white/80">الصفحة التي تبحث عنها غير متوفرة أو تم نقلها.</p>
      <div className="flex gap-3">
        <Link href="/" className="px-5 py-2 rounded-full font-bold" style={{ background: '#D2C1B6', color: '#1B3C53' }}>
          الصفحة الرئيسية
        </Link>
        <Link href="/Projects" className="px-5 py-2 rounded-full font-bold border" style={{ borderColor: '#456882' }}>
          تصفح المشاريع
        </Link>
      </div>
    </main>
  );
}
