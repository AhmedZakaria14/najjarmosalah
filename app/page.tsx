"use client";

import Image from "next/image";
import { useRef } from "react";
import { PhoneCall, MessageCircle, CheckCircle, MapPin, HardHat, Ruler, ShieldCheck } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";

const PHONE_NUMBER = "0553561373";
const WHATSAPP_NUMBER = "966553561373";

const IMAGES = [
  "https://res.cloudinary.com/dxvjqrb9l/image/upload/v1782978388/WhatsApp_Image_2026-07-01_at_1.23.56_PM_1_qqrpjg.jpg",
  "https://res.cloudinary.com/dxvjqrb9l/image/upload/v1782978388/WhatsApp_Image_2026-07-01_at_1.23.54_PM_1_e4qglx.jpg",
  "https://res.cloudinary.com/dxvjqrb9l/image/upload/v1782978388/WhatsApp_Image_2026-07-01_at_1.23.55_PM_tgpcxs.jpg",
  "https://res.cloudinary.com/dxvjqrb9l/image/upload/v1782978388/WhatsApp_Image_2026-07-01_at_1.23.56_PM_xjq8lv.jpg",
  "https://res.cloudinary.com/dxvjqrb9l/image/upload/v1782978388/WhatsApp_Image_2026-07-01_at_1.23.54_PM_2_sgrxge.jpg",
  "https://res.cloudinary.com/dxvjqrb9l/image/upload/v1782978388/WhatsApp_Image_2026-07-01_at_1.23.58_PM_roiinh.jpg",
  "https://res.cloudinary.com/dxvjqrb9l/image/upload/v1782978389/WhatsApp_Image_2026-07-01_at_1.23.53_PM_xkp6sc.jpg",
  "https://res.cloudinary.com/dxvjqrb9l/image/upload/v1782978389/WhatsApp_Image_2026-07-01_at_1.23.54_PM_roikdb.jpg"
];

const SERVICES = [
  { title: "تنفيذ القواعد والميد", icon: Ruler },
  { title: "صب الأعمدة والأسقف", icon: HardHat },
  { title: "ملاحق وتسوير", icon: ShieldCheck },
  { title: "دقة وجودة عالية", icon: CheckCircle },
];

export default function LandingPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: globalScroll } = useScroll();
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Parallax value for the hero background
  const heroY = useTransform(heroScroll, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(heroScroll, [0, 1], [1, 0.4]);

  return (
    <div className="min-h-screen relative pb-24 md:pb-0 font-sans">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-amber-500 z-[100] origin-right"
        style={{ scaleX: globalScroll }}
      />

      {/* Header/Hero Section */}
      <header ref={heroRef} className="bg-slate-900 text-white relative overflow-hidden">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 opacity-20 bg-[url('https://res.cloudinary.com/dxvjqrb9l/image/upload/v1782978388/WhatsApp_Image_2026-07-01_at_1.23.54_PM_1_e4qglx.jpg')] bg-cover bg-center mix-blend-overlay"
        ></motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 to-slate-900"></div>

        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500/20 text-amber-400 mb-8 border border-amber-500/30"
          >
            <MapPin size={20} />
            <span className="font-medium text-lg">نخدم جميع مناطق الرياض</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight max-w-4xl"
          >
            أفضل مقاول <span className="text-amber-500">نجار مسلح</span> بالرياض
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-2xl text-slate-300 max-w-3xl mb-12 leading-relaxed"
          >
            متخصصون في كافة أعمال النجارة المسلحة والحدادة. تنفيذ القواعد، الميد، الأعمدة، الأسقف، الملاحق والأسوار بأعلى معايير الجودة وتحت إشراف هندسي.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-xl"
          >
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="flex-1 flex items-center justify-center gap-3 bg-amber-500 hover:bg-amber-600 text-slate-900 px-8 py-4 rounded-xl font-bold text-xl transition-all transform hover:-translate-y-1 shadow-lg shadow-amber-500/30"
            >
              <PhoneCall size={28} />
              <span>اتصل بنا الآن</span>
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-xl font-bold text-xl transition-all transform hover:-translate-y-1 shadow-lg shadow-[#25D366]/30"
            >
              <MessageCircle size={28} />
              <span>تواصل واتساب</span>
            </a>
          </motion.div>
        </div>
      </header>

      {/* Services Section */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">خدماتنا في النجارة المسلحة</h2>
            <div className="w-24 h-1.5 bg-amber-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all text-center flex flex-col items-center group"
              >
                <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-amber-500 group-hover:text-white">
                  <service.icon size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">{service.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">معرض أعمالنا</h2>
            <p className="text-slate-600 text-xl max-w-2xl mx-auto">جانب من المشاريع التي قمنا بتنفيذها بنجاح في مدينة الرياض ومحيطها</p>
            <div className="w-24 h-1.5 bg-amber-500 mx-auto rounded-full mt-8"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMAGES.map((src, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  delay: index * 0.1, 
                  duration: 0.6, 
                  type: "spring", 
                  stiffness: 100 
                }}
                className="relative aspect-square sm:aspect-[4/5] rounded-3xl overflow-hidden shadow-md group cursor-pointer"
              >
                <Image
                  src={src}
                  alt={`عمل نجار مسلح بالرياض - مشروع ${index + 1}`}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                  <span className="text-white font-bold text-lg bg-amber-500 px-4 py-1.5 rounded-full shadow-lg">
                    عرض التفاصيل
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer & Final CTA */}
      <footer className="bg-slate-900 text-slate-300 py-20 border-t border-slate-800 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">هل تبحث عن مقاول موثوق؟</h3>
          <p className="mb-10 max-w-2xl mx-auto text-xl text-slate-400">نحن جاهزون للبدء في مشروعك. تواصل معنا الآن للحصول على استشارة مجانية ومعاينة للموقع.</p>
          <div className="flex justify-center mb-12">
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="text-4xl md:text-6xl font-bold text-amber-500 hover:text-amber-400 transition-colors tracking-wider"
              dir="ltr"
            >
              {PHONE_NUMBER}
            </a>
          </div>
          <div className="h-px w-full max-w-xl mx-auto bg-slate-800 mb-8"></div>
          <p className="text-slate-500">© {new Date().getFullYear()} مقاول نجار مسلح الرياض - جودة، أمان، وإتقان.</p>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl shadow-[#25D366]/40 hover:scale-110 hover:-translate-y-2 transition-all group"
          aria-label="تواصل عبر الواتساب"
        >
          <MessageCircle size={32} className="group-hover:animate-pulse" />
        </a>
        <a
          href={`tel:${PHONE_NUMBER}`}
          className="bg-amber-500 text-slate-900 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl shadow-amber-500/40 hover:scale-110 hover:-translate-y-2 transition-all group md:hidden"
          aria-label="اتصل بنا"
        >
          <PhoneCall size={32} className="group-hover:animate-pulse" />
        </a>
      </div>
    </div>
  );
}
