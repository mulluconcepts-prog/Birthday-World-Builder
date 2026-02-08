import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Music as MusicIcon, Volume2 } from "lucide-react";
import { useBirthday } from "@/lib/store";

export default function MusicPage() {
  const { isMusicPlaying, setIsMusicPlaying } = useBirthday();
  const [volume, setVolume] = useState(80);

  return (
    <div className="min-h-screen pt-20 pb-32 px-4 flex flex-col items-center justify-center">
      <motion.div 
        animate={{ rotate: isMusicPlaying ? 360 : 0 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="w-64 h-64 bg-yellow-200 rounded-full border-8 border-white shadow-2xl flex items-center justify-center relative mb-12"
      >
        <div className="w-48 h-48 bg-yellow-400 rounded-full flex items-center justify-center relative overflow-hidden">
           {/* Vinyl grooves effect */}
           <div className="absolute inset-0 border-4 border-yellow-500/20 rounded-full scale-90"></div>
           <div className="absolute inset-0 border-4 border-yellow-500/20 rounded-full scale-75"></div>
           <div className="absolute inset-0 border-4 border-yellow-500/20 rounded-full scale-50"></div>
           
           <MusicIcon className="w-20 h-20 text-yellow-800 opacity-50" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full z-10"></div>
      </motion.div>

      <h1 className="text-4xl font-display text-yellow-600 mb-2">Party Tunes</h1>
      <p className="text-gray-500 font-heading mb-8">Happy Birthday Song</p>

      <div className="flex items-center gap-6">
        <button 
          onClick={() => setIsMusicPlaying(!isMusicPlaying)}
          className="w-20 h-20 bg-primary text-white rounded-full shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
        >
          {isMusicPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
        </button>
      </div>

      {/* Visualizer Mock */}
      <div className="flex gap-1 h-12 items-end mt-12">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ height: isMusicPlaying ? [10, 40, 20, 50, 10] : 10 }}
            transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
            className="w-3 bg-yellow-400 rounded-full"
          />
        ))}
      </div>
      
      {/* Hidden Audio Element - for prototype we just pretend */}
      {isMusicPlaying && (
         <div className="mt-4 px-4 py-2 bg-yellow-100 rounded-full text-xs text-yellow-700 font-bold">
            🎵 Playing: Happy Birthday to Ryka!
         </div>
      )}
    </div>
  );
}
