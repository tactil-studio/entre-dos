import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LangProvider } from "@/contexts/LangContext";
import { ModeProvider } from "@/contexts/ModeContext";
import ScrollToTop from "./components/ScrollToTop.tsx";
import Carta from "./pages/Carta.tsx";
import Contacto from "./pages/Contacto.tsx";
import Index from "./pages/Index.tsx";
import MenuGrupos from "./pages/MenuGrupos.tsx";
import NotFound from "./pages/NotFound.tsx";
import QRLanguage from "./pages/QRLanguage.tsx";
import Sugerencias from "./pages/Sugerencias.tsx";

const queryClient = new QueryClient();

const App = () => (
	<QueryClientProvider client={queryClient}>
		<LangProvider>
			<ModeProvider>
				<TooltipProvider>
					<Toaster />
					<Sonner />
					<BrowserRouter>
						<ScrollToTop />
						<Routes>
							<Route path="/" element={<Index />} />
							<Route path="/qr" element={<QRLanguage />} />
							<Route path="/carta" element={<Carta />} />
							<Route path="/carta/:lang" element={<Carta />} />
							<Route path="/menu-grupos" element={<MenuGrupos />} />
							<Route path="/menu-grupos/:lang" element={<MenuGrupos />} />
							<Route path="/sugerencias" element={<Sugerencias />} />
							<Route path="/sugerencias/:lang" element={<Sugerencias />} />
							<Route path="/contacto" element={<Contacto />} />
							{/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
							<Route path="*" element={<NotFound />} />
						</Routes>
					</BrowserRouter>
				</TooltipProvider>
			</ModeProvider>
		</LangProvider>
	</QueryClientProvider>
);

export default App;
