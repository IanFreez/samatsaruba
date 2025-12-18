import pool from "../config/db.js";

export const getJadwalByKelas = async (req, res) => {
  const { kode_kelas } = req.params;

  try {
    const query = `
      SELECT j.id_jadwal,
             j.hari,
             j.mulai,
             j.selesai,
             j.kode_kelas,
             j.id_guru,
             g.nama,
             j.kode_mapel,
             m.nama_mapel
      FROM jadwal j
      LEFT JOIN guru  g ON g.id_guru    = j.id_guru
      LEFT JOIN mapel m ON m.kode_mapel = j.kode_mapel
      WHERE j.kode_kelas = $1
      ORDER BY
        CASE j.hari
          WHEN 'Senin'  THEN 1
          WHEN 'Selasa' THEN 2
          WHEN 'Rabu'   THEN 3
          WHEN 'Kamis'  THEN 4
          WHEN 'Jumat'  THEN 5
          WHEN 'Sabtu'  THEN 6
          ELSE 7
        END,
        j.mulai;
    `;
    const { rows } = await pool.query(query, [kode_kelas]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error get jadwal by kelas' });
  }
};

export const getJadwalByGuru = async (req, res) => {
  const { id_guru } = req.params;

  try {
    const query = `
      SELECT j.id_jadwal,
             j.hari,
             j.mulai,
             j.selesai,
             j.kode_kelas,
             j.id_guru,
             g.nama,
             j.kode_mapel,
             m.nama_mapel
      FROM jadwal j
      JOIN guru  g ON g.id_guru    = j.id_guru
      LEFT JOIN mapel m ON m.kode_mapel = j.kode_mapel
      WHERE j.id_guru = $1
      ORDER BY
        CASE j.hari
          WHEN 'Senin'  THEN 1
          WHEN 'Selasa' THEN 2
          WHEN 'Rabu'   THEN 3
          WHEN 'Kamis'  THEN 4
          WHEN 'Jumat'  THEN 5
          WHEN 'Sabtu'  THEN 6
          ELSE 7
        END,
        j.mulai;
    `;
    const { rows } = await pool.query(query, [id_guru]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error get jadwal by guru' });
  }
};