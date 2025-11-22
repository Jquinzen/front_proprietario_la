export type AdminType = {
token: string
  usuario: {
    id: string
    nome: string
    email: string
    tipo: "ADMIN" | "PROPRIETARIO" | "CLIENTE"
      }
}