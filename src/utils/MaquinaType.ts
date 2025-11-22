export type MaquinaType = {
  id: string
  tipo: "LAVADORA" | "SECADORA"
  status_maquina: "DISPONIVEL" | "EM_USO" | "EM_MANUTENCAO"
  capacidade: number
  preco: number

  ativa: boolean

  createdAt: string
  updatedAt: string

  lavanderia_id: string
  lavanderia?: {
    id: string
    nomeFantasia: string
    endereco: string
    fotoUrl?: string | null
  }
}