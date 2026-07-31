"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Caveat, Montserrat } from "next/font/google";

const caveat = Caveat({ subsets: ["latin"], weight: ["400", "700"] });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

// Komponen Animasi Bunga & Love Jatuh
const FallingRomance = () => {
  const [elements, setElements] = useState<{ id: number; left: number; delay: number; duration: number; size: number; icon: string }[]>([]);

  useEffect(() => {
    const icons = ["🌸", "💖", "✨", "💕", "💮"];
    const newElements = Array.from({ length: 25 }).map((_, i) => ({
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
          animate={{ y: "110vh", opacity: [0, 0.6, 0.6, 0], rotate: 360 }}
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

export default function Level2Letter() {
  const router = useRouter();
  const [isOpened, setIsOpened] = useState(false);
  const [showText, setShowText] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  
  const pesan = `Hai Semestaku... ❤️\n\nTerima kasih ya sudah bertahan sampai di titik ini.\nHari-hariku terasa jauh lebih berwarna sejak ada kamu.\n\nSetiap tawa receh kita, setiap cerita panjang di malam hari, dan setiap momen diam bersamamu adalah hal yang paling aku syukuri.\n\nAku sayang kamu. Sangat sayang.`;

  const [displayedText, setDisplayedText] = useState("");
  const [isTypingDone, setIsTypingDone] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (showText) {
      let i = 0;
      const typingInterval = setInterval(() => {
        if (i < pesan.length) {
          setDisplayedText(pesan.slice(0, i + 1));
          i++;
        } else {
          clearInterval(typingInterval);
          setIsTypingDone(true);
        }
      }, 50); 
      return () => clearInterval(typingInterval);
    }
  }, [showText, pesan]);

  const handleOpenLetter = () => {
    setIsOpened(true);
    setTimeout(() => setShowText(true), 1200);
  };

  if (!isMounted) return null;

  return (
    // Background cerah pink-putih
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#fff0f5] via-white to-[#ffe4e1] p-4 overflow-hidden selection:bg-pink-300 selection:text-white relative">
      
      <FallingRomance />

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-20 text-center max-w-md w-full relative z-10"
      >
        <p className={`${montserrat.className} text-[10px] tracking-[0.4em] text-pink-500 uppercase mb-4 font-semibold`}>
          Level 02
        </p>
        <h2 className={`${caveat.className} text-4xl sm:text-5xl text-rose-600 drop-shadow-sm`}>
          Pesan Untukmu 💌
        </h2>
      </motion.div>

      <div className="relative flex w-[320px] h-[200px] flex-col items-center justify-end mt-10">
        
        {/* Kertas Surat */}
        <motion.div
          initial={{ y: 0, opacity: 0, scale: 0.9 }}
          animate={
            isOpened 
              ? { y: -190, opacity: 1, scale: 1, zIndex: 40 } 
              : { y: 0, opacity: 0, scale: 0.9, zIndex: 10 }
          }
          transition={{ duration: 1, delay: isOpened ? 0.4 : 0, ease: [0.25, 0.25, 0, 1] }}
          className="absolute bottom-4 flex min-h-[380px] w-[280px] flex-col rounded-sm bg-white p-6 shadow-2xl border border-pink-100"
          style={{ 
            backgroundImage: "linear-gradient(#ffe4e1 1px, transparent 1px)", 
            backgroundSize: "100% 2rem", 
            lineHeight: "2rem" 
          }}
        >
          <div className={`${caveat.className} text-gray-700 text-xl sm:text-2xl whitespace-pre-line mt-4 leading-relaxed`}>
            {displayedText}
            {showText && !isTypingDone && (
              <span className="inline-block w-2 h-5 bg-pink-400 animate-pulse ml-1 align-middle"></span>
            )}
          </div>

          <AnimatePresence>
            {isTypingDone && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(244,114,182,0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push("/level-3")}
                className={`${montserrat.className} mt-auto self-center rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-8 py-3 text-xs font-bold text-white shadow-xl uppercase tracking-widest transition-all`}
              >
                Lanjut ➜
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ================= STRUKTUR AMPLOP PINK ================= */}
        
        {/* Dalam Amplop */}
        <div className="absolute inset-0 bg-pink-800 rounded-md shadow-inner z-0" />

        {/* Sayap Kiri Amplop */}
        <div className="absolute bottom-0 left-0 w-0 h-0 border-y-[100px] border-y-transparent border-l-[160px] border-l-pink-500 z-20" />
        
        {/* Sayap Kanan Amplop */}
        <div className="absolute bottom-0 right-0 w-0 h-0 border-y-[100px] border-y-transparent border-r-[160px] border-r-pink-500 z-20" />

        {/* Sayap Bawah Amplop */}
        <div className="absolute bottom-0 left-0 w-0 h-0 border-x-[160px] border-x-transparent border-b-[120px] border-b-pink-600 z-20 drop-shadow-md" />

        {/* Sayap Atas Amplop (Tutup) */}
        <motion.div
          style={{ transformOrigin: "top" }}
          initial={{ rotateX: 0 }}
          animate={isOpened ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 30 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="absolute top-0 left-0 w-0 h-0 border-x-[160px] border-x-transparent border-t-[120px] border-t-pink-400 drop-shadow-xl"
        />

        {/* Stiker Segel Hati */}
        <AnimatePresence>
          {!isOpened && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute top-[120px] left-1/2 -translate-x-1/2 -translate-y-1/2 z-40"
            >
              <motion.button
                whileHover={{ scale: 1.1, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleOpenLetter}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-600 shadow-[0_5px_15px_rgba(244,114,182,0.6)] text-white text-xl border-[3px] border-pink-200 cursor-pointer"
              >
                <span className="drop-shadow-md">❤️</span>
              </motion.button>
              <div className="absolute inset-0 rounded-full border-2 border-pink-400 animate-ping opacity-60 pointer-events-none" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}