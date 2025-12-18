import pool from '../config/db.js';

export const getSppByBulanTahun = async (req, res) => {
  try {
    const { month, year, nis } = req.query;

    if (!month || !year) {
      return res.status(400).json({ message: 'month dan year wajib diisi' });
    }

    const page = Number(req.query.page) || 1;
    const pageSize = Number(req.query.pageSize) || 20;
    const offset = (page - 1) * pageSize;

    const params = [Number(month), Number(year)];
    let paramIndex = 3;

    let baseWhere = `
      WHERE s.spp_month = $1
        AND s.spp_year  = $2
    `;

    if (nis) {
      baseWhere += ` AND s.nis = $${paramIndex++}`;
      params.push(nis);
    }

    const dataSql = `
      SELECT 
        s.*,
        sw.nama AS nama_siswa,
        t.nama AS nama_tu
      FROM spp s
      JOIN siswa sw ON s.nis = sw.nis
      JOIN tu t ON s.id_tu = t.id_tu
      ${baseWhere}
      ORDER BY sw.nama ASC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;

    const dataParams = [...params, pageSize, offset];

    const countSql = `
      SELECT COUNT(*)::int AS total
      FROM spp s
      JOIN siswa sw ON s.nis = sw.nis
      JOIN tu t ON s.id_tu = t.id_tu
      ${baseWhere}
    `;

    const [dataRes, countRes] = await Promise.all([
      pool.query(dataSql, dataParams),
      pool.query(countSql, params),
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
    console.error('getSppByBulanTahun error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const getSppByUnpaid = async (req, res) => {
  try {
    const { nis, month, year } = req.query;

    const params = [];
    let sql = `
      SELECT *
      FROM spp
      WHERE status_spp <> 'Paid'
    `;

    if (nis) {
      params.push(nis);
      sql += ` AND nis = $${params.length}`;
    }
    if (month) {
      params.push(Number(month));
      sql += ` AND spp_month = $${params.length}`;
    }
    if (year) {
      params.push(Number(year));
      sql += ` AND spp_year = $${params.length}`;
    }

    const { rows } = await pool.query(sql, params);
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('getSppByUnpaid error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const countSppByUnpaid = async (req, res) => {
  try {
    const { nis, month, year } = req.query;

    const params = [];
    let sql = `
      SELECT COUNT(*)::int AS total_unpaid
      FROM spp
      WHERE status_spp <> 'Paid'
    `;

    if (nis) {
      params.push(nis);
      sql += ` AND nis = $${params.length}`;
    }
    if (month) {
      params.push(Number(month));
      sql += ` AND spp_month = $${params.length}`;
    }
    if (year) {
      params.push(Number(year));
      sql += ` AND spp_year = $${params.length}`;
    }

    const { rows } = await pool.query(sql, params);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    console.error('countSppByUnpaid error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};