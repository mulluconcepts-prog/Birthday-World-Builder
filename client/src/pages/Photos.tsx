import { useState } from "react";
import { motion } from "framer-motion";
import { Image as ImageIcon, Camera, Upload, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PhotosPage() {
  const [photos, setPhotos] = useState([
    { id: 1, url: null },
    { id: 2, url: null },
    { id: 3, url: null },
    { id: 4, url: null },
    { id: 5, url: null },
    { id: 6, url: null },
  ]);

  const handleUpload = (id: number) => {
    // In a real app, this would trigger a file input
    const mockUrl = "https://images.unsplash.com/photo-1530103043960-ef38714abb15?w=400&h=400&fit=crop";
    setPhotos(prev => prev.map(p => p.id === id ? { ...p, url: mockUrl } : p));
  };

  return (
    <div className="min-h-screen pt-20 pb-32 px-4 flex flex-col items-center">
      <h1 className="text-4xl font-display text-green-600 mb-8 rotate-1">Memories</h1>

      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="aspect-square bg-white p-3 rounded-2xl shadow-lg relative group overflow-hidden"
            style={{ rotate: index % 2 === 0 ? '2deg' : '-2deg' }}
          >
            {photo.url ? (
              <img 
                src={photo.url} 
                alt="Birthday memory" 
                className="w-full h-full object-cover rounded-xl"
              />
            ) : (
              <div 
                onClick={() => handleUpload(photo.id)}
                className="w-full h-full bg-gray-50 rounded-xl flex flex-col items-center justify-center text-gray-300 border-2 border-dashed border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors"
              >
                 <Upload className="w-8 h-8 mb-2" />
                 <span className="text-[10px] font-heading font-bold uppercase tracking-wider">Upload</span>
              </div>
            )}
            
            {!photo.url && (
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/5 pointer-events-none">
                <Plus className="w-8 h-8 text-white drop-shadow-md" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
      
      <div className="mt-8 p-6 glass-card text-center max-w-xs border-green-200">
        <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Camera className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="font-display text-xl text-green-700 mb-2">Photo Album</h3>
        <p className="font-heading text-sm text-gray-600">Tap any square to upload a special birthday photo of Ryka!</p>
        <Button 
          variant="outline" 
          className="mt-4 rounded-full border-green-200 text-green-700 font-bold hover:bg-green-50"
          onClick={() => handleUpload(photos.find(p => !p.url)?.id || 1)}
        >
          Add Quick Photo
        </Button>
      </div>
    </div>
  );
}
