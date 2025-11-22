export type LavanderiaType = {
  id: string
  nomeFantasia: string
  razaoSocial?: string | null
  endereco: string
  telefone?: string | null
  horarioAbertura?: string | null
  horarioFechamento?: string | null
  descricao?: string | null
  fotoUrl?: string | null
  latitude?: number | null
  longitude?: number | null
  qntMaquinas: number
  qntMaquinasTotal?: number
  destaque: boolean
  createdAt: string
  updatedAt: string
}