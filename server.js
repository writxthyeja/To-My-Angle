const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const db = new sqlite3.Database('./responses.db');

app.use(cors());
app.use(bodyParser.json());

// Create table if it doesn't exist
db.run(`CREATE TABLE IF NOT EXISTS responses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  message TEXT NOT NULL,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
)`);

// Save Kyle's response
app.post('/submit', (req, res) => {
  const { message } = req.body;
  db.run(`INSERT INTO responses (message) VALUES (?)`, [message], function(err) {
    if (err) return res.status(500).send("Error saving response.");
    res.send({ success: true, id: this.lastID });
  });
});

// View all responses
app.get('/admin', (req, res) => {
  db.all(`SELECT * FROM responses ORDER BY timestamp DESC`, [], (err, rows) => {
    if (err) return res.status(500).send("Error retrieving responses.");
    res.send(rows);
  });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
