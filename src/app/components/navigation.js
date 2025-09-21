import Link from "next/link";
import Image from "next/image";
import logo from '../../../public/pics/logo.png';
export default function MinimalNavbar() {

  return (
    <nav 
      className="w-full py-6 font-main bg-[#061826] text-lg"
      dir="rtl"
    >
      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="flex items-center justify-center">
                    {/* Contact Button */}
          <Link 
            href="/contact"
            className="absolute right-0 font-medium hover:text-blue-800 transition-colors"
          >
<Image
              src={logo}
              alt="Logo"
              width={60}
              height={120}
              className="object-contain p-2"
            />
          </Link>
             {/* Centered Links */}
          <div className="flex items-center space-x-12 space-x-reverse">
            <Link href="/" className="text-white transition-colors">الصفحة الرئيسية</Link>
            <Link href="/about" className="text-white transition-colors">المشاريع</Link>
            <Link href="/services" className="text-white transition-colors">من نحن</Link>
            <Link href="/portfolio" className="text-white transition-colors">للتواصل</Link>
          </div>
                    {/* Contact Button */}
          <Link 
            href="/contact"
            className="absolute left-0 text-blue-600 font-medium hover:text-blue-800 transition-colors"
          >
Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
}
