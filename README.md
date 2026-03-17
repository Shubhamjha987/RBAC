# 🔐 MERN RBAC — User Management System with Role-Based Access Control

A full-stack **MERN** application featuring a complete **User Management System** secured with **JWT authentication** and **Role-Based Access Control (RBAC)**.

---

## 🏗️ Tech Stack

| Layer    | Technology                              |
| -------- | --------------------------------------- |
| Frontend | React 18 + Vite, React Router v6, Axios |
| Backend  | Node.js, Express.js                     |
| Database | MongoDB + Mongoose                      |
| Auth     | JSON Web Tokens (JWT) + bcryptjs        |
| Styling  | Custom CSS (no framework)               |

---

## 📁 Folder Structure

```
mern-rbac/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js      # Register, Login, GetMe
│   │   └── userController.js      # Full CRUD
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT verification (protect)
│   │   └── roleMiddleware.js      # RBAC (authorize)
│   ├── models/
│   │   └── User.js                # Mongoose schema + bcrypt hooks
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── userRoutes.js
│   ├── .env                       # Local secrets (git-ignored)
│   ├── .env.example               # Template for new devs
│   ├── package.json
│   └── server.js                  # Express app entry point
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── axiosConfig.js     # Axios instance + interceptors
    │   ├── components/
    │   │   ├── Layout.jsx         # Sidebar shell
    │   │   ├── ProtectedRoute.jsx # Auth + role guard
    │   │   ├── Sidebar.jsx        # Navigation sidebar
    │   │   └── Spinner.jsx        # Loading indicator
    │   ├── context/
    │   │   └── AuthContext.jsx    # Global auth state
    │   ├── pages/
    │   │   ├── Dashboard.jsx      # Admin overview / User home
    │   │   ├── Login.jsx
    │   │   ├── Profile.jsx        # View + edit own profile
    │   │   ├── Register.jsx
    │   │   ├── UserForm.jsx       # Create / Edit modal
    │   │   └── UserList.jsx       # Admin user management table
    │   ├── services/
    │   │   ├── authService.js     # Auth API calls
    │   │   └── userService.js     # User CRUD API calls
    │   ├── App.jsx                # Routes
    │   ├── index.css              # Global styles
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## 🔑 Role-Based Access Control

| Feature              | Admin | User |
| -------------------- | :---: | :--: |
| Register / Login     |  ✅   |  ✅  |
| View own profile     |  ✅   |  ✅  |
| Edit own profile     |  ✅   |  ✅  |
| View **all** users   |  ✅   |  ❌  |
| Create a new user    |  ✅   |  ❌  |
| Edit **any** user    |  ✅   |  ❌  |
| Change a user's role |  ✅   |  ❌  |
| Delete a user        |  ✅   |  ❌  |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **MongoDB** running locally (`mongod`) or a free [Atlas](https://www.mongodb.com/cloud/atlas) cluster

---

### 1. Clone & Install

```bash
git clone https://github.com/your-username/mern-rbac.git
cd mern-rbac
```

#### Backend

```bash
cd backend
npm install
```

#### Frontend

```bash
cd ../frontend
npm install
```

---

### 2. Configure Environment Variables

```bash
# inside /backend
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/mern-rbac
JWT_SECRET=your_very_long_random_secret_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

---

### 3. Run the Application

Open **two terminals**:

```bash
# Terminal 1 — Backend
cd backend
npm run dev        # nodemon server.js  →  http://localhost:5000
```

```bash
# Terminal 2 — Frontend
cd frontend
npm run dev        # Vite dev server   →  http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📡 API Reference

### Auth Endpoints

| Method | Endpoint             | Access  | Description         |
| ------ | -------------------- | ------- | ------------------- |
| POST   | `/api/auth/register` | Public  | Register a new user |
| POST   | `/api/auth/login`    | Public  | Login, returns JWT  |
| GET    | `/api/auth/me`       | Private | Get logged-in user  |

### User Endpoints

| Method | Endpoint         | Access        | Description                    |
| ------ | ---------------- | ------------- | ------------------------------ |
| GET    | `/api/users`     | Admin         | Get all users                  |
| POST   | `/api/users`     | Admin         | Create a new user              |
| GET    | `/api/users/:id` | Admin \| Self | Get user by ID                 |
| PUT    | `/api/users/:id` | Admin \| Self | Update user (role: Admin only) |
| DELETE | `/api/users/:id` | Admin         | Delete user                    |

---

## 🧪 Example Postman Requests

### Register

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Alice Admin",
  "email": "alice@example.com",
  "password": "password123",
  "role": "Admin"
}
```

### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "alice@example.com",
  "password": "password123"
}
```

### Get All Users _(requires Admin JWT)_

```http
GET /api/users
Authorization: Bearer <token>
```

### Update User _(requires JWT — Admin or own account)_

```http
PUT /api/users/<userId>
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Alice Updated",
  "email": "alice.new@example.com"
}
```

### Delete User _(requires Admin JWT)_

```http
DELETE /api/users/<userId>
Authorization: Bearer <token>
```

---

## 🌐 Deployment

### Backend (e.g. Render / Railway)

1. Set environment variables in the hosting dashboard.
2. Build command: _(none — plain Node)_
3. Start command: `node server.js`

### Frontend (e.g. Vercel / Netlify)

1. Build command: `npm run build`
2. Output directory: `dist`
3. Set environment variable if you are **not** using the Vite proxy in production:
   ```
   VITE_API_URL=https://your-backend.render.com/api
   ```
   Then update `axiosConfig.js` → `baseURL: import.meta.env.VITE_API_URL`

---

## 🔒 Security Notes

- Passwords are hashed with **bcrypt** (salt rounds = 10).
- JWTs are signed with `HS256` and expire after `JWT_EXPIRE` (default 7 days).
- The `password` field is excluded from all Mongoose query results by default (`select: false`).
- CORS is restricted to `CLIENT_URL` in production.
- Never commit your real `.env` file — it is already in `.gitignore`.

---

## 📜 License

MIT — feel free to use and modify.
