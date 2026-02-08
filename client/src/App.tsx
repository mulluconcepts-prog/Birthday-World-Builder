import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { BirthdayProvider } from "./lib/store";
import { Navigation } from "./components/Navigation";
import NotFound from "@/pages/not-found";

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
  return (
    <QueryClientProvider client={queryClient}>
      <BirthdayProvider>
        <Router />
        <Navigation />
        <Toaster />
      </BirthdayProvider>
    </QueryClientProvider>
  );
}

export default App;
