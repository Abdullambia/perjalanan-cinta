"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Caveat, Montserrat } from "next/font/google";

// Mengatur font agar selaras dengan tema elegan
const caveat = Caveat({ subsets: ["latin"], weight: ["400", "700"] });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

// Tipe data untuk setiap hati yang jatuh
type Heart = {
  id: number;
  left: number; // Posisi horizontal (%)
  duration: number; // Kecepatan jatuh (detik)
  size: number; // Ukuran hati (px)
};

export default function Level6MiniGame() {
  const router = useRouter();
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [isWin, setIsWin] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  
  // Target skor
  const TARGET_SCORE = 10;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    // Jika sudah menang, hentikan memunculkan hati baru
    if (isWin) return;

    // Memunculkan hati baru setiap 0.8 detik
    const interval = setInterval(() => {
      setHearts((prevHearts) => [
        ...prevHearts,
        {
          id: Date.now() + Math.random(), 
          left: Math.random() * 80 + 10, // Posisi acak antara 10% - 90% layar
          duration: Math.random() * 4 + 4, // Jatuh dalam 4 - 8 detik agar pas
          size: Math.random() * 30 + 50, // Ukuran 50px - 80px
        },
      ]);
    }, 800);

    return () => clearInterval(interval);
  }, [isWin, isMounted]);

  // Fitur Auto-Redirect setelah berhasil
  useEffect(() => {
    if (isWin) {
      const timer = setTimeout(() => {
        router.push("/level-7");
      }, 5000); // Otomatis pindah ke level 7 setelah 5 detik agar bisa baca pesan dulu
      return () => clearTimeout(timer);
    }
  }, [isWin, router]);

  // Fungsi saat hati diklik (ditangkap)
  const handleCatchHeart = (id: number) => {
    if (isWin) return;

    // Hapus hati yang diklik dari layar
    setHearts((prevHearts) => prevHearts.filter((heart) => heart.id !== id));
    
    // Tambah skor
    setScore((prevScore) => {
      const newScore = prevScore + 1;
      if (newScore >= TARGET_SCORE) {
        setIsWin(true);
        setHearts([]); // Bersihkan sisa hati di layar jika menang
      }
      return newScore;
    });
  };

  if (!isMounted) return null;

  return (
    <div className="relative flex min-h-screen flex-col items-center py-12 px-4 overflow-hidden bg-gradient-to-br from-[#fff0f5] via-white to-[#ffe4e1] selection:bg-pink-300 selection:text-white">

      {/* Header & Papan Skor bergaya Kertas Polaroid/Surat */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="z-20 flex flex-col items-center bg-white p-6 sm:p-8 shadow-xl border border-pink-100 max-w-sm w-full relative mt-4 rotate-[1deg] rounded-sm"
      >
        {/* Selotip Kertas */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-4 bg-pink-100/80 -rotate-2 z-30 shadow-sm pointer-events-none" />

        <p className={`${montserrat.className} text-[10px] tracking-[0.4em] text-pink-500 uppercase mb-2 font-semibold`}>
          Level 06
        </p>
        <h2 className={`${caveat.className} mb-2 text-4xl sm:text-5xl font-black text-rose-600 drop-shadow-sm`}>
          Tangkap Hatiku
        </h2>
        <p className={`${montserrat.className} text-gray-600 mb-6 text-center text-xs sm:text-sm font-medium leading-relaxed`}>
          Klik cinta yang jatuh untuk menangkapnya!
        </p>
        
        {/* Progress Bar Estetik */}
        <div className="w-full bg-pink-50 rounded-full h-8 relative overflow-hidden shadow-inner border border-pink-200">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-pink-400 to-rose-500"
            initial={{ width: "0%" }}
            animate={{ width: `${(score / TARGET_SCORE) * 100}%` }}
            transition={{ duration: 0.5, type: "spring", bounce: 0.4 }} 
          />
          {/* Teks Skor di Tengah Bar */}
          <div className={`${montserrat.className} absolute inset-0 flex items-center justify-center text-xs font-bold text-white drop-shadow-md tracking-widest`}>
            {score} / {TARGET_SCORE}
          </div>
        </div>
      </motion.div>

      {/* Area Bermain (Hati yang jatuh) */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        <AnimatePresence>
          {!isWin && hearts.map((heart) => (
            <motion.div
              key={heart.id}
              initial={{ y: "-10vh", x: `${heart.left}vw`, scale: 0 }}
              animate={{ y: "110vh", scale: 1 }}
              exit={{ scale: 0, opacity: 0 }} 
              transition={{ duration: heart.duration, ease: "linear" }}
              onMouseDown={() => handleCatchHeart(heart.id)}
              onTouchStart={(e) => {
                e.preventDefault(); // Mencegah layar HP ikut tergulir saat menyentuh layar
                handleCatchHeart(heart.id);
              }}
              className="absolute pointer-events-auto cursor-pointer flex items-center justify-center hover:scale-110 active:scale-90 transition-transform"
              style={{
                fontSize: `${heart.size}px`,
                // Efek cahaya pendar (glow) disesuaikan dengan tema rose pink
                filter: "drop-shadow(0px 0px 15px rgba(244, 114, 182, 0.6))"
              }}
            >
              ❤️
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Pesan Kemenangan yang Elegan */}
      <AnimatePresence>
        {isWin && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(5px)" }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/50 p-6"
          >
            <motion.div
              initial={{ scale: 0.8, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.5 }} 
              className="bg-white p-8 sm:p-12 shadow-[0_20px_50px_rgba(255,105,180,0.2)] max-w-sm w-full text-center border border-pink-100 rounded-2xl relative"
            >
              <motion.div 
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-6xl mb-4 drop-shadow-md"
              >
                ✨
              </motion.div>
              
              <h3 className={`${caveat.className} text-4xl sm:text-5xl text-rose-500 mb-2 drop-shadow-sm`}>
                Hebat Banget! ❤️
              </h3>
              <p className={`${montserrat.className} text-xs sm:text-sm text-gray-600 mb-10 leading-relaxed font-medium`}>
                Kamu berhasil menangkap semua cintaku. Siap untuk tahap terakhir yang paling spesial?
              </p>
              
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(244,114,182,0.4)" }} 
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push("/level-7")}
                className={`${montserrat.className} group relative overflow-hidden rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-8 py-4 text-xs font-bold text-white shadow-xl transition-all w-full uppercase tracking-widest`}
              >
                <div className="absolute inset-0 -translate-x-full bg-white/30 skew-x-[30deg] group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span className="relative z-10">Lanjut ke Final ➜</span>
              </motion.button>
              
              {/* Indikator Loading */}
              <div className="mt-6 flex justify-center">
                <div className="w-5 h-5 border-[3px] border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tombol Lewati (Cheat Button) */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 8 }}
        onClick={() => router.push("/level-7")}
        className={`${montserrat.className} mt-auto mb-8 text-[10px] text-pink-400 border-b border-transparent hover:border-pink-400 transition-all z-20 uppercase tracking-widest opacity-70 hover:opacity-100`}
      >
        Terlalu Sulit? Lewati Game Ini ➜
      </motion.button>

    </div>
  );
}