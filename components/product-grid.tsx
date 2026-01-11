"use client"

import { useEffect, useState } from "react"
import { Loader2, RefreshCw, AlertCircle, Inbox } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import type { Product } from "@/lib/types"
import { toast } from "sonner"
import { api } from "@/lib/api"

export function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [seeding, setSeeding] = useState(false)

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(api.products)
      if (!response.ok) {
        throw new Error("Failed to fetch products")
      }
      const data = await response.json()
      setProducts(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const seedProducts = async () => {
    try {
      setSeeding(true)
      const response = await fetch(`${api.products}/seed`, { method: "POST" })
      if (!response.ok) {
        throw new Error("Failed to seed products")
      }
      toast.success("Products seeded successfully!")
      fetchProducts()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to seed products")
    } finally {
      setSeeding(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Loading products...</span>
      </div>
    )
  }

  if (error) {
    return (
      <Alert variant="destructive" className="max-w-lg mx-auto">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription className="flex items-center justify-between">
          <span>{error}</span>
          <Button variant="outline" size="sm" onClick={fetchProducts}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </AlertDescription>
      </Alert>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-24">
        <Inbox className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2">No products found</h3>
        <p className="text-muted-foreground mb-6">Get started by adding your first product or seed sample data.</p>
        <Button onClick={seedProducts} disabled={seeding}>
          {seeding && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          Seed Sample Products
        </Button>
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  )
}
