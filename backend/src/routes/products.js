import express from "express"
import mongoose from "mongoose"
import Product from "../models/Product.js"

const router = express.Router()

// GET /api/products - Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 })
    res.status(200).json(products)
  } catch (error) {
    console.error("Error fetching products:", error)
    res.status(500).json({ error: "Failed to fetch products" })
  }
})

// GET /api/products/:id - Get a single product
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid product ID" })
    }

    const product = await Product.findById(id)

    if (!product) {
      return res.status(404).json({ error: "Product not found" })
    }

    res.status(200).json(product)
  } catch (error) {
    console.error("Error fetching product:", error)
    res.status(500).json({ error: "Failed to fetch product" })
  }
})

// POST /api/products - Create a new product
router.post("/", async (req, res) => {
  try {
    const product = await Product.create(req.body)
    res.status(201).json(product)
  } catch (error) {
    console.error("Error creating product:", error)
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message })
    }
    res.status(500).json({ error: "Failed to create product" })
  }
})

// PUT /api/products/:id - Update a product
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid product ID" })
    }

    const product = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    })

    if (!product) {
      return res.status(404).json({ error: "Product not found" })
    }

    res.status(200).json(product)
  } catch (error) {
    console.error("Error updating product:", error)
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message })
    }
    res.status(500).json({ error: "Failed to update product" })
  }
})

// DELETE /api/products/:id - Delete a product
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid product ID" })
    }

    const product = await Product.findByIdAndDelete(id)

    if (!product) {
      return res.status(404).json({ error: "Product not found" })
    }

    res.status(200).json({ message: "Product deleted successfully" })
  } catch (error) {
    console.error("Error deleting product:", error)
    res.status(500).json({ error: "Failed to delete product" })
  }
})

// POST /api/products/seed - Seed sample products
router.post("/seed", async (req, res) => {
  try {
    const sampleProducts = [
      {
        name: "Wireless Bluetooth Headphones",
        description:
          "Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio quality.",
        price: 2250000,
        category: "Electronics",
        imageUrl: "/wireless-bluetooth-headphones.jpg",
        stock: 50,
      },
      {
        name: "Organic Cotton T-Shirt",
        description: "Soft and comfortable unisex t-shirt made from 100% organic cotton. Available in multiple colors.",
        price: 450000,
        category: "Clothing",
        imageUrl: "/organic-cotton-t-shirt.jpg",
        stock: 200,
      },
      {
        name: "Stainless Steel Water Bottle",
        description:
          "Double-walled insulated water bottle that keeps drinks cold for 24 hours or hot for 12 hours. 750ml capacity.",
        price: 525000,
        category: "Home & Kitchen",
        imageUrl: "/stainless-steel-bottle.png",
        stock: 150,
      },
      {
        name: "Mechanical Gaming Keyboard",
        description:
          "RGB backlit mechanical keyboard with Cherry MX switches, programmable keys, and anti-ghosting technology.",
        price: 1350000,
        category: "Electronics",
        imageUrl: "/mechanical-gaming-keyboard-rgb.jpg",
        stock: 75,
      },
      {
        name: "Yoga Mat Premium",
        description:
          "Extra thick 6mm yoga mat with non-slip surface, carrying strap, and alignment markers for perfect positioning.",
        price: 690000,
        category: "Sports & Fitness",
        imageUrl: "/yoga-mat-premium-purple.jpg",
        stock: 120,
      },
      {
        name: "Leather Messenger Bag",
        description:
          "Handcrafted genuine leather messenger bag with laptop compartment, multiple pockets, and adjustable strap.",
        price: 1950000,
        category: "Accessories",
        imageUrl: "/leather-messenger-bag-brown.jpg",
        stock: 40,
      },
      {
        name: "Smart Fitness Watch",
        description: "Waterproof fitness tracker with heart rate monitor, GPS, sleep tracking, and 7-day battery life.",
        price: 3000000,
        category: "Electronics",
        imageUrl: "/smart-fitness-watch-black.jpg",
        stock: 85,
      },
      {
        name: "Ceramic Coffee Mug Set",
        description: "Set of 4 handmade ceramic coffee mugs with unique glazed finish. Microwave and dishwasher safe.",
        price: 600000,
        category: "Home & Kitchen",
        imageUrl: "/ceramic-coffee-mug-set-colorful.jpg",
        stock: 60,
      },
    ]

    // Clear existing products
    await Product.deleteMany({})

    // Insert sample products
    const products = await Product.insertMany(sampleProducts)

    res.status(201).json({
      message: `Successfully seeded ${products.length} products`,
      products,
    })
  } catch (error) {
    console.error("Error seeding products:", error)
    res.status(500).json({ error: "Failed to seed products" })
  }
})

export default router
