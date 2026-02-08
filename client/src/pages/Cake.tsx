import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useBirthday } from "@/lib/store";

export default function CakePage() {
  const { age } = useBirthday();
  const [candlesBlown, setCandlesBlown] = useState(false);

  const blowCandles = () => {
    if (candlesBlown) return;
    setCandlesBlown(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="min-h-screen pt-20 pb-32 px-4 flex flex-col items-center justify-center relative">
      <motion.h1 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-4xl font-display text-primary-foreground bg-primary px-6 py-2 rounded-full mb-12 shadow-lg"
      >
        Make a Wish!
      </motion.h1>

      {/* Cake Container */}
      <div 
        className="relative cursor-pointer group flex flex-col items-center"
        onClick={blowCandles}
      >
        {/* Candles on Top */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 flex justify-center gap-2 z-20">
          {[...Array(age)].map((_, i) => (
            <div key={i} className="relative w-6">
              <div className="w-2 h-16 bg-blue-400 border-2 border-white rounded-sm mx-auto shadow-lg"></div>
              {/* Flame Glow Background */}
              <motion.div
                animate={candlesBlown ? { scale: 0, opacity: 0 } : { scale: [0.8, 1.2, 0.9, 1], opacity: [0.4, 0.8, 0.5, 0.7] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="absolute left-1/2 -translate-x-1/2 -top-3 w-8 h-8 bg-orange-400 rounded-full blur-xl"
                style={{ boxShadow: '0 0 15px rgba(255, 165, 0, 0.8), 0 0 25px rgba(255, 100, 0, 0.6)' }}
              ></motion.div>
              
              {/* Flame */}
              <motion.div
                animate={candlesBlown ? { scale: 0, opacity: 0 } : { scale: [1, 1.1, 0.9, 1], rotate: [-2, 2, -2] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="w-4 h-6 bg-gradient-to-t from-red-600 via-yellow-500 to-yellow-300 rounded-full absolute left-1/2 -translate-x-1/2 -top-2 z-10"
                style={{ boxShadow: '0 0 12px rgba(255, 200, 0, 1), 0 0 24px rgba(255, 100, 0, 0.8), inset -2px -2px 4px rgba(0, 0, 0, 0.3)' }}
              ></motion.div>
            </div>
          ))}
        </div>

        {/* Cake Base */}
        <div className="w-64 h-32 bg-pink-300 rounded-b-2xl rounded-t-lg relative border-4 border-white shadow-2xl z-10">
          <div className="absolute -top-4 left-0 w-full h-8 bg-pink-200 rounded-full border-4 border-white"></div>
          {/* Frosting drips */}
          <div className="absolute top-0 w-full flex justify-between px-2">
            {[...Array(6)].map((_, i) => (
              <motion.div 
                key={i}
                animate={{ y: [0, 2, 0] }}
                transition={{ duration: 1.5, delay: i * 0.1, repeat: Infinity }}
                className="w-8 h-10 bg-pink-200 rounded-b-full -mt-2 border-b-4 border-r-4 border-l-4 border-white border-t-0"
              />
            ))}
          </div>
        </div>
        
        {/* Cake Middle Layer */}
        <div className="w-56 h-24 bg-purple-300 mx-auto -mt-4 rounded-t-lg relative border-4 border-white z-0 shadow-2xl">
          <div className="absolute -top-4 left-0 w-full h-8 bg-purple-200 rounded-full border-4 border-white"></div>
          {/* Frosting drips */}
          <div className="absolute top-0 w-full flex justify-between px-2">
            {[...Array(5)].map((_, i) => (
              <motion.div 
                key={i}
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.7, delay: i * 0.12, repeat: Infinity }}
                className="w-7 h-12 bg-purple-200 rounded-b-full -mt-2 border-b-4 border-r-4 border-l-4 border-white border-t-0"
              />
            ))}
          </div>
        </div>

        {/* Celebration Message */}
        <motion.p 
          animate={{ opacity: candlesBlown ? 1 : 0.6, scale: candlesBlown ? 1.1 : 1 }}
          className="mt-12 text-2xl font-heading font-bold text-gray-600"
        >
          {candlesBlown ? "🎉 Happy Birthday Ryka! 🎉" : "Tap the cake to blow the candles!"}
        </motion.p>
      </div>

      {/* Party Location - Bottom Right Corner */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="fixed bottom-20 right-4 px-3 py-2 bg-gradient-to-r from-pink-200 to-purple-200 rounded-lg border border-pink-300 shadow-md"
      >
        <p className="text-xs font-semibold text-pink-700 flex items-center gap-1">
          📍 Eros Mall - Burger King
        </p>
      </motion.div>
    </div>
  );
}
