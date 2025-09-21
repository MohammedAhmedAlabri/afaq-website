'use client';
import { useState, useEffect } from 'react';
import { Container } from './components/Container';
import Section from './components/Section';

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 font-main" dir="rtl">
      {/* Floating Navigation */}

      {/* Hero Section */}
      <Section id="home" background="transparent" padding="lg">
        <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative mb-8">
            <span className="inline-block bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 px-6 py-3 rounded-full text-sm font-medium mb-6 shadow-sm">
              ✨ فريق التعريب المستقل
            </span>
          </div>
          
          <h1 className="text-6xl font-bold text-gray-900 mb-8 leading-tight">
            نحوّل المحتوى الرقمي إلى
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent animate-pulse">
              تجربة عربية
            </span> أصيلة
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            فريق متخصص في التعريب غير الرسمي للألعاب والتطبيقات والمواقع الإلكترونية. 
            نقدم خدمات ترجمة وتعريب عالية الجودة للمشاريع المجتمعية والمستقلة.
          </p>
          
          <div className="flex justify-center space-x-6 space-x-reverse mb-16">
            <a 
              href="#portfolio" 
              className="group bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-4 rounded-full hover:shadow-lg transition-all duration-300 font-medium transform hover:-translate-y-1"
            >
              <span className="flex items-center space-x-2 space-x-reverse">
                <span>اطلع على أعمالنا</span>
                <span className="group-hover:translate-x-1 transition-transform">←</span>
              </span>
            </a>
            <a 
              href="#services" 
              className="border-2 border-gray-200 text-gray-700 px-10 py-4 rounded-full hover:bg-white hover:shadow-md transition-all duration-300 font-medium backdrop-blur-sm"
            >
              اكتشف خدماتنا
            </a>
          </div>
        </div>
      </Section>

      {/* Portfolio Section */}
      <Section id="portfolio" background="default">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">مشاريعنا المميزة</h2>
          <p className="text-xl text-gray-600">عينة من أعمالنا في التعريب المجتمعي والمستقل</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="bg-gradient-to-br from-blue-400 to-indigo-500 h-48 flex items-center justify-center text-white text-6xl">
              🎮
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">لعبة الأكشن الحديثة</h3>
              <p className="text-gray-600 mb-4">تعريب كامل مع دعم الأصوات العربية</p>
              <div className="flex space-x-2 space-x-reverse">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">مكتمل</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">أصوات</span>
              </div>
            </div>
          </div>

          <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="bg-gradient-to-br from-green-400 to-emerald-500 h-48 flex items-center justify-center text-white text-6xl">
              📱
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">تطبيق الإنتاجية</h3>
              <p className="text-gray-600 mb-4">واجهة كاملة باللغة العربية مع RTL</p>
              <div className="flex space-x-2 space-x-reverse">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">مكتمل</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">RTL</span>
              </div>
            </div>
          </div>

          <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="bg-gradient-to-br from-purple-400 to-pink-500 h-48 flex items-center justify-center text-white text-6xl">
              🌐
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">منصة التجارة الإلكترونية</h3>
              <p className="text-gray-600 mb-4">موقع متكامل مع دعم العملات المحلية</p>
              <div className="flex space-x-2 space-x-reverse">
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">جاري العمل</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">ويب</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <a 
            href="#contact" 
            className="inline-flex items-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-full hover:shadow-lg transition-all duration-300 font-medium transform hover:-translate-y-1"
          >
            <span>شاهد المزيد من أعمالنا</span>
            <svg className="mr-3 w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </Section>

      {/* About Section - Enhanced */}
      <Section background="white" containerSize="lg">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-5xl font-bold text-gray-900 mb-8">من نحن</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              فريق من المترجمين والمعربين المتخصصين في التقنية، نؤمن بأهمية إتاحة المحتوى الرقمي 
              عالي الجودة للمستخدمين العرب. نعمل على مشاريع التعريب غير الرسمي لسد الفجوة 
              بين المحتوى العالمي والجمهور العربي.
            </p>
            <div className="space-y-6">
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="w-3 h-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"></div>
                <span className="text-gray-700 text-lg">أكثر من 5 سنوات من الخبرة في التعريب التقني</span>
              </div>
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="w-3 h-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full"></div>
                <span className="text-gray-700 text-lg">شراكات مع مطورين مستقلين حول العالم</span>
              </div>
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="w-3 h-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
                <span className="text-gray-700 text-lg">التزام بمعايير الجودة والمواعيد المحددة</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-10 rounded-3xl">
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center group">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">50+</div>
                <div className="text-gray-600 font-medium">مشروع مكتمل</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">100K+</div>
                <div className="text-gray-600 font-medium">كلمة مترجمة</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">25+</div>
                <div className="text-gray-600 font-medium">مطور شريك</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">15</div>
                <div className="text-gray-600 font-medium">لغة مدعومة</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section background="dark" padding="default">
        <div className="text-center text-white">
          <h2 className="text-5xl font-bold mb-8">هل لديك مشروع للتعريب؟</h2>
          <p className="text-xl text-gray-300 mb-16 max-w-3xl mx-auto leading-relaxed">
            نحن هنا لمساعدتك في تحويل مشروعك إلى تجربة عربية مميزة
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl group-hover:scale-110 transition-transform">
                📧
              </div>
              <h3 className="font-semibold mb-3 text-lg">البريد الإلكتروني</h3>
              <p className="text-gray-300">contact@arabization-team.com</p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl group-hover:scale-110 transition-transform">
                💬
              </div>
              <h3 className="font-semibold mb-3 text-lg">ديسكورد</h3>
              <p className="text-gray-300">ArabizationTeam#1234</p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl group-hover:scale-110 transition-transform">
                🐙
              </div>
              <h3 className="font-semibold mb-3 text-lg">جيت هاب</h3>
              <p className="text-gray-300">github.com/arabization-team</p>
            </div>
          </div>

          <a 
            href="mailto:contact@arabization-team.com"
            className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-12 py-5 rounded-full transition-all duration-300 text-lg transform hover:-translate-y-1 hover:shadow-lg"
          >
            ابدأ مشروعك معنا ✨
          </a>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <Container size="lg">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-right mb-6 md:mb-0">
              <p className="text-gray-400 text-lg">
                © 2025 آفاق التعريب - جميع الحقوق محفوظة
              </p>
            </div>
            <div className="flex space-x-8 space-x-reverse">
              <a href="#privacy" className="text-gray-400 hover:text-white transition-colors text-lg">
                سياسة الخصوصية
              </a>
              <a href="#terms" className="text-gray-400 hover:text-white transition-colors text-lg">
                الشروط والأحكام
              </a>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
