import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaClock, FaCheckCircle } from "react-icons/fa";

const DiferenciaisSection = () => {
  const passos = [
    {
      titulo: "Reserve em segundos",
      texto: "Com o Lavou, encontre e reserve lavanderias próximas em poucos toques. Rápido, prático e sem burocracia!",
      icone: FaClock,
    },
    {
      titulo: "Interface simples e intuitiva",
      texto: "Navegue com facilidade! O Lavou foi criado para que qualquer pessoa encontre e use os recursos sem complicação.",
      icone: FaCheckCircle,
    },
    {
      titulo: "Agilidade para encontrar lavanderias",
      texto: "Descubra lavanderias próximas em segundos com o mapa interativo e veja disponibilidade em tempo real.",
      icone: FaMapMarkerAlt,
    },
  ];

  return (
    <section className="bg-white py-28">
      <div className="max-w-7xl mx-auto text-center px-6">
     
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-4"
        >
          Nossos Diferenciais
        </motion.h2>

        <p className="text-gray-500 mb-20 text-lg">
          Economia, praticidade e rapidez em um só aplicativo. Experimente a maneira moderna de lavar roupas.
        </p>

        {/* Cards dos diferenciais */}
        <div className="grid md:grid-cols-3 gap-16">
          {passos.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="flex flex-col items-center text-center space-y-5 p-6 bg-blue-50 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              {/* Ícone */}
              <div className="bg-blue-100 p-4 rounded-full shadow-sm">
                <item.icone className="w-10 h-10 text-blue-700" />
              </div>

              {/* Título */}
              <h3 className="text-xl font-bold text-blue-900 mt-2">{item.titulo}</h3>

              {/* Texto */}
              <p className="text-gray-700 text-base max-w-[300px] leading-relaxed">
                {item.texto}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiferenciaisSection;
