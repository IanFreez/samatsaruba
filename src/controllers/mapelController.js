import pool from '../config/db.js';

export const getAllMapel = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM mapel ORDER BY kode_mapel ASC'
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (err) {
    console.error('DB Error getAllMapel:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};