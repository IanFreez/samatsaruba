import pool from '../config/db.js';

export const getAllSiswa = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;       // default page 1
    const pageSize = Number(req.query.pageSize) || 20; // default 20 per halaman
    const offset = (page - 1) * pageSize;

    const dataSql = `
      SELECT *
      FROM siswa
      ORDER BY nis ASC
      LIMIT $1 OFFSET $2
    `;

    const countSql = `
      SELECT COUNT(*)::int AS total
      FROM siswa
    `;

    const [dataRes, countRes] = await Promise.all([
      pool.query(dataSql, [pageSize, offset]),
      pool.query(countSql),
    ]);

    const total = countRes.rows[0].total;
    const totalPages = Math.ceil(total / pageSize);

    res.json({
      success: true,
      data: dataRes.rows,
      pagination: {
        page,
        pageSize,
        total,
        totalPages,
      },
    });
  } catch (err) {
    console.error('DB Error getAllSiswa:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const countSiswaByGender = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT gender, COUNT(*)::int AS total
       FROM siswa
       GROUP BY gender`
    ); 

    const summary = { L: 0, P: 0 };
    for (const row of result.rows) {
      if (row.gender === 'L') summary.L = row.total;
      if (row.gender === 'P') summary.P = row.total;
    }

    res.json({
      success: true,
      summary: summary
    });
  } catch (err) {
    console.error('countSiswaByGender error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const countSiswaAktif = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT COUNT(*)::int AS total_siswa_aktif FROM siswa WHERE status = 'Aktif'"
    );

    res.json({
      success: true,
      total_siswa_aktif: result.rows[0].total_siswa_aktif,
    });
  } catch (err) {
    console.error('countSiswaAktif error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};