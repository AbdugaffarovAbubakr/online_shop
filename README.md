# Online Shop API

A RESTful API for an online shopping platform built with Node.js, Express, TypeScript, and MongoDB.

## Features

- User authentication and authorization (JWT)
- Product management (CRUD operations)
- Category management
- Shopping cart functionality
- Order management
- Product reviews
- Role-based access control (Admin/Customer)

## Tech Stack

- **Backend**: Node.js, Express.js, TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcrypt for password hashing
- **Validation**: Input validation and error handling

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products (with optional category filter)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)
- `POST /api/products/:id/reviews` - Add review to product

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (Admin only)
- `PUT /api/categories/:id` - Update category (Admin only)
- `DELETE /api/categories/:id` - Delete category (Admin only)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `DELETE /api/cart/:productId` - Remove item from cart

### Orders
- `POST /api/orders` - Create order (checkout)
- `GET /api/orders` - Get user's orders
- `GET /api/orders/all` - Get all orders (Admin only)

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd online-shop
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Copy `.env.example` to `.env`
   - Update the environment variables:
     ```
     MONGO_URI=mongodb://localhost:27017/online-shop
     JWT_SECRET=your_jwt_secret_key_here
     PORT=5000
     ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## Database Schema

### User
- name: string
- email: string (unique)
- password: string (hashed)
- role: 'admin' | 'customer'

### Product
- name: string
- description: string
- price: number
- image: string
- stock: number
- category: ObjectId (ref: Category)
- reviews: array of review objects

### Category
- name: string (unique)

### Cart
- userId: ObjectId (ref: User)
- products: array of cart items
- totalPrice: number

### Order
- userId: ObjectId (ref: User)
- products: array of order items
- totalPrice: number
- status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled'
- createdAt: Date

## Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Error Handling

All endpoints return consistent error responses:
```json
{
  "success": false,
  "message": "Error description"
}
```

## Development

- Run `npm run dev` for development with hot reload
- Run `npm run build` to compile TypeScript
- Run `npm start` to start the production server



