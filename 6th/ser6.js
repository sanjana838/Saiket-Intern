const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = 3000;

// ---------- MIDDLEWARE ----------
app.use(cors());
app.use(express.json());

// ---------- MYSQL CONNECTION ----------
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',        // change if needed
  password: 'root@123',        // change if needed
  database: 'userdb'
});

db.connect(err => {
  if (err) {
    console.error('❌ MySQL connection failed:', err);
    return;
  }
  console.log('✅ MySQL connected');
});

// ---------- ROUTES ----------

// GET all users
app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// GET user by ID
app.get('/users/:id', (req, res) => {
  const id = req.params.id;
  db.query('SELECT * FROM users WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0)
      return res.status(404).json({ error: 'User not found' });
    res.json(result[0]);
  });
});

// CREATE user
app.post('/users', (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email || age === undefined) {
    return res.status(400).json({ error: 'All fields required' });
  }

  const sql = 'INSERT INTO users (name, email, age) VALUES (?, ?, ?)';
  db.query(sql, [name, email, age], (err, result) => {
    if (err) return res.status(500).json(err);
    res.status(201).json({
      id: result.insertId,
      name,
      email,
      age
    });
  });
});

// UPDATE user
app.put('/users/:id', (req, res) => {
  const id = req.params.id;
  const { name, email, age } = req.body;

  const sql = 'UPDATE users SET name=?, email=?, age=? WHERE id=?';
  db.query(sql, [name, email, age, id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.affectedRows === 0)
      return res.status(404).json({ error: 'User not found' });

    res.json({ message: 'User updated successfully' });
  });
});

// DELETE user
app.delete('/users/:id', (req, res) => {
  const id = req.params.id;

  db.query('DELETE FROM users WHERE id=?', [id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.affectedRows === 0)
      return res.status(404).json({ error: 'User not found' });

    res.json({ message: 'User deleted successfully' });
  });
});

// ---------- START SERVER ----------
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
