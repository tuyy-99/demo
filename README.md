# Campus Resource Management System

A full-stack web application for managing campus resources and handling resource requests. Students can browse resources, submit requests, and manage their own requests. Staff (admins) can manage resources and approve or reject requests.

## Tech Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend:** Node.js, Express.js, TypeScript, MongoDB, Mongoose
- **Auth:** bcrypt (password hashing), JWT stored in HTTP-only cookies

## Features

- **Students (USER):** Register, login, view resources, request resources, view/edit/cancel own requests
- **Staff (ADMIN):** Create/update/delete resources, view all requests, approve/reject requests, admin dashboard with overview
- **Security:** Role-based access control (RBAC), JWT in HTTP-only cookies, secure cookie config, ownership checks on all protected routes

## Project Structure

```
campus-resource-management/
├── backend/          # Express API
│   ├── src/
│   │   ├── config/   # DB, env
│   │   ├── controllers/
│   │   ├── middleware/ # auth, RBAC, error handler
│   │   ├── models/   # User, Resource, Request
│   │   ├── routes/
│   │   ├── types/
│   │   └── utils/    # JWT, cookies
│   └── .env.example
├── frontend/         # Next.js App Router
│   ├── src/
│   │   ├── app/      # pages (login, register, resources, requests, admin)
│   │   ├── components/
│   │   ├── lib/      # API client
│   │   └── types/
│   └── .env.example
└── README.md
```

## Setup

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Backend

1. From project root:
   ```bash
   cd backend
   npm install
   ```
2. Copy `.env.example` to `.env` and set:
   - `MONGODB_URI` – MongoDB connection string (e.g. `mongodb://localhost:27017/campus-resource-db`)
   - `JWT_SECRET` – Long random string for signing JWTs (use a strong secret in production)
   - `FRONTEND_ORIGIN` – Frontend URL (e.g. `http://localhost:3000`) for CORS and cookies
3. Run in development:
   ```bash
   npm run dev
   ```
   API runs at `http://localhost:4000`.

### Frontend

1. From project root:
   ```bash
   cd frontend
   npm install
   ```
2. Copy `.env.example` to `.env.local` and set:
   - `NEXT_PUBLIC_API_URL` – Backend API base URL (e.g. `http://localhost:4000/api`)
3. Run in development:
   ```bash
   npm run dev
   ```
   App runs at `http://localhost:3000`.

### First admin user

From the `backend` directory, set in `.env` (or environment):

- `ADMIN_EMAIL` – admin email
- `ADMIN_PASSWORD` – admin password (min 6 chars, will be hashed)
- `ADMIN_NAME` – optional, defaults to "Admin"

Then run:

```bash
npm run create-admin
```

This creates an admin user (or upgrades an existing user with that email to ADMIN). Alternatively, create an admin user directly in MongoDB with a bcrypt-hashed password and `role: 'ADMIN'`.

## API Overview

- **Auth:** `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me` (protected)
- **Resources:** `GET /api/resources` (public, supports search, category, pagination), `GET /api/resources/:id` (public). Admin-only: `POST /api/resources`, `PATCH /api/resources/:id`, `DELETE /api/resources/:id`
- **Requests:** All under `/api/requests` require auth. Users see own requests; admins see all. `GET /api/requests`, `GET /api/requests/:id`, `POST /api/requests`, `PATCH /api/requests/:id`, `DELETE /api/requests/:id`, `POST /api/requests/:id/approve`, `POST /api/requests/:id/reject` (approve/reject are admin-only)

## Security Notes

- Passwords are hashed with bcrypt (salt rounds 12). Never store or log plain passwords.
- JWT is stored in an HTTP-only cookie; not exposed to client JavaScript.
- Cookies use `secure` in production, `sameSite: 'lax'`, and a reasonable `maxAge`.
- Role is stored in the database and embedded in the JWT payload; route-level middleware enforces RBAC.
- All protected routes perform ownership checks where applicable (users can only access their own data; admins can access everything).
- Keep `JWT_SECRET` and `MONGODB_URI` in environment variables; do not commit `.env` or secrets.
- Use HTTPS and a single, explicit `FRONTEND_ORIGIN` in production.

## License

MIT
