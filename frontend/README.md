# UserHub Frontend - User Management Dashboard

A modern, responsive user management dashboard built with React, Vite, and Chakra UI.

## Features
- **User List**: Fetches and displays users from the backend API.
- **Search**: Real-time filtering by name, company, role, or country.
- **Add User**: Add a static mock user to the local state.
- **Delete User**: Remove users from the UI (local state only).
- **Refresh**: Refetch the latest data from the backend.
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop.

## Tech Stack
- **React (Vite)**: Core framework and build tool.
- **Chakra UI**: Styling and UI components.
- **Axios**: HTTP client for API calls.
- **React Icons**: iconography.

## Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in your terminal).

## Note
Ensure the backend server is running on `http://localhost:5000` for the user list to load correctly.
