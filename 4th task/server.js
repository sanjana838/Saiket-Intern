const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors()); 
app.use(express.json()); // Parse JSON request body
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded request body

// ---------- TEMP DATABASE ----------
let users = [];
let currentId = 1;

// ---------- ROUTES ----------

// GET all users
app.get('/users', (req, res) => {
  res.json(users);
});

// GET user by ID
app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// CREATE user
app.post('/users', (req, res) => {
  const { name, email, age } = { ...req.query, ...req.body };

  if (!name || !email || age === undefined) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const newUser = { id: currentId++, name, email, age: Number(age) };
  users.push(newUser);
  res.status(201).json(newUser);
});

// UPDATE user
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const { name, email, age } = { ...req.query, ...req.body };
  if (name) user.name = name;
  if (email) user.email = email;
  if (age !== undefined) user.age = Number(age);

  res.json({ message: 'User updated successfully', user });
});

// DELETE user
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return res.status(404).json({ error: 'User not found' });

  users.splice(index, 1);
  res.json({ message: 'User deleted successfully' });
});

// ---------- START SERVER ----------
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
