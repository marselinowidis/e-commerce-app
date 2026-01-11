import { Navbar } from "@/components/navbar"
import { ProductDetail } from "@/components/product-detail"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        <ProductDetail productId={id} />
      </main>
    </div>
  )
}
