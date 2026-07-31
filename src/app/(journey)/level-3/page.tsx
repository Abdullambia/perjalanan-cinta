"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Caveat, Montserrat } from "next/font/google";

const caveat = Caveat({ subsets: ["latin"], weight: ["400", "700"] });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

// Komponen Animasi Bunga & Love Jatuh (Konsisten dengan level sebelumnya)
const FallingRomance = () => {
  const [elements, setElements] = useState<{ id: number; left: number; delay: number; duration: number; size: number; icon: string }[]>([]);

  useEffect(() => {
    const icons = ["🌸", "💖", "✨", "💕", "💮"];
    const newElements = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: Math.random() * 10 + 12,
      size: Math.random() * 1 + 0.8,
      icon: icons[Math.floor(Math.random() * icons.length)]
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          initial={{ y: "-10vh", x: `${el.left}vw`, opacity: 0, rotate: 0 }}
          animate={{ y: "110vh", opacity: [0, 0.5, 0.5, 0], rotate: 360 }}
          transition={{ duration: el.duration, delay: el.delay, repeat: Infinity, ease: "linear" }}
          className="absolute drop-shadow-sm"
          style={{ fontSize: `${el.size}rem` }}
        >
          {el.icon}
        </motion.div>
      ))}
    </div>
  );
};

// Data kenangan timeline yang sudah dipoles kata-katanya
const timelineData = [
  {
    id: 1,
    date: "Babak Pertama",
    title: "Pertama Kali Kenalan",
    description: "Momen di mana semuanya dimulai. Siapa sangka dari sapaan sederhana, semesta malah bawa kita sejauh ini?",
    icon: "🤝",
  },
  {
    id: 2,
    date: "Masa Pendekatan",
    title: "Obrolan Tengah Malam",
    description: "Rela begadang sampai malam cuma buat bales chat. Senyum-senyum sendiri lihat layar HP kayak orang aneh.",
    icon: "📱",
  },
  {
    id: 3,
    date: "Hari Mendebarkan",
    title: "Pertama Kali Jalan Bareng",
    description: "Sama-sama gugup, banyak salah tingkah, tapi itu jadi salah satu hari yang paling nggak bisa aku lupain.",
    icon: "☕",
  },
  {
    id: 4,
    date: "Kita Saat Ini",
    title: "Mensyukuri Kamu",
    description: "Kita udah ngelewatin banyak hal sama-sama, dan aku selalu bersyukur karena orangnya adalah kamu.",
    icon: "❤️",
  },
];

export default function Level3Timeline() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleNextStep = () => {
    if (activeStep < timelineData.length) {
      setActiveStep(activeStep + 1);
    }
  };

  if (!isMounted) return null;

  return (
    // Background cerah pink-putih
    <div className="flex min-h-screen flex-col items-center py-16 px-4 bg-gradient-to-br from-[#fff0f5] via-white to-[#ffe4e1] relative overflow-hidden selection:bg-pink-300 selection:text-white">
      
      <FallingRomance />

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center max-w-md w-full relative z-10"
      >
        <p className={`${montserrat.className} text-[10px] tracking-[0.4em] text-pink-500 uppercase mb-4 font-semibold`}>
          Level 03
        </p>
        <h2 className={`${caveat.className} text-4xl sm:text-5xl text-rose-600 drop-shadow-sm`}>
          Perjalanan Kita ⏳
        </h2>
      </motion.div>

      {/* Container Timeline */}
      <div className="relative w-full max-w-md z-10">
        {/* Garis vertikal background timeline (Dibuat putus-putus agar lebih manis) */}
        <div className="absolute left-[31px] top-4 h-[90%] w-[2px] bg-transparent border-l-2 border-dashed border-pink-300" />

        <div className="flex flex-col gap-8">
          <AnimatePresence>
            {timelineData.map((item, index) => (
              index < activeStep && (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                  className="relative flex items-start gap-4 group"
                >
                  {/* Ikon Bulat */}
                  <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white border-[3px] border-pink-400 shadow-[0_0_15px_rgba(244,114,182,0.3)] text-2xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                    {item.icon}
                  </div>

                  {/* Kotak Konten (Glassmorphism) */}
                  <div className="flex flex-col justify-center mt-1 bg-white/60 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-pink-100 w-full hover:bg-white/80 transition-colors duration-300">
                    <span className={`${montserrat.className} text-[10px] font-bold tracking-widest text-pink-500 mb-2 uppercase`}>
                      {item.date}
                    </span>
                    <h3 className={`${montserrat.className} text-base font-bold text-gray-800 mb-2`}>
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Tombol Interaksi */}
      <div className="mt-16 flex flex-col items-center z-20 pb-20">
        {activeStep < timelineData.length ? (
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(244,114,182,0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNextStep}
            className={`${montserrat.className} rounded-full bg-white px-8 py-4 text-xs font-bold text-pink-500 shadow-xl border border-pink-200 hover:bg-pink-50 transition-all uppercase tracking-widest animate-bounce`}
          >
            Buka Kenangan Selanjutnya 🔓
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center"
          >
            <p className={`${caveat.className} text-3xl text-rose-500 font-medium mb-6`}>Semua kenangan terbuka! ✨</p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(244,114,182,0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push("/level-4")}
              className={`${montserrat.className} group relative overflow-hidden rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-10 py-4 text-xs font-bold text-white shadow-xl transition-all uppercase tracking-widest`}
            >
              <div className="absolute inset-0 -translate-x-full bg-white/30 skew-x-[30deg] group-hover:animate-[shimmer_1.5s_infinite]"></div>
              <span className="relative z-10">Lanjut ke Level 4 ➜</span>
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}