# Smartscape Backend

Backend API for the Smartscape Urban Development Platform using MongoDB.

## Prerequisites

1. **Node.js** - Install from https://nodejs.org
2. **MongoDB** - Choose one option:
   - **Local MongoDB**: Download from https://www.mongodb.com/try/download/community
   - **MongoDB Atlas**: Create free account at https://www.mongodb.com/cloud/atlas

## Setup Instructions

### 1. Install Dependencies

```
bash
cd smartscape-backend
npm install
```

### 2. Configure MongoDB Connection

Create a `.env` file in the `smartscape-backend` folder:

**For Local MongoDB:**
```
MONGODB_URI=mongodb://localhost:27017/smartscape
PORT=5000
```

**For MongoDB Atlas (Cloud):**
```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/smartscape
PORT=5000
```

### 3. Start MongoDB

**Local MongoDB:**
- Windows: Start MongoDB service
- Or run: `mongod`

### 4. Run the Backend Server

```
bash
npm start
```

Server will run on http://localhost:5000

### 5. (Optional) Seed Initial Data

```
bash
node seed.js
```

This will add 5 sample projects to your database.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/projects | Get all projects |
| GET | /api/projects/:id | Get single project |
| POST | /api/projects | Create new project |
| PUT | /api/projects/:id | Update project |
| DELETE | /api/projects/:id | Delete project |
| GET | /api/health | Health check |

## Running Both Frontend and Backend

1. **Terminal 1** (Backend):
```
bash
cd smartscape-backend
npm start
```

2. **Terminal 2** (Frontend):
```
bash
cd smartscape-frontend
npm start
```

The frontend will run on http://localhost:3000 and connect to the backend at http://localhost:5000

## Troubleshooting

- If you see "MongoDB not connected" on the frontend, make sure MongoDB is running
- Check that the PORT in .env matches the one in frontend API service
- For CORS issues, the backend is configured to allow all origins
