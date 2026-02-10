import { Link, useLocation } from "wouter";
import { Cake, Music, Image, Heart, PartyPopper, Home, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: Home, label: "Home", color: "text-purple-500" },
    { href: "/cake", icon: Cake, label: "Cake", color: "text-pink-500" },
    { href: "/balloons", icon: PartyPopper, label: "Play", color: "text-blue-500" },
    { href: "/counter", icon: Clock, label: "Counter", color: "text-orange-500" },
    { href: "/wishes", icon: Heart, label: "Wishes", color: "text-red-500" },
    { href: "/photos", icon: Image, label: "Photos", color: "text-green-500" },
    { href: "/music", icon: Music, label: "Music", color: "text-yellow-500" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 p-4 z-50 pointer-events-none flex flex-col items-center justify-center gap-2">
      {/* Party Location - Compact Tab */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="px-2 py-1 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full border border-pink-400 shadow-md pointer-events-auto"
      >
        <p className="text-[10px] font-bold text-pink-800 flex items-center gap-1">
          <span>📍 Burger King • Eros Mall</span>
          <span>•</span>
          <span>📅 Fri 13th</span>
          <span>•</span>
          <span>🕐 6:30PM</span>
        </p>
      </motion.div>

      {/* Navigation Tabs */}
      <div className="glass-card p-3 flex gap-2 sm:gap-3 pointer-events-auto shadow-2xl scale-100 transition-all max-w-full overflow-x-auto">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <button
                className={cn(
                  "p-3 sm:p-4 rounded-xl sm:rounded-2xl transition-all duration-300 flex flex-col items-center justify-center gap-1 w-16 sm:w-20",
                  isActive
                    ? "bg-white shadow-md -translate-y-2 sm:-translate-y-3 scale-110 sm:scale-125"
                    : "hover:bg-white/50 hover:-translate-y-1"
                )}
              >
                <item.icon
                  className={cn(
                    "w-6 h-6 sm:w-8 sm:h-8 transition-colors",
                    isActive ? item.color : "text-gray-400"
                  )}
                  strokeWidth={2.5}
                />
                <span className={cn(
                  "text-[9px] sm:text-xs font-bold font-heading truncate w-full text-center",
                  isActive ? "text-gray-700" : "text-gray-400"
                )}>
                  {item.label}
                </span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
