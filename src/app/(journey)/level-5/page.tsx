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
    const newElements = Array.from({ length: 15 }).map((_, i) => ({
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
          animate={{ y: "110vh", opacity: [0, 0.4, 0.4, 0], rotate: 360 }}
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

// Angka persentase yang akan ditampilkan berurutan
const meterValues = ["1%", "10%", "25%", "50%", "75%", "100%", "200%", "1000%", "∞"];

export default function Level5LoveMeter() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    
    // Animasi angka naik
    if (currentIndex < meterValues.length - 1) {
      const timer = setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 700);
      
      return () => clearTimeout(timer);
    } else {
      // Jika sudah mencapai ∞ (index terakhir)
      const finishTimer = setTimeout(() => {
        setIsFinished(true);
      }, 1000);
      return () => clearTimeout(finishTimer);
    }
  }, [currentIndex, isMounted]);

  // Fitur Auto-Redirect setelah pesan selesai muncul
  useEffect(() => {
    if (isFinished) {
      const redirectTimer = setTimeout(() => {
        router.push("/level-6");
      }, 5000); // Otomatis pindah ke level 6 setelah 5 detik
      return () => clearTimeout(redirectTimer);
    }
  }, [isFinished, router]);

  if (!isMounted) return null;

  return (
    // Background cerah pink-putih
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#fff0f5] via-white to-[#ffe4e1] p-6 overflow-hidden selection:bg-pink-300 selection:text-white relative">
      
      <FallingRomance />

      {/* Header Elegan */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center max-w-md w-full relative z-10 mt-4"
      >
        <p className={`${montserrat.className} text-[10px] tracking-[0.4em] text-pink-500 uppercase mb-4 font-semibold`}>
          Level 05
        </p>
        <h2 className={`${caveat.className} text-4xl sm:text-5xl text-rose-600 mb-4 drop-shadow-sm`}>
          Love Meter
        </h2>
        <p className={`${montserrat.className} text-xs sm:text-sm text-gray-600 leading-relaxed font-medium`}>
          Mengukur seberapa besar perasaanku ke kamu...
        </p>
      </motion.div>

      <div className="relative flex flex-col items-center justify-center z-10">
        {/* Hati Besar yang Berdetak dengan Gaya Elegan */}
        <motion.div
          animate={{
            scale: isFinished ? [1, 1.2, 1] : [1, 1.15, 1], // Berdetak lebih kencang saat selesai
          }}
          transition={{
            duration: isFinished ? 0.6 : 0.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative text-[140px] sm:text-[180px] drop-shadow-[0_0_30px_rgba(244,114,182,0.4)] select-none"
        >
          <span className="text-rose-500 opacity-90 drop-shadow-xl">❤️</span>
        </motion.div>

        {/* Angka Persentase */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none pb-4">
          <AnimatePresence mode="wait">
            <motion.span
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.5, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.5, y: -15 }}
              transition={{ duration: 0.3 }}
              className={`${montserrat.className} text-4xl sm:text-6xl font-black text-white z-10 tracking-widest`}
              style={{ textShadow: "0px 4px 15px rgba(225, 29, 72, 0.6)" }} 
            >
              {meterValues[currentIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Pesan Akhir dan Tombol */}
      <div className="mt-16 h-40 flex flex-col items-center justify-center relative z-10 w-full max-w-sm">
        <AnimatePresence>
          {isFinished && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }} 
              animate={{ opacity: 1, y: 0, scale: 1 }} 
              transition={{ type: "spring", bounce: 0.4 }}
              className="flex flex-col items-center text-center w-full"
            >
              <div className="bg-white/80 backdrop-blur-sm p-6 shadow-xl border border-pink-100 w-full rounded-2xl relative mb-6">
                <h3 className={`${caveat.className} text-3xl font-bold text-rose-500 leading-relaxed`}>
                  Cintaku ke kamu tidak bisa dihitung. ✨
                </h3>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(244,114,182,0.4)" }} 
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push("/level-6")}
                className={`${montserrat.className} group relative overflow-hidden rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-10 py-4 text-xs font-bold text-white shadow-xl transition-all uppercase tracking-widest flex items-center gap-2`}
              >
                <div className="absolute inset-0 -translate-x-full bg-white/30 skew-x-[30deg] group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span className="relative z-10">Lanjut ke Level 6 ➜</span>
              </motion.button>

              {/* Indikator Loading untuk Auto Redirect */}
              <div className="mt-6 flex justify-center">
                <div className="w-5 h-5 border-[3px] border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tombol Lewati (Cheat Button) */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        onClick={() => router.push("/level-6")}
        className={`${montserrat.className} mt-8 text-[10px] text-pink-400 border-b border-transparent hover:border-pink-400 transition-all z-10 uppercase tracking-widest absolute bottom-8 opacity-70 hover:opacity-100`}
      >
        Lewati Game Ini ➜
      </motion.button>
    </div>
  );
}