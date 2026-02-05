# Day 3 - Auth Starter (JWT + Guards)

Complete authentication system with JWT, role-based access control, and PostgreSQL.

## Features

- ✅ User registration and login
- ✅ JWT authentication
- ✅ Role-based authorization (User, Admin, Moderator)
- ✅ Password hashing with bcrypt
- ✅ Protected routes with Guards
- ✅ DTO validation
- ✅ Global exception handling
- ✅ PostgreSQL with TypeORM
- ✅ Docker support
- ✅ Unit tests

## Prerequisites

- Node.js 18+
- Docker & Docker Compose
- npm

## Setup

1. Clone the repository
2. Copy environment variables:
```bash
   cp .env.example .env
```
3. Install dependencies:
```bash
   npm install
```

## Running the Application

### With Docker (Recommended)
```bash
docker-compose up --build
```

### Without Docker
```bash
# Make sure PostgreSQL is running
# Update .env with your local database credentials
npm run start:dev
```

The API will be available at `http://localhost:3000`

## Testing
```bash
# Unit tests
npm test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## API Endpoints

### Public Endpoints
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login

### Protected Endpoints
- `GET /auth/me` - Get current user (requires JWT)
- `GET /users/profile` - Get user profile (requires JWT)
- `GET /users` - Get all users (requires ADMIN role)

## Example Usage

### 1. Register a new user
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "name": "John Doe",
    "password": "password123"
  }'
```

Response:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "user"
  }
}
```

### 2. Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### 3. Access protected route
```bash
curl http://localhost:3000/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 4. Create an admin user (manual via DB)
Connect to your database and update a user's role:
```sql
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```

Then login as admin and access admin-only endpoints:
```bash
curl http://localhost:3000/users \
  -H "Authorization: Bearer ADMIN_JWT_TOKEN"
```

## Project Structure
```
src/
├── auth/
│   ├── dto/              # Login & Register DTOs
│   ├── guards/           # JWT & Roles guards
│   ├── strategies/       # JWT strategy
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── users/
│   ├── dto/              # User DTOs
│   ├── entities/         # User entity
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── common/
│   ├── decorators/       # Custom decorators (Roles)
│   └── filters/          # Exception filters
├── app.module.ts
└── main.ts
```

## User Roles

- `USER` - Default role for new registrations
- `MODERATOR` - Elevated permissions
- `ADMIN` - Full access

## Environment Variables

See `.env.example` for all required variables.

## Definition of Done ✅

- ✅ Lint OK
- ✅ Tests passing (unit)
- ✅ Dockerized (docker compose up works)
- ✅ README with setup/run/test commands
- ✅ DTO validation + proper error handling
- ✅ No secrets in repo (.env.example provided)
- ✅ JWT authentication implemented
- ✅ Role-based guards working

## Troubleshooting

### Database connection issues
- Ensure PostgreSQL is running
- Check DATABASE_HOST in .env (use `localhost` for local, `postgres` for Docker)
- Verify credentials

### JWT errors
- Make sure JWT_SECRET is set in .env
- Check token expiration time

## Next Steps

- Add refresh tokens
- Implement email verification
- Add password reset functionality
- Add rate limiting
- Implement 2FA