import pool from "../config/db.js";

export const getNilaiBySiswaSemester = async (req, res) => {
  try {
    const { nis } = req.params;
    const { tahun_ajar, semester } = req.query;

    if (!tahun_ajar || !semester) {
      return res
        .status(400)
        .json({ success: false, message: 'tahun_ajar dan semester wajib diisi' });
    }

    const sqlDetail = `
      SELECT
        ns.id_nilai,
        ns.kode_mapel,
        m.nama_mapel,
        ns.id_guru,
        g.nama,
        ns.nilai_sikap,
        ns.nilai_uts,
        ns.nilai_uas,
        ns.kkm,
        (ns.nilai_uts + ns.nilai_uas)/2 AS nilai_akhir,
        CASE
          WHEN (ns.nilai_uts + ns.nilai_uas)/2 >= 90 THEN 'A'
          WHEN (ns.nilai_uts + ns.nilai_uas)/2 >= 80 THEN 'B'
          WHEN (ns.nilai_uts + ns.nilai_uas)/2 >= 70 THEN 'C'
          ELSE 'D'
        END AS predikat
      FROM nilai_siswa ns
      JOIN mapel m ON m.kode_mapel = ns.kode_mapel
      JOIN guru  g ON g.id_guru    = ns.id_guru
      WHERE ns.nis = $1
        AND ns.tahun_ajar = $2
        AND ns.semester   = $3
      ORDER BY m.nama_mapel;
    `;

    const sqlSummary = `
      SELECT
        COUNT(*)::int AS jumlah_mapel,
        AVG((nilai_uts + nilai_uas)/2)::numeric(5,2) AS rata_rata
      FROM nilai_siswa
      WHERE nis = $1
        AND tahun_ajar = $2
        AND semester   = $3;
    `;

    const [detailRes, summaryRes] = await Promise.all([
      pool.query(sqlDetail, [nis, tahun_ajar, semester]),
      pool.query(sqlSummary, [nis, tahun_ajar, semester]),
    ]);

    res.json({
      success: true,
      data: detailRes.rows,
      summary: summaryRes.rows[0],
    });
  } catch (err) {
    console.error('getNilaiBySiswaSemester error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const updateNilai = async (req, res) => {
  try {
    const { id_nilai } = req.params;
    const { nilai_sikap, nilai_uts, nilai_uas, kkm, id_guru } = req.body;

    const sql = `
      UPDATE nilai_siswa
      SET
        nilai_sikap = $1,
        nilai_uts   = $2,
        nilai_uas   = $3,
        kkm         = $4,
        id_guru     = COALESCE($5, id_guru)
      WHERE id_nilai = $6
      RETURNING *;
    `;

    const { rows } = await pool.query(sql, [
      nilai_sikap,
      nilai_uts,
      nilai_uas,
      kkm,
      id_guru || null,
      id_nilai,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Data nilai tidak ditemukan' });
    }

    res.json({ success: true, data: rows[0] });
  } catch (err) {
    console.error('updateNilai error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const getRekapNilaiByKelas = async (req, res) => {
  try {
    const { tahun_ajar, semester, kode_kelas } = req.query;

    const sql = `
      SELECT
        s.nis,
        s.nama,
        s.kode_kelas,
        COALESCE(
          AVG((n.nilai_uts + n.nilai_uas)/2),
          0
        )::numeric(5,2) AS nilai_akhir_rata2,
        CASE
          WHEN AVG((n.nilai_uts + n.nilai_uas)/2) >= 90 THEN 'A'
          WHEN AVG((n.nilai_uts + n.nilai_uas)/2) >= 80 THEN 'B'
          WHEN AVG((n.nilai_uts + n.nilai_uas)/2) >= 70 THEN 'C'
          ELSE 'D'
        END AS predikat_umum
      FROM siswa s
      LEFT JOIN nilai_siswa n
        ON n.nis = s.nis
       AND n.tahun_ajar = $1
       AND n.semester   = $2
      WHERE s.kode_kelas = $3
      GROUP BY s.nis, s.nama, s.kode_kelas
      ORDER BY s.nama;
    `;

    const { rows } = await pool.query(sql, [tahun_ajar, semester, kode_kelas]);
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('getRekapNilaiByKelas error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const createNilai = async (req, res) => {
  try {
    const {
      nis,
      kode_mapel,
      id_guru,
      tahun_ajar,
      semester,
      nilai_sikap,
      nilai_uts,
      nilai_uas,
      kkm,
    } = req.body;

    if (
      !nis ||
      !kode_mapel ||
      !id_guru ||
      !tahun_ajar ||
      !semester ||
      nilai_sikap == null ||
      nilai_uts == null ||
      nilai_uas == null ||
      kkm == null
    ) {
      return res.status(400).json({
        success: false,
        message: 'field wajib ada: nis, kode_mapel, id_guru, tahun_ajar, semester, nilai_sikap, nilai_uts, nilai_uas, kkm',
      });
    }

    const sql = `
      INSERT INTO nilai_siswa (
        nis, kode_mapel, id_guru,
        tahun_ajar, semester,
        nilai_sikap, nilai_uts, nilai_uas, kkm
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING *;
    `;

    const values = [
      nis,
      kode_mapel,
      id_guru,
      tahun_ajar,
      semester,
      nilai_sikap,
      nilai_uts,
      nilai_uas,
      kkm,
    ];

    const { rows } = await pool.query(sql, values);
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    console.error('createNilai error:', err);

    if (err.code === '23505') {
      // dup (nis, mapel, tahun, semester)
      return res.status(400).json({
        success: false,
        message: 'Nilai untuk siswa & mapel & semester ini sudah ada. Gunakan edit/PUT.',
      });
    }

    res.status(500).json({ success: false, error: err.message });
  }
};