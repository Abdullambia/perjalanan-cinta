"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Tipe data untuk elemen yang melayang
type FloatingElement = {
  id: number;
  content: string;
  startX: number; // Posisi awal X (vw)
  sway: number; // Seberapa jauh ayunan anginnya
  delay: number;
  duration: number;
  size: number;
  rotation: number; // Rotasi akhir
};

const SHAPES = ["🌸", "❤️", "💖", "✨", "💮"];

export default function FloatingBackground() {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    // Membuat 35 elemen acak agar background terasa lebih penuh tapi tetap elegan
    const newElements = Array.from({ length: 35 }).map((_, i) => {
      const randomShape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      
      return {
        id: i,
        content: randomShape,
        startX: Math.random() * 100, // Posisi horizontal acak (0 - 100vw)
        sway: Math.random() * 8 + 2, // Jarak ayunan 2vw sampai 10vw
        delay: Math.random() * 10, // Waktu mulai acak agar jatuhnya bergantian
        duration: Math.random() * 12 + 12, // Kecepatan jatuh lambat (12 - 24 detik)
        size: Math.random() * 1.2 + 0.6, // Ukuran bervariasi (0.6x - 1.8x)
        rotation: Math.random() > 0.5 ? 360 : -360, // Arah putaran acak
      };
    });
    
    setElements(newElements);
  }, []);

  return (
    // Background gradient dibuat lebih premium, menyatu dari pink lembut ke peach
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-gradient-to-br from-[#fff0f5] via-[#ffe4e1] to-[#fff5ee]">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          className="absolute top-[-10%] select-none drop-shadow-sm"
          style={{ fontSize: "1.5rem", willChange: "transform, opacity" }} // willChange untuk optimasi render browser
          initial={{ 
            y: "-10vh", 
            x: `${el.startX}vw`, 
            scale: el.size, 
            rotate: 0,
            opacity: 0 // Mulai dengan transparan
          }}
          animate={{
            y: "110vh", 
            x: [
              `${el.startX}vw`,
              `${el.startX + el.sway}vw`,
              `${el.startX - el.sway}vw`,
              `${el.startX}vw`,
            ], 
            rotate: el.rotation,
            opacity: [0, 0.7, 0.7, 0] // Fade-in di atas, bertahan di tengah, fade-out di bawah
          }}
          transition={{
            y: { duration: el.duration, repeat: Infinity, ease: "linear", delay: el.delay },
            x: { duration: el.duration, repeat: Infinity, ease: "easeInOut", delay: el.delay },
            rotate: { duration: el.duration * 1.5, repeat: Infinity, ease: "linear", delay: el.delay },
            opacity: { duration: el.duration, repeat: Infinity, ease: "easeInOut", delay: el.delay }
          }}
        >
          {el.content}
        </motion.div>
      ))}
    </div>
  );
}