import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Guide from "./pages/Guide";
import Calendar from "./pages/Calendar";
import Diseases from "./pages/Diseases";
import FertilizerMedicine from "./pages/FertilizerMedicine";
import Varieties from "./pages/Varieties";
import Diary from "./pages/Diary";
import Consultation from "./pages/Consultation";
import More from "./pages/More";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/diseases" element={<Diseases />} />
          <Route path="/fertilizer-medicine" element={<FertilizerMedicine />} />
          <Route path="/varieties" element={<Varieties />} />
          <Route path="/diary" element={<Diary />} />
          <Route path="/consultation" element={<Consultation />} />
          <Route path="/more" element={<More />} />
          <Route path="/settings" element={<Settings />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
