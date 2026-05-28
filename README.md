# Reservation System API

A modern, production-ready reservation system backend built with Node.js, Express, and TypeScript using senior-level architecture principles and best practices.

---

# Tech Stack

* Node.js
* Express.js
* TypeScript
* PostgreSQL
* Redis
* Cloudinary
* Docker
* Railway
* Neon PostgreSQL
* Upstash Redis
* JWT Authentication
* Zod Validation

---

# Architecture

This project follows multiple scalable backend architecture patterns.

## Layered Architecture

The application is separated into layers:

```txt
Route → Controller → Service → Repository → Database
```

### Controller Layer

Handles HTTP requests and responses.

### Service Layer

Contains business logic and application rules.

### Repository Layer

Responsible for database operations and query isolation.

---

## Modular Monolith Architecture

The project is organized by feature modules:

```txt
auth/
users/
reservations/
seats/
upload/
```

This approach improves:

* scalability
* maintainability
* readability
* modularity

---

# Features

* User Registration
* User Login
* Logout System
* JWT Authentication
* Role Based Authorization
* Admin Middleware
* Seat Reservation System
* Race Condition Prevention
* Redis Token Blacklist
* Avatar Upload
* Cloudinary Integration
* Delete User By Admin
* PostgreSQL Transactions
* Docker Support
* Railway Deployment
* Neon PostgreSQL Integration
* Upstash Redis Integration
* DTO Validation with Zod

---

# Project Structure

```txt
src/
 ├── common/
 ├── config/
 ├── database/
 ├── modules/
 │    ├── auth/
 │    ├── users/
 │    ├── reservations/
 │    ├── seats/
 │    └── upload/
 ├── app.ts
 └── server.ts
```

---

# Authentication Flow

## Register

During registration:

* passwords are hashed using bcrypt
* plain text passwords are never stored

---

## Login

During login:

* bcrypt.compare is used
* JWT token is generated
* token is stored in HTTP-only cookies

---

## Logout

During logout:

* JWT token is added to Redis blacklist
* blacklisted tokens cannot be used again

---

# Race Condition Prevention

The reservation system prevents race condition issues.

## Problem

Two users may try reserving the same seat at the same time.

## Solution

PostgreSQL transactions and row locking are used.

```sql
SELECT * FROM seats
WHERE id = $1
FOR UPDATE
```

This:

* locks the seat row
* forces concurrent requests to wait
* prevents duplicate reservations

---

# File Upload System

The upload system:

* uses multer memory storage
* avoids local filesystem usage
* uploads files directly to Cloudinary

---

# Avatar Update Flow

When a user updates their avatar:

1. old avatar is fetched
2. new image is uploaded
3. database is updated
4. old Cloudinary image is deleted

---

# User Deletion Flow

When a user is deleted:

* the related Cloudinary avatar is also deleted

---

# Environment Configuration

The application uses separate configurations for development and production environments.

## Development

* PostgreSQL via Docker
* Redis via Docker

## Production

* Neon PostgreSQL
* Upstash Redis
* Railway Deployment

---

# Local Development

## 1. Clone Repository

```bash
git clone YOUR_REPOSITORY_URL
cd reservation-system
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Create Environment File

```bash
cp .env.example .env
```

---

## 4. Start Docker Services

```bash
docker compose up -d
```

---

## 5. Run Database Migrations

```bash
npm run migrate:dev
```

---

## 6. Run Seed

```bash
npm run seed:dev
```

---

## 7. Start Development Server

```bash
npm run dev
```

---

# Production Deployment

The project is deployed on Railway using Docker.

---

# Railway Environment Variables

```env
NODE_ENV=production
PORT=5000

PROD_DATABASE_URL=
PROD_REDIS_URL=

JWT_SECRET=
JWT_EXPIRES_IN=1d
COOKIE_EXPIRES_IN_DAYS=1

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

---

# Docker

## Build Image

```bash
docker build -t reservation-api .
```

---

## Run Container

```bash
docker run -p 5000:5000 reservation-api
```

---

# Database Commands

## Development Migration

```bash
npm run migrate:dev
```

---

## Production Migration

```bash
npm run migrate:prod
```

---

## Development Seed

```bash
npm run seed:dev
```

---

## Production Seed

```bash
npm run seed:prod
```

---

# API Endpoints

# Authentication

| Method | Endpoint           | Description   |
| ------ | ------------------ | ------------- |
| POST   | /api/auth/register | Register User |
| POST   | /api/auth/login    | Login User    |
| POST   | /api/auth/logout   | Logout User   |

---

# Users

| Method | Endpoint       | Description          |
| ------ | -------------- | -------------------- |
| GET    | /api/users/me  | Get Current User     |
| DELETE | /api/users/:id | Delete User By Admin |

---

# Seats

| Method | Endpoint   | Description   |
| ------ | ---------- | ------------- |
| GET    | /api/seats | Get All Seats |
| POST   | /api/seats | Create Seat   |

---

# Reservations

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | /api/reservations    | Reserve Seat        |
| GET    | /api/reservations/me | Get My Reservations |

---

# Upload

| Method | Endpoint           | Description   |
| ------ | ------------------ | ------------- |
| POST   | /api/upload/avatar | Upload Avatar |

---

# Security

* Password Hashing
* JWT Authentication
* Redis Token Blacklist
* HTTP-only Cookies
* Zod Validation
* SQL Injection Protection
* Role Based Authorization

---

# Future Improvements

* Refresh Token System
* Email Verification
* Password Reset
* Rate Limiting
* Swagger Documentation
* CI/CD Pipeline
* Unit Tests
* Integration Tests
* WebSocket Notifications

---

# Postman Collection

A Postman collection is included with the project for testing all API endpoints easily.
