import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Contact from "./pages/Contact";
import Career from "./pages/Career";
import CncVmcServices from "./pages/CncVmcServices";
import CarServices from "./pages/CarServices";
import ToursTravelling from "./pages/ToursTravelling";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// 🔹 Scroll-to-top logic inside App
const ScrollToTopWrapper = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth", // "auto" for instant
    });
  }, [pathname]);

  return children;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTopWrapper>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/cnc-vmc" element={<CncVmcServices />} />
            <Route path="/services/car-services" element={<CarServices />} />
            <Route path="/services/tours-travelling" element={<ToursTravelling />} />
            <Route path="/service/:serviceId" element={<ServiceDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/career" element={<Career />} />
            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ScrollToTopWrapper>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
