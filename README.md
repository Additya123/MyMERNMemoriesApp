# 📸 MyMERNMemoriesApp

A full-stack social media web application built using the MERN stack (MongoDB, Express, React, Node.js). Users can register/sign in, create personal memories with text, tags, and images, like posts, and manage their own content.

![Memories](client/src/images/memories.png)

---

## ✨ Features

- 🔐 **User Authentication**: Secure JWT-based Sign Up and Sign In system.
- 📝 **Create Memories**: Add memories with titles, messages, tags, and image upload via base64 conversion.
- 🖼️ **View Feed**: Browse all shared memories dynamically.
- ✏️ **Edit & Delete**: Content creators can edit or delete their own memories.
- 👍 **Like System**: Registered users can like/unlike memories.
- 📱 **Responsive UI**: Fully responsive layout built with Material-UI.

---

## 🛠️ Tech Stack

### **Frontend**
- **React** (v16.12+)
- **Redux** & **Redux Thunk** (State Management & Async Dispatch)
- **Material-UI** (UI Components & Styling)
- **Axios** (API Calls)
- **React Router DOM** (Client-side Routing)
- **JWT Decode** (Token Parsing)

### **Backend**
- **Node.js** & **Express** (REST API)
- **MongoDB** & **Mongoose** (Database & ODM)
- **JWT** (JSON Web Tokens Authentication)
- **Bcryptjs** (Password Hashing)
- **Cors** & **Body-Parser** (Middleware)
- **Dotenv** (Environment Configuration)

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v14+ recommended)
- [npm](https://www.npmjs.com/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) Account (or local MongoDB server)

---

### 📥 Installation & Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/your-username/MyMERNMemoriesApp.git
   cd project_mern_memories
   ```

2. **Setup Backend Environment**
   Navigate to the `server` directory or copy the example file:
   ```bash
   cp server/.env.example server/.env
   ```
   Configure your `server/.env`:
   ```env
   PORT=5000
   CONNECTION_URL=mongodb+srv://<username>:<password>@cluster0.mongodb.net/memories?retryWrites=true&w=majority
   JWT_SECRET=your_jwt_secret_key_here
   ```

3. **Setup Frontend Environment**
   Navigate to the `client` directory or copy the example file:
   ```bash
   cp client/.env.example client/.env
   ```
   Configure your `client/.env`:
   ```env
   REACT_APP_API_URL=http://localhost:5000
   ```

4. **Install Dependencies**
   Install dependencies for root, server, and client:
   ```bash
   # Install server dependencies
   cd server && npm install && cd ..

   # Install client dependencies
   cd client && npm install && cd ..

   # Install root dependencies
   npm install
   ```

5. **Run Locally**
   Start both backend and frontend concurrently with a single command:
   ```bash
   npm run dev
   ```
   - Frontend runs on `http://localhost:3000`
   - Backend API runs on `http://localhost:5000`

---

## 📤 How to Push to GitHub

1. **Initialize Git (if not already done)**
   ```bash
   git init
   ```

2. **Stage and Commit Files**
   ```bash
   git add .
   git commit -m "Initial commit: Complete and runnable MERN Memories app"
   ```

3. **Link Remote Repository & Push**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
   git branch -M main
   git push -u origin main
   ```

---

## 🌐 Deploying Live

### 1. Backend Deployment (Render / Railway / Heroku)
- Push your repository to GitHub.
- Go to [Render](https://render.com/) or [Railway](https://railway.app/).
- Create a new **Web Service** connected to your repository.
- Set Root Directory to `server`.
- Set Build Command to `npm install`.
- Set Start Command to `npm start`.
- Add Environment Variables:
  - `CONNECTION_URL`: Your MongoDB Atlas Connection String
  - `JWT_SECRET`: A strong secret key
- Note down your deployed Backend URL (e.g., `https://mern-memories-api.onrender.com`).

### 2. Frontend Deployment (Vercel / Netlify)
- Go to [Vercel](https://vercel.com/) or [Netlify](https://netlify.com/).
- Import your GitHub repository.
- Set Root Directory to `client`.
- Set Build Command to `npm run build` and Output Directory to `build`.
- Add Environment Variable:
  - `REACT_APP_API_URL`: Your deployed Backend URL (e.g., `https://mern-memories-api.onrender.com`).
- Deploy!

---

## 📄 License
This project is open source under the ISC License.
