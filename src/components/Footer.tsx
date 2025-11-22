import { Link, useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-blue-900 text-white pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid gap-10 md:grid-cols-4">
      
          <div className="cursor-pointer">
            <div className="flex items-center gap-2">
              <img src="/lavouLogo.png" alt="Lavou Logo" className="h-8 w-auto" />
              <span className="sr-only">Lavou</span>
            </div>
            <p className="mt-4 text-white/80 text-sm leading-relaxed">
              A forma mais simples de reservar lavanderias, pagar pelo app e acompanhar tudo em tempo real.
            </p>
          </div>

   
          <div>
            <p className="font-semibold">Navegação</p>
            <ul className="mt-3 space-y-2 text-white/90">
              <li><Link to="/servicos" className="hover:text-white transition cursor-pointer">Serviços</Link></li>
              <li><Link to="/sobre" className="hover:text-white transition cursor-pointer">Sobre</Link></li>
              <li><Link to="/contato" className="hover:text-white transition cursor-pointer">Contato</Link></li>
            </ul>
          </div>

       
          <div>
            <p className="font-semibold">Recursos</p>
            <ul className="mt-3 space-y-2 text-white/90">
              <li><a href="#" className="hover:text-white transition cursor-pointer">Ajuda</a></li>
            </ul>
          </div>

          {/* CTA Modo Proprietário */}
          <div>
            <p className="font-semibold">Para Proprietários</p>
            <p className="mt-3 text-white/80 text-sm">
              Divulgue sua lavanderia, gerencie pedidos e receba pagamentos com segurança.
            </p>
            <button
              onClick={() => navigate("/admin/login")}
              className="mt-4 inline-flex w-full justify-center md:w-auto rounded-xl bg-white/10 px-5 py-3 font-semibold text-white border border-white/20 hover:bg-white/20 transition cursor-pointer"
              aria-label="Entrar no Modo Proprietário"
              title="Modo Proprietário"
            >
              Entrar no Modo Proprietário
            </button>
          </div>
        </div>

        <div className="mt-10 h-px bg-white/10" />
        <div className="mt-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/70 text-sm">
            © {new Date().getFullYear()} Lavou — Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4 text-white/70 text-sm">
            <a href="#" className="hover:text-white transition cursor-pointer">LinkedIn</a>
            <a href="#" className="hover:text-white transition cursor-pointer">Instagram</a>
            <a href="#" className="hover:text-white transition cursor-pointer">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
