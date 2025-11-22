import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 w-full bg-blue-800 shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex justify-between items-center">

        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <img src="/lavouLogo.png" alt="Lavou Logo" className="h-8 w-auto" />
          <span className="sr-only">Lavou</span>
        </Link>

      
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/servicos" className="text-white/90 hover:text-white transition cursor-pointer">
            Serviços
          </Link>
          <Link to="/sobre" className="text-white/90 hover:text-white transition cursor-pointer">
            Sobre
          </Link>
          <Link to="/contato" className="text-white/90 hover:text-white transition cursor-pointer">
            Contato
          </Link>

       
          <button
            onClick={() => navigate("/admin/login")}
            className="inline-flex items-center rounded-xl border border-white/20 px-4 py-2 text-white font-semibold hover:bg-white/10 transition cursor-pointer"
            aria-label="Ir para o modo Proprietário"
            title="Modo Proprietário"
          >
            Modo Proprietário
          </button>
        </nav>

       
        <a
          href="#"
          className="hidden md:inline-flex px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition cursor-pointer"
        >
          Baixar App
        </a>

       
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={() => navigate("/admin/login")}
            className="px-3 py-2 rounded-lg border border-white/20 text-white text-sm cursor-pointer hover:bg-white/10 transition"
          >
            Proprietário
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
