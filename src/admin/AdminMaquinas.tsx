// src/admin/AdminMaquinas.tsx
import { useEffect, useState } from "react"
import { toast } from "sonner"
import { Link } from "react-router-dom"
import type { MaquinaType } from "../utils/MaquinaType"
import ItemMaquina from "./components/ItemMaquina"

const apiUrl = import.meta.env.VITE_API_URL

export default function AdminMaquinas() {
  const [maquinas, setMaquinas] = useState<MaquinaType[]>([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    async function carregar() {
      try {
        setErro(null)
        setLoading(true)

        const token = localStorage.getItem("adminToken") ?? ""
        const r = await fetch(`${apiUrl}/maquinas/proprietario/minhas`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!r.ok) {
          const err = await r.json().catch(() => ({}))
          throw new Error(err?.erro ?? "Falha ao buscar máquinas")
        }

        const dados = await r.json()
        setMaquinas(Array.isArray(dados) ? dados : [])
      } catch (e: any) {
        setErro(e?.message ?? "Erro ao carregar máquinas")
        toast.error(e?.message ?? "Erro ao carregar máquinas")
      } finally {
        setLoading(false)
      }
    }

    carregar()
  }, [])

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

      <div className="mt-4 rounded-2xl bg-white border border-[#CFE0FF] shadow overflow-hidden">

        {/* 🔵 TOPO — AGORA COM O BOTÃO "NOVA MÁQUINA" */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#CFE0FF] bg-gradient-to-r from-[#F4F8FF] via-[#EEF5FF] to-[#F4F8FF]">
          <span className="text-sm text-[#091F5B]/80">
            Máquinas cadastradas nas suas lavanderias
          </span>

          <Link
            to="/admin/maquinas/nova"
            className="
              inline-flex items-center gap-1.5 text-xs font-semibold text-white
              bg-[#344EAD] hover:bg-[#091F5B]
              px-4 py-2 rounded-xl shadow-sm ring-1 ring-[#BAD3F9]
              hover:shadow-md transition
            "
          >
            + Nova Máquina
          </Link>
        </div>

        {/* TABELA */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left text-slate-700">
            <thead
              className="uppercase text-xs text-[#091F5B]/80
                         bg-gradient-to-r from-[#F4F8FF] via-[#EEF5FF] to-[#F4F8FF]
                         border-b border-[#CFE0FF]"
            >
              <tr>
                <th className="px-6 py-4">Foto</th>
                <th className="px-6 py-4">Tipo</th>
                <th className="px-6 py-4">Lavanderia</th>
                <th className="px-6 py-4">Endereço</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Ações</th>
              </tr>
            </thead>

            <tbody className="[&>tr:hover]:bg-[#F6FAFF]">
              {maquinas.map((maq) => (
                <ItemMaquina
                  key={maq.id}
                  maquina={maq}
                  maquinas={maquinas}
                  setMaquinas={setMaquinas}
                />
              ))}
            </tbody>
          </table>
        </div>

        {maquinas.length === 0 && (
          <div className="p-8 text-center text-slate-500">
            Nenhuma máquina cadastrada nas suas lavanderias ainda.
          </div>
        )}
      </div>
    </div>
  )
}

/* HEADER */
function Header() {
  return (
    <header className="mb-2">
      <h1 className="text-3xl md:text-4xl font-bold">
        <span className="bg-gradient-to-r from-[#344EAD] to-[#091F5B] bg-clip-text text-transparent">
          Minhas Máquinas
        </span>
      </h1>
      <p className="mt-1 text-slate-600">
        Gerencie as máquinas cadastradas nas suas lavanderias.
      </p>
      <div className="mt-3 h-1.5 w-44 rounded-full bg-gradient-to-r from-[#BAD3F9] to-[#6F96D1]" />
    </header>
  )
}
