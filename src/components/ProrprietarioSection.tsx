import AnimatedSection from "./AnimacaoSection";
import {
  FaApple,
  FaGooglePlay,
  FaShieldAlt,
  FaChartLine,
  FaBolt,
  FaStar,
} from "react-icons/fa";

const ProprietarioSection = () => {
  return (
    <section className="relative overflow-hidden py-24 text-white bg-[#344EAD]/95 backdrop-blur-sm">
      {/* Gradiente ajustado */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2F46A8] via-[#334DB3] to-[#2F46A8]" />

      {/* Efeitos de brilho */}
      <div className="pointer-events-none absolute -top-24 right-[-10%] aspect-square w-2xl rounded-full bg-blue-300/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-10%] left-[-10%] aspect-square w-xl rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16">
          {/* IMAGEM PRINCIPAL — aumentada e sem fundo */}
          <AnimatedSection delay={0.25}>
            <div className="flex-1 flex justify-center md:justify-start mt-6 md:mt-10">
              <img
                src="/proprietario.png"
                alt="Proprietário gerenciando lavanderia no aplicativo Lavou"
                loading="lazy"
                decoding="async"
                draggable={false}
                className="w-full max-w-lg md:max-w-2xl lg:max-w-3xl rounded-2xl shadow-2xl 
                           transition duration-700 hover:scale-[1.15] brightness-[1.02] contrast-[1.05] saturate-[1.15]"
                style={{
                  backgroundColor: "transparent",
                }}
              />
            </div>
          </AnimatedSection>

          {/* TEXTO / CTA */}
          <AnimatedSection delay={0.05}>
            <div className="flex-1 text-center md:text-right">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold tracking-wide mb-4 border border-white/15">
                <FaStar className="text-white-300" />
                <span>Lavou para Proprietários</span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                Dê mais <span className="text-blue-200">visibilidade</span> à sua lavanderia
              </h2>

              <p className="text-blue-100/90 mt-4 md:mt-5 text-lg md:text-xl leading-relaxed md:ml-auto md:max-w-xl">
                Alcance novos clientes e gerencie o seu negócio de forma rápida e intuitiva —
                pedidos, pagamentos e desempenho, tudo em tempo real no seu celular.
              </p>

              {/* Lista de benefícios */}
              <ul className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 md:ml-auto md:max-w-lg">
                <li className="flex items-center gap-3 rounded-xl bg-white/10 border border-white/10 px-3 py-2">
                  <FaBolt className="text-blue-200" />
                  <span className="text-sm">Receba pedidos e atualize status instantaneamente</span>
                </li>
                <li className="flex items-center gap-3 rounded-xl bg-white/10 border border-white/10 px-3 py-2">
                  <FaChartLine className="text-blue-200" />
                  <span className="text-sm">Painel com métricas de faturamento e ocupação</span>
                </li>
                <li className="flex items-center gap-3 rounded-xl bg-white/10 border border-white/10 px-3 py-2">
                  <FaShieldAlt className="text-blue-200" />
                  <span className="text-sm">Pagamentos protegidos e repasse automático</span>
                </li>
                <li className="flex items-center gap-3 rounded-xl bg-white/10 border border-white/10 px-3 py-2">
                  <FaStar className="text-blue-200" />
                  <span className="text-sm">Destaque nas buscas da região</span>
                </li>
              </ul>

              {/* Botões de download */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-end">
                <a
                  href="#"
                  className="bg-gray-900/90 text-white font-semibold px-6 py-3 rounded-xl shadow-xl hover:bg-gray-800 transition duration-300 flex items-center justify-center gap-2 border border-white/10"
                >
                  <FaApple className="w-6 h-6" />
                  <div className="text-left leading-tight">
                    <span className="block text-[11px] opacity-80">Baixe na</span>
                    <span className="block text-lg -mt-0.5">App Store</span>
                  </div>
                </a>

                <a
                  href="#"
                  className="bg-gray-900/90 text-white font-semibold px-6 py-3 rounded-xl shadow-xl hover:bg-gray-800 transition duration-300 flex items-center justify-center gap-2 border border-white/10"
                >
                  <FaGooglePlay className="w-5 h-5" />
                  <div className="text-left leading-tight">
                    <span className="block text-[11px] opacity-80">Baixe no</span>
                    <span className="block text-lg -mt-0.5">Google Play</span>
                  </div>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default ProprietarioSection;
