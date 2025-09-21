import Link from "next/link";


export default function MinimalNavbar() {
  
  return (
    <nav 
      className="w-full py-6 font-main font-medium"
      dir="rtl"
    >
      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="flex items-center justify-center">
                    {/* Contact Button */}
          <Link 
            href="/contact"
            className="absolute right-0 text-blue-600 font-medium hover:text-blue-800 transition-colors"
          >
آفاق التعريب
          </Link>
             {/* Centered Links */}
          <div className="flex items-center space-x-12 space-x-reverse">
            <Link href="/" className="text-gray-800 hover:text-gray-600 transition-colors">الصفحة الرئيسية</Link>
            <Link href="/about" className="text-gray-800 hover:text-gray-600 transition-colors">المشاريع</Link>
            <Link href="/services" className="text-gray-800 hover:text-gray-600 transition-colors">من نحن</Link>
            <Link href="/portfolio" className="text-gray-800 hover:text-gray-600 transition-colors">للتواصل</Link>
          </div>
                    {/* Contact Button */}
          <Link 
            href="/contact"
            className="absolute left-0 text-blue-600 font-medium hover:text-blue-800 transition-colors"
          >
            تواصل معنا
          </Link>
        </div>
      </div>
    </nav>
  );
}
