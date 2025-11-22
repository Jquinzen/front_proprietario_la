import {
  FaBolt,
  FaMapMarkerAlt,
  FaClock,
  FaShieldAlt,
  FaHeadset,
  FaStar,
  FaCalendarCheck,
  FaMobileAlt,
  FaWallet
} from "react-icons/fa";

const ServicoCliente = () => {
  return (
    <section className="relative py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Cabeçalho */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-[#344EAD]">
            Para quem usa a Lavou
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[#091F5B]">
            Serviços para Clientes
          </h2>
          <p className="mt-3 text-slate-600 text-lg">
            Reserve uma lavanderia com poucos toques, acompanhe o status em tempo real
            e ganhe tempo no seu dia a dia — simples, rápido e seguro.
          </p>
        </div>

        {/* Cards de serviço */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          
          {/* 1 — Localização */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-blue-100 text-[#344EAD]">
              <FaMapMarkerAlt />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#091F5B]">Encontre perto de você</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Descubra rapidamente as lavanderias mais próximas, com distância e disponibilidade.
            </p>
          </div>

          {/* 2 — Reserva */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-blue-100 text-[#344EAD]">
              <FaCalendarCheck />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#091F5B]">Reserva em segundos</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Garanta sua máquina no horário ideal e evite filas desnecessárias.
            </p>
          </div>

          {/* 3 — Acompanhamento */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-blue-100 text-[#344EAD]">
              <FaMobileAlt />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#091F5B]">Acompanhamento em tempo real</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Receba atualizações do status da sua lavagem e seja notificado ao finalizar.
            </p>
          </div>

          {/* 4 — Pagamentos */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-blue-100 text-[#344EAD]">
              <FaWallet />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#091F5B]">Pagamentos seguros</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Pague pelo app com segurança e receba o comprovante imediatamente.
            </p>
          </div>

          {/* 5 — Histórico */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-blue-100 text-[#344EAD]">
              <FaStar />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#091F5B]">Histórico e favoritos</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Acesse reservas anteriores e salve lavanderias preferidas para agilizar.
            </p>
          </div>

          {/* 6 — Suporte */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-blue-100 text-[#344EAD]">
              <FaHeadset />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#091F5B]">Suporte rápido</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Fale com a gente direto pelo app — resolvemos o quanto antes.
            </p>
          </div>

        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-xl bg-[#344EAD] px-6 py-3 text-white font-semibold shadow-lg shadow-blue-200/50 hover:bg-[#2F46A8] transition w-full sm:w-auto"
          >
            Baixar o app
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50 transition w-full sm:w-auto"
          >
            Ver como funciona
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicoCliente;
