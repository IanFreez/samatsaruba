import pool from "../config/db.js";

export const getAbsenSiswa = async (req, res) => {
  try {
    const { sdate, kode_kelas, kode_mapel } = req.query;

    if (!sdate || !kode_kelas || !kode_mapel) {
      return res.status(400).json({
        success: false,
        message: 'sdate, kode_kelas, kode_mapel wajib diisi',
      });
    }

    // 1) ambil semua siswa di kelas tsb
    const siswaRes = await pool.query(
      `SELECT nis, nama
       FROM siswa
       WHERE kode_kelas = $1
       ORDER BY nama`,
      [kode_kelas]
    );

    // 2) ambil absen yang sudah tersimpan
    const absenRes = await pool.query(
      `SELECT nis, status, keterangan
       FROM absen_siswa
       WHERE tanggal = $1
         AND kode_mapel = $2`,
      [sdate, kode_mapel]
    );

    const absenMap = new Map();
    for (const row of absenRes.rows) {
      absenMap.set(row.nis, {
        status: row.status,
        keterangan: row.keterangan,
      });
    }

    // 3) gabungkan siswa + absen (kalau belum ada, status = null)
    const data = siswaRes.rows.map((s, index) => {
      const a = absenMap.get(s.nis) || {};
      return {
        no: index + 1,
        nis: s.nis,
        nama: s.nama,
        kode_kelas,
        status: a.status || null,
        keterangan: a.keterangan || null,
      };
    });

    res.json({ success: true, data });
  } catch (err) {
    console.error('getAbsenSiswa error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const saveAbsenSiswa = async (req, res) => {
  const { tanggal, kode_kelas, kode_mapel, items } = req.body;

  if (!tanggal || !kode_kelas || !kode_mapel || !Array.isArray(items)) {
    return res.status(400).json({
      success: false,
      message: 'tanggal, kode_kelas, kode_mapel, items required',
    });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    for (const item of items) {
      const { nis, status, keterangan } = item;
      if (!nis || !status) continue;

      await client.query(
        `INSERT INTO absen_siswa
           (tanggal, nis, kode_kelas, kode_mapel, status, keterangan)
         VALUES
           ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (tanggal, nis, kode_mapel)
         DO UPDATE SET
           status = EXCLUDED.status,
           keterangan = EXCLUDED.keterangan`,
        [tanggal, nis, kode_kelas, kode_mapel, status, keterangan || null]
      );
    }

    await client.query('COMMIT');
    res.status(200).json({ success: true, message: 'Absen tersimpan' });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('saveAbsenSiswa error:', err);
    res.status(500).json({ success: false, error: err.message });
  } finally {
    client.release();
  }
};

export const saveAbsenGuru = async (req, res) => {
  try {
    const {
      id_guru,
      tanggal,   // '2025-12-18'
      status,    // 'Hadir' | 'Izin' | 'Sakit'
      waktu,     // '06:45'
      lampiran,  // nama file / url
      keterangan
    } = req.body;

    if (!id_guru || !tanggal || !status || !waktu) {
      return res.status(400).json({
        success: false,
        message: 'id_guru, tanggal, status, waktu wajib diisi',
      });
    }

    const query = `
      INSERT INTO absen_guru
        (id_guru, tanggal, status, waktu, lampiran, keterangan)
      VALUES
        ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;

    const values = [id_guru, tanggal, status, waktu, lampiran || null, keterangan || null];

    const result = await pool.query(query, values);
    res.status(200).json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error('saveAbsenGuru error:', err);

    if (err.code === '23505') {
      return res
        .status(400)
        .json({ success: false, message: 'Absen hari ini sudah terisi, tidak bisa diubah' });
    }

    res.status(500).json({ success: false, error: err.message });
  }
};

export const getAbsenGuruHistory = async (req, res) => {
  try {
    const { id_guru, start, end } = req.query;

    if (!id_guru || !start || !end) {
      return res.status(400).json({
        success: false,
        message: 'id_guru, start, end wajib diisi',
      });
    }

    const query = `
      SELECT tanggal, status, waktu, keterangan
      FROM absen_guru
      WHERE id_guru = $1
        AND tanggal BETWEEN $2 AND $3
      ORDER BY tanggal;
    `;

    const { rows } = await pool.query(query, [id_guru, start, end]);
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('getAbsenGuruHistory error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};