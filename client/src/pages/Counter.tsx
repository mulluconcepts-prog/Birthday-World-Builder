import { useBirthday } from "@/lib/store";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { GitlabIcon, Sparkles } from "lucide-react";

export default function CounterPage() {
  const { age } = useBirthday();
  const [daysLeft, setDaysLeft] = useState(0);
  const [hoursLeft, setHoursLeft] = useState(0);
  const [minutesLeft, setMinutesLeft] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    // Set birthday to February 13th, 2026
    const nextBirthday = new Date(2026, 1, 13, 0, 0, 0); // Month is 0-indexed, so 1 = February

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = nextBirthday.getTime() - now;

      if (distance <= 0) {
        setDaysLeft(0);
        setHoursLeft(0);
        setMinutesLeft(0);
        setSecondsLeft(0);
        clearInterval(timer);
      } else {
        setDaysLeft(Math.floor(distance / (1000 * 60 * 60 * 24)));
        setHoursLeft(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
        setMinutesLeft(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)));
        setSecondsLeft(Math.floor((distance % (1000 * 60)) / 1000));
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const CountdownBox = ({ value, label }: { value: number; label: string }) => (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring" }}
      className="flex flex-col items-center"
    >
      <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 shadow-xl flex items-center justify-center border-4 border-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 animate-spin" style={{
            background: 'conic-gradient(from 0deg, rgba(255,255,255,0.3), rgba(255,255,255,0))'
          }}></div>
        </div>
        <motion.span
          key={value}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl sm:text-6xl font-bold text-white relative z-10"
        >
          {String(value).padStart(2, '0')}
        </motion.span>
      </div>
      <p className="mt-3 font-bold text-sm sm:text-base text-purple-600 uppercase tracking-wider">{label}</p>
    </motion.div>
  );

  return (
    <div className="min-h-screen pt-20 pb-32 px-4 flex flex-col items-center justify-center text-center">
      {/* Header */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2">
          Turning {age}!
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 font-semibold flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-500" />
          Countdown to the Big Day
          <Sparkles className="w-5 h-5 text-yellow-500" />
        </p>
      </motion.div>

      {/* Countdown Grid */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-12"
      >
        <CountdownBox value={daysLeft} label="Days" />
        <CountdownBox value={hoursLeft} label="Hours" />
        <CountdownBox value={minutesLeft} label="Minutes" />
        <CountdownBox value={secondsLeft} label="Seconds" />
      </motion.div>

      {/* Decorative Elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="mb-8"
      >
        <GitlabIcon className="w-16 h-16 text-purple-400" strokeWidth={1} />
      </motion.div>

      {/* Celebration Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-purple-200 to-pink-200 rounded-3xl p-8 max-w-md shadow-lg border-4 border-white"
      >
        <p className="text-lg sm:text-xl font-bold text-gray-800 mb-2">
          Get Ready for an Amazing Adventure!
        </p>
        <p className="text-gray-700 text-sm sm:text-base">
          Just a few moments until you turn {age}! This is going to be the best birthday ever! 🎉
        </p>
      </motion.div>

      {/* Floating Emojis */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{ y: "-100vh", opacity: [0, 1, 1, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
            className="absolute text-4xl"
            style={{ left: `${(i + 1) * 20}%` }}
          >
            {["🎂", "🎈", "🎁", "✨", "🎉"][i]}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
