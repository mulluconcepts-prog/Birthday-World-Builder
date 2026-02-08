import { motion } from "framer-motion";
import { Image as ImageIcon, Camera } from "lucide-react";

export default function PhotosPage() {
  // Placeholders
  const photos = [1, 2, 3, 4, 5, 6];

  return (
    <div className="min-h-screen pt-20 pb-32 px-4 flex flex-col items-center">
      <h1 className="text-4xl font-display text-green-600 mb-8 rotate-1">Memories</h1>

      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        {photos.map((id, index) => (
          <motion.div
            key={id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="aspect-square bg-white p-3 rounded-2xl shadow-lg rotate-odd-1 rotate-even-1"
            style={{ rotate: index % 2 === 0 ? '2deg' : '-2deg' }}
          >
            <div className="w-full h-full bg-gray-100 rounded-xl flex flex-col items-center justify-center text-gray-300 border-2 border-dashed border-gray-200">
               <ImageIcon className="w-8 h-8 mb-2" />
               <span className="text-xs font-heading">Add Photo</span>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-8 p-6 bg-white/50 backdrop-blur rounded-3xl text-center max-w-xs">
        <Camera className="w-12 h-12 text-green-500 mx-auto mb-2" />
        <p className="font-heading text-gray-600">Parents can upload family photos here later!</p>
      </div>
    </div>
  );
}
