# Lab17.2 — Frontend (React + Vite)

This is the **frontend** for **Lab 17.2 – Split Deployment**, built using **React + Vite**.  
It connects to the backend API for **user registration, login, profile access, and update**.

---

## 🌟 Features

- User Registration  
- User Login  
- JWT Token stored in localStorage  
- Protected Profile Page  
- Update User Details  
- Axios API Integration  
- Clean React Component Structure  
- Ready for Netlify Deployment  

---

## 📁 Project Structure

```
src/
├── api.js
├── App.jsx
├── main.jsx
├── assets/
└── pages/
    ├── Login.jsx
    ├── Register.jsx
    ├── Profile.jsx
    └── Update.jsx
```

---

## 🔗 API Base URL

The frontend communicates with the backend using Axios.

`src/api.js`:

```js
import axios from "axios";

const API = axios.create({
  baseURL: "https://your-backend-url.onrender.com/api/auth"
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
```

👉 Replace the baseURL with your actual Render backend URL.

---

## 🚀 How to Run Locally

```bash
npm install
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

## 🧪 Pages Overview

### **1. Register Page**
Creates a new user and sends data to backend `/register`.

### **2. Login Page**
Authenticates user and stores JWT token in localStorage.

### **3. Profile Page (Protected)**
Fetches user data using token. Redirects to login if token missing.

### **4. Update Page**
Allows user to update name/email/password.

---

## 🌐 Deployment (Netlify)

1. Create a Netlify account  
2. Click **New Site → Import from GitHub**  
3. Select `Lab17.2-frontend` repo  
4. Build command:  
   ```
   npm run build
   ```
5. Publish directory:  
   ```
   dist
   ```

---

## ✔️ Status

Frontend is fully ready for deployment and integration with backend.
