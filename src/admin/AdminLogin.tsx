import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Toaster, toast } from "sonner";
import { useAdminStore } from "./context/AdminContext";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMail, FiLock } from "react-icons/fi";
import Footer from "./components/Footer";

const apiUrl = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, "");

type Inputs = {
  email: string;
  senha: string;
};

type LoginResponse = {
  token: string;
  usuario: {
    id: string;
    nome: string;
    email: string;
    tipo: "CLIENTE" | "PROPRIETARIO" | "ADMIN";
  };
};

export default function AdminLogin() {
  const { register, handleSubmit, setFocus } = useForm<Inputs>();
  const navigate = useNavigate();
  const { logaAdmin } = useAdminStore();

  // ✅ REIDRATA LOGIN SE JÁ EXISTIR NO LOCALSTORAGE
  useEffect(() => {
    try {
      const rawPayload = localStorage.getItem("adminPayload");
      const token = localStorage.getItem("adminToken");

      if (!rawPayload || !token) return;

      const payload = JSON.parse(rawPayload) as {
        id: string;
        nome: string;
        email: string;
        nivel: number;
      };

      // Recria o admin no store
      logaAdmin({
        id: payload.id,
        nome: payload.nome,
        email: payload.email,
        nivel: payload.nivel ?? 2,
        token,
      });

      // Vai direto para o painel
      navigate("/admin", { replace: true });
    } catch (e) {
      console.error("Erro ao reidratar admin do localStorage", e);
    }
  }, [logaAdmin, navigate]);

  useEffect(() => {
    setFocus("email");
  }, [setFocus]);

  async function verificaLogin(data: Inputs) {
    if (!apiUrl) {
      toast.error("Configuração inválida: VITE_API_URL não definida");
      console.error("VITE_API_URL ausente no .env");
      return;
    }

    try {
      const res = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email, senha: data.senha }),
      });

      const payload = (await res.json().catch(() => ({}))) as Partial<LoginResponse>;

      if (!res.ok) {
        // backend manda { erro: "mensagem" } em caso de erro
        // @ts-expect-error backend pode mandar erro simples
        toast.error(payload?.erro || "Login ou senha incorretos");
        return;
      }

      if (!payload.token || !payload.usuario) {
        toast.error("Resposta inválida do servidor.");
        return;
      }

      const { id, nome, email, tipo } = payload.usuario;

      if (tipo === "CLIENTE") {
        toast.error("Clientes não podem acessar este painel.");
        return;
      }

      // Permite PROPRIETARIO (e ADMIN, se existir)
      logaAdmin({ id, nome, email, nivel: 2, token: payload.token });

      localStorage.setItem("adminToken", payload.token);
      localStorage.setItem(
        "adminPayload",
        JSON.stringify({ id, nome, email, nivel: 2 })
      );

      navigate("/admin", { replace: true });
    } catch (error) {
      console.error(error);
      toast.error("Erro de conexão. Tente novamente.");
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-blue-50 text-gray-800">
      <main className="flex-grow flex flex-col items-center justify-center px-6 pt-24 pb-16">
        {/* Logo principal acima do card */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-8"
        >
        </motion.div>

        {/* Card principal */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-md rounded-3xl bg-white p-10 shadow-lg border border-blue-100"
        >
          {/* Logo no topo do card */}
          <div className="mx-auto mb-6 flex justify-center">
            <img
              src="/logoescuro.png"
              alt="Lavou Logo"
              className="h-10 w-auto drop-shadow-sm"
            />
          </div>

          {/* Título */}
          <h1 className="text-3xl font-extrabold text-[#091F5B] mb-2 text-center">
            Acesso do Administrador
          </h1>
          <p className="text-gray-600 text-sm mb-8 text-center">
            Faça login para gerenciar lavanderias, máquinas e reservas com praticidade.
          </p>

          {/* Formulário */}
          <form onSubmit={handleSubmit(verificaLogin)} className="space-y-4 text-left">
            {/* Campo E-mail */}
            <div>
              <label htmlFor="email" className="block mb-1 text-sm font-semibold text-blue-900">
                E-mail
              </label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
                <input
                  type="email"
                  id="email"
                  {...register("email")}
                  placeholder="admin@lavou.com"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-blue-50 text-gray-800 
                             border border-blue-200 shadow-sm focus:border-blue-500 
                             focus:ring-4 focus:ring-blue-100 outline-none transition"
                />
              </div>
            </div>

            {/* Campo Senha */}
            <div>
              <label htmlFor="senha" className="block mb-1 text-sm font-semibold text-blue-900">
                Senha
              </label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
                <input
                  type="password"
                  id="senha"
                  {...register("senha")}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-blue-50 text-gray-800 
                             border border-blue-200 shadow-sm focus:border-blue-500 
                             focus:ring-4 focus:ring-blue-100 outline-none transition"
                />
              </div>
            </div>

            {/* Botão Entrar */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full mt-4 cursor-pointer bg-[#091F5B] hover:bg-[#2F46A8]
                        text-white font-semibold py-2.5 rounded-xl shadow-lg 
                        transition-all duration-300 focus:ring-4 focus:ring-blue-200"
            >
              Entrar
            </motion.button>

            {/* Link Voltar */}
            <div className="pt-4 text-center">
              <Link
                to="/"
                className="inline-block px-6 py-2.5 rounded-xl font-semibold text-blue-800 
                           border border-blue-200 bg-white hover:bg-blue-50 hover:text-blue-900 
                           transition duration-300"
              >
                Voltar ao site principal
              </Link>
            </div>
          </form>
        </motion.div>
      </main>

      <Footer />
      <Toaster richColors position="top-right" />
    </div>
  );
}