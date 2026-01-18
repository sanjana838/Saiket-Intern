const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root@123",
  database: "userdb"
});

db.connect(err => {
  if (err) return console.error("❌ DB connection failed:", err);
  console.log("✅ Connected to MySQL");
});
