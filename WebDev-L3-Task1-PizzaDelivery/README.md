# 🍕 Pizza Delivery Web Application

A full-stack pizza delivery web application built using React.js, Node.js, Express.js and MongoDB.

## ✨ Features

### 👤 User Features

- User registration and login
- JWT-based authentication
- Browse available pizzas
- Add pizzas to cart
- Update cart quantity
- Remove items from cart
- Place orders
- Add delivery address
- View order history
- Track order status

### 👨‍💼 Admin Features

- Admin authentication
- Admin dashboard
- View all orders
- View customer details
- Update order status
- Manage pizzas
- View order statistics

## 🛠️ Tech Stack

### Frontend

- React.js
- React Router
- Axios
- CSS
- Vite

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

## 📁 Project Structure

```text
WebDev-L3-Task1-PizzaDelivery/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       └── styles/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
│
├── .gitignore
└── README.md
⚙️ Run Locally
1. Clone the repository
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd WebDev-L3-Task1-PizzaDelivery
2. Backend Setup
cd server
npm install

Create a .env file inside the server folder:

MONGODB_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret

Start the backend:

npm start
3. Frontend Setup

Open another terminal:

cd client
npm install
npm run dev
🔐 Authentication

The application uses JWT-based authentication.

There are two roles:

User
Admin

Protected routes are secured using authentication and admin authorization middleware.

📦 Order Flow
Browse Pizza
     ↓
Add to Cart
     ↓
Enter Delivery Address
     ↓
Place Order
     ↓
Pending
     ↓
Preparing
     ↓
Out for Delivery
     ↓
Delivered
👨‍💻 Author

Akshay Kumar

GitHub: https://github.com/Akshaykumar25478-dev