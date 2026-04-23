# Task Management App (FastAPI + React)

A full-stack Task Management application built using **FastAPI (Backend)** and **React (Frontend)** with **JWT Authentication**.

---

## Features

### Authentication

* User Registration
* User Login (JWT आधारित authentication)
* Secure password hashing

### Task Management (CRUD)

* Create Task
* View Tasks (user-specific)
* Update Task
* Delete Task

### Frontend

* React-based UI
* Login & Register pages
* Dashboard with user info
* Task creation and listing
* Dark / Light theme support

### Backend

* FastAPI REST APIs
* Async SQLAlchemy
* PostgreSQL (or SQLite)
* JWT token security
* Modular structure (routers, models, schemas)

---

## Project Structure

```
PRIMETRADE.AI/
│
├── backend/
│   ├── routers/
│   │   ├── users.py
│   │   ├── tasks.py
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   ├── auth.py
│   ├── database.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── README.md
```

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/task-manager.git
cd task-manager
```

---

### 2. Backend Setup (FastAPI)

```bash
cd backend
python -m venv .venv
.\.venv\Scripts\activate   # Windows

pip install -r requirements.txt
```

#### Run Backend

```bash
uvicorn main:app --reload
```

Backend will run at:

```
http://127.0.0.1:8000
```

---

### 3. Frontend Setup (React)

```bash
cd frontend
npm install
npm start
```

Frontend will run at:

```
http://localhost:3000
```

---

## API Endpoints

### Auth APIs

| Method | Endpoint              | Description      |
| ------ | --------------------- | ---------------- |
| POST   | `/api/users/register` | Register user    |
| POST   | `/api/users/token`    | Login (JWT)      |
| GET    | `/api/users/me`       | Get current user |

### Task APIs

| Method | Endpoint          | Description    |
| ------ | ----------------- | -------------- |
| POST   | `/api/tasks`      | Create task    |
| GET    | `/api/tasks`      | Get user tasks |
| PUT    | `/api/tasks/{id}` | Update task    |
| DELETE | `/api/tasks/{id}` | Delete task    |

---

## Authentication Flow

1. User logs in → receives JWT token
2. Token stored in localStorage
3. Token sent in headers:

```
Authorization: Bearer <token>
```

---

## Screenshots

* Login Page
* Dashboard
* Task Management
* Task Delete and Edit


---

## Deployment (Optional)

You can deploy using:

* Backend → Render / Railway / AWS
* Frontend → Vercel / Netlify

---

## Scalability Notes

* Modular API structure
* Async DB support (high performance)
* Can scale using:

  * Redis caching
  * Load balancing
  * Microservices architecture
  * Docker containers

---

## Tech Stack

* **Frontend:** React, Bootstrap
* **Backend:** FastAPI, SQLAlchemy
* **Database:** PostgreSQL / SQLite
* **Auth:** JWT

---

## Author

**Thousif**
Backend Developer Candidate

---

## Conclusion

This project demonstrates:

* REST API design
* Secure authentication
* Full-stack integration
* Scalable architecture

---
