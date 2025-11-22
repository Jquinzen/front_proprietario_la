// src/admin/AdminDashboard.tsx
import "./AdminDashboard.css"
import { useEffect, useMemo, useState, type ReactNode } from "react"
import { motion } from "framer-motion"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  Label,
} from "recharts"
import { FiTrendingUp, FiServer } from "react-icons/fi"
import type { MaquinaType } from "../utils/MaquinaType"

const apiUrl = import.meta.env.VITE_API_URL

const adminToken = localStorage.getItem("adminToken")

const authHeader = {
  headers: {
    Authorization: `Bearer ${adminToken}`,
  },
}

type GrafReservaStatus = {
  status: "PENDENTE" | "CONFIRMADA" | "RECUSADA" | "CANCELADA"
  num: number
}

type Geral = { clientes: number; lavanderias: number; maquinas: number; reservas: number }


const BRAND = {
  extra: "#BAD3F9",
  light: "#D0E4FF",
  mid: "#6F96D1",
  white: "#FFFFFF",
  primary: "#344EAD",
  dark: "#091F5B",
}

const STATUS_LABEL_MAP: Record<GrafReservaStatus["status"], string> = {
  PENDENTE: "Pendente",
  CONFIRMADA: "Confirmada",
  RECUSADA: "Recusada",
  CANCELADA: "CANCELADA",
}

