import { Link } from "react-router-dom"
import { toast } from "sonner"
import { Pencil, Trash2 } from "lucide-react"
import type { MaquinaType } from "../../utils/MaquinaType"

const apiUrl = import.meta.env.VITE_API_URL

type Props = {
  maquina: MaquinaType
  maquinas: MaquinaType[]
  setMaquinas: (lista: MaquinaType[]) => void
}

export default function ItemMaquina({ maquina, maquinas, setMaquinas }: Props) {
  const token = localStorage.getItem("adminToken") ?? ""

  async function toggleAtiva(id: string) {
    try {
      const response = await fetch(`${apiUrl}/maquinas/toggle-ativa/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const atualizada: MaquinaType = await response.json()
        const novaLista = maquinas.map((m) => (m.id === id ? atualizada : m))
        setMaquinas(novaLista)
        toast.success(`Máquina ${atualizada.ativa ? "ativada" : "desativada"}`)
      } else {
        const err = await response.json().catch(() => ({}))
        toast.error(err?.erro ?? "Erro ao atualizar status")
      }
    } catch {
      toast.error("Erro de conexão")
    }
  }

  async function excluirMaquina(id: string) {
    if (!confirm("Confirma excluir esta máquina?")) return
    try {
      const r = await fetch(`${apiUrl}/maquinas/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (r.ok) {
        setMaquinas(maquinas.filter((m) => m.id !== id))
        toast.success("Máquina excluída com sucesso")
      } else {
        const err = await r.json().catch(() => ({}))
        toast.error(err?.erro ?? "Erro ao excluir máquina")
      }
    } catch {
      toast.error("Erro de conexão")
    }
  }

  const lav = maquina.lavanderia
  const ativa = Boolean(maquina.ativa)

  const labelTipo = maquina.tipo === "SECADORA" ? "Secadora" : "Lavadora"

  return (
    <tr className="group border-b border-[#D0E4FF] bg-white/90 hover:bg-[#F7FAFF] transition-colors shadow-sm">

      <td className="px-6 py-4 align-middle">
        {lav?.fotoUrl ? (
          <img
            src={lav.fotoUrl}
            alt={lav.nomeFantasia}
            className="w-24 h-16 object-cover rounded-xl ring-1 ring-[#BAD3F9]"
          />
        ) : (
          <div className="w-24 h-16 rounded-xl bg-[#EAF4FF] ring-1 ring-[#BAD3F9] grid place-content-center text-slate-400 text-xs">
            sem foto
          </div>
        )}
      </td>

    
      <td className="px-6 py-4 align-middle text-[#091F5B]">
        <div className="flex flex-col">
          <span className="font-semibold">{labelTipo}</span>
          <span className="text-[11px] text-slate-500 font-mono mt-0.5">
            ID: {maquina.id}
          </span>
        </div>
      </td>

   
      <td className="px-6 py-4 align-middle text-slate-700">
        {lav?.nomeFantasia ?? "—"}
      </td>

 
      <td className="px-6 py-4 align-middle text-slate-600">
        {lav?.endereco ?? "—"}
      </td>

  
      <td className="px-6 py-4 align-middle">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ring-1 ${
              ativa
                ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                : "bg-slate-100 text-slate-700 ring-slate-200"
            }`}
          >
            {ativa ? "Ativa" : "Inativa"}
          </span>

          <button
            onClick={() => toggleAtiva(maquina.id)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 ${
              ativa
                ? "bg-emerald-500 hover:bg-emerald-600 focus:ring-emerald-300"
                : "bg-slate-400 hover:bg-slate-500 focus:ring-slate-300"
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                ativa ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </td>

 
      <td className="px-6 py-4 align-middle">
        <div className="flex items-center gap-2">
          <Link
            to={`/admin/maquinas/editar/${maquina.id}`}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold text-white bg-[#344EAD] hover:bg-[#091F5B] ring-1 ring-[#BAD3F9] shadow-sm hover:shadow-md transition"
          >
            <Pencil className="h-4 w-4" />
            Editar
          </Link>

          <button
            type="button"
            onClick={() => excluirMaquina(maquina.id)}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 shadow-sm hover:shadow-md transition"
          >
            <Trash2 className="h-4 w-4" />
            Excluir
          </button>
        </div>
      </td>
    </tr>
  )
}