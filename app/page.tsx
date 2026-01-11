import Link from "next/link"
import { ArrowRight, Package, ShoppingCart, Database } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance">
            Product Management
            <span className="block text-primary">Made Simple</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
            A full-stack CRUD application built with React, Node.js, Express, and MongoDB. Manage your products with
            ease using our intuitive interface.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/products">
                Browse Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/products/new">Add New Product</Link>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-center text-3xl font-bold mb-12">Features</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <Package className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Product Management</CardTitle>
                <CardDescription>Create, read, update, and delete products with a simple interface.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Full CRUD operations with real-time updates and seamless user experience.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Database className="h-10 w-10 text-primary mb-2" />
                <CardTitle>MongoDB Backend</CardTitle>
                <CardDescription>Powered by MongoDB Atlas with Mongoose ODM for reliable data storage.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Scalable NoSQL database with schema validation and data integrity.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <ShoppingCart className="h-10 w-10 text-primary mb-2" />
                <CardTitle>RESTful API</CardTitle>
                <CardDescription>Clean REST API endpoints following industry best practices.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Standard HTTP methods with proper status codes and error handling.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* API Endpoints Section */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-center text-3xl font-bold mb-12">API Endpoints</h2>
          <div className="mx-auto max-w-2xl">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4 font-mono text-sm">
                  <div className="flex items-center gap-4 p-3 rounded-lg bg-muted">
                    <span className="font-bold text-green-600 w-16">GET</span>
                    <span>/api/products</span>
                    <span className="ml-auto text-muted-foreground">Get all products</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 rounded-lg bg-muted">
                    <span className="font-bold text-green-600 w-16">GET</span>
                    <span>{"/api/products/:id"}</span>
                    <span className="ml-auto text-muted-foreground">Get single product</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 rounded-lg bg-muted">
                    <span className="font-bold text-blue-600 w-16">POST</span>
                    <span>/api/products</span>
                    <span className="ml-auto text-muted-foreground">Create product</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 rounded-lg bg-muted">
                    <span className="font-bold text-yellow-600 w-16">PUT</span>
                    <span>{"/api/products/:id"}</span>
                    <span className="ml-auto text-muted-foreground">Update product</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 rounded-lg bg-muted">
                    <span className="font-bold text-red-600 w-16">DELETE</span>
                    <span>{"/api/products/:id"}</span>
                    <span className="ml-auto text-muted-foreground">Delete product</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>ProductHub - Full Stack Product Management Application</p>
          <p className="mt-2">Built with React, Next.js, Node.js, and MongoDB</p>
        </div>
      </footer>
    </div>
  )
}
