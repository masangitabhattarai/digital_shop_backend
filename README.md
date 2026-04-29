# Digital Shop Backend API

A RESTful backend for a digital shop POS system built with **Node.js**, **Express**, and **MySQL**.

---

## 🚀 Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Create a `.env` file in the root directory and add:

```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=digital_shop

JWT_SECRET=digital_shop_secure_2026
JWT_EXPIRES_IN=7d

EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=your_app_password
```

---

### 3. Create the database

```sql
CREATE DATABASE digital_shop;
```

---

### 4. Run the server

```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

Tables are created automatically on first run.

---

## 📡 API Endpoints

### 🔐 Auth

| Method | Endpoint           | Description       | Auth |
| ------ | ------------------ | ----------------- | ---- |
| POST   | /api/auth/register | Register new user | ❌    |
| POST   | /api/auth/login    | Login & get token | ❌    |
| GET    | /api/auth/me       | Get current user  | ✅    |

---

### 📦 Products

| Method | Endpoint          | Description        | Role  |
| ------ | ----------------- | ------------------ | ----- |
| GET    | /api/products     | List all products  | All   |
| GET    | /api/products/:id | Get single product | All   |
| POST   | /api/products     | Create product     | Admin |
| PUT    | /api/products/:id | Update product     | Admin |
| DELETE | /api/products/:id | Delete product     | Admin |

---

### 👥 Customers

| Method | Endpoint           | Description         | Role |
| ------ | ------------------ | ------------------- | ---- |
| GET    | /api/customers     | List all customers  | All  |
| GET    | /api/customers/:id | Get single customer | All  |
| POST   | /api/customers     | Create customer     | All  |
| PUT    | /api/customers/:id | Update customer     | All  |
| DELETE | /api/customers/:id | Delete customer     | All  |

---

### 🧾 Orders

| Method | Endpoint                  | Description           | Role  |
| ------ | ------------------------- | --------------------- | ----- |
| GET    | /api/orders               | List all orders       | All   |
| GET    | /api/orders/:id           | Get order details     | All   |
| GET    | /api/orders/:id/invoice   | Get order invoice     | All   |
| POST   | /api/orders               | Create new order      | All   |
| GET    | /api/orders/reports/today | Today's sales report  | Admin |
| GET    | /api/orders/reports/all   | All reports + summary | Admin |

---

## 🛒 Create Order - Request Body

```json
{
  "customer_id": 1,
  "discount": 50,
  "payment_method": "cash",
  "items": [
    { "product_id": 1, "quantity": 2 },
    { "product_id": 3, "quantity": 1 }
  ]
}
```

---

## 🔐 Authentication

All protected routes require a Bearer token in the header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 👤 User Roles

* `admin` — Full access (products CRUD, reports)
* `staff` — Can create orders and view products/customers

---

## ⚠️ Notes

* Do not commit `.env` file to GitHub
* Use strong `JWT_SECRET` in production
* Use Gmail App Password for `EMAIL_PASS`

---

## 📌 Future Improvements

* PDF Invoice Generation
* Dashboard Analytics
* Payment Integration (eSewa, Khalti)
* Role-based UI (Admin / Staff)

---

## 👩‍💻 Author

Sangita Bhattarai
Bachelor in Computer Engineering
Everest Engineering College

---
