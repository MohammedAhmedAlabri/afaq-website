'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Container } from './components/Container';
import Section from './components/Section';
import Footer from './components/Footer';
import MinimalNavbar from "./components/navigation";
import Image from 'next/image';
import logo from '../../public/pics/logo.png';
export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen scroll-smooth bg-[#E1DCCC] font-main" dir="rtl">

  {/* Hero Section */}
      <Section id="home" background="transparent" padding="sm" containerSize='fluid'>
        <div className='rounded-3xl overflow-hidden'>
                  <MinimalNavbar />
    <section className="relative 0 lg:py-32 bg-[#061826]">
      <div className="flex flex-row">
        <Image
          src={logo}
          alt="Eight Logo"
          className="mx-auto"
          width={250}
          height={150}
        />
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-8 leading-tight" >

آفاق التعريب          </h2>
          <h3 className="text-xl lg:text-2xl font-bold text-white mb-8 leading-tight">أفق لم تستكشف بعد</h3>
                    <p className="text-lg lg:text-xl text-gray-200 leading-relaxed mb-8" >
              نحن فريق من المترجمين والمعربين يساهم في تعزيز المحتوى العربي الرقمي.
            </p>
          <button className="bg-blue-600 hover:bg-blue-700  text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform shadow-lg hover:shadow-xl">
            تعرف علينا
          </button>
        </div>
      </div>
    </section>
        </div>
      </Section>

      {/* Portfolio Section */}
      <Section id="portfolio" padding="sm" background="transparent">
  <div className=''>
    <div className="text-center mb-24">
      <h2 className="text-6xl font-black text-gray-900 mb-8 tracking-tight">مشاريعنا المميزة</h2>
      <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">عينة من أعمالنا في التعريب المجتمعي والمستقل</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[300px] gap-4 h-full">
      {/* Max Payne 2 - Large Card */}
      <div className="row-span-2 col-span-1 relative rounded-2xl overflow-hidden group">
        <Image
          src="/pics/maxpayne.jpg"
          alt="Max Payne 2"
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
          <div className="absolute bottom-0 p-6">
            <h3 className="text-2xl font-bold text-white mb-2">Max Payne 2</h3>
            <p className="text-gray-200">تعريب كامل للعبة الأكشن الشهيرة</p>
          </div>
        </div>
      </div>

      {/* The Wolf Among Us */}
      <div className="row-span-1 relative rounded-2xl overflow-hidden group">
        <Image
          src="/pics/wolf.jpg"
          alt="The Wolf Among Us"
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
          <div className="absolute bottom-0 p-4">
            <h3 className="text-lg font-bold text-white">The Wolf Among Us</h3>
            <p className="text-sm text-gray-200">تعريب اللعبة القصصية</p>
          </div>
        </div>
      </div>

      {/* Bully */}
      <div className="row-span-1 col-span-2 relative rounded-2xl overflow-hidden group">
        <Image
          src="/pics/bully.jpg"
          alt="Bully"
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
          <div className="absolute bottom-0 p-4">
            <h3 className="text-lg font-bold text-white">Bully</h3>
            <p className="text-sm text-gray-200">تعريب لعبة المغامرات الكلاسيكية</p>
          </div>
        </div>
      </div>

      {/* Portal */}
      <div className="row-span-1 col-span-2 relative rounded-2xl overflow-hidden group">
        <Image
          src="/pics/portal.jpg"
          alt="Portal"
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
          <div className="absolute bottom-0 p-6">
            <h3 className="text-xl font-bold text-white">Portal</h3>
            <p className="text-gray-200">تعريب لعبة الألغاز الشهيرة</p>
          </div>
        </div>
      </div>
      {/* Devil May Cry */}

            <div className="row-span-1 col-span-1 relative rounded-2xl overflow-hidden group">
        <Image
          src="/pics/portal.jpg"
          alt="Portal"
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
          <div className="absolute bottom-0 p-6">
            <h3 className="text-xl font-bold text-white">Devil May Cry</h3>
            <p className="text-gray-200">تعريب لعبة الأكشن الشهيرة</p>
          </div>
        </div>
      </div>
    </div>
    
    <div className="text-center mt-20">
          <Link 
            href="#contact" 
            className="inline-flex items-center bg-blue-600 text-white px-10 py-5 rounded-lg  hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 font-semibold text-lg transform hover:-translate-y-1 hover:scale-105"
          >
            <span>شاهد المزيد من أعمالنا</span>
            <svg className="mr-3 w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
          </div>
  </div>




  
</Section>

      {/* About Section */}
      <Section id="about" containerSize="lg" padding="sm" background="transparent" >
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-6xl font-black text-gray-900 mb-10 tracking-tight">من نحن</h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed font-light">
              فريق من المترجمين والمعربين يساهم في تعزيز المحتوى العربي الرقمي.
            </p>
            <div className="space-y-8">
              {[
                { color: "from-blue-600 to-indigo-600", text: "أكثر من 5 سنوات من الخبرة في التعريب التقني" },
                { color: "from-emerald-600 to-green-600", text: "شراكات مع مطورين مستقلين حول العالم" },
                { color: "from-purple-600 to-pink-600", text: "التزام بمعايير الجودة والمواعيد المحددة" }
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-5 space-x-reverse group">
                  <div className={`w-4 h-4 bg-gradient-to-r ${item.color} rounded-full group-hover:scale-125 transition-transform duration-300`}></div>
                  <span className="text-gray-700 text-xl font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-12 rounded-3xl border border-gray-100 shadow-lg">
            <div className="grid grid-cols-2 gap-10">
              {[
                { number: "50+", label: "مشروع مكتمل", gradient: "from-blue-600 to-indigo-600" },
                { number: "100K+", label: "كلمة مترجمة", gradient: "from-emerald-600 to-green-600" }
              ].map((stat, index) => (
                <div key={index} className="text-center group cursor-pointer">
                  <div className={`text-5xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-semibold text-lg">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
