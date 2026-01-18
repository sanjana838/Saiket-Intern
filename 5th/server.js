const express = require('express');
const cors = require('cors');
const db = require('./db'); // import MySQL connection

const app = express();
const PORT = 3000;

// ---------- MIDDLEWARE ----------
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------- TEST ROUTE ----------
app.get('/', (req, res) => {
  res.send('✅ User Management API is running');
});

// ---------- GET all users ----------
app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// ---------- GET user by ID ----------
app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  db.query('SELECT * FROM users WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: 'User not found' });
    res.json(results[0]);
  });
});

// ---------- CREATE user ----------
app.post('/users', (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email || age === undefined) {
    return res.status(400).json({ error: 'All fields (name, email, age) are required' });
  }

  db.query(
    'INSERT INTO users (name, email, age) VALUES (?, ?, ?)',
    [name, email, age],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: result.insertId, name, email, age });
    }
  );
});

// ---------- UPDATE user ----------
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email, age } = req.body;

  db.query(
    'UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?',
    [name, email, age, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0) return res.status(404).json({ error: 'User not found' });
      res.json({ message: 'User updated successfully' });
    }
  );
});

// ---------- DELETE user ----------
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);

  db.query('DELETE FROM users WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  });
});

// ---------- START SERVER ----------
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
