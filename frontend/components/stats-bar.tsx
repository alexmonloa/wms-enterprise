"use client"

import { Boxes, ShoppingCart, AlertTriangle, TrendingUp } from "lucide-react"
import useSWR from "swr"

const API_BASE = "http://localhost:8081/api"

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error(`API error: ${res.status}`)
    return res.json()
  })

interface DashboardStats {
  totalProducts: number
  activeOrders: number
  lowStockItems: number
  totalRevenue: number
}

export function StatsBar() {
  const { data, isLoading } = useSWR<DashboardStats>(
    `${API_BASE}/dashboard/stats`,
    fetcher,
    {
      refreshInterval: 5000,
    }
  )

  const stats = [
    {
      label: "Total Products",
      value: isLoading ? "--" : data?.totalProducts?.toString() ?? "0",
      icon: Boxes,
      color: "text-primary",
    },
    {
      label: "Active Orders",
      value: isLoading ? "--" : data?.activeOrders?.toString() ?? "0",
      icon: ShoppingCart,
      color: "text-chart-2",
    },
    {
      label: "Low Stock",
      value: isLoading ? "--" : data?.lowStockItems?.toString() ?? "0",
      icon: AlertTriangle,
      color: "text-destructive",
    },
    {
      label: "Revenue",
      value: isLoading ? "--" : `$${(data?.totalRevenue ?? 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: TrendingUp,
      color: "text-primary",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 px-6 py-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-secondary">
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
            <p className="text-lg font-semibold text-foreground leading-tight">
              {stat.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}