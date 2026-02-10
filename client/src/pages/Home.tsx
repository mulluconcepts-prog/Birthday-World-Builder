import { useBirthday } from "@/lib/store";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useEffect } from "react";
import { Link } from "wouter";
import { Cake, PartyPopper, Heart, Image, Music, Clock } from "lucide-react";

export default function Home() {
  const { name, age } = useBirthday();

  useEffect(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const menuItems = [
    { href: "/cake", label: "Blow Candles", icon: Cake, color: "bg-pink-200 text-pink-700" },
    { href: "/balloons", label: "Pop Balloons", icon: PartyPopper, color: "bg-blue-200 text-blue-700" },
    { href: "/counter", label: "Countdown", icon: Clock, color: "bg-orange-200 text-orange-700" },
    { href: "/wishes", label: "See Wishes", icon: Heart, color: "bg-red-200 text-red-700" },
    { href: "/photos", label: "Photo Gallery", icon: Image, color: "bg-green-200 text-green-700" },
    { href: "/music", label: "Party Video", icon: Music, color: "bg-yellow-200 text-yellow-700" },
  ];

  return (
    <div className="min-h-screen pt-12 pb-32 px-4 flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="mb-8 relative"
      >
         <div className="absolute -top-10 -right-10 animate-float text-6xl">🎈</div>
         <div className="absolute -bottom-5 -left-10 animate-float-delayed text-6xl">✨</div>
        
        <h1 className="text-6xl sm:text-8xl font-display text-primary drop-shadow-sm text-stroke filter">
          Happy
          <br />
          <span className="text-accent-foreground text-7xl sm:text-9xl">{age}th</span>
          <br />
          Birthday!
        </h1>
        <h2 className="text-4xl sm:text-5xl font-heading text-secondary-foreground mt-4">
          {name}
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full max-w-2xl">
        {menuItems.map((item, index) => (
          <Link key={item.href} href={item.href}>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`p-6 rounded-3xl ${item.color} shadow-lg cursor-pointer flex flex-col items-center justify-center gap-3 border-4 border-white aspect-square`}
            >
              <item.icon className="w-10 h-10" strokeWidth={2.5} />
              <span className="font-heading font-bold text-lg leading-tight">{item.label}</span>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Party Location removed - now in Navigation */}
    </div>
  );
}
