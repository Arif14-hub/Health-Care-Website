const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// MySQL connection
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Arif13@1',
  database: 'DoctorAppointment'
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting: ' + err.stack);
    return;
  }
  console.log('Connected to MySQL as id ' + connection.threadId);
});

// POST Route
app.post('/a', (req, res) => {
  const { firstname, lastname, address, phone } = req.body;

  const sql = "INSERT INTO Appoint (firstname, lastname, address, phone) VALUES (?, ?, ?, ?)";
  connection.query(sql, [firstname, lastname, address, phone], (err, result) => {
    if (err) {
      console.log("DB Error:", err);
      return res.status(500).json({ message: "Error in DB" });
    }
    res.json({ message: "Appointment added", id: result.insertId });
  });
});

// GET Route
app.get('/appointments', (req, res) => {
  const sql = "SELECT * FROM Appoint";
  connection.query(sql, (err, results) => {
    if (err) {
      console.log("DB Error:", err);
      return res.status(500).json({ message: "Error fetching data" });
    }
    res.json(results);
  });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});