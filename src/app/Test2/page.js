'use client'

import Navbar from "@/components/navigation";
import Footer from "@/components/Footer";
import GameGallery from "@/components/Gameslider";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GAME = {
  name: "Red Dead Redemption",
  nameAr: "ريد ديد ريدمبشن",
  version: "النسخة العربية 1.0",
  year: "2010",
  platform: "PC",
  status: "مكتمل",
  description:
    "تعريب كامل للعبة Red Dead Redemption، يشمل ترجمة جميع الحوارات والقوائم والنصوص داخل اللعبة إلى اللغة العربية الفصحى مع مراعاة السياق الثقافي.",
  infoItems: [
    { label: "المنصة", value: "PC" },
    { label: "الإصدار", value: "1.0.3" },
    { label: "الحجم", value: "2.4 GB" },
    { label: "الحالة", value: "مكتمل" },
    { label: "السنة", value: "2010" },
    { label: "عمل عليه", value: "فريق آفاق التعريب" },
  ],
  screenshots: [
    "https://8upload.com/image/68d4e7abe2997/wolf.jpg",
    "https://8upload.com/image/68d4fdd457a74/9679615-new-report-with-rockstar-games-shares.jpg",
    "https://placehold.co/320x180/black/e8c96d?text=Screenshot+3",
    "https://placehold.co/320x180/black/e8c96d?text=Screenshot+4",
  ],
};

