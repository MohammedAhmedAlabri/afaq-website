'use client';
import { useState, useEffect } from 'react';
import { Container } from './components/Container';
import  Section  from './components/Section';

export default function HomePage() {
  const [currentProject, setCurrentProject] = useState(0);
  const locale = 'ar';
  const isRTL = true;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentProject((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation */}

      {/* Hero Section */}
      <Section id="home" background="transparent" padding="lg">
        <div className="text-center">
          <span className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            فريق التعريب المستقل
          </span>
          <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            نحوّل المحتوى الرقمي إلى
            <span className="text-blue-600"> تجربة عربية</span> أصيلة
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            فريق متخصص في التعريب غير الرسمي للألعاب والتطبيقات والمواقع الإلكترونية. 
            نقدم خدمات ترجمة وتعريب عالية الجودة للمشاريع المجتمعية والمستقلة.
          </p>
          <div className="flex justify-center space-x-4 space-x-reverse">
            <a 
              href="#portfolio" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              اطلع على أعمالنا
            </a>
            <a 
              href="#services" 
              className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              اكتشف خدماتنا
            </a>
          </div>
        </div>
      </Section>

      {/* Services Section */}
      <Section id="services" background="white">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">خدماتنا المتخصصة</h2>
          <p className="text-xl text-gray-600">نقدم حلول تعريب شاملة تناسب احتياجات مشاريعك</p>
        </div>


      </Section>

      {/* Portfolio Section */}
      <Section id="portfolio" background="default">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">مشاريعنا المميزة</h2>
          <p className="text-xl text-gray-600">عينة من أعمالنا في التعريب المجتمعي والمستقل</p>
        </div>



        <div className="text-center mt-12">
          <a 
            href="#contact" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
          >
            شاهد المزيد من أعمالنا
            <svg className="mr-2 w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </Section>

      {/* About Section */}
      <Section background="white" containerSize="lg">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">من نحن</h2>
            <p className="text-lg text-gray-600 mb-6">
              فريق من المترجمين والمعربين المتخصصين في التقنية، نؤمن بأهمية إتاحة المحتوى الرقمي 
              عالي الجودة للمستخدمين العرب. نعمل على مشاريع التعريب غير الرسمي لسد الفجوة 
              بين المحتوى العالمي والجمهور العربي.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700">أكثر من 5 سنوات من الخبرة في التعريب التقني</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700">شراكات مع مطورين مستقلين حول العالم</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700">التزام بمعايير الجودة والمواعيد المحددة</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-2xl">
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                <div className="text-gray-600">مشروع مكتمل</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">100K+</div>
                <div className="text-gray-600">كلمة مترجمة</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">25+</div>
                <div className="text-gray-600">مطور شريك</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">15</div>
                <div className="text-gray-600">لغة مدعومة</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section background="dark" padding="default">
        <div className="text-center text-white">
          <h2 className="text-4xl font-bold mb-6">هل لديك مشروع للتعريب؟</h2>
          <p className="text-xl text-gray-300 mb-8">
            نحن هنا لمساعدتك في تحويل مشروعك إلى تجربة عربية مميزة
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                📧
              </div>
              <h3 className="font-semibold mb-2">البريد الإلكتروني</h3>
              <p className="text-gray-300">contact@arabization-team.com</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                💬
              </div>
              <h3 className="font-semibold mb-2">ديسكورد</h3>
              <p className="text-gray-300">ArabizationTeam#1234</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🐙
              </div>
              <h3 className="font-semibold mb-2">جيت هاب</h3>
              <p className="text-gray-300">github.com/arabization-team</p>
            </div>
          </div>

          <a 
            href="mailto:contact@arabization-team.com"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
          >
            ابدأ مشروعك معنا
          </a>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-black text-white py-8">
        <Container size="lg">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-right mb-4 md:mb-0">
              <p className="text-gray-400">
                © 2024 فريق التعريب المستقل - جميع الحقوق محفوظة
              </p>
            </div>
            <div className="flex space-x-6 space-x-reverse">
              <a href="#privacy" className="text-gray-400 hover:text-white transition-colors">
                سياسة الخصوصية
              </a>
              <a href="#terms" className="text-gray-400 hover:text-white transition-colors">
                الشروط والأحكام
              </a>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
