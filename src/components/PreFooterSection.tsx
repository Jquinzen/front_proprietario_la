import AnimatedSection from "./AnimacaoSection";
import { FaBolt, FaChartLine, FaShieldAlt } from "react-icons/fa";

const PreFooterSection = () => {
  return (
    <section className="relative bg-white py-20 text-slate-900">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          {/* TEXTO */}
          <AnimatedSection delay={0.05}>
            <div>
              <p className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold tracking-wide text-slate-600">
                Para proprietários e gestores
              </p>

              <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
                Pronto para dar um <span className="text-[#334DB3]">upgrade</span>{" "}
                na sua lavanderia?
              </h2>

              <p className="mt-4 text-slate-600 text-lg md:text-xl leading-relaxed">
                A Lavou ajuda você a ganhar visibilidade, organizar pedidos,
                receber pagamentos e acompanhar o desempenho do negócio em tempo real.
                Tudo em um único lugar, simples e intuitivo.
              </p>

              {/* bullets */}
              <ul className="mt-8 grid gap-3">
                <li className="flex items-start gap-3">
                  <span className="mt-1 grid h-8 w-8 place-items-center rounded-full bg-blue-50 text-[#334DB3]">
                    <FaBolt />
                  </span>
                  <div>
                    <p className="font-semibold">Operação mais rápida</p>
                    <p className="text-slate-600 text-sm">
                      Receba e atualize pedidos instantaneamente, sem complicação.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-1 grid h-8 w-8 place-items-center rounded-full bg-blue-50 text-[#334DB3]">
                    <FaChartLine />
                  </span>
                  <div>
                    <p className="font-semibold">Métricas que importam</p>
                    <p className="text-slate-600 text-sm">
                      Acompanhe faturamento e ocupação e tome decisões com dados.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-1 grid h-8 w-8 place-items-center rounded-full bg-blue-50 text-[#334DB3]">
                    <FaShieldAlt />
                  </span>
                  <div>
                    <p className="font-semibold">Pagamentos seguros</p>
                    <p className="text-slate-600 text-sm">
                      Repasse automático e proteção em todas as transações.
                    </p>
                  </div>
                </li>
              </ul>

              {/* CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href="#"
                  className="inline-flex items-center justify-center rounded-xl bg-[#334DB3] px-6 py-3 text-white font-semibold shadow-lg shadow-blue-200/50 hover:bg-[#2F46A8] transition w-full sm:w-auto"
                >
                  Criar conta grátis
                </a>
                <a
                  href="#contato"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50 transition w-full sm:w-auto"
                >
                  Fale Conosco
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* CARD ILUSTRATIVO */}
          <AnimatedSection delay={0.15}>
            <div className="mx-auto w-full max-w-xl">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60">
                {/* cabeçalho do card */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">Visão geral</p>
                    <p className="font-bold text-slate-900">Últimos 30 dias</p>
                  </div>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#334DB3]">
                    +18% crescimento
                  </span>
                </div>

                {/* gráfico fake */}
                <div className="mt-6 h-32 rounded-xl bg-gradient-to-tr from-blue-50 via-slate-50 to-blue-100" />

                {/* KPIs */}
                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <p className="text-xs text-slate-500">Pedidos</p>
                    <p className="text-lg font-bold">324</p>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <p className="text-xs text-slate-500">Ticket médio</p>
                    <p className="text-lg font-bold">R$ 42</p>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <p className="text-xs text-slate-500">Avaliação</p>
                    <p className="text-lg font-bold">4,8★</p>
                  </div>
                </div>

                {/* rodapé */}
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-sm text-slate-600">
                    Visualize detalhes no painel
                  </p>
                  <a
                    href="#"
                    className="text-sm font-semibold text-[#334DB3] hover:underline"
                  >
                    Abrir dashboard
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
    </section>
  );
};

export default PreFooterSection;
