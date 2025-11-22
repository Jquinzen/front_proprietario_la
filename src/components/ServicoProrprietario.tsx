import {
  FaChartLine,
  FaShieldAlt,
  FaStar,
  FaCogs,
  FaComments,
  FaFileAlt,
  FaStoreAlt
} from "react-icons/fa";

const ServicoProprietario = () => {
  return (
    <section className="relative py-20 bg-gradient-to-b from-[#F7F9FF] to-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Cabeçalho */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-[#344EAD]">
            Para proprietários e gestores
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[#091F5B]">
            Soluções para sua lavanderia
          </h2>
          <p className="mt-3 text-slate-600 text-lg">
            Aumente a visibilidade, organize pedidos e acompanhe o desempenho
            do seu negócio com a plataforma Lavou.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {/* 1 — Métricas */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-blue-100 text-[#344EAD]">
              <FaChartLine />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#091F5B]">Métricas e painel</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Visualize faturamento, ocupação e tendências para decidir com base em dados.
            </p>
          </div>

          {/* 2 — Gestão ágil */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-blue-100 text-[#344EAD]">
              <FaCogs />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#091F5B]">Gestão ágil</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Receba pedidos, atualize status e organize a fila em segundos.
            </p>
          </div>

          {/* 3 — Pagamentos */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-blue-100 text-[#344EAD]">
              <FaShieldAlt />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#091F5B]">Pagamentos seguros</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Receba com proteção e repasse automático — sem dor de cabeça.
            </p>
          </div>

          {/* 4 — Destaque */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-blue-100 text-[#344EAD]">
              <FaStoreAlt />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#091F5B]">Destaque local</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Apareça primeiro nas buscas da sua região e conquiste novos clientes.
            </p>
          </div>

          {/* 5 — Comunicação fácil */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-blue-100 text-[#344EAD]">
              <FaComments />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#091F5B]">Comunicação fácil</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Notificações e mensagens centralizadas com os clientes.
            </p>
          </div>

          {/* 6 — Relatórios */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-blue-100 text-[#344EAD]">
              <FaFileAlt />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#091F5B]">Relatórios em 1 clique</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Baixe relatórios mensais e compartilhe com a sua equipe ou contabilidade.
            </p>
          </div>

        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-xl bg-[#344EAD] px-6 py-3 text-white font-semibold shadow-lg shadow-blue-200/50 hover:bg-[#2F46A8] transition w-full sm:w-auto"
          >
            Criar conta grátis
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50 transition w-full sm:w-auto"
          >
            Fale conosco
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicoProprietario;
