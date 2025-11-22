import AnimatedSection from "./AnimacaoSection";
import { FaApple, FaGooglePlay } from "react-icons/fa";

const ClienteSection = () => {
  return (
    <section className="relative pt-32 pb-24 text-white bg-[#344EAD] overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center px-6 md:px-12 gap-16">

    
        <AnimatedSection delay={0.1}>
          <div className="flex-1 text-center md:text-left z-10">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
              Lave suas roupas{" "}
              <span className="text-blue-300 inline-block">
                em poucos cliques
              </span>
            </h1>

            <p className="text-gray-100/90 mb-10 text-lg md:text-xl leading-relaxed max-w-lg mx-auto md:mx-0">
              Transforme a forma como você cuida das suas roupas.
              Com o app <strong>Lavou</strong>, você agenda, paga e acompanha tudo em um só lugar.
              Prático, moderno e feito para simplificar o seu dia a dia.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">

              {/* APP STORE */}
              <a
                href="#"
                className="bg-gray-900/90 text-white font-semibold px-6 py-3 rounded-xl shadow-xl
                 hover:bg-gray-800 transition duration-300 flex items-center justify-center space-x-2"
              >
                <FaApple className="w-6 h-6" />
                <div>
                  <span className="block text-xs opacity-80">Disponível na</span>
                  <span className="block text-lg -mt-1">App Store</span>
                </div>
              </a>

              {/* GOOGLE PLAY */}
              <a
                href="#"
                className="bg-gray-900/90 text-white font-semibold px-6 py-3 rounded-xl shadow-xl
                 hover:bg-gray-800 transition duration-300 flex items-center justify-center space-x-2"
              >
                <FaGooglePlay className="w-5 h-5" />
                <div>
                  <span className="block text-xs opacity-80">Baixe agora no</span>
                  <span className="block text-lg -mt-1">Google Play</span>
                </div>
              </a>

            </div>
          </div>
        </AnimatedSection>

        {/* IMAGEM — CELULAR ENTRANDO PELA LATERAL */}
        <AnimatedSection delay={0.3}>
          <div
            className="
              absolute right-0 bottom-0
              pointer-events-none
              overflow-hidden
            "
            style={{
              width: 'clamp(280px, 40vw, 550px)',
              height: '100%'
            }}
          >
            <img
              src="/telacelular.png"
              alt="App Lavou no celular"
              loading="eager"
              fetchPriority="high"
              className="
                absolute
                bottom-0
                object-contain
                drop-shadow-2xl
                transition duration-700
              "
              style={{
                right: '-15%',
                width: '100%',
                height: 'auto',
                maxHeight: '95%',
                transform: 'rotate(-2deg) translateY(2%)'
              }}
            />
          </div>
        </AnimatedSection>

      </div>
    </section>
  );
};

export default ClienteSection;