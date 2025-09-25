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
    
    <div className="min-h-screen scroll-smooth bg-gradient-to-bl from-[#061826] via-[#0d2a42] via-[#1e4a6b] to-[#2563eb]/20 font-main" dir="rtl">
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
            <p className="text-base sm:text-lg lg:text-xl text-gray-400 font-medium max-w-2xl mx-auto px-4">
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
    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300">
      <div className="transform transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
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
    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300">
      <div className="transform transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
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
    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300">
      <div className="transform transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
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
    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300">
      <div className="transform transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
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
    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300">
      <div className="transform transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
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
  href="/Projects" 
  className="relative inline-flex items-center overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 sm:px-8 sm:py-4 lg:px-10 lg:py-5 rounded-xl font-semibold text-sm sm:text-base lg:text-lg border border-blue-500/20 min-h-[48px] group transition-all duration-1000 ease-in-out transform shadow-lg hover:shadow-2xl active:scale-95"
>
  {/* Elegant overlay that slides in */}
  <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-gray-100 to-slate-100 transform translate-y-full group-hover:translate-y-0 transition-transform duration-1000 ease-out" />
  
  {/* Content with smooth color transition */}
  <div className="relative z-10 flex items-center transition-colors duration-1000 ease-out group-hover:text-blue-600">
    <span className="transition-all duration-1000 ease-out">توجه للمزيد من أعمالنا</span>
  </div>
</Link>


          </div>
        </div>
      </Section>

      {/* About Section */}
<Section id="about" containerSize="lg" padding="sm" background="transparent">
  <div className="relative py-20 sm:py-28 rounded-3xl overflow-hidden">
    {/* Gradient background */}
    <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 z-0 " />
    <GradientBackgroundWithSpatter
      count={12}
      className="absolute inset-0 z-10 pointer-events-none "
    />

    <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8">
      <div className="mx-auto max-w-2xl lg:max-w-none text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          من نحن
        </h2>
        <p className="mt-4 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">
          نحن فريق متخصص في التعريب والترجمة الرقمية، نضمن الجودة والسرعة بدقة عالية.
        </p>
      </div>

      {/* Stats Block */}
      <dl className="mt-16 grid grid-cols-1 gap-0.5 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-4">
        {[
          { id: 1, name: 'مشروع مكتمل', value: '50+' },
          { id: 2, name: 'كلمة مترجمة', value: '100K+' },
          { id: 3, name: 'شراكات', value: '25+' },
          { id: 4, name: 'سنوات من الخبرة', value: '3+' },
        ].map((stat) => (
          <div
            key={stat.id}
            className="flex flex-col bg-slate-800/60 backdrop-blur-md p-8 border border-slate-700"
          >
            <dt className="text-sm font-semibold leading-6 text-gray-400">{stat.name}</dt>
            <dd className="order-first text-3xl font-extrabold tracking-tight text-transparent bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </div>
</Section>




      {/* Contact Section */}
<Section id="contact" containerSize="lg" padding="md" background="transparent">
  <div className="text-center rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-20 xl:p-32 mx-4 sm:mx-6 lg:mx-8">
    <SlideIn>
      <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 lg:mb-10 tracking-tight">تواصل معنا</h2>
    </SlideIn>
    
    <FadeIn initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <p className="text-base sm:text-lg lg:text-xl mb-8 lg:mb-12 leading-relaxed font-medium text-gray-400 max-w-3xl mx-auto">
        لديك مشروع تعريب ترغب في مناقشته؟ تود الإنضمام؟ صانع محتوى وتود التعاون معنا؟ نحن هنا للمساعدة!
      </p>
    </FadeIn>
    
    <FadeIn initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
      <Link 
        href="/contactus"
        className="inline-flex items-center bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-8 py-4 sm:px-10 sm:py-5 lg:px-12 lg:py-6 rounded-lg transition-all duration-300 transform shadow-lg hover:shadow-xl hover:shadow-blue-500/25 font-semibold text-base sm:text-lg lg:text-xl min-h-[48px]"
      >
        <span>تواصل معنا</span>
      </Link>
    </FadeIn>
  </div>
</Section>

      
      <Footer />
    </div>
  );
}
