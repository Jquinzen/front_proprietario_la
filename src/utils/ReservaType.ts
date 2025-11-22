import type { MaquinaType } from "./MaquinaType"

export type ReservaStatus = "FEITA" | "EM_ANDAMENTO" | "CANCELADA"

export type ReservaType = {
  id: string
  status: ReservaStatus

  inicio: string
  fim: string

  cliente_id: string
  maquina_id: string

  createdAt: string
  updatedAt: string

  maquina: MaquinaType & {
    lavanderia?: {
      id: string
      nomeFantasia: string
      endereco: string
      fotoUrl?: string | null
    }
  }

  cliente?: {
    id: string
    usuario?: {
      id: string
      nome: string
      email?: string | null
      fotoUrl?: string | null
    }
  }

  pagamento?: {
    id: string
    status: "FEITO" | "PENDENTE" | "CANCELADO"
    valor: string // Decimal vem como string no JSON
  } | null

  // se ainda existir no backend antigo, deixo como opcionais
  resposta?: string | null
  respondidaEm?: string | null
}
