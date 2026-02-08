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
    <div className="min-h-screen pt-20 pb-32 px-4 flex flex-col items-center text-center">
      <motion.h1 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-4xl font-display text-primary-foreground bg-primary px-6 py-2 rounded-full mb-10 shadow-lg rotate-[-2deg]"
      >
        Make a Wish!
      </motion.h1>

      <div 
        className="relative cursor-pointer group" 
        onClick={blowCandles}
      >
        <div className="relative mt-20">
          {/* Cake Base */}
          <div className="w-64 h-32 bg-pink-300 rounded-b-2xl rounded-t-lg relative border-4 border-white shadow-xl z-10">
            <div className="absolute -top-4 left-0 w-full h-8 bg-pink-200 rounded-full border-4 border-white"></div>
            {/* Frosting drips */}
            <div className="absolute top-0 w-full flex justify-between px-2">
               {[...Array(6)].map((_, i) => (
                 <div key={i} className="w-8 h-10 bg-pink-200 rounded-b-full -mt-2 border-b-4 border-r-4 border-l-4 border-white border-t-0"></div>
               ))}
            </div>
          </div>
          
          {/* Cake Middle Layer */}
          <div className="w-56 h-24 bg-purple-300 mx-auto -mt-4 rounded-t-lg relative border-4 border-white z-0">
             <div className="absolute -top-4 left-0 w-full h-8 bg-purple-200 rounded-full border-4 border-white"></div>
          </div>

           {/* Candles */}
           <div className="absolute -top-32 w-full flex justify-center gap-2 z-20">
             {[...Array(age)].map((_, i) => (
               <div key={i} className="relative">
                 <div className="w-3 h-16 bg-blue-400 border-2 border-white rounded-md mx-auto relative top-8"></div>
                 {/* Flame */}
                 <motion.div
                   animate={candlesBlown ? { scale: 0, opacity: 0 } : { scale: [1, 1.1, 0.9, 1], rotate: [-2, 2, -2] }}
                   transition={{ duration: 0.5, repeat: Infinity }}
                   className="w-4 h-6 bg-yellow-400 rounded-full blur-[2px] absolute left-1/2 -translate-x-1/2 top-2 border-2 border-orange-400"
                 ></motion.div>
               </div>
             ))}
           </div>
        </div>

        <motion.p 
          animate={{ opacity: candlesBlown ? 1 : 0.5, scale: candlesBlown ? 1.2 : 1 }}
          className="mt-12 text-2xl font-heading font-bold text-gray-600"
        >
          {candlesBlown ? "Yay! Happy Birthday Ryka! 🎉" : "Tap the cake to blow the candles!"}
        </motion.p>
      </div>
    </div>
  );
}
