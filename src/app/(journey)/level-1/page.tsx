"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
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
      duration: Math.random() * 10 + 12, // Jatuh pelan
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

// Puzzle 2x2 grid
const gridPositions = ["0% 0%", "100% 0%", "0% 100%", "100% 100%"];
const CORRECT_ORDER = [0, 1, 2, 3];

export default function Level1Puzzle() {
  const router = useRouter();
  const [tiles, setTiles] = useState<number[]>([]);
  const [selectedTileIndex, setSelectedTileIndex] = useState<number | null>(null);
  const [isSolved, setIsSolved] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    let shuffled = [...CORRECT_ORDER].sort(() => Math.random() - 0.5);
    while (shuffled.every((val, i) => val === CORRECT_ORDER[i])) {
      shuffled = [...CORRECT_ORDER].sort(() => Math.random() - 0.5);
    }
    setTiles(shuffled);
  }, []);

  useEffect(() => {
    if (isSolved) {
      const timer = setTimeout(() => router.push("/level-2"), 4500);
      return () => clearTimeout(timer);
    }
  }, [isSolved, router]);

  const handleTileClick = (index: number) => {
    if (isSolved) return;

    if (selectedTileIndex === null) {
      setSelectedTileIndex(index);
    } else {
      if (selectedTileIndex === index) {
        setSelectedTileIndex(null);
        return;
      }
      const newTiles = [...tiles];
      const temp = newTiles[selectedTileIndex];
      newTiles[selectedTileIndex] = newTiles[index];
      newTiles[index] = temp;
      
      setTiles(newTiles);
      setSelectedTileIndex(null);
      checkWinCondition(newTiles);
    }
  };

  const checkWinCondition = (currentTiles: number[]) => {
    if (currentTiles.every((val, i) => val === CORRECT_ORDER[i])) {
      setIsSolved(true);
      triggerConfetti();
    }
  };

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;
    const frame = () => {
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0, y: 0.8 }, colors: ['#ffb6c1', '#ff69b4', '#ffffff'] });
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1, y: 0.8 }, colors: ['#ffb6c1', '#ff69b4', '#ffffff'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  };

  if (!isMounted) return null;

  return (
    // Background diubah jadi cerah (Pink pastel ke putih)
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#fff0f5] via-white to-[#ffe4e1] p-4 overflow-hidden selection:bg-pink-400 selection:text-white relative">
      
      <FallingRomance />

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-10 text-center max-w-md w-full relative z-10"
      >
        <p className={`${montserrat.className} text-[10px] tracking-[0.4em] text-pink-500 uppercase mb-4 font-semibold`}>
          Level 01
        </p>
        <h2 className={`${caveat.className} text-4xl sm:text-5xl text-rose-600 mb-4 drop-shadow-sm`}>
          Kepingan Kenangan
        </h2>
        <p className={`${montserrat.className} text-xs sm:text-sm text-gray-600 leading-relaxed px-4`}>
          Klik dua kepingan gambar secara bergantian untuk menukar posisinya dan satukan kembali momen kita.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="p-3 sm:p-4 pb-12 bg-white shadow-2xl rotate-[-2deg] max-w-[280px] sm:max-w-[320px] w-full rounded-sm relative z-10 border border-pink-100"
      >
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-pink-100/80 rotate-2 z-30 shadow-sm pointer-events-none" />

        <div className="grid grid-cols-2 gap-[2px] w-full aspect-[4/5] bg-pink-50 p-1 shadow-inner">
          <AnimatePresence>
            {tiles.map((tileValue, currentIndex) => (
              <motion.div
                key={tileValue} 
                layout 
                layoutId={`tile-${tileValue}`}
                onClick={() => handleTileClick(currentIndex)}
                whileHover={!isSolved ? { scale: 1.02, filter: "brightness(1.1)" } : {}}
                whileTap={!isSolved ? { scale: 0.95 } : {}}
                className={`w-full h-full relative cursor-pointer ${
                  selectedTileIndex === currentIndex 
                    ? "z-20 ring-2 ring-pink-400 shadow-[0_0_15px_rgba(244,114,182,0.6)] opacity-90" 
                    : "z-10 shadow-sm"
                } ${isSolved ? "cursor-default pointer-events-none" : ""}`}
                style={{
                  backgroundImage: "url('/foto-1.jpg')", 
                  backgroundSize: "200% 200%",
                  backgroundPosition: gridPositions[tileValue],
                  borderRadius: "2px"
                }}
              >
                {selectedTileIndex === currentIndex && (
                  <div className="absolute inset-0 bg-pink-300/30 rounded-sm pointer-events-none" />
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        <div className={`${caveat.className} text-center text-2xl text-rose-500 mt-6 font-medium`}>
          Satukan aku...
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 8 }} 
        onClick={() => router.push("/level-2")}
        className={`${montserrat.className} mt-12 text-[10px] text-pink-400 border-b border-transparent hover:border-pink-400 transition-all z-10 uppercase tracking-[0.2em] opacity-80 hover:opacity-100`}
      >
        Terlalu Sulit? Lewati ➜
      </motion.button>

      <AnimatePresence>
        {isSolved && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(5px)" }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/60 p-6"
          >
            <motion.div 
              initial={{ scale: 0.8, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
              className="bg-white p-8 sm:p-12 shadow-[0_20px_50px_rgba(255,105,180,0.2)] max-w-sm w-full text-center rounded-xl border border-pink-100 relative overflow-hidden"
            >
              <h3 className={`${caveat.className} text-4xl sm:text-5xl text-rose-500 mb-4 mt-2 drop-shadow-sm`}>
                Manis Banget! ❤️
              </h3>
              <p className={`${montserrat.className} text-xs sm:text-sm text-gray-600 mb-10 leading-relaxed font-medium`}>
                Kamu berhasil menyatukan kembali kenangan ini. Bersiap untuk kejutan selanjutnya...
              </p>
              
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(244,114,182,0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push("/level-2")}
                className="group relative overflow-hidden rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-8 py-4 text-xs font-bold text-white shadow-xl transition-all w-full uppercase tracking-widest"
              >
                <div className="absolute inset-0 -translate-x-full bg-white/30 skew-x-[30deg] group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Lanjut Sekarang 
                  <div className="w-3 h-3 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
                </span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}