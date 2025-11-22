import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { useEffect } from "react"

const apiUrl = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, "")

type Inputs = {
  nomeFantasia: string
  razaoSocial?: string
  endereco: string
  telefone?: string
  descricao?: string
  fotoUrl?: string
  destaque?: boolean
  horarioAbertura?: string
  horarioFechamento?: string
  latitude?: string
  longitude?: string
}

export default function AdminNovaLavanderia() {
  const { register, handleSubmit, reset, setFocus, watch } = useForm<Inputs>({
    defaultValues: { destaque: true },
  })

  const fotoUrl = watch("fotoUrl")

  useEffect(() => {
    setFocus("nomeFantasia")
  }, [setFocus])

  function onSubmit(data: Inputs) {
    incluir(data)
  }

  async function incluir(data: Inputs) {
    if (!apiUrl) {
      toast.error("VITE_API_URL não configurada.")
      return
    }

    // trata latitude/longitude (string -> number | null)
    const latitude =
      data.latitude && data.latitude.trim() !== ""
        ? Number(data.latitude.replace(",", "."))
        : null

    const longitude =
      data.longitude && data.longitude.trim() !== ""
        ? Number(data.longitude.replace(",", "."))
        : null

    try {
      const r = await fetch(`${apiUrl}/lavanderias`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
        body: JSON.stringify({
          nomeFantasia: data.nomeFantasia,
          razaoSocial: data.razaoSocial || null,
          endereco: data.endereco,
          telefone: data.telefone || null,
          descricao: data.descricao || null,
          fotoUrl: data.fotoUrl || null,
          destaque: data.destaque ?? true,
          horarioAbertura: data.horarioAbertura || null,
          horarioFechamento: data.horarioFechamento || null,
          latitude,
          longitude,
        }),
      })

      if (r.status === 201) {
        toast.success("Lavanderia cadastrada com sucesso")
        reset({
          nomeFantasia: "",
          razaoSocial: "",
          endereco: "",
          telefone: "",
          descricao: "",
          fotoUrl: "",
          destaque: true,
          horarioAbertura: "",
          horarioFechamento: "",
          latitude: "",
          longitude: "",
        })
        setFocus("nomeFantasia")
      } else {
        const err = await r.json().catch(() => ({}))
        toast.error(err?.erro ?? "Erro no cadastro da lavanderia")
      }
    } catch {
      toast.error("Erro de conexão. Tente novamente.")
    }
  }

  return (
    <div className="mt-24 px-6 max-w-4xl mx-auto">
      {/* Título */}
      <header className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold">
          <span className="bg-gradient-to-r from-[#344EAD] to-[#091F5B] bg-clip-text text-transparent">
            Nova Lavanderia
          </span>
        </h1>
        <p className="mt-1 text-slate-600">
          Cadastre uma nova unidade. Você pode adicionar a foto (URL) e marcar como destaque.
        </p>
        <div className="mt-3 h-1.5 w-48 rounded-full bg-gradient-to-r from-[#BAD3F9] to-[#6F96D1]" />
      </header>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Coluna principal */}
        <section className="lg:col-span-2 rounded-2xl bg-white border border-[#D0E4FF] shadow p-6 space-y-4">
          <div>
            <label htmlFor="nomeFantasia" className="block mb-1 text-sm font-medium text-[#091F5B]">
              Nome Fantasia
            </label>
            <input
              id="nomeFantasia"
              type="text"
              required
              {...register("nomeFantasia")}
              className="w-full rounded-xl border border-[#D0E4FF] bg-white px-3 py-2.5 text-sm outline-none
                         focus:border-[#344EAD] focus:ring-4 focus:ring-[#BAD3F9]/60 transition"
              placeholder="Ex.: Lavanderia Azul - Centro"
            />
          </div>

          <div>
            <label htmlFor="razaoSocial" className="block mb-1 text-sm font-medium text-[#091F5B]">
              Razão Social 
            </label>
            <input
              id="razaoSocial"
              type="text"
              {...register("razaoSocial")}
              placeholder="Ex.: Lavanderia Azul LTDA"
              className="w-full rounded-xl border border-[#D0E4FF] bg-white px-3 py-2.5 text-sm outline-none
                         focus:border-[#344EAD] focus:ring-4 focus:ring-[#BAD3F9]/60 transition"
            />
          </div>

          <div>
            <label htmlFor="endereco" className="block mb-1 text-sm font-medium text-[#091F5B]">
              Endereço
            </label>
            <input
              id="endereco"
              type="text"
              required
              {...register("endereco")}
              placeholder="Rua, número, bairro, cidade"
              className="w-full rounded-xl border border-[#D0E4FF] bg-white px-3 py-2.5 text-sm outline-none
                         focus:border-[#344EAD] focus:ring-4 focus:ring-[#BAD3F9]/60 transition"
            />
          </div>

          <div>
            <label htmlFor="telefone" className="block mb-1 text-sm font-medium text-[#091F5B]">
              Telefone 
            </label>
            <input
              id="telefone"
              type="text"
              {...register("telefone")}
              placeholder="(53) 9 9999-9999"
              className="w-full rounded-xl border border-[#D0E4FF] bg-white px-3 py-2.5 text-sm outline-none
                         focus:border-[#344EAD] focus:ring-4 focus:ring-[#BAD3F9]/60 transition"
            />
          </div>

          {/* Horários lado a lado */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="horarioAbertura"
                className="block mb-1 text-sm font-medium text-[#091F5B]"
              >
                Horário de Abertura (opcional)
              </label>
              <input
                id="horarioAbertura"
                type="time"
                {...register("horarioAbertura")}
                className="w-full rounded-xl border border-[#D0E4FF] bg-white px-3 py-2.5 text-sm outline-none
                           focus:border-[#344EAD] focus:ring-4 focus:ring-[#BAD3F9]/60 transition"
              />
            </div>

            <div>
              <label
                htmlFor="horarioFechamento"
                className="block mb-1 text-sm font-medium text-[#091F5B]"
              >
                Horário de Fechamento (opcional)
              </label>
              <input
                id="horarioFechamento"
                type="time"
                {...register("horarioFechamento")}
                className="w-full rounded-xl border border-[#D0E4FF] bg-white px-3 py-2.5 text-sm outline-none
                           focus:border-[#344EAD] focus:ring-4 focus:ring-[#BAD3F9]/60 transition"
              />
            </div>
          </div>

          {/* Latitude / Longitude lado a lado */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="latitude"
                className="block mb-1 text-sm font-medium text-[#091F5B]"
              >
                Latitude 
              </label>
              <input
                id="latitude"
                type="number"
                step="0.000001"
                {...register("latitude")}
                placeholder="-31.765432"
                className="w-full rounded-xl border border-[#D0E4FF] bg-white px-3 py-2.5 text-sm outline-none
                           focus:border-[#344EAD] focus:ring-4 focus:ring-[#BAD3F9]/60 transition"
              />
            </div>

            <div>
              <label
                htmlFor="longitude"
                className="block mb-1 text-sm font-medium text-[#091F5B]"
              >
                Longitude 
              </label>
              <input
                id="longitude"
                type="number"
                step="0.000001"
                {...register("longitude")}
                placeholder="-52.345678"
                className="w-full rounded-xl border border-[#D0E4FF] bg-white px-3 py-2.5 text-sm outline-none
                           focus:border-[#344EAD] focus:ring-4 focus:ring-[#BAD3F9]/60 transition"
              />
            </div>
          </div>

          <div>
            <label htmlFor="descricao" className="block mb-1 text-sm font-medium text-[#091F5B]">
              Descrição 
            </label>
            <textarea
              id="descricao"
              rows={3}
              {...register("descricao")}
              placeholder="Ex.: Lavanderia self-service com máquinas modernas e secadoras de alta eficiência."
              className="w-full rounded-xl border border-[#D0E4FF] bg-white px-3 py-2.5 text-sm outline-none
                         focus:border-[#344EAD] focus:ring-4 focus:ring-[#BAD3F9]/60 transition resize-none"
            />
          </div>

          <div>
            <label htmlFor="fotoUrl" className="block mb-1 text-sm font-medium text-[#091F5B]">
              URL da Foto 
            </label>
            <input
              id="fotoUrl"
              type="url"
              {...register("fotoUrl")}
              placeholder="https://exemplo.com/imagem.jpg"
              className="w-full rounded-xl border border-[#D0E4FF] bg-white px-3 py-2.5 text-sm outline-none
                         focus:border-[#344E4D] focus:ring-4 focus:ring-[#BAD3F9]/60 transition"
            />
            {/* Preview da imagem */}
            {fotoUrl && fotoUrl.trim() !== "" && (
              <div className="mt-3">
                <img
                  src={fotoUrl}
                  onError={(e) => ((e.currentTarget.style.display = "none"))}
                  alt="Pré-visualização"
                  className="w-full h-40 object-cover rounded-xl ring-1 ring-[#D0E4FF] bg-[#F4F8FF]"
                />
              </div>
            )}
          </div>

          {/* Destaque - switch */}
          <div className="pt-2">
            <label className="block mb-1 text-sm font-medium text-[#091F5B]">Destaque</label>
            <div className="flex items-center gap-3">
              <input
                id="destaque"
                type="checkbox"
                className="peer sr-only"
                defaultChecked
                {...register("destaque")}
              />
              <label
                htmlFor="destaque"
                title="Marcar como destaque"
                className="
                  relative inline-flex h-6 w-11 cursor-pointer select-none rounded-full
                  bg-slate-300 transition-colors duration-200 ease-out
                  peer-checked:bg-emerald-500
                  after:absolute after:left-1 after:top-1 after:h-4 after:w-4
                  after:rounded-full after:bg-white after:shadow
                  after:transition-transform after:duration-200 after:ease-out
                  peer-checked:after:translate-x-5
                "
              />
              <span className="text-sm text-slate-700">Marcar unidade como destaque</span>
            </div>
          </div>

          {/* Ações */}
          <div className="pt-2 flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-xl text-sm font-semibold text-white
                         bg-[#334DB3] hover:bg-[#2F46A8]
                         focus:outline-none focus:ring-4 focus:ring-[#BAD3F9]/60
                         shadow-sm hover:shadow-md transition cursor-pointer"
            >
              Incluir
            </button>

            <button
              type="button"
              onClick={() =>
                reset({
                  nomeFantasia: "",
                  razaoSocial: "",
                  endereco: "",
                  telefone: "",
                  descricao: "",
                  fotoUrl: "",
                  destaque: true,
                  horarioAbertura: "",
                  horarioFechamento: "",
                  latitude: "",
                  longitude: "",
                })
              }
              className="inline-flex items-center h-10 px-5 rounded-xl text-sm font-semibold
                         text-[#334DB3] bg-white border border-[#D0E4FF]
                         hover:bg-[#F4F8FF] hover:text-[#2F46A8]
                         focus:outline-none focus:ring-4 focus:ring-[#BAD3F9]/40 transition"
            >
              Limpar
            </button>
          </div>
        </section>

        {/* Coluna lateral */}
        <aside className="space-y-6">
          <div className="rounded-2xl bg-white border border-[#D0E4FF] shadow p-6">
            <h3 className="font-semibold text-[#091F5B]">Boas práticas</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>• Utilize nomes claros: <b>“Unidade Centro”</b>, <b>“Unidade Sul”</b>.</li>
              <li>• Foto ajuda a destacar sua unidade na listagem.</li>
              <li>• Mantenha o endereço completo para facilitar reservas.</li>
              <li>• Se possível, informe latitude e longitude para melhorar o mapa.</li>
            </ul>
            <div className="mt-4 rounded-xl bg-[#EAF4FF] ring-1 ring-[#D0E4FF] p-3 text-xs text-slate-700">
              Dica: você pode pegar as coordenadas no Google Maps, clicando com o botão direito no local.
            </div>
          </div>
        </aside>
      </form>
    </div>
  )
}
