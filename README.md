# 💳 Digital Payment System (Backend)

A backend system simulating wallet-based money transfers with a focus on transaction reliability and idempotency.

---

## 🚀 Features

- User wallet management
- Money transfer between users
- Idempotent transactions (prevents duplicate payments)
- Transaction history tracking
- Input validation and error handling

---

## 🧠 Key Concepts Implemented

- Idempotency in financial transactions
- REST API design
- Data consistency and validation
- Handling edge cases (insufficient balance, duplicate requests)

---

## 🏗️ Architecture

Client → API → Business Logic → In-Memory Database

---

## ⚙️ Tech Stack

- Node.js
- Express

---

## 📡 API Endpoints

### 🔹 Create User
POST /user/create

---

### 🔹 Add Money
POST /wallet/add-money

```json
{
  "userId": "USER_ID",
  "amount": 1000
}
