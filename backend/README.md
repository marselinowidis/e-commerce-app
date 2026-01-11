# Product Management Backend

Node.js/Express REST API with MongoDB for managing products.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Add your MongoDB Atlas connection string to `.env`

4. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

| Method | Endpoint              | Description            |
| ------ | --------------------- | ---------------------- |
| GET    | /api/products         | Get all products       |
| GET    | /api/products/:id     | Get a single product   |
| POST   | /api/products         | Create a new product   |
| PUT    | /api/products/:id     | Update a product       |
| DELETE | /api/products/:id     | Delete a product       |
| POST   | /api/products/seed    | Seed sample products   |

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 5000)
