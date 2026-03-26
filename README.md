# ✨ FreeLancer | Premium Bidding Platform

A high-end, full-stack **Mini Fiverr Clone** built with the **MERN** (MongoDB, Express, React, Node.js) stack. This project delivers a professional marketplace experience where clients can post projects and freelancers can submit bids.

---

## 💎 Features

-   **Dual-Perspective UI**: Custom dashboards for both **Clients** (hiring) and **Freelancers** (working).
-   **Dynamic Bidding Logic**: Real-time project discovery with integrated proposal submission and budget tracking.
-   **Glassmorphism Design System**: A cutting-edge dark-mode aesthetic featuring blurred overlays, gradients, and micro-interactions.
-   **Secure JWT Authentication**: Full session security with encrypted user credentials and protected API routes.
-   **Responsive Architecture**: Designed to look stunning on every device, from mobile phones to large desktops.
-   **Seamless Navigation**: Fast, client-side routing with smooth page transitions.

## 🛠️ Tech Stack

-   **Frontend**: React (Vite), Framer-Motion (Animations), Lucide-React (Icons), Custom Vanilla CSS.
-   **Backend**: Node.js, Express.js.
-   **Database**: MongoDB (Mongoose Schema Architecture).
-   **Authentication**: JSON Web Tokens (JWT) & Bcrypt.

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (Running locally or on Atlas)

### Step 1: Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/freelance-platform
JWT_SECRET=your_jwt_secret_key
```
Run the server:
```bash
npm run dev
```

### Step 2: Frontend Setup
```bash
cd client
npm install
npm run dev
```
Access the application at: [http://localhost:5173](http://localhost:5173).

---

## 📂 Project Structure

- **client/src/index.css**: Centralized global design system and layout utilities.
- **client/src/pages/**: High-performance React views (Home, Login, Register, Profile, ProjectDetails).
- **client/src/components/**: Reusable UI assets like the glass-navbar and footer.
- **server/models/**: Structured MongoDB schemas for Users, Jobs, and Bids.
- **server/controllers/**: Advanced business logic and API request handling.
- **server/routes/**: Clean, RESTful endpoint definitions.

---

## 📜 License
This project is open-source and available under the **MIT License**.
