const db = require('../db');

exports.createBooking = (req, res) => {
  const {
    category, user_input1, operator, type,
    city, area, theater, plan_price,
    plan_desc, plan_validity, payment_method
  } = req.body;

  const sql = `
    INSERT INTO bookings (
      category, user_input1, operator, type,
      city, area, theater, plan_price,
      plan_desc, plan_validity, payment_method
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    category, user_input1, operator, type,
    city, area, theater, plan_price,
    plan_desc, plan_validity, payment_method
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("❌ Insert error:", err);
      return res.status(500).json({ error: 'Failed to save booking' });
    }
    res.status(201).json({ message: '✅ Booking saved successfully', id: result.insertId });
  });
};

exports.getAllBookings = (req, res) => {
  db.query('SELECT * FROM bookings ORDER BY id DESC', (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch bookings' });
    }
    res.status(200).json(results);
  });
};
