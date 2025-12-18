import pool from '../config/db.js';

export const getAllJabatan = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM jabatan ORDER BY id_jabatan ASC'
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (err) {
    console.error('DB Error getAllJabatan:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};