import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Quote } from "lucide-react";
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
}

export default function WishesPage() {
  const { name } = useBirthday();
  const [wishes, setWishes] = useState<Wish[]>([
    { id: 1, from: "Mom & Dad", message: `Happy 9th Birthday ${name}! We love you to the moon and back! 🌙❤️`, color: "bg-pink-100" },
    { id: 2, from: "Grandma", message: "Have the most magical day ever, my sweet princess! 👑", color: "bg-purple-100" },
    { id: 3, from: "Bestie", message: "Can't wait for the party!! 🎂🎈", color: "bg-blue-100" },
  ]);

  const [newFrom, setNewFrom] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [isOpen, setIsOpen] = useState(false);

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
            <p className="font-heading text-lg text-gray-700 relative z-10 pt-2 pl-4">"{wish.message}"</p>
            <p className="text-right font-display text-gray-500 mt-2">- {wish.from}</p>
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
          </div>
          <DialogFooter>
             <Button onClick={addWish} className="w-full rounded-xl bg-accent text-accent-foreground font-bold hover:bg-accent/90">Send Wish ✨</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
