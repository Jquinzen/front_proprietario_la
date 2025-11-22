import type { FormEvent, ChangeEvent } from "react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const ContatoPage = () => {
  const [form, setForm] = useState({ nome: "", email: "", mensagem: "" });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);


  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const emailOk = /\S+@\S+\.\S+/.test(form.email);
    if (!emailOk) {
      setStatus("Informe um e-mail válido.");
      return;
    }

    setSending(true);
    setStatus("");
    await new Promise((r) => setTimeout(r, 1000));
    setSending(false);
    setStatus("Mensagem enviada com sucesso! 🎉");
    setForm({ nome: "", email: "", mensagem: "" });
  };


  const fadeUp = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" as const },
  };

  return (
    <div className="min-h-screen bg-gray-50 font-inter overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
        body { font-family: 'Inter', sans-serif; }
      `}</style>

      <Header />

   
      <section className="pt-28 md:pt-36 pb-12 bg-[#344EAD] text-white text-center">
        <motion.h1 {...fadeUp} className="text-4xl md:text-5xl font-extrabold leading-tight">
          Fale Conosco
        </motion.h1>
        <motion.p {...fadeUp} className="mt-3 text-blue-100 text-lg max-w-2xl mx-auto">
          Dúvidas, sugestões ou parcerias? Envie sua mensagem — nossa equipe está pronta para ajudar.
        </motion.p>
      </section>

      {/* SEÇÃO PRINCIPAL */}
      <section className="py-20 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid gap-12 md:grid-cols-2">
          {/* FORMULÁRIO */}
          <motion.form
            {...fadeUp}
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8"
          >
            <h2 className="text-2xl font-extrabold text-[#091F5B]">Envie sua mensagem</h2>
            <p className="text-slate-600 mt-2 mb-6">
              Responderemos no seu e-mail o quanto antes.
            </p>

            <div className="grid gap-4">
              <input
                type="text"
                name="nome"
                placeholder="Seu nome"
                value={form.nome}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#344EAD]"
              />
              <input
                type="email"
                name="email"
                placeholder="Seu e-mail"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#344EAD]"
              />
              <textarea
                name="mensagem"
                placeholder="Sua mensagem"
                value={form.mensagem}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#344EAD]"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="mt-5 w-full bg-[#091F5B] text-white py-3 rounded-lg font-semibold hover:bg-[#0B1E7A] transition disabled:opacity-60"
            >
              {sending ? "Enviando..." : "Enviar mensagem"}
            </button>

            {status && <p className="text-emerald-600 font-medium pt-3">{status}</p>}
          </motion.form>

       
          <motion.div {...fadeUp} className="flex flex-col justify-center">
            <h3 className="text-3xl font-extrabold text-[#091F5B] mb-4">Nossos canais</h3>
            <p className="text-slate-700 mb-8 text-lg">
              Entre em contato com a equipe Lavou pelos canais abaixo ou envie o formulário ao lado.
              Nosso time responderá o mais rápido possível.
            </p>

            <ul className="space-y-5">
              <li className="flex items-center gap-4">
                <span className="h-10 w-10 grid place-items-center rounded-full bg-blue-100 text-[#344EAD]">
                  <FaEnvelope />
                </span>
                <div>
                  <p className="font-semibold text-[#091F5B]">E-mail</p>
                  <a href="mailto:contato@lavou.app" className="text-slate-600 hover:text-[#344EAD]">
                    contato@lavou.app
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-4">
                <span className="h-10 w-10 grid place-items-center rounded-full bg-blue-100 text-[#344EAD]">
                  <FaPhoneAlt />
                </span>
                <div>
                  <p className="font-semibold text-[#091F5B]">Telefone</p>
                  <a href="tel:+550000000000" className="text-slate-600 hover:text-[#344EAD]">
                    +55 00 0000-0000
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-4">
                <span className="h-10 w-10 grid place-items-center rounded-full bg-blue-100 text-[#344EAD]">
                  <FaMapMarkerAlt />
                </span>
                <div>
                  <p className="font-semibold text-[#091F5B]">Endereço</p>
                  <p className="text-slate-600">
                    Rua Exemplo, 123 — Centro <br /> São Paulo, SP
                  </p>
                </div>
              </li>

              <li className="flex items-center gap-4">
                <span className="h-10 w-10 grid place-items-center rounded-full bg-blue-100 text-[#344EAD]">
                  <FaClock />
                </span>
                <div>
                  <p className="font-semibold text-[#091F5B]">Horário</p>
                  <p className="text-slate-600">Seg–Sex: 9h às 18h</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

   
        <motion.div
          {...fadeUp}
          className="mt-16 overflow-hidden rounded-2xl border border-slate-200 shadow-md"
        >
          <iframe
            title="Mapa — Endereço Lavou"
            className="w-full h-80"
            loading="lazy"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.676940042561!2d-46.6559815237749!3d-23.57911646265678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c7a2b0b4a7%3A0x9a7b1f1f1f1f1f1f1!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1717780000000"
          />
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default ContatoPage;
