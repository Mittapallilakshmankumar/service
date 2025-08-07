const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '2001',  // your MySQL password if any
  database: 'mobile_payments'
});

db.connect(err => {
  if (err) {
    console.error('❌ MySQL connection failed:', err);
  } else {
    console.log('✅ MySQL connected...');
  }
});

app.post('/api/submitService3', (req, res) => {
  const {
    category, input1, operator, type, selectedPlan,
    paymentMethod, city, area, theater
  } = req.body;

  const sql = `
    INSERT INTO service_submissions3 
    (category, input1, operator, type, selected_price, selected_desc, selected_validity,
     payment_method, city, area, theater)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    category,
    input1,
    operator,
    type,
    selectedPlan?.price,
    selectedPlan?.data || selectedPlan?.desc,
    selectedPlan?.validity,
    paymentMethod,
    city,
    area,
    theater
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('❌ DB Insert Error:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    res.status(200).json({ message: 'Submission saved successfully' });
  });
});

app.listen(5000, () => {
  console.log('✅ Server running on http://localhost:5000');
});









