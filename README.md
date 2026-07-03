# 🏏 Crickee - Real-Time Fantasy Cricket Auction Platform

Crickee is a full-stack MERN application that brings the excitement of a live cricket auction to your fingertips. Unlike traditional fantasy leagues, Crickee features a real-time bidding system where players are exclusively owned by the highest bidder.

## 🚀 Features

- **Live Auction Room**: Real-time bidding powered by Socket.io with dynamic timers and instant updates.
- **Dynamic Scoreboard**: Live match scores and series info (Yesterday, Today, Tomorrow) fetched directly from CricAPI.
- **Custom Fantasy Points**: Admins can configure their own scoring rules (Runs, Wickets, Boundaries, etc.) per tournament.
- **Real-World Player Integration**: Automatically fetches squads from active series (IPL, The Hundred) for the auction pool.
- **Real-Time Banter**: Integrated live chat within the auction room for a competitive social experience.
- **Automatic Scoring**: Daily cron jobs fetch real match data and calculate fantasy points for every user's squad.
- **Squad Management**: Assign Captains (2x points) and Vice-Captains (1.5x points) to maximize your team's performance.

## 🛠 Tech Stack

- **Frontend**: React, Vite, Framer Motion (Animations), Lucide-React (Icons), Axios, Socket.io-client.
- **Backend**: Node.js, Express, Socket.io, Mongoose, Node-Cron.
- **Database**: MongoDB (Atlas).
- **Data Source**: CricAPI (cricapi.com).

## 📦 Installation & Setup

### Prerequisites
- Node.js installed
- MongoDB URI (Atlas or Local)
- CricAPI Key

### Backend Setup
1. Navigate to the `backend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   CRICKET_API_KEY=your_cricapi_key
   ```
4. Start the server:
   ```bash
   npm start
   ```

### Frontend Setup
1. Navigate to the `frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend` directory:
   ```env
   VITE_API_URL=http://localhost:5000
   VITE_SOCKET_URL=http://localhost:5000
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 📋 How to Play

1. **Register**: Create an account and name your team.
2. **Create/Join**: Start a tournament or join a friend's via an invite code.
3. **Auction**: Enter the live auction room. Bid on players using your virtual budget.
4. **Manage**: Go to "My Squad" and assign your Captain and Vice-Captain.
5. **Win**: Watch real-world matches! Your squad earns points based on real performances. Check the leaderboard daily!

## 📜 License
MIT License
