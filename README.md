# Multibagger Stock Finder

A MERN stack web application that ranks stocks based on fundamental financial metrics using a rule-based scoring system.

## Tech Stack

- **Frontend:** React, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)

## Project Structure

```
multibagger_boosters/
├── client/          # React frontend
│   └── src/
│       ├── components/   # Navbar, StockTable, AdminForm
│       └── pages/        # Home, Stocks, AdminLogin, AdminDashboard
├── server/          # Express backend
│   ├── models/      # Mongoose Stock model
│   ├── routes/      # API routes
│   └── utils/       # Scoring utility
└── README.md
```

## Prerequisites

- **Node.js** (v16+)
- **MongoDB** running locally on `mongodb://127.0.0.1:27017`

## Setup & Run

### 1. Backend

```bash
cd server
npm install
npm start
```

The server starts on **http://localhost:5000**

### 2. Frontend

```bash
cd client
npm install
npm start
```

The app opens on **http://localhost:3000**

### 3. MongoDB

Make sure MongoDB is running locally. The app connects to `mongodb://127.0.0.1:27017/multibagger` by default.

You can change the connection string in `server/.env`.

## API Endpoints

| Method | Endpoint          | Description                          |
|--------|-------------------|--------------------------------------|
| GET    | `/api/stocks`     | Get all stocks (sorted by score)     |
| POST   | `/api/stocks`     | Add or update a stock                |
| GET    | `/api/stocks/:id` | Get a single stock by ID             |

## Scoring System

| Metric           | Condition   | Points |
|------------------|-------------|--------|
| Revenue Growth   | > 10%       | +30    |
| Profit Growth    | > 10%       | +20    |
| ROE              | > 20%       | +30    |
| Debt Ratio       | < 0.5       | +20    |
| **Maximum Score** |             | **100** |

## Admin Access

- **URL:** `/admin/login`
- **Username:** `admin`
- **Password:** `1234`
