# QuickBite – Food Ordering Application

A full-stack demo food ordering application built with React, Vite, Java 17, Spring Boot and PostgreSQL.

## Features
- Registration and login (demo authentication)
- Food catalogue, category filters and search
- Cart with quantity controls
- Wishlist
- Checkout with Cash on Delivery / demo checkout
- Order history
- Admin product CRUD endpoints and simple admin UI
- Purple responsive interface

## Requirements
- Node.js 18+
- Java 17+
- PostgreSQL 14+
- Maven (or use the included Maven wrapper if generated locally)

## 1. Database
Create a PostgreSQL database:
```sql
CREATE DATABASE quickbite_db;
```
Update `backend/src/main/resources/application.properties` with your PostgreSQL username/password.

## 2. Start backend
```bash
cd backend
mvn spring-boot:run
```
Backend: http://localhost:8080

The application seeds sample food items on first startup.

## 3. Start frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:5173

## Demo admin
The UI includes an Admin tab. This is a portfolio/demo application: admin access is not production-secured. Do not deploy with real customer data.

## API overview
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `GET /api/products/{id}`
- `POST /api/products` (demo admin)
- `PUT /api/products/{id}` (demo admin)
- `DELETE /api/products/{id}` (demo admin)
- `POST /api/orders`
- `GET /api/orders/user/{userId}`
- `GET /api/wishlist/{userId}`
- `POST /api/wishlist/{userId}/{productId}`
- `DELETE /api/wishlist/{userId}/{productId}`

## Important
This is a learning/portfolio MVP. Authentication is intentionally simplified and is not production-grade. Before real deployment, add Spring Security/JWT, role-based authorization, password reset, input hardening, payment-provider integration, tests and secrets management.
