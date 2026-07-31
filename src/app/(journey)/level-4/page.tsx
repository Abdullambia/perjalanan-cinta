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

// Data foto dan caption yang sudah diperindah (Sangat Romantis)
const photos = [
  {
    id: 1,
    src: "/foto-1.jpg", 
    caption: "Masih ingat momen ini? Dulu kita masih malu-malu dan canggung, tapi dari tatapan matamu, aku tahu bahwa bahagiaku ada di sana. 🤍", 
    rotation: -6, 
  },
  {
    id: 2,
    src: "/foto-2.jpg",
    caption: "Senyum yang selalu berhasil bikin aku jatuh cinta berkali-kali setiap harinya. Tolong terus tersenyum kayak gini buat aku ya? ✨", 
    rotation: 4, 
  },
  {
    id: 3,
    src: "/foto-3.jpg",
    caption: "Momen receh di mana kita ngetawain hal yang nggak jelas. Di detik ini aku sadar, bahagia itu sederhana kalau sama kamu. 🌸", 
    rotation: -3, 
  },
  {
    id: 4,
    src: "/foto-4.jpg",
    caption: "Dunia berasa cuma milik berdua. Nggak peduli seberat apa hariku, selama tanganku menggenggam tanganmu, aku merasa cukup. 🌍", 
    rotation: 5, 
  },
];

export default function Level4Gallery() {
  const router = useRouter(); 
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null); 
  const [viewedPhotos, setViewedPhotos] = useState<number[]>([]); 
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handlePhotoClick = (id: number) => {
    setSelectedPhoto(id); 
    if (!viewedPhotos.includes(id)) { 
      setViewedPhotos([...viewedPhotos, id]); 
    }
  };

  const allPhotosViewed = viewedPhotos.length === photos.length; 

  if (!isMounted) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#fff0f5] via-white to-[#ffe4e1] p-6 overflow-hidden selection:bg-pink-300 selection:text-white relative">
      
      <FallingRomance />

      {/* Header Elegan */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center max-w-md w-full relative z-10 mt-10"
      >
        <p className={`${montserrat.className} text-[10px] tracking-[0.4em] text-pink-500 uppercase mb-4 font-semibold`}>
          Level 04
        </p>
        <h2 className={`${caveat.className} text-4xl sm:text-5xl text-rose-600 mb-4 drop-shadow-sm`}>
          Memori Kita 📸
        </h2>
        <p className={`${montserrat.className} text-xs sm:text-sm text-gray-600 leading-relaxed font-medium`}>
          Buka setiap polaroid di bawah ini untuk melihat apa yang aku rasakan di momen itu.
        </p>
      </motion.div>

      {/* Grid Foto Polaroid */}
      <div className="grid grid-cols-2 gap-6 sm:gap-10 max-w-2xl relative z-10">
        {photos.map((photo) => (
          <motion.div
            key={photo.id} 
            initial={{ opacity: 0, scale: 0.8 }} 
            animate={{ opacity: 1, scale: 1, rotate: photo.rotation }} 
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }} 
            onClick={() => handlePhotoClick(photo.id)} 
            className="cursor-pointer bg-white p-3 pb-10 sm:p-4 sm:pb-12 shadow-lg hover:shadow-2xl transition-all duration-300 border border-pink-100 relative group"
          >
            {/* Selotip Kertas */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-4 bg-pink-100/80 rotate-2 z-30 shadow-sm pointer-events-none" />
            
            {/* Indikator Dilihat */}
            {viewedPhotos.includes(photo.id) && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -right-3 -bottom-3 w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white shadow-lg z-30 border-2 border-white"
              >
                <span className="drop-shadow-md text-sm">💖</span>
              </motion.div>
            )}

            <div 
              className="w-32 h-32 sm:w-48 sm:h-48 bg-pink-50 grayscale-[15%] group-hover:grayscale-0 transition-all duration-500"
              style={{
                backgroundImage: `url(${photo.src})`, 
                backgroundSize: "cover", 
                backgroundPosition: "center", 
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Tombol Lanjut (Hanya muncul jika keempat foto sudah diklik) */}
      <AnimatePresence>
        {allPhotosViewed && ( 
          <motion.button
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(244,114,182,0.4)" }} 
            whileTap={{ scale: 0.95 }} 
            onClick={() => router.push("/level-5")} 
            className={`${montserrat.className} mt-16 relative z-10 overflow-hidden rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-10 py-4 text-xs sm:text-sm font-bold text-white shadow-xl transition-all uppercase tracking-widest group`}
          >
            <div className="absolute inset-0 -translate-x-full bg-white/30 skew-x-[30deg] group-hover:animate-[shimmer_1.5s_infinite]"></div>
            <span className="relative z-10">Lanjut ke Level Berikutnya ➜</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Tombol Lewati */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 8 }} // Muncul agak lama supaya dia baca foto dulu
        onClick={() => router.push("/level-5")}
        className={`${montserrat.className} mt-12 text-[10px] text-pink-400 border-b border-transparent hover:border-pink-400 transition-all z-10 uppercase tracking-widest opacity-80 hover:opacity-100`}
      >
        Lewati Game Ini ➜
      </motion.button>

      {/* Modal Popup (Tampilan saat foto diklik) */}
      <AnimatePresence>
        {selectedPhoto !== null && ( 
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }} 
            animate={{ opacity: 1, backdropFilter: "blur(6px)" }} 
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }} 
            onClick={() => setSelectedPhoto(null)} 
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/60 p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.8, y: 30, rotate: -2, opacity: 0 }} 
              animate={{ scale: 1, y: 0, rotate: 0, opacity: 1 }} 
              exit={{ scale: 0.8, y: 30, opacity: 0, rotate: 2 }} 
              transition={{ type: "spring", bounce: 0.4 }}
              onClick={(e) => e.stopPropagation()} 
              className="bg-white p-4 pb-10 sm:p-6 sm:pb-14 shadow-[0_20px_50px_rgba(255,105,180,0.2)] max-w-sm w-full flex flex-col items-center border border-pink-100 relative"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-5 bg-pink-100/90 rotate-2 z-30 shadow-sm pointer-events-none" />
              
              <img
                src={photos.find((p) => p.id === selectedPhoto)?.src} 
                alt="Kenangan" 
                className="w-full aspect-square object-cover bg-pink-50 shadow-inner mb-6 rounded-sm"
              />
              {/* Bagian Caption yang muncul di bawah foto besar */}
              <p className={`${caveat.className} text-gray-800 text-3xl sm:text-4xl text-center leading-relaxed px-4 drop-shadow-sm`}>
                {photos.find((p) => p.id === selectedPhoto)?.caption} 
              </p>
              <p className={`${montserrat.className} text-[9px] text-pink-400 mt-8 tracking-[0.2em] uppercase font-semibold opacity-70`}>
                Ketuk di luar polaroid untuk menutup
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}