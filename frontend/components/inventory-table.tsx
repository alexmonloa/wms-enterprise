"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { AlertTriangle, Package, PlusCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface InventoryItem {
  productId: number
  warehouseId: number
  sku: string
  productName: string
  categoryName: string
  warehouseName: string
  quantity: number
  price: number
}

interface InventoryTableProps {
  products: InventoryItem[]
  isLoading: boolean
  error: Error | undefined
  onSelectProduct?: (productId: number, warehouseId: number) => void
}

function getCategoryStyle(category: string) {
  if (!category) return "bg-secondary text-secondary-foreground border-border"
  
  const lower = category.toLowerCase()
  if (lower.includes("електрон")) return "bg-primary/15 text-primary border-primary/20"
  if (lower.includes("перифер")) return "bg-chart-2/15 text-chart-2 border-chart-2/20"
  if (lower.includes("аксесуар")) return "bg-chart-4/15 text-chart-4 border-chart-4/20"
  
  return "bg-secondary text-secondary-foreground border-border"
}

export function InventoryTable({ products, isLoading, error, onSelectProduct }: InventoryTableProps) {
  return (
    <Card className="flex flex-col overflow-hidden">
      <CardHeader className="border-b border-border">
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-primary" />
          <CardTitle className="text-base">Inventory & Stock</CardTitle>
        </div>
        <CardDescription>
          {isLoading
            ? "Loading inventory data..."
            : `${products.length} records found across all warehouses`}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-auto p-0">
        {error ? (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
              <AlertTriangle className="h-6 w-6 text-destructive" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Failed to load inventory
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Ensure the API at localhost:8081 is running
              </p>
            </div>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="pl-6 text-xs uppercase tracking-wider text-muted-foreground">
                  SKU
                </TableHead>
                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">
                  Product Name
                </TableHead>
                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">
                  Category
                </TableHead>
                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">
                  Warehouse
                </TableHead>
                <TableHead className="text-right text-xs uppercase tracking-wider text-muted-foreground">
                  Stock
                </TableHead>
                <TableHead className="text-right text-xs uppercase tracking-wider text-muted-foreground">
                  Price
                </TableHead>
                <TableHead className="pr-6 w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <TableRow key={i} className="border-border">
                      <TableCell className="pl-6"><Skeleton className="h-4 w-16" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-28" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                      <TableCell className="text-right"><Skeleton className="ml-auto h-4 w-8" /></TableCell>
                      <TableCell className="text-right"><Skeleton className="ml-auto h-4 w-16" /></TableCell>
                      <TableCell className="pr-6"><Skeleton className="h-8 w-8 rounded-md" /></TableCell>
                    </TableRow>
                  ))
                : products.map((product) => (
                    <TableRow
                      key={`${product.productId}-${product.warehouseId}`}
                      className="border-border transition-colors hover:bg-secondary/50 group"
                    >
                      <TableCell className="pl-6 font-mono text-xs text-muted-foreground">
                        {product.sku}
                      </TableCell>
                      <TableCell className="font-medium text-foreground">
                        {product.productName}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getCategoryStyle(product.categoryName)}>
                          {product.categoryName}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {product.warehouseName}
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums text-foreground">
                        {product.quantity}
                      </TableCell>
                      <TableCell className="text-right font-mono tabular-nums text-foreground">
                        ${product.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </TableCell>
                      <TableCell className="pr-6 text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-primary opacity-0 transition-opacity group-hover:opacity-100 hover:bg-primary/10"
                          onClick={() => onSelectProduct?.(product.productId, product.warehouseId)}
                          title="Add to Order Form"
                        >
                          <PlusCircle className="h-5 w-5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
              {!isLoading && products.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="py-12 text-center text-sm text-muted-foreground">
                    No inventory records found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}