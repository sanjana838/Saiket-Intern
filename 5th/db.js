const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // your MySQL username
  password: 'root@123',       // your MySQL password
  database: 'userdb' // your database name
});

connection.connect((err) => {
  if (err) throw err;
  console.log('✅ Connected to MySQL database!');
});

module.exports = connection;
