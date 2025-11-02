import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AddPetStep1 from "./pages/AddPetStep1";
import AddPetStep2 from "./pages/AddPetStep2";
import AddPetStep3 from "./pages/AddPetStep3";
import AddPetStep4 from "./pages/AddPetStep4";
import Records from "./pages/Records";
import Shop from "./pages/Shop";
import Learn from "./pages/Learn";
import ArticleDetail from "./pages/ArticleDetail";
import PetVirtualID from "./pages/PetVirtualID";
import Profile from "./pages/Profile";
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
          <Route path="/add-pet/step-1" element={<AddPetStep1 />} />
          <Route path="/add-pet/step-2" element={<AddPetStep2 />} />
          <Route path="/add-pet/step-3" element={<AddPetStep3 />} />
          <Route path="/add-pet/step-4" element={<AddPetStep4 />} />
          <Route path="/records" element={<Records />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/learn/:id" element={<ArticleDetail />} />
          <Route path="/pet-id/:id" element={<PetVirtualID />} />
          <Route path="/profile" element={<Profile />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
