# Student Placement Tracker

A MERN stack web application that helps students manage and track their job applications in one place.

## Project Overview

The Student Placement Tracker provides a simple dashboard to record job applications, monitor application statuses, and manage placement activities.

## Features

- Add new job applications.
- View all saved applications.
- Update application status.
- Delete applications.
- Dashboard statistics showing total applications and status-wise counts.
- MongoDB database integration for persistent storage.
- Responsive dashboard interface.

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

**Development Tools**
- Visual Studio Code
- Git and GitHub
- CodeZero AI coding assistant

## Project Structure

```text
student-placement-tracker/
├
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── ...
│   └── package.json
├
││── screenshots/
│   ├── Screenshot 1.png
│   └── Screenshot 2.png
│
├── server/
│   ├── server.js
│   ├── package.json
│   └── .env (local only)
│
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/vishnuchaphe/student-placement-tracker.git
cd student-placement-tracker
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd student-placement-tracker/server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` folder:

```env
PORT=5002
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string. Never upload this file to GitHub.

### 5. Start the backend

From the `server` folder:

```bash
npm run dev
```

### 6. Start the frontend

From the `client` folder:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend health |
| GET | `/api/applications` | Get all applications |
| GET | `/api/applications/:id` | Get one application |
| POST | `/api/applications` | Add an application |
| PATCH | `/api/applications/:id` | Update application status |
| DELETE | `/api/applications/:id` | Delete an application |

## Application Statuses

- Applied
- Interview
- Selected
- Rejected

## Testing

The application was manually tested for:

- Adding job applications.
- Displaying saved applications.
- Updating application statuses.
- Deleting applications.
- Data persistence after refreshing the browser.
- Backend API responses.

## GitHub Repository

https://github.com/vishnuchaphe/student-placement-tracker

## Author

Vishnu Chaphe

B.Sc. Data Science


## Application Screenshots

### Dashboard
![Dashboard](screenshots/Screenshot%201.png)

### Application Management
![Application Management](screenshots/Screenshot%202.png)