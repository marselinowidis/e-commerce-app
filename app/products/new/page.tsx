import { Navbar } from "@/components/navbar"
import { ProductForm } from "@/components/product-form"
import { ProtectedRoute } from "@/components/protected-route"

export default function NewProductPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1 container mx-auto px-4 py-8">
          <ProductForm mode="create" />
        </main>
      </div>
    </ProtectedRoute>
  )
}
