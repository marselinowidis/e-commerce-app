import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import dotenv from "dotenv"
import productRoutes from "./routes/products.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use("/api/products", productRoutes)

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Product Management API is running" })
})

// MongoDB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("MongoDB connected successfully")
  } catch (error) {
    console.error("MongoDB connection error:", error.message)
    process.exit(1)
  }
}

// Start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
  })
})
