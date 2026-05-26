# Task Manager Backend

A Node.js + Express backend API for managing tasks with user authentication (JWT) and MongoDB as the database.

---

## 🚀 Features
- User registration and login with **bcrypt** password hashing
- JWT-based authentication
- CRUD operations for tasks (create, read, update, delete)
- MongoDB database integration with Mongoose
- Secure environment variable management using `.env`
- Error handling and validation

---

## 🛠 Tech Stack
- **Node.js**
- **Express.js**
- **MongoDB + Mongoose**
- **bcrypt** for password hashing
- **jsonwebtoken (JWT)** for authentication

---

## 📂 Project Structure
task-manager-backend/
│
├── models/          # Mongoose schemas (User, Task)
├── routes/          # Express routes
├── controllers/     # Controller logic
├── middleware/      # Auth middleware
├── config/          # DB connection
├── .env             # Environment variables (ignored in git)
├── .gitignore       # Ignored files/folders
├── package.json     # Dependencies and scripts
└── server.js        # Entry point

---

## ⚙️ Installation & Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/Mkdir75/task-manager-backend.git
   cd task-manager-backend

2. Install dependencies:
    npm install

3. Create a .env file in the root directory:
    PORT=4000
    MONGO_URI=mongodb+srv://miltonhossain5864_db_user:gUNrtoEl2IgW67Gj@cluster0.ziz2snu.mongodb.net/Dev-Nexi?retryWrites=true&w=majority
    JWT_SECRET=3f9a2c7d8e1b4f6a9c2d7e0f1a3b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b

4. Run the server:
    npm start

---

🔑 API Endpoints:

⚙️ Auth
POST /api/auth/register → Register a new user

POST /api/auth/login → Login user and get JWT

⚙️Tasks:
GET /api/tasks → Get all tasks (auth required)

POST /api/tasks → Create a new task

PUT /api/tasks/:id → Update a task

DELETE /api/tasks/:id → Delete a task
