import { FiX } from "react-icons/fi"
import type { ReservaType, ReservaStatus } from "../../utils/ReservaType"
import { toast } from "sonner"

const apiUrl = import.meta.env.VITE_API_URL

type Props = {
  reserva: ReservaType
  reservas: ReservaType[]
  setReservas: React.Dispatch<React.SetStateAction<ReservaType[]>>
}

function dataHoraBR(iso: string) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return "—"

  return d.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

function StatusBadge({ status }: { status: ReservaStatus }) {
  const colorMap: Record<ReservaStatus, string> = {
    FEITA: "bg-emerald-50 text-emerald-700 ring-emerald-200", 
    EM_ANDAMENTO: "bg-amber-50 text-amber-700 ring-amber-200",
    CANCELADA: "bg-slate-100 text-slate-700 ring-slate-200",
  }

  const labelMap: Record<ReservaStatus, string> = {
    FEITA: "Concluída",
    EM_ANDAMENTO: "Em andamento",
    CANCELADA: "Cancelada",
  }

  const label = labelMap[status] ?? status

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ring-1 ${colorMap[status]}`}
    >
      {label}
    </span>
  )
}

type PagStatus = "FEITO" | "PENDENTE" | "CANCELADO"

function PagamentoBadge({ status }: { status: PagStatus }) {
  const colorMap: Record<PagStatus, string> = {
    FEITO: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    PENDENTE: "bg-amber-50 text-amber-700 ring-amber-200",
    CANCELADO: "bg-rose-50 text-rose-700 ring-rose-200",
  }

  const labelMap: Record<PagStatus, string> = {
    FEITO: "Pago",
    PENDENTE: "Pendente",
    CANCELADO: "Cancelado",
  }

  const label = labelMap[status] ?? status

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ring-1 ${colorMap[status]}`}
    >
      {label}
    </span>
  )
}

function moedaBR(valor: string | number | null | undefined) {
  if (valor == null) return "—"
  const num = Number(valor)
  if (Number.isNaN(num)) return "—"
  return num.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

export default function ItemReserva({ reserva, setReservas }: Props) {
  const token = localStorage.getItem("adminToken") ?? ""

  async function cancelarReserva() {
    if (!confirm("Confirma o cancelamento desta reserva?")) return

    
    const motivo = prompt(
      "Digite o motivo do cancelamento (será enviado ao cliente):"
    ) ?? ""

    const textoMotivo = motivo.trim()
    if (!textoMotivo) {
      toast.error("É obrigatório informar o motivo do cancelamento.")
      return
    }

    try {
      const response = await fetch(`${apiUrl}/reservas/${reserva.id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ mensagem: textoMotivo }),
      })

      if (response.ok) {
     
        setReservas((lista) =>
          lista.map((r) =>
            r.id === reserva.id ? { ...r, status: "CANCELADA" } : r
          )
        )
        toast.success("Reserva cancelada com sucesso.")
      } else {
        const err = await response.json().catch(() => ({}))
        toast.error(err?.erro ?? "Erro ao cancelar reserva")
      }
    } catch {
      toast.error("Erro de conexão")
    }
  }

  const nomeCliente =
    reserva.cliente?.usuario?.nome ??
    `Cliente #${reserva.cliente?.id ?? reserva.cliente_id}`

  const fotoLav = reserva.maquina.lavanderia?.fotoUrl ?? null
  const nomeLav =
    reserva.maquina.lavanderia?.nomeFantasia ?? "Lavanderia sem nome"
  const enderecoLav = reserva.maquina.lavanderia?.endereco ?? ""

  const maquinaNumero = reserva.maquina.id.slice(-4)

  const baseBtn =
    "inline-flex items-center justify-center h-9 px-4 rounded-2xl text-xs font-semibold transition-all " +
    "active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 " +
    "ring-1 ring-inset shadow-sm hover:shadow-md"

  const cancelBtn =
    `${baseBtn} text-white bg-gradient-to-r from-slate-500 to-slate-600 ` +
    "hover:from-slate-600 hover:to-slate-700 ring-slate-400/30 focus-visible:ring-slate-300 " +
    "ring-offset-white/40"

  const podeCancelar = reserva.status === "EM_ANDAMENTO"

  return (
    <tr className="border-b last:border-b-0">
     
      <td className="px-6 py-4">
        {fotoLav ? (
          <img
            src={fotoLav}
            alt="Lavanderia"
            className="w-28 h-20 object-cover rounded-xl ring-1 ring-sky-100"
          />
        ) : (
          <div className="w-28 h-20 rounded-xl bg-sky-50 ring-1 ring-sky-100 flex items-center justify-center text-xs text-slate-400">
            sem foto
          </div>
        )}
      </td>

      
      <td className="px-6 py-4">
        <div className="font-semibold text-slate-900">{nomeLav}</div>
        <div className="text-xs text-slate-500">{enderecoLav}</div>
        <div className="mt-1 text-slate-700">
          Máquina: <b>{reserva.maquina.tipo}</b> #{maquinaNumero}
        </div>
      </td>

      
      <td className="px-6 py-4 text-slate-800">{nomeCliente}</td>

    
      <td className="px-6 py-4">
        <div>
          <b>Início:</b> {dataHoraBR(reserva.inicio)}
        </div>
        <div>
          <b>Fim:</b> {dataHoraBR(reserva.fim)}
        </div>
      </td>

   
      <td className="px-6 py-4">
        <StatusBadge status={reserva.status} />
      </td>

    
      <td className="px-6 py-4">
        {reserva.pagamento ? (
          <div className="space-y-1">
            <PagamentoBadge status={reserva.pagamento.status} />
            <div className="text-xs text-slate-600">
              Valor: {moedaBR(reserva.pagamento.valor)}
            </div>
          </div>
        ) : (
          <span className="text-xs text-slate-400 italic">Sem pagamento</span>
        )}
      </td>

     
      <td className="px-6 py-4 whitespace-nowrap">
        {podeCancelar ? (
          <button
            onClick={cancelarReserva}
            className={cancelBtn}
            title="Cancelar reserva"
          >
            <FiX className="h-4 w-4 -ml-0.5 mr-1" />
            Cancelar reserva
          </button>
        ) : (
          <span className="inline-flex items-center h-9 px-4 rounded-2xl text-xs font-semibold text-slate-700 bg-slate-50 ring-1 ring-slate-200">
            {reserva.status === "FEITA" ? "Concluída" : "Cancelada"}
          </span>
        )}
      </td>
    </tr>
  )
}
