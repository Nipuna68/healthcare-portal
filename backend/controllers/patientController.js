const pool = require('../config/db');

// Get patient profile
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const result = await pool.query(
      'SELECT user_id, username, display_name, age, blood_type, address, created_at FROM users WHERE user_id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    res.json({ profile: result.rows[0] });
  } catch (err) {
    console.error('Get profile error:', err);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

// Get patient medical records
exports.getMedicalRecords = async (req, res) => {
  try {
    const userId = req.user.userId;

    const result = await pool.query(
      `SELECT record_id, date, diagnosis, doctor_name, specialist, details 
       FROM patient_records 
       WHERE user_id = $1 
       ORDER BY date DESC`,
      [userId]
    );

    res.json({ records: result.rows });
  } catch (err) {
    console.error('Get medical records error:', err);
    res.status(500).json({ error: 'Failed to fetch medical records' });
  }
};

// Get single medical record details
exports.getRecordDetails = async (req, res) => {
  try {
    const userId = req.user.userId;
    const recordId = req.params.recordId;

    const result = await pool.query(
      `SELECT record_id, date, diagnosis, doctor_name, specialist, details 
       FROM patient_records 
       WHERE user_id = $1 AND record_id = $2`,
      [userId, recordId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Record not found' });
    }

    res.json({ record: result.rows[0] });
  } catch (err) {
    console.error('Get record details error:', err);
    res.status(500).json({ error: 'Failed to fetch record details' });
  }
};