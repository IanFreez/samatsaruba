import { AsyncParser } from '@json2csv/node';
import pool from "../config/db.js";

export const createAdmin = async (req, res) => {
  const { nama, id_akun } = req.body;

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const adminRes = await client.query(
      `INSERT INTO admins (
         id_admin, id_akun, nama
       ) VALUES (
         gen_random_uuid(), $1, $2
       )
       RETURNING id_admin`,
      [id_akun, nama]
    );

    const id_admin = adminRes.rows[0].id_admin;

    await client.query('COMMIT');
    return res.status(201).json({ success: true, id_admin });
  } catch (err) {
    await client.query('ROLLBACK');

    // unique violation
    if (err.code === '23505') {
      return res
        .status(400)
        .json({ success: false, message: 'id_akun sudah terdaftar sebagai admin' });
    }

    console.error('DB Error createAdmin:', err);
    return res
      .status(500)
      .json({ success: false, error: err.message });
  } finally {
    client.release();
  }
};

export const exportTableCsv = async (req, res) => {
  try {
    const { table } = req.params;

    //const allowed = ['akun', 'admins', 'siswa', 'guru', 'spp', 'tu'];
    //if (!allowed.includes(table)) {
      //return res
        //.status(400)
        //.json({ success: false, message: 'Tabel tidak diizinkan' });
    //}

    const result = await pool.query(`SELECT * FROM ${table} ORDER BY 1 ASC`);
    const rows = result.rows;

    if (rows.length === 0) {
      res.header('Content-Type', 'text/csv');
      res.header(
        'Content-Disposition',
        `attachment; filename="${table}.csv"`
      );
      return res.status(200).send('');
    }

    const parser = new AsyncParser(); // bisa kirim options kalau perlu
    const csv = await parser.parse(rows).promise();

    res.header('Content-Type', 'text/csv');
    res.header(
      'Content-Disposition',
      `attachment; filename="${table}.csv"`
    );

    return res.status(200).send(csv);
  } catch (err) {
    console.error('exportTableCsv error:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
};

const TABLE_CONFIG = {
  absen_guru: {
    columns: ['id_absen_guru', 'id_guru', 'tanggal', 'status', 'waktu', 'lampiran', 'keterangan'],
    insertSql: `
      INSERT INTO absen_guru (
        id_absen_guru, id_guru, tanggal, status, waktu, lampiran, keterangan
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7
      )
      ON CONFLICT (id_absen_guru) DO UPDATE
        SET id_guru   = EXCLUDED.id_guru,
            tanggal   = EXCLUDED.tanggal,
            status    = EXCLUDED.status,
            waktu     = EXCLUDED.waktu,
            lampiran  = EXCLUDED.lampiran,
            keterangan= EXCLUDED.keterangan
    `
  },

  absen_siswa: {
    columns: [
      'id_absen',
      'tanggal',
      'nis',
      'kode_kelas',
      'kode_mapel',
      'status',
      'keterangan',
    ],
    insertSql: `
      INSERT INTO absen_siswa (
        id_absen,
        tanggal,
        nis,
        kode_kelas,
        kode_mapel,
        status,
        keterangan
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7
      )
      ON CONFLICT (id_absen) DO UPDATE
        SET tanggal     = EXCLUDED.tanggal,
            nis         = EXCLUDED.nis,
            kode_kelas  = EXCLUDED.kode_kelas,
            kode_mapel  = EXCLUDED.kode_mapel,
            status      = EXCLUDED.status,
            keterangan  = EXCLUDED.keterangan
    `,
  },

  admins: {
    columns: ['id_admin', 'nama', 'id_akun'],
    insertSql: `
      INSERT INTO admins (
        id_admin,
        nama,
        id_akun
      ) VALUES (
        $1, $2, $3
      )
      ON CONFLICT (id_admin) DO UPDATE
        SET nama   = EXCLUDED.nama,
            id_akun = EXCLUDED.id_akun
    `,
  },

  akun: {
    columns: ['id_akun', 'email', 'pass', 'roles'],
    insertSql: `
      INSERT INTO akun (
        id_akun,
        email,
        pass,
        roles
      ) VALUES (
        $1, $2, $3, $4
      )
      ON CONFLICT (id_akun) DO UPDATE
        SET email = EXCLUDED.email,
            pass  = EXCLUDED.pass,
            roles = EXCLUDED.roles
    `,
  },

  guru: {
    columns: [
      'id_guru',
      'nama',
      'nip',
      'id_akun',
      'kode_kelas',
      'tempat_lahir',
      'tanggal_lahir',
      'jenis_kelamin',
      'alamat',
      'no_telp',
      'foto',
    ],
    insertSql: `
      INSERT INTO guru (
        id_guru,
        nama,
        nip,
        id_akun,
        kode_kelas,
        tempat_lahir,
        tanggal_lahir,
        jenis_kelamin,
        alamat,
        no_telp,
        foto
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11
      )
      ON CONFLICT (id_guru) DO UPDATE
        SET nama          = EXCLUDED.nama,
            nip           = EXCLUDED.nip,
            id_akun       = EXCLUDED.id_akun,
            kode_kelas    = EXCLUDED.kode_kelas,
            tempat_lahir  = EXCLUDED.tempat_lahir,
            tanggal_lahir = EXCLUDED.tanggal_lahir,
            jenis_kelamin = EXCLUDED.jenis_kelamin,
            alamat        = EXCLUDED.alamat,
            no_telp       = EXCLUDED.no_telp,
            foto          = EXCLUDED.foto
    `,
  },

  guru_jabatan: {
    columns: ['id_guru_jabatan', 'id_guru', 'id_jabatan'],
    insertSql: `
      INSERT INTO guru_jabatan (
        id_guru_jabatan,
        id_guru,
        id_jabatan
      ) VALUES (
        $1, $2, $3
      )
      ON CONFLICT (id_guru_jabatan) DO UPDATE
        SET id_guru   = EXCLUDED.id_guru,
            id_jabatan = EXCLUDED.id_jabatan
    `,
  },

  guru_mapel: {
    columns: ['id_guru_mapel', 'id_guru', 'kode_mapel'],
    insertSql: `
      INSERT INTO guru_mapel (
        id_guru_mapel,
        id_guru,
        kode_mapel
      ) VALUES (
        $1, $2, $3
      )
      ON CONFLICT (id_guru_mapel) DO UPDATE
        SET id_guru   = EXCLUDED.id_guru,
            kode_mapel = EXCLUDED.kode_mapel
    `,
  },

  jabatan: {
    columns: ['id_jabatan', 'nama_jabatan'],
    insertSql: `
      INSERT INTO jabatan (
        id_jabatan,
        nama_jabatan
      ) VALUES (
        $1, $2
      )
      ON CONFLICT (id_jabatan) DO UPDATE
        SET nama_jabatan = EXCLUDED.nama_jabatan
    `,
  },

  jadwal: {
    columns: [
      'id_jadwal',
      'id_guru',
      'kode_mapel',
      'hari',
      'mulai',
      'selesai',
      'kode_kelas',
    ],
    insertSql: `
      INSERT INTO jadwal (
        id_jadwal,
        id_guru,
        kode_mapel,
        hari,
        mulai,
        selesai,
        kode_kelas
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7
      )
      ON CONFLICT (id_jadwal) DO UPDATE
        SET id_guru    = EXCLUDED.id_guru,
            kode_mapel = EXCLUDED.kode_mapel,
            hari       = EXCLUDED.hari,
            mulai      = EXCLUDED.mulai,
            selesai    = EXCLUDED.selesai,
            kode_kelas = EXCLUDED.kode_kelas
    `,
  },

  kelas: {
    columns: ['kode_kelas', 'nama_kelas'],
    insertSql: `
      INSERT INTO kelas (
        kode_kelas,
        nama_kelas
      ) VALUES (
        $1, $2
      )
      ON CONFLICT (kode_kelas) DO UPDATE
        SET nama_kelas = EXCLUDED.nama_kelas
    `,
  },

  mapel: {
    columns: ['kode_mapel', 'nama_mapel'],
    insertSql: `
      INSERT INTO mapel (
        kode_mapel,
        nama_mapel
      ) VALUES (
        $1, $2
      )
      ON CONFLICT (kode_mapel) DO UPDATE
        SET nama_mapel = EXCLUDED.nama_mapel
    `,
  },

  nilai_siswa: {
    columns: [
      'id_nilai',
      'nis',
      'kode_mapel',
      'id_guru',
      'tahun_ajar',
      'semester',
      'nilai_sikap',
      'nilai_uts',
      'nilai_uas',
      'kkm',
    ],
    insertSql: `
      INSERT INTO nilai_siswa (
        id_nilai,
        nis,
        kode_mapel,
        id_guru,
        tahun_ajar,
        semester,
        nilai_sikap,
        nilai_uts,
        nilai_uas,
        kkm
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10
      )
      ON CONFLICT (id_nilai) DO UPDATE
        SET nis         = EXCLUDED.nis,
            kode_mapel  = EXCLUDED.kode_mapel,
            id_guru     = EXCLUDED.id_guru,
            tahun_ajar  = EXCLUDED.tahun_ajar,
            semester    = EXCLUDED.semester,
            nilai_sikap = EXCLUDED.nilai_sikap,
            nilai_uts   = EXCLUDED.nilai_uts,
            nilai_uas   = EXCLUDED.nilai_uas,
            kkm         = EXCLUDED.kkm
    `,
  },

  siswa: {
    columns: [
      'nis',
      'kode_kelas',
      'nisn',
      'nama',
      'alamat',
      'nama_wali',
      'notelp_wali',
      'tahun_masuk',
      'tempat_lahir',
      'tanggal_lahir',
      'foto',
      'status',
      'alamat_wali',
      'pekerjaan_wali',
      'gender',
    ],
    insertSql: `
      INSERT INTO siswa (
        nis,
        kode_kelas,
        nisn,
        nama,
        alamat,
        nama_wali,
        notelp_wali,
        tahun_masuk,
        tempat_lahir,
        tanggal_lahir,
        foto,
        status,
        alamat_wali,
        pekerjaan_wali,
        gender
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
        $11, $12, $13, $14, $15
      )
      ON CONFLICT (nis) DO UPDATE
        SET kode_kelas     = EXCLUDED.kode_kelas,
            nisn           = EXCLUDED.nisn,
            nama           = EXCLUDED.nama,
            alamat         = EXCLUDED.alamat,
            nama_wali      = EXCLUDED.nama_wali,
            notelp_wali    = EXCLUDED.notelp_wali,
            tahun_masuk    = EXCLUDED.tahun_masuk,
            tempat_lahir   = EXCLUDED.tempat_lahir,
            tanggal_lahir  = EXCLUDED.tanggal_lahir,
            foto           = EXCLUDED.foto,
            status         = EXCLUDED.status,
            alamat_wali    = EXCLUDED.alamat_wali,
            pekerjaan_wali = EXCLUDED.pekerjaan_wali,
            gender         = EXCLUDED.gender
    `,
  },

  spp: {
    columns: ['id_spp', 'nis', 'id_tu', 'spp_month', 'status_spp', 'spp_year'],
    insertSql: `
      INSERT INTO spp (
        id_spp,
        nis,
        id_tu,
        spp_month,
        status_spp,
        spp_year
      ) VALUES (
        $1, $2, $3, $4, $5, $6
      )
      ON CONFLICT (id_spp) DO UPDATE
        SET nis        = EXCLUDED.nis,
            id_tu      = EXCLUDED.id_tu,
            spp_month  = EXCLUDED.spp_month,
            status_spp = EXCLUDED.status_spp,
            spp_year   = EXCLUDED.spp_year
    `,
  },

  tu: {
    columns: ['id_tu', 'nama', 'nip', 'id_akun'],
    insertSql: `
      INSERT INTO tu (
        id_tu,
        nama,
        nip,
        id_akun
      ) VALUES (
        $1, $2, $3, $4
      )
      ON CONFLICT (id_tu) DO UPDATE
        SET nama   = EXCLUDED.nama,
            nip    = EXCLUDED.nip,
            id_akun = EXCLUDED.id_akun
    `,
  },

};

export const importCsvGeneric = async (req, res) => {
  const { table } = req.params;

  const cfg = TABLE_CONFIG[table];
  if (!cfg) {
    return res.status(400).json({ success: false, message: 'Tabel tidak diizinkan' });
  }

  if (!req.file) {
    return res.status(400).json({ success: false, message: 'File CSV wajib diupload' });
  }

  const filePath = req.file.path;
  const client = await pool.connect();

  try {
    const rows = [];

    await new Promise((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(parse({ headers: true, ignoreEmpty: true }))
        .on('error', reject)
        .on('data', (row) => rows.push(row))
        .on('end', resolve);
    });

    await client.query('BEGIN');

    for (const row of rows) {
      // ambil value sesuai urutan columns
      const values = cfg.columns.map((col) => row[col]);
      await client.query(cfg.insertSql, values);
    }

    await client.query('COMMIT');
    fs.unlink(filePath, () => {});

    return res.json({
      success: true,
      table,
      imported: rows.length,
    });
  } catch (err) {
    await client.query('ROLLBACK');
    fs.unlink(filePath, () => {});
    console.error('importCsvGeneric error:', err);
    return res.status(500).json({ success: false, error: err.message });
  } finally {
    client.release();
  }
};