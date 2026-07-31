"use client";

import { motion } from "framer-motion";
import { Caveat, Montserrat } from "next/font/google";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const caveat = Caveat({ subsets: ["latin"], weight: ["400", "700"] });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

// Komponen Animasi Muncul Saat Di-scroll
const FadeIn = ({ children, delay = 0, y = 40 }: { children: React.ReactNode; delay?: number; y?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay: delay, ease: [0.25, 0.25, 0, 1] }}
    className="relative z-10 w-full flex flex-col items-center"
  >
    {children}
  </motion.div>
);

export default function LaubloomStory() {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="min-h-screen text-[#f9f6ef] overflow-hidden selection:bg-[#c18d75] selection:text-white pb-10">
      
      {/* ================= HERO SECTION ================= */}
      <section className="min-h-screen flex flex-col items-center pt-24 px-6 text-center relative z-10">
        <FadeIn y={20}>
          <div className="flex flex-col items-center justify-center gap-2 mb-8">
            <motion.img 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              src="/bunga-atas.jpg" 
              alt="Bunga" 
              className="w-56 sm:w-72 h-auto object-contain opacity-80 drop-shadow-2xl mix-blend-screen"
            />
            <p className={`${montserrat.className} text-[10px] sm:text-xs tracking-[0.4em] text-[#c18d75] uppercase mt-6 font-medium`}>
              Sebuah Cerita Untuk Kamu
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <h1 className={`${caveat.className} text-4xl sm:text-5xl md:text-6xl leading-relaxed max-w-3xl mx-auto mt-4 text-[#fcf9f2] drop-shadow-md`}>
            Aku kumpulin beberapa hal tentang kamu di sini — foto, lagu, semuanya.
          </h1>
          <p className={`${caveat.className} text-2xl sm:text-3xl mt-4 text-[#d8b8a8]`}>Geser pelan-pelan, ya.</p>
        </FadeIn>

        <FadeIn delay={0.8}>
          <motion.p 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className={`${montserrat.className} text-[10px] tracking-[0.3em] mt-20 text-[#c18d75] opacity-80 cursor-default`}
          >
            GESER UNTUK MULAI ↓
          </motion.p>
        </FadeIn>
      </section>

      {/* ================= SECTION 01 . 06 ================= */}
      <section className="mt-24 flex flex-col items-center px-6 text-center relative z-10">
        <FadeIn>
          <div className="flex items-center gap-4 mb-4 opacity-70">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#c18d75]" />
            <p className={`${montserrat.className} text-[10px] tracking-[0.3em] text-[#c18d75]`}>01 . 06</p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#c18d75]" />
          </div>
          <h2 className={`${montserrat.className} text-[10px] sm:text-xs tracking-[0.2em] text-[#a4887e] uppercase mb-6`}>
            Hari biasa yang jadi nggak biasa
          </h2>
          <p className={`${caveat.className} text-3xl sm:text-4xl max-w-xl mx-auto text-[#fcf9f2] leading-snug`}>
            Di foto ini aku baru sadar aku suka cara kamu ketawa lepas. Nggak ditahan-tahan.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.3}>
          <div className="mt-14 relative p-4 pb-12 bg-[#fbf9f4] shadow-2xl rotate-[3deg] max-w-[280px] sm:max-w-[320px] mx-auto border border-[#e6e0d4] hover:rotate-0 hover:scale-105 transition-all duration-500 cursor-pointer group">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-4 bg-[#e4d5c7] opacity-90 -rotate-2 z-30 shadow-sm pointer-events-none group-hover:opacity-0 transition-opacity" />
            <div className="overflow-hidden bg-[#38262c]">
              <img 
                src="/foto-1.jpg" 
                alt="Kenangan 1" 
                className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ================= SECTION 02 . 06 (YOUTUBE EMBED - 2 VIDEO) ================= */}
      <section className="mt-40 flex flex-col items-center px-6 text-center relative z-10">
        <FadeIn>
          <div className="flex items-center gap-4 mb-4 opacity-70">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#c18d75]" />
            <p className={`${montserrat.className} text-[10px] tracking-[0.3em] text-[#c18d75]`}>02 . 06</p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#c18d75]" />
          </div>
          <h2 className={`${montserrat.className} text-[10px] sm:text-xs tracking-[0.2em] text-[#a4887e] uppercase mb-6`}>
            Lagu yang selalu ngingetin aku ke kamu
          </h2>
          <p className={`${caveat.className} text-3xl sm:text-4xl max-w-xl mx-auto text-[#fcf9f2] leading-snug mb-14`}>
            Tiap dengar lagu-lagu ini, yang kebayang cuma kamu. Tonton bentar, ya.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.3}>
          {/* Container untuk 2 Video YouTube Berjajar */}
          <div className="flex flex-col md:flex-row gap-10 md:gap-8 justify-center w-full max-w-5xl mx-auto">
            
            {/* YouTube Video 1 */}
            <div className="relative p-4 pb-10 bg-[#fbf9f4] shadow-2xl rotate-[-2deg] w-full max-w-[350px] mx-auto border border-[#e6e0d4] hover:rotate-0 hover:scale-[1.02] transition-all duration-500 group">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#e4d5c7] opacity-90 rotate-1 z-30 shadow-sm pointer-events-none group-hover:opacity-0 transition-opacity" />
              <div className="w-full aspect-video bg-black relative z-20 rounded-sm overflow-hidden">
                <iframe 
                  className="w-full h-full pointer-events-auto"
                  src="https://www.youtube.com/embed/2Vv-BfVoq4g"
                  title="YouTube video 1" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
              <p className={`${caveat.className} mt-4 text-[#8b5a2b] text-xl font-bold`}>Lagu Pertama ✨</p>
            </div>

            {/* YouTube Video 2 (Baru) */}
            <div className="relative p-4 pb-10 bg-[#fbf9f4] shadow-2xl rotate-[2deg] w-full max-w-[350px] mx-auto border border-[#e6e0d4] hover:rotate-0 hover:scale-[1.02] transition-all duration-500 group">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#e4d5c7] opacity-90 -rotate-1 z-30 shadow-sm pointer-events-none group-hover:opacity-0 transition-opacity" />
              <div className="w-full aspect-video bg-black relative z-20 rounded-sm overflow-hidden">
                <iframe 
                  className="w-full h-full pointer-events-auto"
                  src="https://www.youtube.com/embed/viW0M5R2BLo"
                  title="YouTube video 2" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
              <p className={`${caveat.className} mt-4 text-[#8b5a2b] text-xl font-bold`}>Lagu Kedua 🤍</p>
            </div>

          </div>
        </FadeIn>
      </section>

      {/* ================= SECTION 03 . 06 ================= */}
      <section className="mt-40 flex flex-col items-center px-6 text-center relative z-10">
        <FadeIn>
          <div className="flex items-center gap-4 mb-4 opacity-70">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#c18d75]" />
            <p className={`${montserrat.className} text-[10px] tracking-[0.3em] text-[#c18d75]`}>03 . 06</p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#c18d75]" />
          </div>
          <h2 className={`${montserrat.className} text-[10px] sm:text-xs tracking-[0.2em] text-[#a4887e] uppercase mb-6`}>
            Yang ini lagi nggak sadar difoto
          </h2>
          <p className={`${caveat.className} text-3xl sm:text-4xl max-w-xl mx-auto text-[#fcf9f2] leading-snug`}>
            Kamu nggak pernah tahu, tapi foto ini sering aku buka pas lagi kangen.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.3}>
          <div className="mt-14 relative p-4 pb-12 bg-[#fbf9f4] shadow-2xl rotate-[2deg] max-w-[280px] sm:max-w-[320px] mx-auto border border-[#e6e0d4] hover:rotate-0 hover:scale-105 transition-all duration-500 cursor-pointer group">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-4 bg-[#e4d5c7] opacity-90 -rotate-1 z-30 shadow-sm pointer-events-none group-hover:opacity-0 transition-opacity" />
            <div className="overflow-hidden bg-[#38262c]">
              <img 
                src="/foto-3.jpg" 
                alt="Kenangan 3" 
                className="w-full aspect-[4/5] object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ================= SECTION 04 . 06 ================= */}
      <section className="mt-40 flex flex-col items-center px-6 text-center relative z-10">
        <FadeIn>
          <div className="flex items-center gap-4 mb-4 opacity-70">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#c18d75]" />
            <p className={`${montserrat.className} text-[10px] tracking-[0.3em] text-[#c18d75]`}>04 . 06</p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#c18d75]" />
          </div>
          <h2 className={`${montserrat.className} text-[10px] sm:text-xs tracking-[0.2em] text-[#a4887e] uppercase mb-6`}>
            Kamu di cahaya sore
          </h2>
          <p className={`${caveat.className} text-3xl sm:text-4xl max-w-xl mx-auto text-[#fcf9f2] leading-snug`}>
            Aku suka kamu yang ini. Yang tenang, yang nggak lagi mikirin siapa-siapa.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.3}>
          <div className="mt-14 relative p-4 pb-12 bg-[#fbf9f4] shadow-2xl rotate-[-3deg] max-w-[280px] sm:max-w-[320px] mx-auto border border-[#e6e0d4] hover:rotate-0 hover:scale-105 transition-all duration-500 cursor-pointer group">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-4 bg-[#e4d5c7] opacity-90 -rotate-1 z-30 shadow-sm pointer-events-none group-hover:opacity-0 transition-opacity" />
            <div className="overflow-hidden bg-[#38262c]">
              <img 
                src="/foto-4.jpg" 
                alt="Kenangan 4" 
                className="w-full aspect-[4/5] object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ================= SECTION 05 . 06 (AUDIO PLAYER - 2 LAGU) ================= */}
      <section className="mt-40 flex flex-col items-center px-6 text-center relative z-10">
        <FadeIn>
          <div className="flex items-center gap-4 mb-4 opacity-70">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#c18d75]" />
            <p className={`${montserrat.className} text-[10px] tracking-[0.3em] text-[#c18d75]`}>05 . 06</p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#c18d75]" />
          </div>
          <h2 className={`${montserrat.className} text-[10px] sm:text-xs tracking-[0.2em] text-[#a4887e] uppercase mb-6`}>
            Playlist Kita
          </h2>
          <p className={`${caveat.className} text-3xl sm:text-4xl max-w-xl mx-auto text-[#fcf9f2] leading-snug mb-14`}>
            Pilih lagu mana yang mau kamu dengerin sambil baca surat di bawah.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.3}>
          {/* Container untuk 2 Lagu Berjajar */}
          <div className="flex flex-col md:flex-row gap-10 md:gap-8 justify-center w-full max-w-4xl mx-auto">
            
            {/* Lagu 1 */}
            <div className="relative p-6 pb-10 bg-[#fbf9f4] shadow-2xl rotate-[1deg] w-full max-w-[320px] mx-auto border border-[#e6e0d4] hover:rotate-0 transition-all duration-500">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#e4d5c7] opacity-90 rotate-2 z-30 shadow-sm pointer-events-none" />
              <div className="w-full flex flex-col items-center gap-8 pt-6 pb-2 relative z-20">
                 
                 <div className="relative w-36 h-36 rounded-full bg-black border-[6px] border-gray-800 shadow-xl flex items-center justify-center animate-[spin_5s_linear_infinite]">
                    <div className="absolute inset-0 rounded-full border border-gray-700 opacity-30 m-2"></div>
                    <div className="w-12 h-12 bg-gradient-to-br from-[#c18d75] to-[#8b5a2b] rounded-full flex items-center justify-center text-lg shadow-inner z-10 border-2 border-black">
                       🎵
                    </div>
                 </div>
                 
                 {/* Pastikan file ini ada dengan nama 'lagu-kita.mp3' di folder public */}
                 <audio controls src="/lagu-kita.mp3" className="w-full h-12 outline-none pointer-events-auto scale-105 origin-center mt-2 shadow-sm rounded-full">
                   Browser kamu tidak mendukung pemutar audio.
                 </audio>

              </div>
            </div>

            {/* Lagu 2 */}
            <div className="relative p-6 pb-10 bg-[#fbf9f4] shadow-2xl rotate-[-1deg] w-full max-w-[320px] mx-auto border border-[#e6e0d4] hover:rotate-0 transition-all duration-500">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#e4d5c7] opacity-90 -rotate-2 z-30 shadow-sm pointer-events-none" />
              <div className="w-full flex flex-col items-center gap-8 pt-6 pb-2 relative z-20">
                 
                 <div className="relative w-36 h-36 rounded-full bg-black border-[6px] border-gray-800 shadow-xl flex items-center justify-center animate-[spin_5s_linear_infinite]">
                    <div className="absolute inset-0 rounded-full border border-gray-700 opacity-30 m-2"></div>
                    <div className="w-12 h-12 bg-gradient-to-br from-[#c18d75] to-[#8b5a2b] rounded-full flex items-center justify-center text-lg shadow-inner z-10 border-2 border-black">
                       🎧
                    </div>
                 </div>
                 
                 {/* Pastikan file ini ada dengan nama 'lagu-kita-1.mp3' di folder public */}
                 <audio controls src="/Pamungkas - To The Bone (Official Music Video) - (320 Kbps).mp3" className="w-full h-12 outline-none pointer-events-auto scale-105 origin-center mt-2 shadow-sm rounded-full">
                   Browser kamu tidak mendukung pemutar audio.
                 </audio>

              </div>
            </div>

          </div>
        </FadeIn>
      </section>

      {/* ================= SECTION 06 . 06 (THE SCROLL LETTER) ================= */}
      <section className="mt-40 flex flex-col items-center px-6 text-center relative z-10">
        <FadeIn>
          <div className="flex items-center gap-4 mb-10 opacity-70">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#c18d75]" />
            <p className={`${montserrat.className} text-[10px] tracking-[0.3em] text-[#c18d75]`}>06 . 06</p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#c18d75]" />
          </div>
        </FadeIn>
        
        <FadeIn delay={0.3}>
          <div className="relative bg-[#f4eade] text-[#3a2824] p-8 sm:p-14 shadow-2xl max-w-lg mx-auto w-full border-x-[3px] border-[#d8c5ad]">
            {/* Tekstur Kayu / Roller Atas */}
            <div className="absolute top-0 left-[-3%] w-[106%] h-5 bg-gradient-to-b from-[#5c3a21] via-[#8b5a2b] to-[#4a2e19] rounded-sm shadow-[0_5px_10px_rgba(0,0,0,0.3)] z-20" />
            {/* Tekstur Kayu / Roller Bawah */}
            <div className="absolute bottom-0 left-[-3%] w-[106%] h-5 bg-gradient-to-t from-[#5c3a21] via-[#8b5a2b] to-[#4a2e19] rounded-sm shadow-[0_-5px_10px_rgba(0,0,0,0.3)] z-20" />

            <h2 className={`${montserrat.className} text-xs tracking-[0.3em] text-[#a4664a] uppercase mb-8 mt-4 font-semibold`}>
              Yang Mau Aku Bilang
            </h2>
            
            <div className={`${caveat.className} text-2xl sm:text-3xl text-left space-y-6 leading-relaxed text-[#4a352d]`}>
              <p>Sebenernya aku nggak jago ngomong langsung, jadi aku tulis aja di sini.</p>
              <p>Makasih ya udah jadi orang yang bikin hari-hari biasa kerasa cukup. Buat semua foto, lagu, dan momen kecil tadi — semuanya selalu ngingetin aku betapa beruntungnya aku punya kamu.</p>
              <p>Apa pun yang terjadi besok dan ke depannya, aku pengin terus nambah cerita bareng kamu.</p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ================= FOOTER ================= */}
      <section className="mt-40 flex flex-col items-center px-6 text-center relative z-10 pb-16">
        <FadeIn>
          <span className="text-4xl opacity-80 mb-8 block animate-bounce">🌸</span>
          <h2 className={`${caveat.className} text-4xl sm:text-5xl text-[#fcf9f2] mb-8`}>Itu semua tentang kamu</h2>
          <div className="w-16 h-[2px] bg-[#c18d75] mx-auto mb-8 opacity-60" />
          <p className={`${montserrat.className} text-sm text-[#d8b8a8] max-w-md mx-auto leading-loose`}>
            Tiap momen ada alasannya. Dan tiap alasan, ujung-ujungnya, kamu.
          </p>
          <p className={`${montserrat.className} text-xs font-semibold text-[#c18d75] mt-12 tracking-widest`}>
            — DARI AKU
          </p>
        </FadeIn>
      </section>

      {/* ================= TOMBOL MENUJU LEVEL 1 ================= */}
      <section className="mt-8 flex flex-col items-center px-6 text-center relative z-10 pb-40">
        <FadeIn delay={0.5}>
          <p className={`${montserrat.className} text-[10px] tracking-[0.3em] text-[#d8b8a8] uppercase mb-8 animate-pulse`}>
            Tunggu, perjalananku belum selesai...
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 30px rgba(193,141,117,0.8)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push("/level-1")}
            className="group relative rounded-full bg-gradient-to-r from-[#8b5a2b] via-[#a67142] to-[#6b4226] px-10 py-5 text-sm sm:text-base font-bold text-[#fcf9f2] shadow-xl border border-[#c18d75] transition-all flex items-center gap-3 overflow-hidden"
          >
            {/* Efek kilap pada tombol */}
            <div className="absolute inset-0 -translate-x-full bg-white/20 skew-x-[30deg] group-hover:animate-[shimmer_1.5s_infinite]"></div>
            <span className="relative z-10 uppercase tracking-wider">Mulai Petualangan 🎮</span>
          </motion.button>
        </FadeIn>
      </section>

    </div>
  );
}