export default function AdminDashboard() {
  const [maquinas, setMaquinas] = useState<MaquinaType[]>([])
  const [reservasStatus, setReservasStatus] = useState<GrafReservaStatus[]>([])
  const [dados, setDados] = useState<Geral | null>(null)
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState<string | null>(null)


  useEffect(() => {
    async function rodaJob() {
      try {
        const token = localStorage.getItem("adminToken")
        if (!token) return

        await fetch(`${apiUrl}/reservas/job`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
      } catch (err) {
        console.error("Erro ao executar /reservas/job:", err)
      }
    }

    rodaJob()
  }, [])

  useEffect(() => {
    async function carregar() {
      try {
        setErro(null)
        setLoading(true)

        const [rGerais, rMaquinas, rRes] = await Promise.all([
          fetch(`${apiUrl}/dashboard/proprietario/gerais`, authHeader),
          fetch(`${apiUrl}/dashboard/proprietario/maquinas`, authHeader),
          fetch(`${apiUrl}/dashboard/proprietario/reservasStatus`, authHeader),
        ])

        if (!rGerais.ok || !rMaquinas.ok || !rRes.ok) {
          throw new Error("Falha ao buscar dados do dashboard")
        }

        const [dadosGerais, dadosMaquinas, dadosRes] = await Promise.all([
          rGerais.json(),
          rMaquinas.json(),
          rRes.json(),
        ])

        setDados(dadosGerais as Geral)
        setMaquinas(Array.isArray(dadosMaquinas) ? (dadosMaquinas as MaquinaType[]) : [])
        setReservasStatus(Array.isArray(dadosRes) ? dadosRes : [])
      } catch (e: any) {
        setErro(e?.message ?? "Erro inesperado")
      } finally {
        setLoading(false)
      }
    }
    carregar()
  }, [])


  const pizzaMaquinasLavanderia = useMemo(() => {
    const ativas = maquinas.filter((m) => (m as any).ativa ?? true)

    const mapa = new Map<string, number>()

    for (const m of ativas) {
   
      const nomeLav = m.lavanderia?.nomeFantasia
      if (!nomeLav) continue
      mapa.set(nomeLav, (mapa.get(nomeLav) ?? 0) + 1)
    }

    return Array.from(mapa.entries()).map(([lavanderia, num]) => ({
      x: lavanderia,
      y: num,
    }))
  }, [maquinas])

 
  const pizzaReservasStatus = useMemo(
    () =>
      reservasStatus.map((i) => ({
        x: STATUS_LABEL_MAP[i.status] ?? i.status, 
        y: i.num,
      })),
    [reservasStatus]
  )

 
  const totalMaquinasAtivas = useMemo(
    () => maquinas.filter((m) => (m as any).ativa ?? true).length,
    [maquinas]
  )

 
  const colorScaleLav = [
    BRAND.primary,
    BRAND.dark,
    BRAND.mid,
    "#4F72C5",
    "#8FB1EA",
    "#3E5DC0",
  ]
  const colorScaleStatus = [
    "#f59e0b", // Pendente
    "#10b981", // Confirmada
    "#ef4444", // Recusada
    "#64748b", // Finalizada (CANCELADA)
  ]

  
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#F5F9FF] via-[#F9FBFF] to-[#EEF5FF]">
        <main className="flex-grow pt-28 px-4 pb-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="h-8 w-72 rounded-xl" style={{ backgroundColor: BRAND.light }} />
            <div className="mt-2 h-4 w-80 rounded" style={{ backgroundColor: BRAND.extra }} />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white/90 backdrop-blur border p-5 shadow-sm animate-pulse"
                style={{ borderColor: BRAND.light }}
              />
            ))}
          </div>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {[...Array(2)].map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white border shadow p-6"
                style={{ borderColor: BRAND.light }}
              >
                <div className="h-72 rounded-xl" style={{ backgroundColor: BRAND.extra }} />
              </div>
            ))}
          </div>
        </main>
      </div>
    )
  }

  if (erro) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#F5F9FF] via-[#F9FBFF] to-[#EEF5FF]">
        <main className="flex-grow pt-28 px-4 pb-10 max-w-7xl mx-auto">
          <div className="rounded-2xl bg-red-50 text-red-700 ring-1 ring-red-200 p-6">
            <p className="font-semibold">Não foi possível carregar o dashboard.</p>
            <p className="text-sm opacity-80 mt-1">{erro}</p>
          </div>
        </main>
      </div>
    )
  }


  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#F5F9FF] via-[#F9FBFF] to-[#EEF5FF] text-slate-800">
      <main className="flex-grow pt-28 px-4 pb-12 max-w-7xl mx-auto">
     
        <motion.header
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold">
            Painel do{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#344EAD] to-[#091F5B]">
              Administrador
            </span>
          </h1>
          <p className="mt-1 text-[#091F5B]/80">
            Visão geral de clientes, lavanderias, máquinas e reservas.
          </p>
          <div className="mt-3 h-1.5 w-40 rounded-full bg-gradient-to-r from-[#BAD3F9] to-[#6F96D1]" />
        </motion.header>

      
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5 md:justify-items-center">
          <StatCard
            title="Lavanderias"
            value={dados?.lavanderias ?? 0}
            note="Ativas no sistema"
            icon={<FiServer />}
          />
          <StatCard
            title="Máquinas"
            value={totalMaquinasAtivas}
            note="Ativas para reserva"
            icon={<FiServer />}
          />
          <StatCard
            title="Reservas"
            value={dados?.reservas ?? 0}
            note="Acumulado geral"
            icon={<FiTrendingUp />}
          />
        </section>

     
        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {pizzaMaquinasLavanderia.length === 0 ? (
              <VazioGrafico />
            ) : (
              <Donut
                data={pizzaMaquinasLavanderia}
                title="Máquinas por Lavanderia"
                subtitle="Distribuição de máquinas ativas entre as unidades."
                colors={colorScaleLav}
              />
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            {pizzaReservasStatus.length === 0 ? (
              <VazioGrafico />
            ) : (
              <Donut
                data={pizzaReservasStatus}
                title="Reservas por Status"
                subtitle="Acompanhamento das reservas por situação atual."
                colors={colorScaleStatus}
              />
            )}
          </motion.div>
        </section>
      </main>
    </div>
  )
}



function StatCard({
  title,
  value,
  note,
  icon,
}: {
  title: string
  value: number | string
  note?: string
  icon?: ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="w-full md:w-60 rounded-2xl bg-white p-5 shadow hover:shadow-md transition-shadow border"
      style={{ borderColor: BRAND.light }}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium" style={{ color: BRAND.dark }}>
          {title}
        </p>
        <div style={{ color: BRAND.primary }}>{icon}</div>
      </div>
      <div className="mt-1 text-3xl font-semibold" style={{ color: BRAND.dark }}>
        {value}
      </div>
      {note && (
        <p className="mt-1 text-xs" style={{ color: `${BRAND.dark}CC` }}>
          {note}
        </p>
      )}
      <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-[#BAD3F9] to-[#6F96D1]" />
    </motion.div>
  )
}

function VazioGrafico() {
  return (
    <div
      className="h-[360px] rounded-2xl bg-white border shadow p-6 flex items-center justify-center"
      style={{ borderColor: BRAND.light }}
    >
      <div className="text-slate-600">Sem dados suficientes.</div>
    </div>
  )
}



type DonutProps = {
  data: { x: string; y: number }[]
  title?: string
  subtitle?: string
  colors: string[]
  height?: number
}

function Donut({ data, title, subtitle, colors, height = 360 }: DonutProps) {
  const total = data.reduce((s, d) => s + (d.y || 0), 0)
  const chartData = data.map((d) => ({ name: d.x, value: d.y }))

  return (
    <div
      className="rounded-2xl bg-white border shadow p-6"
      style={{ borderColor: BRAND.light }}
    >
      {title && (
        <h2 className="font-semibold mb-1" style={{ color: BRAND.dark }}>
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="text-sm mb-4" style={{ color: `${BRAND.dark}CC` }}>
          {subtitle}
        </p>
      )}

      <div className="w-full" style={{ height }}>
        <ResponsiveContainer>
          <PieChart>
            <defs>
              {colors.map((c, i) => (
                <linearGradient key={i} id={`grad-${i}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={c} stopOpacity={0.95} />
                  <stop offset="100%" stopColor={c} stopOpacity={0.75} />
                </linearGradient>
              ))}
            </defs>

            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius="55%"
              outerRadius="80%"
              startAngle={90}
              endAngle={-270}
              isAnimationActive
              animationDuration={700}
              labelLine
              label={(p) => {
                const pct = total ? Math.round(((p.value as number) * 100) / total) : 0
                return `${p.name} • ${pct}%`
              }}
            >
              {chartData.map((_, i) => (
                <Cell
                  key={i}
                  fill={`url(#grad-${i})`}
                  stroke="rgba(15,23,42,0.06)"
                />
              ))}
              <Label
                position="center"
                content={() => (
                  <g>
                    <text
                      x="50%"
                      y="44%"
                      textAnchor="middle"
                      fill={BRAND.mid}
                      fontWeight={800}
                      fontSize={14}
                    >
                      {title?.split(" ")[0] || "Total"}
                    </text>
                    <text
                      x="50%"
                      y="58%"
                      textAnchor="middle"
                      fill={BRAND.dark}
                      fontWeight={800}
                      fontSize={22}
                    >
                      {total}
                    </text>
                  </g>
                )}
              />
            </Pie>

            <Tooltip
              formatter={(v: any, name: any) => [`${v}`, name]}
              contentStyle={{ borderRadius: 12, borderColor: BRAND.light }}
            />
            <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: 10 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
