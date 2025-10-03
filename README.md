# 📚 NextGen LMS — Modern Learning Management System

<p align="center">
  <img src="./client/public/screenshots/courses.png" alt="NextGen LMS Banner" width="100%" />
</p>

<p align="center">
  <b>NextGen LMS</b> is a modern, full-stack <b>Learning Management System</b> built with <b>Next.js 14</b>, <b>Express</b>, <b>MongoDB</b>, and <b>TailwindCSS</b>.  
  Designed for speed, scalability, and an engaging learning experience — it’s the perfect starting point for online education platforms.
</p>

<p align="center">
  <a href="https://learning-management-system-eight-kappa.vercel.app//"><img src="https://img.shields.io/badge/Live%20Demo-LMS-green?style=for-the-badge&logo=vercel" /></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js" /></a>
  <a href="https://expressjs.com/"><img src="https://img.shields.io/badge/Express-Backend-blue?style=for-the-badge&logo=express" /></a>
  <a href="https://www.mongodb.com/"><img src="https://img.shields.io/badge/MongoDB-Database-green?style=for-the-badge&logo=mongodb" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/TailwindCSS-UI%20Styling-38bdf8?style=for-the-badge&logo=tailwind-css" /></a>
</p>

---

## 🚀 Live Demo

👉 **[View the Live Site]([https://your-lms.vercel.app](https://learning-management-system-eight-kappa.vercel.app/)/)**
⚡ Hosted on **Vercel (frontend)** + **Render (backend)** + **MongoDB Atlas (database)**

---

## 🧰 Tech Stack

* **Frontend:** [Next.js 14](https://nextjs.org/) (App Router, TypeScript, Server Components)
* **Backend:** [Node.js + Express](https://expressjs.com/)
* **Database:** [MongoDB Atlas](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
* **UI/Styling:** [Tailwind CSS](https://tailwindcss.com/) + [ShadCN/UI](https://ui.shadcn.com/)
* **Payments:** [Stripe](https://stripe.com/) / [Chapa](https://chapa.co/)
* **Deployment:** Vercel + Render

---

## ✨ Features

### 👨‍🎓 Student Features

* ✅ Register & enroll in courses
* ✅ Watch video lessons with progress tracking
* ✅ Secure checkout with Stripe/Chapa
* ✅ Manage enrolled courses in dashboard

### 🧑‍🏫 Instructor Features

* ✅ Create, update, and manage courses
* ✅ Upload lessons & materials
* ✅ Track enrolled students

### 🌟 General Features

* 📱 Responsive design for mobile & desktop
* 🛡️ Secure authentication (JWT/Auth.js)
* 📊 Admin dashboard (manage courses, users, instructors)
* ⚡ Fast & optimized performance

---

## 🖼️ Screenshots

| 🏠 Home Page                | 📚 Courses                     | 💳 Checkout                     |
| --------------------------- | ------------------------------ | ------------------------------- |
| ![](./client/public/screenshots/home.png) | ![](./screenshots/courses.png) | ![](./client/public/screenshots/payment.png) |

| 📺 Course Player              | 👤 Dashboard                     | 🔑 Login                     |
| ----------------------------- | -------------------------------- | ---------------------------- |
| ![](./client/public/screenshots/player.png) | ![](./client/public/screenshots/dashboard.png) | ![](./client/public/screenshots/login.png) |

---

## ⚙️ Getting Started

Follow these steps to run **NextGen LMS** locally 👇

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/nextgen-lms.git
cd nextgen-lms
```

### 2️⃣ Install Dependencies

```bash
# Install backend dependencies
cd service
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 3️⃣ Setup Environment Variables

Create `.env` files:

**Backend (`service/.env`)**

```env
PORT=8000
MONGO_URI=your_mongo_uri
JWT_SECRET=your_secret
STRIPE_SECRET=your_stripe_secret_key
CHAPA_SECRET=your_chapa_secret_key
```

**Frontend (`client/.env.local`)**

```env
NEXT_PUBLIC_API_URL=[https://your-backend.onrender.com/api/v1](https://learning-management-system-taro.onrender.com)/api/v1
```

### 4️⃣ Run Development Servers

```bash
# Run backend
cd service
npm run dev

# Run frontend
cd ../client
npm run dev
```

👉 App runs at:
Frontend → [http://localhost:3000](http://localhost:3000)
Backend → [http://localhost:8000](http://localhost:8000)

---

## 📂 Project Structure

```bash
nextgen-lms/
│── client/            # Next.js frontend
│   ├── app/           # App Router pages
│   ├── components/    # Reusable UI
│   ├── hooks/         # Custom hooks
│   ├── public/        # Assets (icons, images)
│   └── styles/        # Tailwind styles
│
│── service/           # Express backend
│   ├── models/        # Mongoose models
│   ├── routes/        # API routes
│   ├── controllers/   # Route logic
│   ├── utils/         # Helpers (error handling, JWT)
│   └── server.js      # App entry point
│
└── screenshots/       # Images for README
```

---

## 🛠️ Build & Deployment

### Build Frontend

```bash
cd client
npm run build
npm start
```

### Deploy

* Frontend → Vercel
* Backend → Render
* Database → MongoDB Atlas

---

## 📌 Roadmap

* [ ] Add quizzes & assignments
* [ ] Add certificates for completed courses
* [ ] Add real-time discussions/chat

---

## 🤝 Contributing

Contributions are welcome! Please fork the repo and submit a pull request.

---

## 📜 License

Licensed under the **MIT License**.

---

## 👨‍💻 Author

Developed by **PixelNoah** ✨

* GitHub: [@PixelNoah-ui]([https://github.com/your-username](https://github.com/PixelNoah-ui))
