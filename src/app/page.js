import Link from 'next/link';
import Section from '@/components/Section';
import Footer from '@/components/Footer';
import MinimalNavbar from "@/components/navigation";
import Image from 'next/image';
import logo from '../../public/pics/logo.png';
import GradientBackgroundWithSpatter from '@/components/Gradient';
import FadeIn from '@/components/animations/Fadein';
import SlideIn from '@/components/animations/Slidein';
export default function HomePage() {

  return (
    
    <div className="min-h-screen scroll-smooth bg-[#061826] font-main" dir="rtl">
      {/* Hero Section */}
<Section id="home" background="transparent" padding="sm" containerSize="fluid">
            <MinimalNavbar />
  <div className="rounded-3xl overflow-hidden relative">

    <section className="relative py-12 sm:py-16 lg:py-32">
      {/* Gradient Layer */}
      <div className="absolute inset-0 bg-gradient-to-r z-0" />

      {/* Spatter Layer (above gradient) */}
      <GradientBackgroundWithSpatter
        count={12}
        className="absolute inset-0 z-10 pointer-events-none"
      />
      {/* Content Layer (above everything) */}
              <div className="relative z-20 flex flex-col sm:flex-row items-center gap-6 sm:gap-8 px-4 sm:px-6 lg:px-8">
        <div className="flex-shrink-0">
                                <FadeIn>
          <Image
            src={logo}
            alt="Eight Logo"
            className="w-[150px] h-auto sm:w-[200px] lg:w-[250px] lg:mr-64 mx-auto"
            width={250}
            height={150}
            sizes="(max-width: 640px) 150px, (max-width: 1024px) 200px, 250px"
          />
              </FadeIn>
        </div>
        <div className="text-center sm:text-right max-w-4xl mx-auto">
          <FadeIn initial = {{ opacity: 0, x: 20 }} animate = {{ opacity: 1, x: 0 }}>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 lg:mb-8 leading-tight px-4">
            آفاق التعريب
          </h2>
          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-4 sm:mb-6 lg:mb-8 leading-tight px-4">
            أفق لم تستكشف بعد
          </h3>
          <p className="text-base sm:text-lg lg:text-xl text-gray-200 leading-relaxed mb-6 sm:mb-8 px-4 max-w-2xl mx-auto">
            نحن فريق من المترجمين والمعربين يساهم في تعزيز المحتوى العربي الرقمي.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 sm:py-4 sm:px-8 rounded-lg transition-all duration-300 transform shadow-lg hover:shadow-xl text-sm sm:text-base">
            تعرف علينا
          </button>
                        </FadeIn>
        </div>
      </div>
    </section>
  </div>
</Section>


      {/* Portfolio Section */}
      <Section id="portfolio" padding="sm" containerSize="fluid" background="transparent">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 lg:mb-24">
                      <SlideIn>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-4 sm:mb-6 lg:mb-8 tracking-tight px-4">
              مشاريعنا المميزة
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 font-medium max-w-2xl mx-auto px-4">
              عينة من أعمالنا في التعريب المجتمعي والمستقل
            </p>
            </SlideIn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[300px] sm:auto-rows-[350px] lg:auto-rows-[400px] gap-3 sm:gap-4 h-full">
            {/* Large Card */}
            <div className="row-span-2 sm:col-span-1 lg:col-span-1 relative rounded-2xl overflow-hidden group">
 <Image
                src="https://8upload.com/image/68d4fdd584b7f/red-dead-redemption-2_cMylixL.jpg"
                alt="Red Dead Redemption"
                fill
                className="object-cover "
                sizes="(max-width: 1080px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="transform transition-transform duration-300 group-hover:scale-125">
                          <Image
                src="https://8upload.com/image/68d4e7abc80b6/RDR1_AR_White.png"
                            width={250}
                            height={125}
                            alt="Logo"
                            className="z-10"
                            priority
                          />
                        </div>
                      </div>
              <div className="absolute inset-0">
                <div className="absolute bottom-0 p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-white">Red Dead Redemption</h3>
                  <p className="text-sm sm:text-base text-gray-200">8 من أغسطس 2025</p>
                </div>
              </div>
            </div>

            {/* Portal */}
            <div className="row-span-1 relative rounded-2xl overflow-hidden group">
              <Image
                src="https://8upload.com/image/68d4fdd5d56cc/1076165.png"
                alt="Devil May Cry"
                fill
                className="object-cover "
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="transform transition-transform duration-300 group-hover:scale-125">
                          <Image
                src="https://8upload.com/image/68d4e1a0a2f0e/MAX_PAYNE2_White.png"
                            width={250}
                            height={125}
                            alt="Logo"
                            className="z-10"
                            priority
                          />
                        </div>
                      </div>
              <div className="absolute inset-0">
                <div className="absolute bottom-0 p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-white">Max Payne 2: The Fall of Max Payne</h3>
                  <p className="text-sm sm:text-base text-gray-200">24 من أبريل 2025</p>
                </div>
              </div>
            </div>

            {/* The Walking Dead */}
            <div className="row-span-1 sm:col-span-2 lg:col-span-2 relative rounded-2xl overflow-hidden group">
              <Image
                src="https://8upload.com/image/68d4fdd457a74/9679615-new-report-with-rockstar-games-shares.jpg"
                alt="Devil May Cry"
                fill
                className="object-cover "
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="transform transition-transform duration-300 group-hover:scale-125">
                          <Image
                src="https://8upload.com/image/68d4e7ab5ea57/Bully.png"
                            width={250}
                            height={125}
                            alt="Logo"
                            className="z-10"
                            priority
                          />
                        </div>
                      </div>
              <div className="absolute inset-0">
                <div className="absolute bottom-0 p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-white">Bully</h3>
                  <p className="text-sm sm:text-base text-gray-200">25 من يوليو 2025</p>
                </div>
              </div>
            </div>

            {/* The Wolf Among Us */}
            <div className="row-span-1 sm:col-span-2 lg:col-span-2 relative rounded-2xl overflow-hidden group">
              <Image
                src="https://8upload.com/image/68d4e7abe2997/wolf.jpg"
                alt="The Wolf Among Us"
                fill
                className="object-cover "
                sizes="(max-width: 1080px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="transform transition-transform duration-300 group-hover:scale-125">
                          <Image
                src="https://8upload.com/image/68d4e1a274736/logo.png"
                            width={250}
                            height={125}
                            alt="Logo"
                            className="z-10"
                            priority
                          />
                        </div>
                      </div>
              <div className="absolute inset-0">
                <div className="absolute bottom-0 p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-white">The Wolf Among Us</h3>
                  <p className="text-sm sm:text-base text-gray-200">31 من أكتوبر 2023</p>
                </div>
              </div>
            </div>

            {/* Devil May Cry */}
            <div className="row-span-1 sm:col-span-1 lg:col-span-1 relative rounded-2xl overflow-hidden group crursor-pointer">
              <Image
                src="https://8upload.com/image/68d171b250ab2/main_img012.jpg"
                alt="Devil May Cry"
                fill
                className="object-cover "
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="transform transition-transform duration-300 group-hover:scale-125">
                          <Image
                src="https://8upload.com/image/68d1711cc8a49/7975b25ea615ca52.png"
                            width={250}
                            height={125}
                            alt="Logo"
                            className="z-10"
                            priority
                          />
                        </div>
                      </div>
              <div className="absolute inset-0">
                <div className="absolute bottom-0 p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-white">Devil May Cry</h3>
                  <p className="text-sm sm:text-base text-gray-200">20 من يونيو 2025</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12 sm:mt-16 lg:mt-20">
            <Link 
              href="#contact" 
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 sm:px-8 sm:py-4 lg:px-10 lg:py-5 rounded-lg transition-all duration-300 transform shadow-lg hover:shadow-xl hover:shadow-blue-500/25 font-semibold text-sm sm:text-base lg:text-lg"
            >
              <span>توجه للمزيد من أعمالنا</span>
              <svg className="mr-2 sm:mr-3 w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>
        </div>
      </Section>

      {/* About Section */}
<Section id="about" containerSize="lg" padding="sm" background="transparent">

  <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-20 xl:p-32 mx-4 sm:mx-6 lg:mx-8">
    
    <FadeIn initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
      <div className="order-1 lg:order-1">

        <h2 className="text-3xl sm:text-4xl lg:text-6xl text-white mb-6 lg:mb-10 tracking-tight">من نحن</h2>
        <p className="text-base sm:text-lg lg:text-xl mb-8 lg:mb-12 leading-relaxed font-light text-white">
          فريق من المترجمين والمعربين يساهم في تعزيز المحتوى العربي الرقمي.
        </p>
        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {[
            { color: "bg-blue-600", text: "أكثر من 3 سنوات من الخبرة في التعريب التقني" },
            { color: "bg-blue-600", text: "شراكات مع مطورين مستقلين حول العالم" },
            { color: "bg-blue-600", text: "التزام بمعايير الجودة والمواعيد المحددة" }
          ].map((item, index) => (
            <FadeIn 
              key={index} 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.4, delay: 0.2 + (index * 0.1) }}
            >
              <div className="flex items-center space-x-3 sm:space-x-5 space-x-reverse group">
                <div className={`w-3 h-3 sm:w-4 sm:h-4 ${item.color} rounded-full group-hover:scale-125 transition-transform duration-300`}></div>
                <span className="text-base sm:text-lg lg:text-xl font-medium text-white">{item.text}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </FadeIn>

    <FadeIn initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
      <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6 sm:p-8 lg:p-12 rounded-3xl border border-gray-100 shadow-lg order-2 lg:order-2">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:gap-10">
          {[
            { number: "50+", label: "مشروع مكتمل" },
            { number: "100K+", label: "كلمة مترجمة" }
          ].map((stat, index) => (
            <FadeIn 
              key={index}
              initial={{ opacity: 0, scale: 0.8 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
            >
              <div className="text-center group cursor-pointer">
                <div 
                  className="text-3xl sm:text-4xl lg:text-5xl font-black mb-2 sm:mb-3 lg:mb-4 group-hover:scale-110 transition-transform duration-300 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                  style={{
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  {stat.number}
                </div>
                <div className="text-gray-600 font-semibold text-sm sm:text-base lg:text-lg">{stat.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </FadeIn>
  </div>
  
</Section>



      {/* Contact Section */}
      <Section id="contact" containerSize="lg" padding="md" background="transparent">
        <div className="text-center rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-20 xl:p-32 mx-4 sm:mx-6 lg:mx-8">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 lg:mb-10 tracking-tight">تواصل معنا</h2>
          <p className="text-base sm:text-lg lg:text-xl mb-8 lg:mb-12 leading-relaxed font-medium text-gray-600 max-w-3xl mx-auto">
            لديك مشروع تعريب ترغب في مناقشته؟ تود الإنضمام؟ صانع محتوى وتود التعاون معنا؟ نحن هنا للمساعدة!
          </p>
          <Link 
            href="/contactus"
            className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 sm:px-8 sm:py-4 lg:px-10 lg:py-5 rounded-lg transition-all duration-300 transform shadow-lg hover:shadow-xl hover:shadow-blue-500/25 font-semibold text-sm sm:text-base lg:text-lg"
          >
            <span>تواصل معنا</span>
            <svg className="mr-2 sm:mr-3 w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </Section>
      
      <Footer />
    </div>
  );
}
