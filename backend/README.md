# UserHub Backend - User Management API

A robust Node.js and Express API for managing user data with MySQL.

## Tech Stack
- **Node.js & Express.js**: Server framework.
- **MySQL**: Relational database.
- **mysql2**: Database driver with promise support.
- **dotenv**: Environment variable management.
- **CORS**: Cross-Origin Resource Sharing support.

## Database Setup

1. **MySQL Installation**: Ensure MySQL is installed and running on your system.

2. **Configuration**: 
   Open `.env` and update the following variables with your MySQL credentials:
   ```env
   DB_HOST=localhost
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_NAME=user_db
   ```

3. **Initialization & Seeding**:
   Run the following command to create the database, table, and seed it with initial data from DummyJSON:
   ```bash
   npm run init-db
   ```

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Server

Start the server in development mode (using nodemon):
```bash
npm run dev
```

The API will be available at `http://localhost:5000`.

## API Endpoints

### GET /users
Fetches all users from the database.
- **Response**: `200 OK` with an array of user objects.
- **Error**: `500 Internal Server Error` if database connectivity fails.
