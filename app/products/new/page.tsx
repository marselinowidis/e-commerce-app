import { Navbar } from "@/components/navbar"
import { ProductForm } from "@/components/product-form"

export default function NewProductPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        <ProductForm mode="create" />
      </main>
    </div>
  )
}
