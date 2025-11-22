import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";

const SobrePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-grow">
        <section className="pt-32 pb-24 max-w-5xl mx-auto px-6">
      
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-extrabold text-[#0B3C6F] mb-10 text-center"
          >
            Sobre a Lavou
          </motion.h2>

        
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-center mb-20 max-w-3xl mx-auto"
          >
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              A <span className="font-semibold text-[#0B3C6F]">Lavou</span> nasceu em{" "}
              <strong>Pelotas</strong> com o propósito de agilizar o dia a dia de quem não tem tempo
              para lavar roupas e de ajudar lavanderias pequenas e médias a ganharem visibilidade.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              Nosso objetivo é conectar pessoas e negócios, tornando o cuidado com roupas algo
              simples, rápido e acessível — tudo na palma da mão através do nosso aplicativo.
            </p>
          </motion.div>

      
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-center"
          >
            <h3 className="text-3xl font-bold text-[#0B3C6F] mb-10">
              Como Funciona
            </h3>

            <div className="grid md:grid-cols-3 gap-8">
      
              <div className="relative rounded-2xl border border-[#D0E4FF] bg-white/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all p-8 pt-12">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                  <div className="w-14 h-14 rounded-full bg-[#0B3C6F] text-white flex items-center justify-center text-xl font-bold shadow-lg">
                    1
                  </div>
                </div>
                <h4 className="font-semibold text-lg text-[#0B3C6F] mb-3">
                  Escolha a Lavanderia
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Navegue pelas lavanderias próximas e encontre a que melhor atende suas necessidades.
                </p>
              </div>

           
              <div className="relative rounded-2xl border border-[#D0E4FF] bg-white/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all p-8 pt-12">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                  <div className="w-14 h-14 rounded-full bg-[#0B3C6F] text-white flex items-center justify-center text-xl font-bold shadow-lg">
                    2
                  </div>
                </div>
                <h4 className="font-semibold text-lg text-[#0B3C6F] mb-3">
                  Agende e Pague
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Escolha o horário ideal, confirme o serviço e pague com segurança pelo app.
                </p>
              </div>

              <div className="relative rounded-2xl border border-[#D0E4FF] bg-white/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all p-8 pt-12">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                  <div className="w-14 h-14 rounded-full bg-[#0B3C6F] text-white flex items-center justify-center text-xl font-bold shadow-lg">
                    3
                  </div>
                </div>
                <h4 className="font-semibold text-lg text-[#0B3C6F] mb-3">
                  Acompanhe em Tempo Real
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Receba notificações e acompanhe todo o processo até a finalização.
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default SobrePage;
