import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import type { MaquinaType } from "../utils/MaquinaType";
import type { LavanderiaType } from "../utils/LavanderiaType";

const apiUrl = import.meta.env.VITE_API_URL;

export default function AdminEditarMaquina() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [maquina, setMaquina] = useState<MaquinaType | null>(null);
  const [lavanderias, setLavanderias] = useState<LavanderiaType[]>([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    tipo: "" as "" | "LAVADORA" | "SECADORA",
    lavanderiaId: "",
    foto: "",
    ativa: true,
    capacidade: "",
    preco: "",
  });


  useEffect(() => {
    async function carregar() {
      try {
        const r = await fetch(`${apiUrl}/maquinas/${id}`);
        const d = await r.json();

        if (!r.ok) throw new Error("Erro ao carregar máquina");

        setMaquina(d);

        setForm({
          tipo: d.tipo as "LAVADORA" | "SECADORA",
          lavanderiaId: String(d.lavanderia_id),
          foto: d.lavanderia?.fotoUrl ?? "",
          ativa: Boolean(d.ativa),
          capacidade: d.capacidade != null ? String(d.capacidade) : "",
          preco: d.preco != null ? String(d.preco) : "",
        });
      } catch {
        toast.error("Erro ao carregar máquina");
      } finally {
        setLoading(false);
      }
    }

    async function carregarLav() {
      try {
        const r = await fetch(`${apiUrl}/lavanderias`);
        const d = await r.json();
        setLavanderias(Array.isArray(d) ? d : []);
      } catch {
        setLavanderias([]);
      }
    }

    if (id) {
      carregar();
      carregarLav();
    }
  }, [id]);


  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function salvar() {

    if (!form.tipo) {
      toast.error("Selecione o tipo da máquina");
      return;
    }
    if (!form.lavanderiaId) {
      toast.error("Selecione a lavanderia");
      return;
    }
    if (!form.capacidade || Number.isNaN(Number(form.capacidade))) {
      toast.error("Informe uma capacidade válida");
      return;
    }
    if (!form.preco || Number.isNaN(Number(form.preco))) {
      toast.error("Informe um valor válido");
      return;
    }

    try {
      const payload: any = {
        tipo: form.tipo, 
        lavanderia_id: form.lavanderiaId || undefined,
        ativa: form.ativa,
        capacidade: Number(form.capacidade),
        preco: Number(form.preco),
      };

      const r = await fetch(`${apiUrl}/maquinas/${id}`, {
        method: "PUT", // rota do back
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
        body: JSON.stringify(payload),
      });

      if (r.ok) {
        toast.success("Máquina atualizada!");
        navigate("/admin/maquinas");
      } else {
        const erro = await r.json().catch(() => null);
        toast.error(erro?.erro || "Erro ao atualizar");
      }
    } catch {
      toast.error("Erro de conexão");
    }
  }

  async function excluir() {
    if (!confirm("Tem certeza que deseja excluir esta máquina?")) return;

    try {
      const r = await fetch(`${apiUrl}/maquinas/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      });

      if (r.ok) {
        toast.success("Máquina excluída!");
        navigate("/admin/maquinas");
      } else {
        const erro = await r.json().catch(() => null);
        toast.error(erro?.erro || "Erro ao excluir");
      }
    } catch {
      toast.error("Erro de conexão");
    }
  }

  if (loading) {
    return (
      <div className="mt-28 px-6 max-w-4xl mx-auto">
        <div className="h-6 w-48 bg-[#D0E4FF] rounded animate-pulse" />
        <div className="mt-4 h-40 bg-[#D0E4FF] rounded-xl animate-pulse" />
      </div>
    );
  }

  if (!maquina) {
    return (
      <div className="mt-28 px-6 text-red-600 text-xl font-semibold">
        Máquina não encontrada.
      </div>
    );
  }

  const lavSelecionada = lavanderias.find(
    (l) => String(l.id) === String(form.lavanderiaId)
  );

  const labelTipo =
    form.tipo === "SECADORA"
      ? "Secadora"
      : form.tipo === "LAVADORA"
      ? "Lavadora"
      : "—";

 
  return (
    <div className="mt-28 px-6 max-w-6xl mx-auto pb-20">
      
      <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold">
            <span className="bg-gradient-to-r from-[#344EAD] to-[#091F5B] bg-clip-text text-transparent">
              Editar Máquina
            </span>
          </h1>
          <p className="mt-1 text-[#091F5B]/75">
            Atualize as informações, altere unidade ou desative a máquina.
          </p>
          <div className="mt-3 h-1.5 w-56 rounded-full bg-gradient-to-r from-[#BAD3F9] to-[#6F96D1]" />
        </div>

      
        <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl bg-white/80 border border-[#D0E4FF] px-4 py-3 shadow-sm">
          <span className="text-xs font-semibold tracking-wide text-slate-500">
            ID #{maquina.id}
          </span>

          <span className="h-4 w-px bg-[#D0E4FF]" />

          <span className="text-xs font-medium text-[#091F5B] bg-[#EAF4FF] px-2 py-0.5 rounded-full">
            {labelTipo}
          </span>

          {lavSelecionada && (
            <>
              <span className="h-4 w-px bg-[#D0E4FF]" />
              <span className="text-xs text-slate-600">
                {lavSelecionada.nomeFantasia}
              </span>
            </>
          )}

          <span className="h-4 w-px bg-[#D0E4FF]" />

          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
              form.ativa
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-slate-100 text-slate-700 border border-slate-200"
            }`}
          >
            {form.ativa ? "Ativa" : "Inativa"}
          </span>
        </div>
      </header>

     
      <div className="rounded-3xl bg-white/80 border border-[#D0E4FF] shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1.3fr] gap-8 p-6 lg:p-8">
       
          <section className="space-y-6">
         
            <div>
              <label className="block text-sm font-medium text-[#091F5B]">
                Tipo da Máquina
              </label>

              <select
                name="tipo"
                value={form.tipo}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-[#D0E4FF] px-3 py-2.5"
              >
                <option value="">Selecione…</option>
                <option value="LAVADORA">Lavadora</option>
                <option value="SECADORA">Secadora</option>
              </select>
            </div>

        
            <div>
              <label className="block text-sm font-medium text-[#091F5B]">
                Lavanderia
              </label>

              <select
                name="lavanderiaId"
                value={form.lavanderiaId}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-[#D0E4FF] px-3 py-2.5"
              >
                <option value="">Selecione…</option>

                {lavanderias.map((lav) => (
                  <option key={lav.id} value={lav.id}>
                    {lav.nomeFantasia}
                  </option>
                ))}
              </select>

              {lavSelecionada && (
                <p className="mt-1 text-xs text-slate-500">
                  Endereço: {lavSelecionada.endereco}
                </p>
              )}
            </div>

      
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#091F5B]">
                  Capacidade (kg)
                </label>
                <input
                  type="number"
                  name="capacidade"
                  min={1}
                  step={1}
                  value={form.capacidade}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-2xl border border-[#D0E4FF] px-3 py-2.5"
                  placeholder="Ex: 10"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#091F5B]">
                  Valor por ciclo (R$)
                </label>
                <input
                  type="number"
                  name="preco"
                  min={0}
                  step={0.01}
                  value={form.preco}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-2xl border border-[#D0E4FF] px-3 py-2.5"
                  placeholder="Ex: 12.50"
                />
              </div>
            </div>
          </section>

         
          <section className="space-y-6">
          
            <div className="rounded-2xl border border-[#D0E4FF] px-4 py-4 bg-[#F7FBFF]">
              <label className="text-sm font-semibold text-[#091F5B]">
                Disponibilidade
              </label>

              <div className="flex items-center gap-4 mt-3">
                <input
                  id="ativa"
                  type="checkbox"
                  name="ativa"
                  checked={form.ativa}
                  onChange={handleChange}
                  className="peer sr-only"
                />

                <label
                  htmlFor="ativa"
                  className="relative inline-flex h-7 w-14 rounded-full cursor-pointer bg-slate-300 peer-checked:bg-emerald-500 transition"
                >
                  <span className="absolute h-5 w-5 bg-white rounded-full top-1 left-1 transition peer-checked:translate-x-7" />
                </label>

                <span className="text-sm font-medium text-[#091F5B]">
                  Máquina {form.ativa ? "ativa" : "inativa"}
                </span>
              </div>
            </div>

         
            <div className="rounded-2xl border border-[#D0E4FF] px-4 py-4 bg-white">
              <h2 className="text-sm font-semibold text-[#091F5B]">
                Foto da Lavanderia
              </h2>

              {form.foto ? (
                <img
                  src={form.foto}
                  className="mt-3 w-full h-48 object-cover rounded-xl shadow ring-2 ring-[#BAD3F9]"
                />
              ) : (
                <div className="mt-3 h-48 rounded-xl bg-[#EAF4FF] border border-[#D0E4FF] flex items-center justify-center text-slate-500 text-sm">
                  Nenhuma foto cadastrada.
                </div>
              )}
            </div>
          </section>
        </div>

       
        <div className="border-t border-[#D0E4FF] bg-[#F7FBFF] px-6 py-4 flex gap-3 flex-wrap">
          <button
            onClick={salvar}
            className="bg-[#344EAD] text-white px-6 py-2.5 rounded-xl hover:bg-[#091F5B] shadow"
          >
            Salvar alterações
          </button>

          <button
            onClick={excluir}
            className="bg-gradient-to-r from-rose-500 to-rose-600 text-white px-6 py-2.5 rounded-xl shadow hover:opacity-90"
          >
            Excluir máquina
          </button>

          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2.5 rounded-xl border bg-white text-[#344EAD] hover:bg-[#F4F8FF]"
          >
            Voltar
          </button>
        </div>
      </div>
    </div>
  );
}
