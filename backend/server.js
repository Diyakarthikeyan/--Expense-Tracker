
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Expense Tracker Backend is Running!');
});

// Get all transactions
app.get('/transactions', (req, res) => {
    const sql = 'SELECT * FROM transactions ORDER BY date DESC';

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

// Add a transaction
app.post('/transactions', (req, res) => {
    const { description, amount, type, category, date } = req.body;

    const sql = `
        INSERT INTO transactions
        (description, amount, type, category, date)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [description, amount, type, category, date], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({
            message: 'Transaction added successfully!',
            id: result.insertId
        });
    });
});

// Start server
app.listen(5000, () => {
    console.log('Server running on port 5000');
});
