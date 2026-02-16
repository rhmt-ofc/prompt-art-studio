import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { getProfile } from "@/lib/storage";
import Onboarding from "@/components/Onboarding";
import Index from "./pages/Index";
import About from "./pages/About";
import Riwayat from "./pages/Riwayat";
import Tools from "./pages/Tools";
import Profil from "./pages/Profil";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [hasProfile, setHasProfile] = useState<boolean | null>(null);

  useEffect(() => {
    setHasProfile(!!getProfile());
  }, []);

  if (hasProfile === null) return null;

  if (!hasProfile) {
    return (
      <TooltipProvider>
        <Onboarding onComplete={() => setHasProfile(true)} />
      </TooltipProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/riwayat" element={<Riwayat />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/profil" element={<Profil />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
