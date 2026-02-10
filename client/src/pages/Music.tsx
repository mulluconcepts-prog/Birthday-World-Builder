import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Music as MusicIcon, Volume2, AlertCircle, RotateCcw, Video, ChevronDown } from "lucide-react";
import { useBirthday } from "@/lib/store";

export default function MusicPage() {
  const { isMusicPlaying, setIsMusicPlaying } = useBirthday();
  const [volume, setVolume] = useState(30);
  const [error, setError] = useState("");
  const [audioLoaded, setAudioLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  const [showVideo, setShowVideo] = useState(true);
  const [videoIndex, setVideoIndex] = useState(0);
  const [showVideoDropdown, setShowVideoDropdown] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Primary and fallback audio sources
  const primaryAudio = "/audio/wavemaster-happy-birthday-155461.mp3";
  const fallbackAudio = "https://www.soundjay.com/misc/sounds/happy-birthday.mp3";
  
  // Available videos
  const videos = [
    { name: "Movie", path: "/video/MOVIE.mp4" },
    { name: "Birthday Highlight", path: "/video/3eb5c3cf-eb20-4308-8a98-63a26f7514fd-VIDEO_HIGHLIGHT.mp4" },
    { name: "Birthday Celebration", path: "/video/WhatsApp Video 2026-02-09 at 22.32.46.mp4" }
  ];
  
  const videoSource = videos[videoIndex].path;

  useEffect(() => {
    if (audioRef.current) {
      console.log("🎵 Audio element mounted");
      audioRef.current.volume = 0.3;
    }
  }, []);

  // Handle play/pause for both audio and video
  useEffect(() => {
    const mediaRef = showVideo ? videoRef.current : audioRef.current;
    if (!mediaRef) return;

    if (isMusicPlaying) {
      console.log("▶️ Play requested");
      mediaRef.volume = volume / 100;
      
      // Auto-stop audio after 1 minute (60 seconds)
      let audioTimer: NodeJS.Timeout;
      if (!showVideo) {
        audioTimer = setTimeout(() => {
          console.log("⏹️ 1 minute reached, stopping audio");
          mediaRef.pause();
          setIsMusicPlaying(false);
          setIsPlaying(false);
        }, 60000); // 60 seconds
      }
      
      const playPromise = mediaRef.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            console.log("✅ Media started playing");
            setIsPlaying(true);
            setError("");
          })
          .catch((err: any) => {
            console.error("❌ Play error:", err.name, err.message);
            if (err.name === "NotAllowedError") {
              setError("🔇 Click to unmute your browser first");
            } else if (err.name === "NotSupportedError") {
              setError("Media format not supported");
            } else {
              setError(`Error: ${err.message}`);
            }
            setIsPlaying(false);
            setIsMusicPlaying(false);
            if (audioTimer) clearTimeout(audioTimer);
          });
      }
      
      return () => {
        if (audioTimer) clearTimeout(audioTimer);
      };
    } else {
      console.log("⏸️ Pause requested");
      mediaRef.pause();
      setIsPlaying(false);
    }
  }, [isMusicPlaying, volume, showVideo, videoIndex]);

  const handlePlayPause = () => {
    console.log("User clicked play/pause");
    setIsMusicPlaying(!isMusicPlaying);
  };

  const handleReset = () => {
    const mediaRef = showVideo ? videoRef.current : audioRef.current;
    if (mediaRef) {
      mediaRef.currentTime = 0;
      mediaRef.pause();
      setIsMusicPlaying(false);
      setIsPlaying(false);
      setError("");
      console.log("🔄 Media reset");
    }
  };

  const handleToggleMode = () => {
    // Pause current media before switching
    if (audioRef.current) audioRef.current.pause();
    if (videoRef.current) videoRef.current.pause();
    
    setShowVideo(!showVideo);
    setShowVideoDropdown(false);
    setIsMusicPlaying(false);
    setIsPlaying(false);
    setError("");
  };

  const handleVideoChange = (index: number) => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setVideoIndex(index);
    setShowVideoDropdown(false);
    setIsMusicPlaying(false);
    setIsPlaying(false);
    setError("");
  };

  const handleAudioError = (e: any) => {
    console.error("🔴 Audio error event:", e);
    if (!useFallback) {
      console.log("Trying fallback audio...");
      setUseFallback(true);
      if (audioRef.current) {
        audioRef.current.src = fallbackAudio;
        audioRef.current.load();
      }
    } else {
      setError("Audio file not found or cannot be loaded");
      setIsPlaying(false);
      setIsMusicPlaying(false);
    }
  };

  const handleVideoError = (e: any) => {
    console.error("🔴 Video error event:", e);
    setError("Video cannot be played, please upload a valid video file");
    setIsPlaying(false);
    setIsMusicPlaying(false);
  };

  const handleLoadStart = () => {
    console.log("📥 Loading started...");
  };

  const handleCanPlay = () => {
    console.log("✓ Media can play");
    setAudioLoaded(true);
  };

  const handleLoadedMetadata = () => {
    const mediaRef = showVideo ? videoRef.current : audioRef.current;
    console.log("📊 Metadata loaded, duration:", mediaRef?.duration);
    setAudioLoaded(true);
  };

  return (
    <div className="min-h-screen pt-20 pb-32 px-4 flex flex-col items-center justify-center">
      {/* Mode Toggle */}
      <div className="mb-8 flex flex-col items-center gap-4">
        <button
          onClick={handleToggleMode}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          {showVideo ? <MusicIcon className="w-5 h-5" /> : <Video className="w-5 h-5" />}
          <span className="font-semibold">
            {showVideo ? "Switch to Audio" : "Switch to Video"}
          </span>
        </button>

        {/* Video Selection Dropdown */}
        {showVideo && (
          <div className="relative">
            <motion.button
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => setShowVideoDropdown(!showVideoDropdown)}
              className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 font-semibold rounded-full shadow-lg hover:shadow-xl transition-all border-2 border-purple-300"
            >
              <Video className="w-4 h-4" />
              <span>{videos[videoIndex].name}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showVideoDropdown ? 'rotate-180' : ''}`} />
            </motion.button>

            {/* Dropdown Menu */}
            {showVideoDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full mt-2 bg-white rounded-lg shadow-xl border-2 border-purple-300 overflow-hidden z-50"
              >
                {videos.map((video, index) => (
                  <button
                    key={index}
                    onClick={() => handleVideoChange(index)}
                    className={`w-full px-4 py-2 text-left font-semibold transition-colors ${
                      videoIndex === index
                        ? 'bg-purple-500 text-white'
                        : 'bg-white text-gray-700 hover:bg-purple-100'
                    }`}
                  >
                    {video.name}
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* Video Player */}
      {showVideo ? (
        <div className="w-full max-w-3xl mb-8">
          <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
            <video
              ref={videoRef}
              src={videoSource}
              className="w-full h-full"
              controls
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => {
                setIsPlaying(false);
                setIsMusicPlaying(false);
              }}
              onError={handleVideoError}
              onLoadStart={handleLoadStart}
              onCanPlay={handleCanPlay}
              onLoadedMetadata={handleLoadedMetadata}
              preload="auto"
              playsInline
            />
          </div>
        </div>
      ) : (
        /* Vinyl Record Animation */
        <motion.div 
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="w-64 h-64 bg-yellow-200 rounded-full border-8 border-white shadow-2xl flex items-center justify-center relative mb-12"
        >
          <div className="w-48 h-48 bg-yellow-400 rounded-full flex items-center justify-center relative overflow-hidden">
            {/* Vinyl grooves effect */}
            <div className="absolute inset-0 border-4 border-yellow-500/20 rounded-full scale-90"></div>
            <div className="absolute inset-0 border-4 border-yellow-500/20 rounded-full scale-75"></div>
            <div className="absolute inset-0 border-4 border-yellow-500/20 rounded-full scale-50"></div>
            
            <Video className="w-20 h-20 text-yellow-800 opacity-50" />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full z-10"></div>
        </motion.div>
      )}

      <h1 className="text-4xl font-display text-yellow-600 mb-2">Party {showVideo ? "Video" : "Tunes"}</h1>
      <p className="text-gray-500 font-heading mb-8">
        {showVideo ? `Now Playing: ${videos[videoIndex].name}` : "Happy Birthday Song"}
      </p>

      <div className="flex items-center gap-6">
        <button 
          onClick={handlePlayPause}
          className="w-20 h-20 bg-primary text-white rounded-full shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
          title="Play/Pause"
        >
          {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
        </button>
        <button 
          onClick={handleReset}
          className="w-12 h-12 bg-gray-300 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
          title="Reset"
        >
          <RotateCcw className="w-6 h-6" />
        </button>
      </div>

      {/* Volume Control */}
      <div className="flex items-center gap-4 mt-8 w-full max-w-xs">
        <Volume2 className="w-5 h-5 text-gray-600" />
        <input 
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
        />
        <span className="text-sm font-bold text-gray-600 w-8">{volume}%</span>
      </div>

      {/* Visualizer Mock (only for audio mode) */}
      {!showVideo && (
        <div className="flex gap-1 h-12 items-end mt-12">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ height: isPlaying ? [10, 40, 20, 50, 10] : 10 }}
              transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
              className="w-3 bg-yellow-400 rounded-full"
            />
          ))}
        </div>
      )}
      
      {/* Audio Element - Playing Happy Birthday Song */}
      <audio 
        ref={audioRef}
        src={useFallback ? fallbackAudio : primaryAudio}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setIsMusicPlaying(false);
        }}
        onError={handleAudioError}
        onLoadStart={handleLoadStart}
        onCanPlay={handleCanPlay}
        onLoadedMetadata={handleLoadedMetadata}
        preload="auto"
        playsInline
        loop={false}
        style={{ display: 'none' }}
      />

      {/* Playing Status */}
      {error && (
        <div className="mt-4 px-4 py-3 bg-red-100 rounded-full text-xs text-red-700 font-bold flex items-center gap-2 max-w-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {!error && !audioLoaded && (
        <div className="mt-4 px-4 py-2 bg-blue-100 rounded-full text-xs text-blue-700 font-bold animate-pulse">
          ⏳ Loading {showVideo ? "video" : "audio"}...
        </div>
      )}
      {!error && audioLoaded && isPlaying && (
         <div className="mt-4 px-4 py-2 bg-yellow-100 rounded-full text-xs text-yellow-700 font-bold animate-pulse">
            {showVideo ? "🎬" : "🎵"} Now Playing: Happy Birthday!
         </div>
      )}
      {!error && audioLoaded && !isPlaying && (
         <div className="mt-4 px-4 py-2 bg-gray-100 rounded-full text-xs text-gray-600 font-bold">
            ▶️ Press Play to start the party!
         </div>
      )}
    </div>
  );
}
