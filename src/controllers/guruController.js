import pool from "../config/db.js";

async function getGuruIdByAkun(id_akun) {
  const result = await pool.query(
    "SELECT id_guru FROM guru WHERE id_akun = $1",
    [id_akun]
  );
  if (result.rows.length === 0) return null;
  return result.rows[0].id_guru;
}

export const getAllGuru = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM guru ORDER BY id_guru ASC'
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (err) {
    console.error('DB Error getAllGuru:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const createGuru = async (req, res) => {
  const {
    nama,
    nip,
    id_akun,
    kode_kelas,
    tempat_lahir,
    tanggal_lahir,
    jenis_kelamin,
    alamat,
    no_telp,
    foto,
    jabatan,
    mapel
  } = req.body;

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const guruRes = await client.query(
      `INSERT INTO guru (
         id_guru, id_akun, nama, nip, kode_kelas,
         tempat_lahir, tanggal_lahir, jenis_kelamin,
         alamat, no_telp, foto
       ) VALUES (
         gen_random_uuid(), $1, $2, $3, $4,
         $5, $6, $7,
         $8, $9, $10
       )
       RETURNING id_guru`,
      [
        id_akun,
        nama,
        nip,
        kode_kelas,
        tempat_lahir,
        tanggal_lahir,
        jenis_kelamin,
        alamat,
        no_telp,
        foto
      ]
    );

    const id_guru = guruRes.rows[0].id_guru;

    if (Array.isArray(jabatan)) {
      for (const id_jabatan of jabatan) {
        await client.query(
          `INSERT INTO guru_jabatan (id_guru, id_jabatan)
           VALUES ($1, $2)`,
          [id_guru, id_jabatan]
        );
      }
    }

    const isGuru = Array.isArray(jabatan) && jabatan.includes("J001");
    if (isGuru && Array.isArray(mapel)) {
      for (const kode_mapel of mapel) {
        await client.query(
          `INSERT INTO guru_mapel (id_guru, kode_mapel)
           VALUES ($1, $2)`,
          [id_guru, kode_mapel]
        );
      }
    }

    await client.query("COMMIT");
    res.status(201).json({ success: true, id_guru });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("DB Error createGuru:", err);

    if (err.code === '23505') {
      return res
        .status(400)
        .json({ success: false, message: 'Guru dengan NIP tersebut sudah ada' });
    }

    res.status(500).json({ success: false, error: err.message });
  } finally {
    client.release();
  }
};

export const getGuruMapel = async (req, res) => {
  try {
    const id_akun = req.user.uid;

    const id_guru = await getGuruIdByAkun(id_akun);
    if (!id_guru) {
      return res.status(404).json({ success: false, message: "Guru tidak ditemukan" });
    }

    const result = await pool.query(
      `SELECT gm.id_guru_mapel, m.kode_mapel, m.nama_mapel AS nama_mapel
       FROM guru_mapel gm
       JOIN mapel m ON gm.kode_mapel = m.kode_mapel
       WHERE gm.id_guru = $1`,
      [id_guru]
    );

    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error("DB Error getGuruMapel:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const setGuruJabatan = async (req, res) => {
  const { id_guru, jabatan } = req.body;

  if (!Array.isArray(jabatan) || jabatan.length === 0) {
    return res.status(400).json({ success: false, message: "Jabatan wajib diisi" });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    await client.query("DELETE FROM guru_jabatan WHERE id_guru = $1", [id_guru]);

    for (const id_jabatan of jabatan) {
      await client.query(
        `INSERT INTO guru_jabatan (id_guru, id_jabatan)
         VALUES ($1, $2)`,
        [id_guru, id_jabatan]
      );
    }

    await client.query("COMMIT");
    res.json({ success: true });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("DB Error setGuruJabatan:", err);
    res.status(500).json({ success: false, error: err.message });
  } finally {
    client.release();
  }
};

export const countGuru = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT COUNT(*)::int AS total_guru FROM guru'
    );

    res.json({
      success: true,
      total_guru: result.rows[0].total_guru,
    });
  } catch (err) {
    console.error('countGuru error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};