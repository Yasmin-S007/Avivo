# UserHub - Full Stack User Management System

A professional full-stack user management dashboard featuring a React frontend, Node.js/Express backend, and MySQL database.

## 🚀 Features

- **Modern Dashboard**: Built with React and Chakra UI for a premium, responsive look.
- **Real-time Search**: Filter users by name, company, role, or country instantly.
- **Database Integration**: Persistent storage using MySQL.
- **Smart Seeding**: Automatically populates 30 users from DummyJSON for testing.
- **Responsive Design**: Fully optimized for mobile and desktop views.
- **Clean Architecture**: Modular code following industry standards.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Chakra UI, Axios, React Icons.
- **Backend**: Node.js, Express, mysql2, dotenv, CORS.
- **Database**: MySQL.

---

## 🏁 Quick Start

### Prerequisites
- **Node.js** (v18 or higher)
- **MySQL Server** running on your machine

### 1. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   Open `backend/.env` and enter your MySQL credentials:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=user_db
   ```
4. Initialize the Database & Seed Data:
   ```bash
   npm run init-db
   ```
5. Start the Server:
   ```bash
   npm run dev
   ```
   *The API will run at http://localhost:5000*

---

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Application:
   ```bash
   npm run dev
   ```
   *The dashboard will be available at http://localhost:5173*

---

## 📁 Project Structure

```text
├── backend/
│   ├── config/       # Database connection
│   ├── controllers/  # API request logic
│   ├── models/       # Database models
│   ├── routes/       # API endpoints
│   ├── init-db.js    # DB seeding script
│   └── server.js     # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable UI pieces
│   │   ├── pages/      # Main layout logic
│   │   ├── services/   # API communication
│   │   └── App.jsx     # App entry
└── README.md
```

## 📝 Note on Mock Actions
- The **Add User** and **Delete User** buttons update the **local state only** (UI only) as per project requirements. 
- The user list is fetched directly from the MySQL database on load or when clicking **Refresh**.
