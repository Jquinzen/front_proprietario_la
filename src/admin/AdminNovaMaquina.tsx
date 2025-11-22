import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { useState, useEffect, useMemo } from "react"
import { motion } from "framer-motion"
import { FiSearch } from "react-icons/fi"
import type { LavanderiaType } from "../utils/LavanderiaType"
import { useAdminStore } from "./context/AdminContext"

const apiUrl = import.meta.env.VITE_API_URL

type Inputs = {
  tipo: "LAVADORA" | "SECADORA"
  preco: number
  capacidade: number
  lavanderia_id: string
  ativa: boolean
}

export default function AdminNovaMaquina() {
  const [lavanderias, setLavanderias] = useState<LavanderiaType[]>([])
  const [loadingLav, setLoadingLav] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [search, setSearch] = useState("")
  const { admin } = useAdminStore()

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    setValue,
    trigger,
    watch,
    formState: { errors },
  } = useForm<Inputs>({
    defaultValues: {
      tipo: "LAVADORA",
      capacidade: 4,
      preco: 10,
      lavanderia_id: "",
      ativa: true,
    },
    mode: "onChange",
  })

  const tipo = watch("tipo")
  const preco = watch("preco")
  const capacidade = watch("capacidade")
  const lavanderia_id = watch("lavanderia_id")
  const ativa = watch("ativa")

  useEffect(() => {
    async function getLavanderias() {
      try {
        setLoadingLav(true)
        const response = await fetch(`${apiUrl}/lavanderias`)
        const dados = await response.json()
        setLavanderias(Array.isArray(dados) ? dados : [])
      } catch {
        toast.error("Não foi possível carregar as lavanderias.")
      } finally {
        setLoadingLav(false)
      }
    }
    getLavanderias()
    setFocus("tipo")
  }, [setFocus])

  const filteredLav = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return lavanderias
    return lavanderias.filter(
      (l) =>
        l.nomeFantasia?.toLowerCase().includes(q) ||
        l.endereco?.toLowerCase().includes(q)
    )
  }, [lavanderias, search])

  const selectedLav = useMemo(
    () => lavanderias.find((l) => String(l.id) === String(lavanderia_id)) || null,
    [lavanderias, lavanderia_id]
  )

  async function incluirMaquina(data: Inputs) {
    if (!data.lavanderia_id) {
      toast.error("Selecione uma lavanderia.")
      return
    }

    const body = {
      tipo: data.tipo,
      status_maquina: data.ativa ? "DISPONIVEL" : "EM_MANUTENCAO",
      capacidade: Number(data.capacidade),
      preco: Number(data.preco),
      lavanderia_id: data.lavanderia_id,
    }

    try {
      setSubmitting(true)

      const response = await fetch(`${apiUrl}/maquinas`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
        body: JSON.stringify(body),
      })

      if (response.status === 201) {
        toast.success("🚀 Máquina cadastrada com sucesso!")
        reset({
          tipo: "LAVADORA",
          capacidade: 4,
          preco: 10,
          lavanderia_id: "",
          ativa: true,
        })
        setSearch("")
      } else {
        const erro = await response.json().catch(() => ({}))
        toast.error(erro?.erro ?? "Erro no cadastro da Máquina...")
      }
    } catch {
      toast.error("Erro de conexão. Tente novamente.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-4 mt-28 mb-16">
      <div className="mb-6">
        <div className="mt-2 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">
              <span className="bg-gradient-to-r from-[#344EAD] to-[#091F5B] bg-clip-text text-transparent">
                Inclusão de Máquinas
              </span>
            </h1>
            <p className="mt-1 text-slate-600">
              Cadastre novos equipamentos e mantenha suas unidades operando no pico.
            </p>
          </div>

          <div className="text-xs text-slate-500 max-w-lg">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F4F8FF] ring-1 ring-[#CFE0FF] px-3 py-1">
              Dica: mantenha <b>nomes e endereços atualizados</b> para facilitar reservas.
            </span>
          </div>
        </div>

        <div className="mt-3 h-1.5 w-48 rounded-full bg-gradient-to-r from-[#BAD3F9] to-[#6F96D1]" />
      </div>

      <form onSubmit={handleSubmit(incluirMaquina)} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          
          {/* TIPO */}
          <motion.section
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl bg-white border border-[#CFE0FF] shadow p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-[#091F5B]">Tipo da máquina</h2>
              <span className="text-xs text-slate-500">
                Escolha o tipo ideal para a operação desta unidade.
              </span>
            </div>

            <div className="mt-4 inline-flex rounded-xl ring-1 ring-[#CFE0FF] p-1 bg-[#F4F8FF]">
              {(["LAVADORA", "SECADORA"] as const).map((op) => {
                const active = tipo === op
                return (
                  <button
                    key={op}
                    type="button"
                    onClick={async () => {
                      setValue("tipo", op, {
                        shouldDirty: true,
                        shouldTouch: true,
                        shouldValidate: true,
                      })
                      await trigger("tipo")
                    }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                      active
                        ? "bg-white text-[#334DB3] shadow-sm"
                        : "text-slate-600 hover:text-slate-800"
                    }`}
                  >
                    {op === "LAVADORA" ? "Lavar" : "Secar"}
                  </button>
                )
              })}
            </div>

            <select
              id="tipo"
              className="sr-only"
              aria-hidden
              {...register("tipo", { required: "Selecione o tipo" })}
              value={tipo}
              onChange={(e) => {
                const v = e.target.value as "LAVADORA" | "SECADORA"
                setValue("tipo", v, {
                  shouldDirty: true,
                  shouldTouch: true,
                  shouldValidate: true,
                })
              }}
            >
              <option value="LAVADORA">LAVADORA</option>
              <option value="SECADORA">SECADORA</option>
            </select>
          </motion.section>

          {/* PREÇO + CAPACIDADE */}
          <motion.section
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl bg-white border border-[#CFE0FF] shadow p-6 space-y-4"
          >
            <div>
              <label className="font-medium text-[#091F5B]">Preço (R$)</label>
              <input
                type="number"
                min={1}
                step="0.5"
                {...register("preco", { valueAsNumber: true })}
                className="mt-1 w-full rounded-xl border border-[#CFE0FF] bg-white px-3 py-2.5 text-sm outline-none 
                focus:ring-2 focus:ring-[#BAD3F9]/60 focus:border-[#BAD3F9] transition"
              />
            </div>

            <div>
              <label className="font-medium text-[#091F5B]">Capacidade (Kg)</label>
              <input
                type="number"
                min={1}
                {...register("capacidade", { valueAsNumber: true })}
                className="mt-1 w-full rounded-xl border border-[#CFE0FF] bg-white px-3 py-2.5 text-sm outline-none
                focus:ring-2 focus:ring-[#BAD3F9]/60 focus:border-[#BAD3F9] transition"
              />
            </div>
          </motion.section>

          {/* LAVANDERIA */}
          <motion.section
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl bg-white border border-[#CFE0FF] shadow p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-[#091F5B]">Vincular lavanderia</h2>
              <span className="text-xs text-slate-500">
                A máquina será disponibilizada para reservas nesta unidade.
              </span>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Buscar por nome ou endereço..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border-[#CFE0FF] bg-white px-10 py-2.5 text-sm outline-none
                  focus:ring-2 focus:ring-[#BAD3F9]/60 focus:border-[#BAD3F9] transition"
                />
                <FiSearch className="absolute left-3 top-3.5 text-slate-400 text-lg pointer-events-none" />
              </div>
            </div>

            <div className="mt-3">
              <label
                htmlFor="lavanderia_id"
                className="block text-sm font-medium text-[#091F5B] mb-1"
              >
                Lavanderia
              </label>
              <select
                id="lavanderia_id"
                className="w-full rounded-xl border-[#CFE0FF] bg-white text-slate-900 text-sm px-3 py-2.5 outline-none
                focus:ring-2 focus:ring-[#BAD3F9]/60 focus:border-[#BAD3F9] transition cursor-pointer"
                {...register("lavanderia_id", { required: "Selecione uma lavanderia" })}
                value={lavanderia_id}
                onChange={(e) => {
                  const v = e.target.value
                  setValue("lavanderia_id", v, {
                    shouldDirty: true,
                    shouldTouch: true,
                    shouldValidate: true,
                  })
                  trigger("lavanderia_id")
                }}
              >
                <option value="">Selecione...</option>
                {loadingLav ? (
                  <option disabled>Carregando...</option>
                ) : filteredLav.length === 0 ? (
                  <option disabled>Nenhum resultado</option>
                ) : (
                  filteredLav.map((lav) => (
                    <option key={lav.id} value={lav.id}>
                      {lav.nomeFantasia} — {lav.endereco}
                    </option>
                  ))
                )}
              </select>
            </div>
          </motion.section>

          {/* DISPONIBILIDADE */}
          <motion.section
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl bg-white border border-[#CFE0FF] shadow p-6"
          >
            <h2 className="font-semibold text-[#091F5B]">Disponibilidade</h2>
            <p className="text-xs text-slate-500">
              Ative para permitir reservas imediatamente após o cadastro.
            </p>

            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                className={`relative inline-flex h-6 w-11 items-center rounded-full cursor-pointer transition-colors focus:outline-none focus:ring-2 ${
                  ativa
                    ? "bg-emerald-500 focus:ring-emerald-300"
                    : "bg-slate-400 focus:ring-slate-300"
                }`}
                onClick={() => setValue("ativa", !ativa)}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                    ativa ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
              <label className="text-sm font-medium text-slate-800 select-none">
                {ativa ? "Ativa" : "Inativa"}
              </label>
            </div>
          </motion.section>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 cursor-pointer text-white
              bg-[#334DB3] hover:bg-[#2F46A8]
              focus:ring-4 focus:ring-[#BAD3F9]/60
              font-semibold rounded-xl text-sm px-6 py-2.5
              shadow-sm hover:shadow-md transition disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/60 border-t-transparent" />
                  Enviando...
                </>
              ) : (
                <>
                  <span className="text-base leading-none">＋</span>
                  Incluir
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                reset({
                  tipo: "LAVADORA",
                  capacidade: 4,
                  preco: 10,
                  lavanderia_id: "",
                  ativa: true,
                })
                setSearch("")
              }}
              className="inline-flex items-center gap-2 cursor-pointer text-[#334DB3] hover:text-[#2F46A8]
              bg-[#F4F8FF] hover:bg-[#EEF5FF]
              border border-[#CFE0FF] font-semibold rounded-xl text-sm px-4 py-2.5 transition"
            >
              Limpar
            </button>
          </div>
        </div>

        {/* =================================== */}
        {/*   RESUMO DO CADASTRO — OPÇÃO A     */}
        {/* =================================== */}
        <aside className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.02 }}
            className="rounded-2xl bg-white border border-[#CFE0FF] shadow p-6"
          >
            <h3 className="font-semibold text-[#091F5B]">Resumo do cadastro</h3>
            <p className="text-xs text-slate-500">
              Revise antes de enviar. Você pode ajustar depois.
            </p>

            <dl className="mt-4 space-y-3 text-sm">

              <div className="flex items-start gap-3">
                <dt className="w-28 text-slate-500">Tipo</dt>
                <dd className="font-medium text-slate-800">
                  {tipo === "SECADORA" ? "Secar" : "Lavar"}
                </dd>
              </div>

              <div className="flex items-start gap-3">
                <dt className="w-28 text-slate-500">Lavanderia</dt>
                <dd className="font-medium text-slate-800">
                  {selectedLav ? (
                    <>
                      <div>{selectedLav.nomeFantasia}</div>
                      <div className="text-xs text-slate-500">{selectedLav.endereco}</div>
                    </>
                  ) : (
                    <span className="text-slate-400">Não selecionada</span>
                  )}
                </dd>
              </div>

              <div className="flex items-start gap-3">
                <dt className="w-28 text-slate-500">Capacidade</dt>
                <dd className="font-medium text-slate-800">
                  {capacidade} kg
                </dd>
              </div>

              <div className="flex items-start gap-3">
                <dt className="w-28 text-slate-500">Preço</dt>
                <dd className="font-medium text-slate-800">
                  R$ {preco}
                </dd>
              </div>

              <div className="flex items-start gap-3">
                <dt className="w-28 text-slate-500">Status</dt>
                <dd>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ring-1 ${
                      ativa
                        ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                        : "bg-slate-100 text-slate-700 ring-slate-200"
                    }`}
                  >
                    {ativa ? "Ativa" : "Inativa"}
                  </span>
                </dd>
              </div>

            </dl>
          </motion.div>

          {/* BOAS PRÁTICAS */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="rounded-2xl bg-white border border-[#CFE0FF] shadow p-6"
          >
            <h3 className="font-semibold text-[#091F5B]">Boas práticas</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>• Cadastre equipamentos com o <b>tipo correto</b> para evitar problemas de agenda.</li>
              <li>• Ative a unidade apenas quando houver <b>disponibilidade real</b>.</li>
              <li>• Verifique nome e endereço da unidade para garantir <b>buscas mais rápidas</b>.</li>
            </ul>

            <details className="mt-3 rounded-xl bg-[#F4F8FF] border border-[#CFE0FF] px-3 py-2 text-sm text-slate-700">
              <summary className="cursor-pointer select-none">Como devo nomear minhas unidades?</summary>
              <div className="mt-2 text-slate-600">
                Use padrões como <b>“Unidade Centro - Rua X, 123”</b>. Isso ajuda no suporte e nos relatórios.
              </div>
            </details>
          </motion.div>

          {selectedLav?.fotoUrl && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="rounded-2xl bg-white border border-[#CFE0FF] shadow p-6"
            >
              <h3 className="font-semibold text-[#091F5B]">Preview da Lavanderia</h3>
              <img
                src={selectedLav.fotoUrl}
                alt="Lavanderia"
                className="mt-3 w-full h-36 object-cover rounded-xl ring-1 ring-[#CFE0FF]"
              />
            </motion.div>
          )}
        </aside>
      </form>
    </div>
  )
}
