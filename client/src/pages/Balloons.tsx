import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface Balloon {
  id: number;
  x: number;
  y: number;
  color: string;
  speed: number;
}

export default function BalloonsPage() {
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [score, setScore] = useState(0);

  const colors = ["bg-red-400", "bg-blue-400", "bg-green-400", "bg-yellow-400", "bg-purple-400", "bg-pink-400"];

  useEffect(() => {
    const interval = setInterval(() => {
      if (balloons.length < 10) {
        const newBalloon: Balloon = {
          id: Date.now(),
          x: Math.random() * 80 + 10, // 10% to 90% width
          y: 110, // Start below screen
          color: colors[Math.floor(Math.random() * colors.length)],
          speed: Math.random() * 0.5 + 0.2, // Random speed
        };
        setBalloons((prev) => [...prev, newBalloon]);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [balloons.length]);

  // Game loop to move balloons up
  useEffect(() => {
    const loop = setInterval(() => {
      setBalloons((prev) => 
        prev
          .map((b) => ({ ...b, y: b.y - b.speed }))
          .filter((b) => b.y > -20) // Remove if off screen
      );
    }, 16); // ~60fps

    return () => clearInterval(loop);
  }, []);

  const popBalloon = (id: number, x: number, y: number, color: string) => {
    setBalloons((prev) => prev.filter((b) => b.id !== id));
    setScore(s => s + 1);
    
    // Confetti burst at balloon location
    const rect = document.body.getBoundingClientRect();
    const normalizedX = x / rect.width;
    const normalizedY = y / rect.height;
    
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { x: normalizedX, y: normalizedY },
      colors: [color === "bg-red-400" ? "#f87171" : "#60a5fa"], // Simplified color mapping
      zIndex: 100
    });
  };

  return (
    <div className="min-h-screen pt-20 pb-32 px-4 relative overflow-hidden touch-none select-none">
      <div className="absolute top-4 right-4 bg-white/80 backdrop-blur rounded-2xl px-6 py-2 shadow-lg z-50">
         <span className="font-heading font-bold text-2xl text-purple-600">Score: {score}</span>
      </div>

      <h1 className="text-4xl text-center font-display text-blue-500 rotate-2 mb-4">Pop the Balloons!</h1>

      <AnimatePresence>
        {balloons.map((balloon) => (
          <motion.div
            key={balloon.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            style={{ 
              position: "absolute", 
              left: `${balloon.x}%`, 
              top: `${balloon.y}%` 
            }}
            onClick={(e) => popBalloon(balloon.id, e.clientX, e.clientY, balloon.color)}
            className={`cursor-pointer w-24 h-32 ${balloon.color} rounded-[50%] opacity-90 shadow-inner border-r-4 border-b-4 border-black/10 flex items-center justify-center relative`}
          >
             {/* Highlight */}
             <div className="absolute top-6 right-6 w-4 h-8 bg-white/40 rounded-full rotate-[-45deg]"></div>
             {/* String */}
             <div className="absolute -bottom-12 w-0.5 h-12 bg-gray-400"></div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
