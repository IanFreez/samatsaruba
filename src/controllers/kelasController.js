import pool from '../config/db.js';

export const getAllKelas = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM kelas ORDER BY kode_kelas ASC'
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (err) {
    console.error('DB Error getAllKelas:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};