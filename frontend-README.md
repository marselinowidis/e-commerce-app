# Product Management Frontend

React/Next.js frontend for the Product Management application.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file based on `.env.example` file with the backend API URL:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

- `NEXT_PUBLIC_API_URL` - Backend API URL (default: http://localhost:5000)

## Pages

- `/` - Home page with features overview
- `/products` - Product listing page
- `/products/new` - Create new product
- `/products/:id` - Product detail page
- `/products/:id/edit` - Edit product page

## Running Both Projects

1. Start the backend first:
   ```bash
   cd backend
   npm install
   npm run dev
   ```

2. Then start the frontend:
   ```bash
   npm run dev
   ```

The frontend runs on `http://localhost:3000` and connects to the backend at `http://localhost:5000`.