export default function GamePage() {
const [expanded, setExpanded] = useState(false);

const ease = [0.4, 0, 0.2, 1];
const duration = 0.38;
  return (
    <div className="font-main h-screen w-screen flex flex-col overflow-hidden bg-white text-black">
      <Navbar />

      <div className="flex items-baseline justify-between p-8 shrink-0">
        <span className="text-l tracking-widest uppercase text-gray-600">
          {GAME.platform} · {GAME.year}
        </span>
        <div className="flex flex-col items-end">
          <h1 className="text-4xl font-bold leading-none text-black">
            {GAME.nameAr}
          </h1>
        </div>
      </div>

<div className="flex gap-4 px-8 flex-1 min-h-0 overflow-hidden scrollbar-hide">

  {/* Gallery */}
  <motion.div
    animate={{
      maxWidth: expanded ? 0 : 2100,
      opacity: expanded ? 0 : 1,
    }}
    transition={{ duration, ease }}
    className="relative flex flex-col rounded-xl overflow-hidden grain flex-1 min-w-0 bg-gray-50 border border-gray-300"
  >
    <GameGallery GAME={GAME} />
  </motion.div>

  {/* Info panel */}
  <motion.div
    dir="rtl"
    animate={{ width: expanded ? "100%" : 340 }}
    transition={{ duration, ease }}
    className="relative flex flex-col rounded-xl overflow-hidden grain shrink-0 bg-gray-50 border border-gray-300"
    onMouseEnter={() => setExpanded(true)}
    onMouseLeave={() => setExpanded(false)}
  >
    <div className="px-3 py-3 shrink-0 text-center">
      <span className="tracking-[0.2em] text-xl text-gray-700">
        معلومات المشروع
      </span>
    </div>

    <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 ">
      <p className="text-sm leading-relaxed text-gray-700">
        {GAME.description}
      </p>

      <motion.div
        animate={{ opacity: expanded ? 1 : 0, y: expanded ? 0 : 10 }}
        transition={{ delay: expanded ? 0.2 : 0, duration: 0.25 }}
        className="scrollbar-hide"
      >
        <div className="border-t  border-gray-200 pt-4 flex flex-col gap-3 overflow-hidden">
          <p className="text-lg font-bold ">بدأت أسطورة «فرانكنشتاين» منذ أكثر من قرنين برواية ماري شيلي، حيث قدّمت قصة عن الخوف من العبث بالحياة والتحدي الأخلاقي للمسؤولية البشرية، مع وحش يمثّل «الآخر»، مختلف عن المجتمع، ومحاط بالرفض والوحدة. 

ظهرت بعدها مئات الأعمال المبنيّة والمقتبسة من «فرانكنشتاين»، منها ما وسّع العالم وأضاف شخصيات مثل «عروس فرانكنشتاين» امتدادًا لهذه الفكرة، حيث تجسّد مأساة إضافية، وصراعًا بين الطموح والنتائج غير المتوقعة، مثل رفضها للوحش في فِلم «Bride of Frankenstein» الصادر عام 1935. لكن غالبًا ما كان حضورها محدودًا، أو عنصرًا ثانويًّا، لكن قوّة هذه الرمزية جعلت صانعي الأفلام يعودون إليها، مع كل جيل يقدّم تفسيره المميّز لمخاوفه وأسئلته الأخلاقية. مثل ما حدث في «Frankenstein Created Woman» الصادر عام 1967، الذي أُعيد فيه إحياء امرأة بروح رجل آخر. 

الفكرة مقابل التنفيذ

ينطلق فِلم «!The Bride» من الفكرة نفسها، لكنّه أشبه بالرد على التهميش المستمر للعروس في الأعمال السابقة، وكان مركز قصته هي «إيدا بولينسكي» التي تعود من الموت لتصبح زوجة «فرانكنشتاين». «إيدا» جميلة المظهر لكنها فارغة من الداخل، وتحاول فهم نفسها والعالم من حولها، وتعيش صراعها بين ما تريده من حرية واستقلال، وتواجه مواقف تجعلها تتساءل عن هويتها وما يعنيه أن تكون «إنسانًا».

وشعرت أن هذا المفهوم يحمل إمكانية كبيرة، لكنه تبخّر أمام تنفيذ متشتت يفقد اتجاهه سريعًا. إذ يتنقل الفِلم بين نبرات متعددة دون أن يلتزم بأيٍّ منها أو يمنحها وقتًا كافيًا للتطور؛ يبدأ بنبرة مأساويّة تحاول بناء ثِقَل نفسي، ثم يكسرها بكوميديا، وأحيانًا يتوقف ليقدم خطابات مباشرة عن الهوية. المشكلة ليست في كثرة الأفكار، بل في غياب اختيار نبرة يلتزم بها الفِلم.

والحوارات مثيرة للاشمئزاز! ومهما تميّزت الأداءات التمثيلية وتصاميم الشخصيات، يُضعفها تناقضها مع التشتت السردي. ويضيف الفِلم مشاهد لأحلام أو تصويرًا للاوعي شخصية «إيدا»، تظهر فيها الكاتبة ماري شيلي، التي كان من الممكن أن تعزز الجو النفسي للفِلم مثل ما هو الحال في بداية فِلم «Bride of Frankenstein». لكنها هنا مجرّد فواصل بصرية جميلة فقط، تقطع الإيقاع بدل أن تعمّقه، ما جعلني أتساءل عن مدى فهم الفِلم لماهية الأسطورة التي أراد إعادة تقديمها. لذلك كانت التجربة مُحرجة بصراحة.

مضيعة وقت

الشيء الوحيد الجدير بالملاحظة هو الجرأة البصرية، لكنها تتلاشى أمام مشاهد بحوارات وعظية، أو انفعالات جسدية مبالغ فيها، أو كوميديا باهتة تعيد شعور الإحراج. وأداء باكلي كان الأسوأ في مسيرتها، لكن حتى الدور نفسه كان محاطًا بسيناريو ضعيف. 

بالنسبة إليّ الفِلم مضيعة وقت، وبمثابة تفسير يتبنّى منظور «مُراهِق» لفكرة كلاسيكية تستحق أكثر من ذلك. حتى لحظات النجاح الجزئية ضاعت وسط التناقضات، ولم تستطِع المخرجة ماقي قيلنهال تحويل الرؤية المثيرة للاهتمام إلى تجربة متماسكة.</p>
        </div>
      </motion.div>
    </div>
  </motion.div>

</div>

      <div className="flex gap-4 px-8 pt-2 pb-4 h-[210px] shrink-0">
        <div className="relative flex flex-col rounded-xl overflow-hidden grain flex-1 bg-gray-50 border border-gray-300">
          <div className="px-6 py-3 shrink-0" dir="rtl">
            <span className="text-xl tracking-[0.2em] uppercase text-gray-700">
              معلومات إضافية
            </span>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-3 flex flex-col justify-center" dir="rtl">
            <div className="grid grid-cols-3 gap-x-8 gap-y-4">
              {GAME.infoItems.map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <span className="text-xs uppercase tracking-widest text-gray-600">
                    {label}
                  </span>
                  <span className="text-sm font-bold text-black">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Download section */}
        <div className="relative flex flex-col rounded-xl items-center overflow-hidden grain w-[340px] bg-gray-50 border border-gray-300">
          <div className="px-6 py-3 shrink-0 text-center" dir="rtl">
            <span className="text-2xl tracking-[0.2em] uppercase text-gray-700">
              تحميل التعريب
            </span>
          </div>

          <div className="flex-1 flex items-center gap-3 px-5" dir="rtl">
           
           
           
            <button className="dl-btn text-base font-bold px-6 py-2.5 rounded-lg text-white flex items-center gap-2 whitespace-nowrap bg-black hover:bg-gray-800 transition-all">
              <span>⬇</span>
              <span>تحميل</span>
            </button>
            <Link
              href="https://www.youtube.com/watch?v=LjyijG9vDz8"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="text-base px-4 py-2 rounded-lg border border-gray-400 text-gray-700 whitespace-nowrap transition-all hover:border-black hover:text-black">
                لكيفية التثبيت
              </button>
            </Link>
            


          </div>
        </div>
        
      </div>

      <Footer />
    </div>
  );
}