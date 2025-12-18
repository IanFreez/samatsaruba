import pool from "../config/db.js";

export const createTu = async (req, res) => {
  const { nama, nip, id_akun } = req.body;

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const tuRes = await client.query(
      `INSERT INTO tu (
         id_tu, id_akun, nama, nip
       ) VALUES (
         gen_random_uuid(), $1, $2, $3
       )
       RETURNING id_tu`,
      [id_akun, nama, nip]
    );

    const id_tu = tuRes.rows[0].id_tu;

    await client.query("COMMIT");
    return res.status(201).json({ success: true, id_tu });
  } catch (err) {
    await client.query("ROLLBACK");

    if (err.code === '23505') {
      // cek constraint mana yang kena kalau mau lebih spesifik
      if (err.constraint === 'tu_id_akun_unique') {
        return res
          .status(400)
          .json({ success: false, message: 'id_akun sudah terdaftar sebagai TU' });
      }
      if (err.constraint === 'tu_nip_unique') {
        return res
          .status(400)
          .json({ success: false, message: 'NIP sudah terdaftar' });
      }
      return res
        .status(400)
        .json({ success: false, message: 'Data TU sudah terdaftar' });
    }

    console.error("DB Error createTu:", err);
    return res.status(500).json({ success: false, error: err.message });
  } finally {
    client.release();
  }
};
