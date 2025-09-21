// components/MinimalNavbar.jsx
export default function MinimalNavbar() {
  
  return (
    <nav 
      className="w-full py-6 font-main font-medium"
      dir="rtl"
    >
      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="flex items-center justify-center">
                    {/* Contact Button */}
          <a 
            href="/contact"
            className="absolute right-0 text-blue-600 font-medium hover:text-blue-800 transition-colors"
          >
آفاق التعريب
          </a>
             {/* Centered Links */}
          <div className="flex items-center space-x-12 space-x-reverse">
            <a href="/" className="text-gray-800 hover:text-gray-600 transition-colors">الصفحة الرئيسية</a>
            <a href="/about" className="text-gray-800 hover:text-gray-600 transition-colors">المشاريع</a>
            <a href="/services" className="text-gray-800 hover:text-gray-600 transition-colors">من نحن</a>
            <a href="/portfolio" className="text-gray-800 hover:text-gray-600 transition-colors">للتواصل</a>
          </div>
                    {/* Contact Button */}
          <a 
            href="/contact"
            className="absolute left-0 text-blue-600 font-medium hover:text-blue-800 transition-colors"
          >
            تواصل معنا
          </a>
        </div>
      </div>
    </nav>
  );
}
