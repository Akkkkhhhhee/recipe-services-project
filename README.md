# Recipe Sharing Platform (Microservices - MERN)

## Services
- api-gateway (Port 5000)
- user-service (Port 5001)
- recipe-service (Port 5002)
- comment-service (Port 5003)
- notification-service (Port 5004)
- frontend (Vite React) (Port 5173)

## Tech
- Node.js + Express
- MongoDB (Mongoose)
- JWT Authentication
- React (Vite)

---

## Setup (Without Docker)

### 1) Install dependencies
Run this inside each folder:
```bash
npm install
```

Folders:
- api-gateway
- user-service
- recipe-service
- comment-service
- notification-service
- frontend

### 2) Create .env files
Each service contains a `.env.example`. Copy it to `.env`.

### 3) Start MongoDB
Make sure MongoDB is running locally.

### 4) Start backend services (5 terminals)

```bash
cd user-service
npm start
```

```bash
cd recipe-service
npm start
```

```bash
cd comment-service
npm start
```

```bash
cd notification-service
npm start
```

```bash
cd api-gateway
npm start
```

### 5) Start frontend
```bash
cd frontend
npm run dev
```

---

## API Gateway Endpoints

### User
- POST `/api/users/register`
- POST `/api/users/login`

### Recipes
- GET `/api/recipes`
- GET `/api/recipes/:id`
- POST `/api/recipes`

### Comments
- GET `/api/comments/:recipeId`
- POST `/api/comments`

---

## Notes
- Frontend communicates ONLY with API Gateway.
- Each microservice is independent and has its own DB connection.
