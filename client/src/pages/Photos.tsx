import { useState } from "react";
import { motion } from "framer-motion";
import { Image as ImageIcon, Camera, Upload, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PhotosPage() {
  // Static images from public folder
  const staticImages = [
    "/images/WhatsApp Image 2026-02-10 at 17.14.01.jpeg",
    "/images/WhatsApp Image 2026-02-09 at 07.58.34.jpeg",
    "/images/IMG20251102200603.jpg",
    "/images/IMG20251020120649.jpg",
    "/images/IMG20251107202758.jpg",
    "/images/IMG20251020102400.jpg",
    "/images/IMG20240203212722.jpg",
    "/images/IMG20251203133217.jpg",
  ];

  const [photos, setPhotos] = useState([
    { id: 1, url: staticImages[0] },
    { id: 2, url: staticImages[1] },
    { id: 3, url: staticImages[2] },
    { id: 4, url: staticImages[3] },
    { id: 5, url: staticImages[4] },
    { id: 6, url: staticImages[5] },
    { id: 7, url: staticImages[6] },
    { id: 8, url: staticImages[7] },
  ]);
  const [selectedPhotoId, setSelectedPhotoId] = useState<number | null>(null);
  const [urlInput, setUrlInput] = useState("");

  const handleUploadUrl = (id: number) => {
    setSelectedPhotoId(id);
    setUrlInput("");
  };

  const handleAddPhoto = () => {
    if (urlInput.trim() && selectedPhotoId) {
      setPhotos(prev => prev.map(p => p.id === selectedPhotoId ? { ...p, url: urlInput } : p));
      setSelectedPhotoId(null);
      setUrlInput("");
    }
  };

  const handleRemovePhoto = (id: number) => {
    setPhotos(prev => prev.map(p => p.id === id ? { ...p, url: null } : p));
    if (selectedPhotoId === id) {
      setSelectedPhotoId(null);
    }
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
              <>
                <img 
                  src={photo.url} 
                  alt="Birthday memory" 
                  className="w-full h-full object-cover rounded-xl"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                <button
                  onClick={() => handleRemovePhoto(photo.id)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </>
            ) : (
              <div 
                onClick={() => handleUploadUrl(photo.id)}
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

      {/* URL Input Modal */}
      {selectedPhotoId !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedPhotoId(null)}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Add Photo URL</h2>
            <p className="text-gray-600 text-sm mb-4">Paste the image URL below:</p>
            <input
              type="url"
              placeholder="https://example.com/image.jpg"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAddPhoto()}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl mb-4 focus:outline-none focus:border-green-500"
              autoFocus
            />
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedPhotoId(null)}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-xl font-bold hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleAddPhoto}
                disabled={!urlInput.trim()}
                className="flex-1 px-4 py-2 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Photo
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
      
      <div className="mt-8 p-6 glass-card text-center max-w-xs border-green-200">
        <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Camera className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="font-display text-xl text-green-700 mb-2">Photo Album</h3>
        <p className="font-heading text-sm text-gray-600">Tap any square to upload a special birthday photo of Ryka!</p>
        <Button 
          variant="outline" 
          className="mt-4 rounded-full border-green-200 text-green-700 font-bold hover:bg-green-50"
          onClick={() => handleUploadUrl(photos.find(p => !p.url)?.id || 1)}
        >
          Add Quick Photo
        </Button>
      </div>
    </div>
  );
}
