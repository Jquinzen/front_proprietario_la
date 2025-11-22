import { BrowserRouter, Routes, Route } from "react-router-dom";

// Páginas públicas
import PaginaInicial from "./pages/PaginaInicial";
import ServicoPage from "./pages/Serviços";
import SobrePage from "./pages/Sobre";
import ContatoPage from "./pages/Contato";

// Admin
import AdminLogin from "./admin/AdminLogin";
import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/AdminDashboard";
import AdminMaquinas from "./admin/AdminMaquinas";
import AdminNovaMaquina from "./admin/AdminNovaMaquina";
import AdminEditarMaquina from "./admin/AdminEditarMaquina";
import AdminReservas from "./admin/AdminReservas";
import AdminLavanderias from "./admin/AdminLavanderias";
import AdminNovaLavanderia from "./admin/AdminNovaLavanderia";
import AdminCadAdmin from "./admin/AdminCadAdmin";
import AdminNovoAdmin from "./admin/AdminNovoAdmin";

import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <BrowserRouter>
      {/* garante que toda troca de rota comece no topo */}
      <ScrollToTop />

      <Routes>
        {/* ROTAS PÚBLICAS */}
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/servicos" element={<ServicoPage />} />
        <Route path="/sobre" element={<SobrePage />} />
        <Route path="/contato" element={<ContatoPage />} />

        {/* LOGIN ADMIN (fora do layout) */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* ÁREA ADMIN COM LAYOUT + OUTLET */}
        <Route path="/admin" element={<AdminLayout />}>
          {/* /admin -> dashboard */}
          <Route index element={<AdminDashboard />} />

          {/* /admin/maquinas -> lista */}
          <Route path="maquinas" element={<AdminMaquinas />} />

          {/* /admin/maquinas/nova -> nova máquina */}
          <Route path="maquinas/nova" element={<AdminNovaMaquina />} />

          {/* /admin/maquinas/editar/:id -> editar máquina */}
          <Route path="maquinas/editar/:id" element={<AdminEditarMaquina />} />

          {/* /admin/reservas */}
          <Route path="reservas" element={<AdminReservas />} />

          {/* /admin/lavanderias */}
          <Route path="lavanderias" element={<AdminLavanderias />} />

          {/* /admin/lavanderias/nova */}
          <Route path="lavanderias/nova" element={<AdminNovaLavanderia />} />

          {/* /admin/cadAdmin */}
          <Route path="cadAdmin" element={<AdminCadAdmin />} />

          {/* /admin/cadAdmin/novo */}
          <Route path="cadAdmin/novo" element={<AdminNovoAdmin />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
