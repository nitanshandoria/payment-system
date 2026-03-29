const express = require('express');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(express.json());

// In-memory database
let users = {};
let transactions = [];
let processedTransactions = new Set();

// Root route (test server)
app.get('/', (req, res) => {
  res.send("Payment System API is running");
});

// Create user
app.post('/user/create', (req, res) => {
  const userId = uuidv4();
  users[userId] = { balance: 0 };

  res.json({
    message: "User created successfully",
    userId
  });
});

// Add money
app.post('/wallet/add-money', (req, res) => {
  if (!req.body) {
    return res.status(400).json({ error: "Request body missing" });
  }

  const { userId, amount } = req.body;

  if (!userId || amount == null) {
    return res.status(400).json({ error: "userId and amount required" });
  }

  if (!users[userId]) {
    return res.status(404).json({ error: "User not found" });
  }

  if (amount <= 0) {
    return res.status(400).json({ error: "Amount must be positive" });
  }

  users[userId].balance += amount;

  res.json({
    message: "Money added successfully",
    balance: users[userId].balance
  });
});

// Transfer money (with idempotency)
app.post('/transfer', (req, res) => {
  if (!req.body) {
    return res.status(400).json({ error: "Request body missing" });
  }

  const { fromUser, toUser, amount, transactionId } = req.body;

  if (!fromUser || !toUser || amount == null || !transactionId) {
    return res.status(400).json({ error: "All fields required" });
  }

  // Idempotency check
  if (processedTransactions.has(transactionId)) {
    return res.json({
      message: "Transaction already processed",
      transactionId
    });
  }

  if (!users[fromUser] || !users[toUser]) {
    return res.status(404).json({ error: "User not found" });
  }

  if (amount <= 0) {
    return res.status(400).json({ error: "Amount must be positive" });
  }

  if (users[fromUser].balance < amount) {
    return res.status(400).json({ error: "Insufficient balance" });
  }

  // Process transfer
  users[fromUser].balance -= amount;
  users[toUser].balance += amount;

  const transaction = {
    fromUser,
    toUser,
    amount,
    transactionId,
    timestamp: new Date()
  };

  transactions.push(transaction);
  processedTransactions.add(transactionId);

  res.json({
    message: "Transfer successful",
    transaction
  });
});

// Get transaction history
app.get('/transactions/:userId', (req, res) => {
  const userId = req.params.userId;

  if (!users[userId]) {
    return res.status(404).json({ error: "User not found" });
  }

  const userTransactions = transactions.filter(
    t => t.fromUser === userId || t.toUser === userId
  );

  res.json({
    transactions: userTransactions
  });
});

// Start server
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});