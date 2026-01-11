import Link from "next/link"
import { Plus } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { ProductGrid } from "@/components/product-grid"
import { Button } from "@/components/ui/button"

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Products</h1>
            <p className="text-muted-foreground mt-1">Browse and manage your product catalog</p>
          </div>
          <Button asChild>
            <Link href="/products/new">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Link>
          </Button>
        </div>

        <ProductGrid />
      </main>
    </div>
  )
}
