import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { BirthdayProvider } from "./lib/store";
import { Navigation } from "./components/Navigation";
import NotFound from "@/pages/not-found";
import { useRef, useEffect } from "react";

import Home from "@/pages/Home";
import CakePage from "@/pages/Cake";
import BalloonsPage from "@/pages/Balloons";
import WishesPage from "@/pages/Wishes";
import PhotosPage from "@/pages/Photos";
import MusicPage from "@/pages/Music";
import CounterPage from "@/pages/Counter";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/cake" component={CakePage} />
      <Route path="/balloons" component={BalloonsPage} />
      <Route path="/wishes" component={WishesPage} />
      <Route path="/photos" component={PhotosPage} />
      <Route path="/music" component={MusicPage} />
      <Route path="/counter" component={CounterPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const backgroundAudioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Background birthday music - will start on first user interaction
    if (backgroundAudioRef.current) {
      backgroundAudioRef.current.volume = 0.3;
    }

    // Function to play audio on user interaction
    const playAudio = () => {
      if (backgroundAudioRef.current) {
        const playPromise = backgroundAudioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            console.log("Background music autoplay blocked");
          });
        }
      }
    };

    // Try autoplay first (will work on some browsers)
    playAudio();

    // Add event listeners for user interaction
    document.addEventListener("click", playAudio, { once: true });
    document.addEventListener("touchstart", playAudio, { once: true });
    document.addEventListener("keydown", playAudio, { once: true });

    return () => {
      document.removeEventListener("click", playAudio);
      document.removeEventListener("touchstart", playAudio);
      document.removeEventListener("keydown", playAudio);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <BirthdayProvider>
        {/* Background Birthday Audio */}
        <audio
          ref={backgroundAudioRef}
          src="/audio/wavemaster-happy-birthday-155461.mp3"
          loop
          playsInline
          style={{ display: 'none' }}
        />
        <Router />
        <Navigation />
        <Toaster />
      </BirthdayProvider>
    </QueryClientProvider>
  );
}

export default App;
