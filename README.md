# Professional Portfolio - Vegesna Hasini

A full-stack professional portfolio showcasing my projects, skills, and experience as a Computer Science undergraduate. 
This project was built to act as a professional digital resume to share with recruiters and clients.

## Tech Stack
- **Frontend**: React.js, Vite, Vanilla CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB

## Features
- **Responsive Design**: Works perfectly on mobile and desktop.
- **Premium Aesthetics**: Dark mode, glassmorphism, and dynamic micro-animations.
- **Contact API**: Functional contact form powered by an Express backend.
- **Dynamic Projects Showcase**: Beautiful grid layout to highlight recent work.

## 🚀 How to Run

To run this project locally, you will need to start both the backend and the frontend.

### Prerequisites
- Node.js installed
- A MongoDB Atlas account (or local MongoDB)

### Quick Start
1. **Backend**:
   - `cd server`
   - `npm install`
   - Create `.env` (add `MONGO_URI` and `PORT=5000`)
   - `node server.js`
2. **Frontend**:
   - `cd client`
   - `npm install`
   - `npm run dev`

---

## Setup & Local Development

### 1. Backend Server Setup
1. Open a terminal and navigate to the server folder: `cd server`
2. Install dependencies: `npm install`
3. Create a `.env` file in the `server/` directory and add your MongoDB Atlas Connection String:
   ```env
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
   ```
4. Start the server: `node server.js`
   *(The server will run on `http://localhost:5000`)*

### 2. Frontend Client Setup
1. Open a new terminal and navigate to the client folder: `cd client`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. The client will be available at `http://localhost:5173`

## Deployment Guidelines

- **Frontend**: The `client/` directory can be easily deployed by pushing your GitHub repository to platforms like **Vercel** or **Netlify**. Simply set the root directory to `client` during import.
- **Backend**: The `server/` directory can be deployed to **Render** or **Railway**. Set the root directory to `server`, add your `MONGO_URI` in their environment variables settings, and the start command will be `node server.js`.

---
*Built by Vegesna Hasini.*
