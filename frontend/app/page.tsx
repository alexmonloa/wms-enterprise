"use client"

import { useState, useEffect } from "react"
import useSWR from "swr"
import { DashboardHeader } from "@/components/dashboard-header"
import { StatsBar } from "@/components/stats-bar"
import { InventoryTable, type InventoryItem } from "@/components/inventory-table"
import { OrderForm } from "@/components/order-form"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

const API_BASE = "http://localhost:8081/api"

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error(`API error: ${res.status}`)
    return res.json()
  })

export default function DashboardPage() {
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [selectedProduct, setSelectedProduct] = useState<{ productId: number; warehouseId: number } | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300)
    return () => clearTimeout(timer)
  }, [search])

  const url = debouncedSearch
    ? `${API_BASE}/inventory/summary?search=${encodeURIComponent(debouncedSearch)}`
    : `${API_BASE}/inventory/summary`

  const {
    data: products,
    error,
    isLoading,
  } = useSWR<InventoryItem[]>(url, fetcher, {
    revalidateOnFocus: false,
    errorRetryCount: 2,
  })

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <DashboardHeader />
      <StatsBar />

      <main className="flex flex-1 flex-col gap-6 px-6 pb-6 lg:flex-row">
        <section className="flex-1 min-w-0 flex flex-col gap-4" aria-label="Product Inventory">
          
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by SKU or Product Name..."
              className="pl-9 bg-card border-border"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <InventoryTable
            products={products ?? []}
            isLoading={isLoading}
            error={error}
            onSelectProduct={(pId, wId) => setSelectedProduct({ productId: pId, warehouseId: wId })}
          />
        </section>
        <aside className="w-full lg:w-96 shrink-0" aria-label="Order Placement">
          <OrderForm selectedItem={selectedProduct} />
        </aside>
      </main>
    </div>
  )
}