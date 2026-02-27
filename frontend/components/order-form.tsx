"use client"

import { useState, useEffect } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Send, CheckCircle2, Loader2 } from "lucide-react"
import { toast } from "sonner"

const API_BASE = "http://localhost:8081/api"

interface OrderFormProps {
  selectedItem?: { productId: number; warehouseId: number } | null
}

export function OrderForm({ selectedItem }: OrderFormProps) {
  const [customerId, setCustomerId] = useState(1)
  const [productId, setProductId] = useState<number | "">("")
  const [warehouseId, setWarehouseId] = useState(1)
  const [quantity, setQuantity] = useState<number | "">("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (selectedItem) {
      setProductId(selectedItem.productId)
      setWarehouseId(selectedItem.warehouseId)

      setQuantity("") 
    }
  }, [selectedItem])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!productId || !quantity) {
      toast.error("Please fill in all fields")
      return
    }

    if (quantity < 1) {
      toast.error("Quantity must be at least 1")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(`${API_BASE}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId,
          items: [
            {
              product_id: productId,
              warehouse_id: warehouseId,
              quantity,
            },
          ],
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => null)
        const errorMessage = errorData?.message || `Order failed (${response.status})`
        throw new Error(errorMessage)
      }

      toast.success("Order placed successfully", {
        description: `Product #${productId} x${quantity} for Customer #${customerId}`,
        icon: <CheckCircle2 className="h-4 w-4" />,
      })

      setProductId("")
      setQuantity("")
    } catch (err) {
      toast.error("Failed to place order", {
        description: err instanceof Error ? err.message : "Please check the API connection",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="flex flex-col">
      <CardHeader className="border-b border-border">
        <div className="flex items-center gap-2">
          <ShoppingCart className="h-4 w-4 text-primary" />
          <CardTitle className="text-base">Place Order</CardTitle>
        </div>
        <CardDescription>Create a new warehouse order</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pt-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="customerId" className="text-xs text-muted-foreground">
                Customer ID
              </Label>
              <Input
                id="customerId"
                type="number"
                min={1}
                value={customerId}
                onChange={(e) => setCustomerId(Number(e.target.value))}
                className="bg-secondary border-border text-foreground"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="warehouseId" className="text-xs text-muted-foreground">
                Warehouse ID
              </Label>
              <Input
                id="warehouseId"
                type="number"
                min={1}
                value={warehouseId}
                onChange={(e) => setWarehouseId(Number(e.target.value))}
                className="bg-secondary border-border text-foreground"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="productId" className="text-xs text-muted-foreground">
              Product ID
            </Label>
            <Input
              id="productId"
              type="number"
              min={1}
              placeholder="Enter product ID"
              value={productId}
              onChange={(e) => setProductId(e.target.value ? Number(e.target.value) : "")}
              className="bg-secondary border-border text-foreground"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="quantity" className="text-xs text-muted-foreground">
              Quantity
            </Label>
            <Input
              id="quantity"
              type="number"
              min={1}
              placeholder="Enter quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value ? Number(e.target.value) : "")}
              className="bg-secondary border-border text-foreground"
              required
            />
          </div>

          <div className="mt-2 rounded-lg border border-border bg-secondary/50 px-4 py-3">
            <p className="text-xs text-muted-foreground">Order Preview</p>
            <p className="mt-1 text-sm text-foreground">
              {productId && quantity ? (
                <>
                  Product <span className="font-mono text-primary">#{productId}</span>
                  {" x "}
                  <span className="font-mono text-primary">{quantity}</span>
                  {" units "}
                  {"-> "}
                  Warehouse <span className="font-mono text-primary">#{warehouseId}</span>
                </>
              ) : (
                <span className="text-muted-foreground">
                  Fill in details to preview
                </span>
              )}
            </p>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting || !productId || !quantity}
            className="mt-1 w-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Placing Order...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Place Order
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}