import Link from "next/link";
const SOCIALS = [
  { label: 'YouTube', icon: <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" /></svg> },
  { label: 'X', icon: <span className="text-xs font-bold">𝕏</span> },
  { label: 'Facebook', icon: <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg> },
];

const FLINKS = ['إخلاء المسؤولية', 'إشعار الخصوصية', 'سياسة المحتوى'];
export default function Footer() {
  const SocialRow = () => <div className="flex items-center gap-2 flex-wrap">{SOCIALS.map(s => <button key={s.label} className="si" aria-label={s.label}>{s.icon}</button>)}</div>;
  const LinkRow = ({ cls = '' }) => (
    <div className={`flex items-center gap-3 xl:gap-5 text-xs text-gray-500 flex-wrap ${cls}`}>
      {FLINKS.map(l => <Link key={l} href="#" className="hover:text-blue-600 transition-colors whitespace-nowrap">{l}</Link>)}
    </div>
  );
  return (
    <footer className="bg-black  pt-4 pb-6 w-full mt-auto"  dir="rtl">
      <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="hidden sm:flex items-center justify-between flex-wrap gap-3"><SocialRow /><LinkRow cls="justify-end" /></div>
        <div className="sm:hidden space-y-4"><div className="flex justify-center"><SocialRow /></div><LinkRow cls="justify-center" /></div>
      </div>
    </footer>
  );
}