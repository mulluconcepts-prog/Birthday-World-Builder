import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Plus, Quote, Mic, Play, Pause } from "lucide-react";
import { useBirthday } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

interface Wish {
  id: number;
  from: string;
  message: string;
  color: string;
  audioUrl?: string;
}

export default function WishesPage() {
  const { name } = useBirthday();
  const [wishes, setWishes] = useState<Wish[]>([
    { id: 1, from: "Mom & Dad", message: `Happy 9th Birthday ${name}! We love you to the moon and back! 🌙❤️`, color: "bg-pink-100" },
    { id: 2, from: "Grandma", message: "Have the most magical day ever, my sweet princess! 👑", color: "bg-purple-100", audioUrl: "#" },
    { id: 3, from: "Bestie", message: "Can't wait for the party!! 🎂🎈", color: "bg-blue-100" },
  ]);

  const [newFrom, setNewFrom] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [playingAudioId, setPlayingAudioId] = useState<number | null>(null);

  const addWish = () => {
    if (!newFrom || !newMessage) return;
    const colors = ["bg-pink-100", "bg-purple-100", "bg-blue-100", "bg-yellow-100", "bg-green-100"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    setWishes(prev => [...prev, {
      id: Date.now(),
      from: newFrom,
      message: newMessage,
      color: randomColor
    }]);
    setNewFrom("");
    setNewMessage("");
    setIsOpen(false);
  };

  const togglePlayback = (id: number) => {
    if (playingAudioId === id) {
      setPlayingAudioId(null);
    } else {
      setPlayingAudioId(id);
      // Simulate playback finishing
      setTimeout(() => setPlayingAudioId(null), 3000);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-32 px-4 flex flex-col items-center">
      <h1 className="text-4xl font-display text-red-500 mb-8 rotate-[-1deg]">Birthday Wishes</h1>

      <div className="w-full max-w-md space-y-4">
        {wishes.map((wish, index) => (
          <motion.div
            key={wish.id}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`p-6 rounded-3xl ${wish.color} shadow-sm border-2 border-white relative`}
          >
            <Quote className="absolute top-4 left-4 text-black/10 w-8 h-8" />
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <p className="font-heading text-lg text-gray-700 relative z-10 pt-2 pl-4">"{wish.message}"</p>
                <p className="text-right font-display text-gray-500 mt-2">- {wish.from}</p>
              </div>
              {wish.audioUrl && (
                <button 
                  onClick={() => togglePlayback(wish.id)}
                  className="bg-white/50 p-3 rounded-full hover:bg-white transition-colors border border-white"
                >
                  {playingAudioId === wish.id ? (
                    <Pause className="w-5 h-5 text-purple-600 animate-pulse" fill="currentColor" />
                  ) : (
                    <Play className="w-5 h-5 text-purple-600" fill="currentColor" />
                  )}
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button size="lg" className="fixed bottom-24 right-6 rounded-full w-14 h-14 shadow-xl bg-accent text-accent-foreground hover:bg-accent/90 p-0">
            <Plus className="w-8 h-8" />
          </Button>
        </DialogTrigger>
        <DialogContent className="rounded-3xl border-4 border-accent bg-white">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-center text-accent-foreground">Add a Wish</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Input 
              placeholder="Who is this from?" 
              value={newFrom}
              onChange={(e) => setNewFrom(e.target.value)}
              className="rounded-xl border-2 border-gray-200"
            />
            <Textarea 
              placeholder="Write a sweet message..." 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="rounded-xl border-2 border-gray-200"
            />
            
            <div className="flex flex-col items-center gap-2 pt-2">
              <button 
                onMouseDown={() => setIsRecording(true)}
                onMouseUp={() => setIsRecording(false)}
                onTouchStart={() => setIsRecording(true)}
                onTouchEnd={() => setIsRecording(false)}
                className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                  isRecording ? "bg-red-500 scale-110 shadow-red-200" : "bg-gray-100 hover:bg-gray-200"
                } shadow-lg`}
              >
                <Mic className={`w-8 h-8 ${isRecording ? "text-white" : "text-gray-500"}`} />
              </button>
              <p className="text-xs font-heading text-gray-500">
                {isRecording ? "Recording voice..." : "Hold to record voice wish"}
              </p>
            </div>
          </div>
          <DialogFooter>
             <Button onClick={addWish} className="w-full rounded-xl bg-accent text-accent-foreground font-bold hover:bg-accent/90">Send Wish ✨</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
