import { useEffect, useMemo, useState } from "react"
import type { ReservaType } from "../utils/ReservaType"
import ItemReserva from "./components/ItemReserva"
import { FiFilter, FiSearch, FiRefreshCw } from "react-icons/fi"

const apiUrl = import.meta.env.VITE_API_URL

const adminToken = localStorage.getItem("adminToken")

const authHeader = {
  headers: {
    Authorization: `Bearer ${adminToken}`,
  },
}


type Status = "TODAS" | "FEITA" | "EM_ANDAMENTO" | "CANCELADA"

export default function AdminReservas() {
  const [reservas, setReservas] = useState<ReservaType[]>([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  const [statusFilter, setStatusFilter] = useState<Status>("TODAS")
  const [search, setSearch] = useState("")

  useEffect(() => {
    async function getReservas() {
      try {
        setErro(null)
        setLoading(true)

        const response = await fetch(`${apiUrl}/reservas`, authHeader)

        if (!response.ok) {
          throw new Error("Falha ao carregar as reservas.")
        }

        const dados = await response.json()
        setReservas(Array.isArray(dados) ? dados : [])
      } catch (e: any) {
        setErro(e?.message ?? "Não foi possível carregar as reservas.")
      } finally {
        setLoading(false)
      }
    }
    getReservas()
  }, [])

  const counts = useMemo(() => {
    const base: Record<Status, number> = {
      TODAS: reservas.length,
      FEITA: 0,
      EM_ANDAMENTO: 0,
      CANCELADA: 0,
    }
    reservas.forEach((r: any) => {
      if (r.status === "FEITA") base.FEITA++
      else if (r.status === "EM_ANDAMENTO") base.EM_ANDAMENTO++
      else if (r.status === "CANCELADA") base.CANCELADA++
    })
    return base
  }, [reservas])

  const reservasFiltradas = useMemo(() => {
    const q = search.trim().toLowerCase()
    return reservas.filter((r: any) => {
      const byStatus =
        statusFilter === "TODAS" ? true : r.status === statusFilter
      if (!byStatus) return false

      if (!q) return true
      const nomeLav =
        r.maquina?.lavanderia?.nomeFantasia?.toLowerCase() || ""
      const endLav = r.maquina?.lavanderia?.endereco?.toLowerCase() || ""
      const maquinaTipo = r.maquina?.tipo?.toLowerCase() || ""
      return (
        nomeLav.includes(q) ||
        endLav.includes(q) ||
        maquinaTipo.includes(q) ||
        String(r.id).includes(q)
      )
    })
  }, [reservas, statusFilter, search])

  const listaReservas = reservasFiltradas.map((res) => (
    <ItemReserva
      key={res.id}
      reserva={res as any}
      reservas={reservas as any}
      setReservas={setReservas as any}
    />
  ))

  if (loading) {
    return (
      <div className="mt-28 px-4 max-w-7xl mx-auto">
        <Header />
        <div className="rounded-2xl bg-white border border-[#CFE0FF] shadow p-6 mt-4">
          <div className="h-10 w-64 bg-[#EAF4FF] rounded animate-pulse" />
          <div className="mt-4 h-64 bg-[#EAF4FF] rounded-xl animate-pulse" />
        </div>
      </div>
    )
  }

  if (erro) {
    return (
      <div className="mt-28 px-4 max-w-7xl mx-auto">
        <Header />
        <div className="rounded-2xl bg-rose-50 text-rose-700 ring-1 ring-rose-200 p-6 mt-4">
          {erro}
        </div>
      </div>
    )
  }

  return (
    <div className="mt-28 px-4 max-w-7xl mx-auto">
      <Header />

      {/* Filtros */}
      <div className="mt-4 rounded-2xl bg-white border border-[#CFE0FF] shadow p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-center gap-2 text-[#091F5B]/80">
            <FiFilter className="opacity-80" />
            <span className="text-sm">Filtrar por situação:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["TODAS", "FEITA", "EM_ANDAMENTO", "CANCELADA"] as Status[]).map(
              (s) => {
                const active = statusFilter === s

                const badge =
                  s === "FEITA"
                    ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                    : s === "EM_ANDAMENTO"
                    ? "bg-amber-50 text-amber-700 ring-amber-200"
                    : s === "CANCELADA"
                    ? "bg-slate-100 text-slate-700 ring-slate-200"
                    : "bg-[#EAF4FF] text-[#344EAD] ring-[#CFE0FF]" // TODAS

                const label =
                  s === "TODAS"
                    ? "Todas"
                    : s === "FEITA"
                    ? "Feitas"
                    : s === "EM_ANDAMENTO"
                    ? "Em andamento"
                    : "Canceladas"

                return (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`px-3 py-1.5 rounded-xl text-sm ring-1 transition ${badge} ${
                      active ? "ring-2" : "opacity-95 hover:opacity-100"
                    }`}
                  >
                    {label} ({(counts as any)[s]})
                  </button>
                )
              }
            )}
          </div>

          <div className="relative w-full lg:w-80">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por lavanderia, endereço, tipo ou ID…"
              className="w-full rounded-xl border border-[#CFE0FF] bg-white pl-10 pr-10 py-2.5 text-sm
                         outline-none focus:ring-2 focus:ring-[#BAD3F9]/70 focus:border-[#6F96D1] transition"
            />
            <FiSearch className="absolute left-3 top-3.5 text-slate-400" />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-2 top-2.5 text-slate-400 hover:text-slate-600"
                title="Limpar"
              >
                <FiRefreshCw />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tabela */}
      <div className="mt-4 rounded-2xl bg-white border border-[#CFE0FF] shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left text-slate-700">
            <thead
              className="uppercase text-xs text-[#091F5B]/80
                         bg-gradient-to-r from-[#F4F8FF] via-[#EEF5FF] to-[#F4F8FF]
                         border-b border-[#CFE0FF]"
            >
              <tr>
                <th className="px-6 py-4">Foto</th>
                <th className="px-6 py-4">Lavanderia / Máquina</th>
                <th className="px-6 py-4">Cliente</th>
                <th className="px-6 py-4">Período</th>
                <th className="px-6 py-4">Situação</th>
                <th className="px-6 py-4">Pagamento</th>
                <th className="px-6 py-4">Ações</th>
              </tr>
            </thead>
            <tbody className="[&>tr:hover]:bg-[#F6FAFF]">{listaReservas}</tbody>
          </table>
        </div>

        {reservasFiltradas.length === 0 && (
          <div className="p-8 text-center text-slate-500">
            Nenhuma reserva encontrada para os filtros atuais.
          </div>
        )}
      </div>
    </div>
  )
}

function Header() {
  return (
    <header className="mb-2">
      <h1 className="text-3xl md:text-4xl font-bold">
        <span className="bg-gradient-to-r from-[#344EAD] to-[#091F5B] bg-clip-text text-transparent">
          Controle de Reservas
        </span>
      </h1>
      <p className="mt-1 text-slate-600">
        Acompanhe e gerencie as reservas das suas máquinas.
      </p>
      <div className="mt-3 h-1.5 w-44 rounded-full bg-gradient-to-r from-[#BAD3F9] to-[#6F96D1]" />
    </header>
  )
}
