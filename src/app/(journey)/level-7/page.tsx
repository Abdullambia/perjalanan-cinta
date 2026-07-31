"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Caveat, Montserrat } from "next/font/google";
import { useRouter } from "next/navigation";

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

type Star = { id: number; width: string; height: string; top: string; left: string; duration: number };

export default function Level7GrandFinale() {
  const router = useRouter();
  const [phase, setPhase] = useState(1);
  const [daysTogether, setDaysTogether] = useState(0);
  const [finalClickCount, setFinalClickCount] = useState(0);
  const [stars, setStars] = useState<Star[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  
  // Referensi untuk pemutar musik
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setIsMounted(true);

    // Menghitung hari jadian
    const startDate = new Date("2024-08-15"); // Sesuaikan dengan tanggal kalian
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setDaysTogether(diffDays);

    const generatedStars = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      width: Math.random() * 4 + 2 + "px",
      height: Math.random() * 4 + 2 + "px",
      top: Math.random() * 100 + "%",
      left: Math.random() * 100 + "%",
      duration: Math.random() * 4 + 3,
    }));
    setStars(generatedStars);
  }, []);

  const openGift = () => {
    // Putar lagu saat kado diklik
    if (audioRef.current) {
      audioRef.current.play().catch((err) => console.log("Audio play blocked by browser:", err));
    }

    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.5 },
      colors: ['#ffb6c1', '#ff69b4', '#ffffff', '#ffd700', '#ffc0cb']
    });
    setTimeout(() => setPhase(2), 1800); 
  };

  const triggerMassiveHearts = () => {
    setFinalClickCount((prev) => {
      const newCount = prev + 1;
      
      // Jika dia sudah klik 3 kali, beri kejutan Fase 5!
      if (newCount === 3) {
        setTimeout(() => setPhase(5), 2500); // Pindah ke fase penutup setelah 2.5 detik
      }
      return newCount;
    });
    
    const end = Date.now() + 2 * 1000;
    const colors = ['#ff0000', '#ff1493', '#ff69b4', '#ff8c00'];

    (function frame() {
      confetti({
        particleCount: 15, 
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.8 },
        colors: colors,
        shapes: ['circle'], 
      });
      confetti({
        particleCount: 15,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.8 },
        colors: colors,
        shapes: ['circle'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  if (!isMounted) return null;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center py-10 px-4 overflow-hidden bg-gradient-to-br from-[#fff0f5] via-white to-[#ffe4e1] font-sans selection:bg-pink-300 selection:text-white">
      
      {/* Audio Element Tersembunyi (Pastikan file lagu-kita.mp3 ada di folder public) */}
      <audio ref={audioRef} src="/lagu-kita.mp3" loop />

      <FallingRomance />

      {/* Partikel Cahaya (Glow Orbs) */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-60">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.5, 1] }}
            transition={{ duration: star.duration, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bg-pink-300 rounded-full shadow-[0_0_15px_rgba(244,114,182,0.8)]"
            style={{
              width: star.width,
              height: star.height,
              top: star.top,
              left: star.left,
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* ================= FASE 1: KOTAK KADO ================= */}
        {phase === 1 && (
          <motion.div
            key="gift"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="z-10 flex flex-col items-center text-center"
          >
            <motion.h2 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className={`${caveat.className} text-4xl md:text-5xl font-bold text-rose-500 mb-10 drop-shadow-sm`}
            >
              Ada satu hal terakhir untukmu...
            </motion.h2>
            <motion.div
              whileHover={{ scale: 1.15, rotate: [0, -5, 5, -5, 0] }}
              whileTap={{ scale: 0.85 }}
              onClick={openGift}
              className="text-[140px] cursor-pointer drop-shadow-[0_0_40px_rgba(244,114,182,0.6)] transition-transform"
            >
              🎁
            </motion.div>
            <motion.p 
              animate={{ y: [0, -5, 0] }} 
              transition={{ repeat: Infinity, duration: 2 }}
              className={`${montserrat.className} text-pink-500 mt-8 text-sm tracking-[0.2em] uppercase font-semibold`}
            >
              Ketuk untuk membuka
            </motion.p>
          </motion.div>
        )}

        {/* ================= FASE 2: SURAT ROMANTIS ================= */}
        {phase === 2 && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 50, rotateX: 20 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="z-10 flex flex-col items-center bg-white/90 backdrop-blur-md p-8 md:p-14 rounded-2xl shadow-[0_20px_50px_rgba(255,105,180,0.15)] max-w-xl w-full text-center relative overflow-hidden border border-pink-100"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-300 via-rose-400 to-pink-300"></div>
            
            <h3 className={`${caveat.className} text-3xl font-bold text-rose-500 mb-6 tracking-wide`}>Untuk Kesayanganku,</h3>
            
            <div className={`${montserrat.className} text-gray-700 leading-relaxed font-medium space-y-5 mb-10 text-sm md:text-base text-justify`}>
              <p>Mungkin aku jarang merangkai kata-kata manis, tapi aku ingin kamu tahu bahwa sejak ada kamu, duniaku jadi jauh lebih baik.</p>
              <p>Terima kasih ya sudah jadi tempat pulang yang paling nyaman. Terima kasih sudah selalu sabar, memahami kekuranganku, dan selalu menggenggam tanganku di saat suka maupun duka.</p>
              <p>Aku mungkin bukan orang yang sempurna, tapi satu hal yang pasti: perasaanku ke kamu itu selalu utuh dan akan selalu bertumbuh seiring berjalannya waktu.</p>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(244, 114, 182, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPhase(3)}
              className={`${montserrat.className} rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-10 py-4 text-xs text-white font-bold tracking-widest uppercase transition-all`}
            >
              Lanjut Membaca 🤍
            </motion.button>
          </motion.div>
        )}

        {/* ================= FASE 3: WAKTU BERSAMA ================= */}
        {phase === 3 && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 1 }}
            className="z-10 flex flex-col items-center text-center"
          >
            <motion.h3 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className={`${montserrat.className} text-sm md:text-base font-semibold text-pink-500 mb-6 tracking-[0.3em] uppercase`}
            >
              Kita sudah melangkah sejauh
            </motion.h3>
            
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, type: "spring", bounce: 0.5 }}
              className="text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-pink-400 to-rose-500 drop-shadow-[0_10px_20px_rgba(244,114,182,0.4)] mb-4"
            >
              {daysTogether}
            </motion.div>
            
            <motion.h3 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
              className={`${caveat.className} text-3xl md:text-4xl text-rose-500 mb-14 drop-shadow-sm`}
            >
              Hari Penuh Makna ✨
            </motion.h3>
            
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(244,114,182,0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPhase(4)}
              className={`${montserrat.className} rounded-full bg-white/80 backdrop-blur-md border border-pink-200 px-10 py-4 text-pink-500 font-bold tracking-widest text-xs uppercase shadow-xl hover:bg-white transition-all`}
            >
              Satu Hal Terakhir... ➜
            </motion.button>
          </motion.div>
        )}

        {/* ================= FASE 4: PESAN PUNCAK ================= */}
        {phase === 4 && (
          <motion.div
            key="finale"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.5, filter: "blur(10px)" }}
            transition={{ duration: 1.5 }}
            className="z-10 flex flex-col items-center justify-center text-center w-full h-full max-w-3xl"
          >
            <div className="space-y-8 mb-16">
              <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }} className={`${caveat.className} text-3xl md:text-4xl text-gray-700 drop-shadow-sm`}>
                Terima kasih sudah jadi bagian terindah dalam hidupku. 🥺
              </motion.p>
              <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.0, duration: 0.8 }} className={`${caveat.className} text-3xl md:text-4xl text-pink-500 drop-shadow-sm`}>
                Apa pun rintangan yang ada di depan nanti...
              </motion.p>
              <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 5.5, duration: 0.8 }} className={`${caveat.className} text-3xl md:text-4xl text-rose-500 drop-shadow-sm`}>
                Kita hadapi sama-sama ya.
              </motion.p>
              <motion.p initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 8.0, duration: 1 }} className={`${caveat.className} text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-400 to-rose-500 drop-shadow-[0_5px_15px_rgba(244,114,182,0.5)] mt-8 py-2`}>
                I Love You. ❤️
              </motion.p>
            </div>

            <motion.button
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 10, type: "spring", bounce: 0.6 }} 
              onClick={triggerMassiveHearts}
              className={`${montserrat.className} mt-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-12 py-5 text-sm md:text-base font-bold text-white shadow-[0_0_30px_rgba(244,114,182,0.6)] hover:shadow-[0_0_50px_rgba(244,114,182,0.8)] hover:scale-105 active:scale-95 transition-all duration-300 uppercase tracking-widest`}
            >
              {finalClickCount === 0 ? "Klik Aku ❤️" : finalClickCount === 1 ? "Lagi! ❤️" : "Sekali Lagi! ❤️"}
            </motion.button>
          </motion.div>
        )}

        {/* ================= FASE 5: UCAPAN TERIMA KASIH (KEJUTAN PENUTUP) ================= */}
        {phase === 5 && (
          <motion.div
            key="thankyou"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, type: "spring", bounce: 0.4 }}
            className="z-10 flex flex-col items-center justify-center text-center bg-white/80 backdrop-blur-md p-8 md:p-14 rounded-3xl shadow-[0_20px_50px_rgba(255,105,180,0.2)] max-w-lg w-full border border-pink-100"
          >
            <motion.div 
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="text-7xl mb-6"
            >
              💌
            </motion.div>
            
            <h2 className={`${caveat.className} text-4xl md:text-5xl font-bold text-rose-500 mb-6 drop-shadow-sm`}>
              Terima Kasih Banyak!
            </h2>
            
            <p className={`${montserrat.className} text-gray-700 font-medium text-sm md:text-base leading-relaxed mb-10`}>
              Udah mau meluangkan waktunya buat ngikutin dari Level 1 sampai ke sini. Semoga kamu suka ya sama kejutan kecil-kecilan ini. 
              <br/><br/>
              Sekarang, tutup HP kamu, dan...
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push("/")}
                className={`${montserrat.className} flex-1 rounded-full bg-white px-6 py-4 text-xs font-bold text-pink-500 border-2 border-pink-300 shadow-md hover:bg-pink-50 transition-all uppercase tracking-widest`}
              >
                Kembali ke Awal
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(244, 114, 182, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => alert("Aku tunggu pelukannya! ❤️")}
                className={`${montserrat.className} flex-1 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 px-6 py-4 text-xs font-bold text-white shadow-xl transition-all uppercase tracking-widest`}
              >
                Peluk Aku Sekarang 🤗
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}