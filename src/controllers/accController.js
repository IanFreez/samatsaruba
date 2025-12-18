import admin from 'firebase-admin'
import pool from "../config/db.js";

export const getRole = async (req, res) => {
  try {
    const uid = req.user.uid;
    
    const result = await pool.query(
      "SELECT roles FROM akun WHERE id_akun = $1", 
      [uid]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: "Akun tidak ditemukan" 
      });
    }
    
    res.json({ 
      success: true, 
      data: result.rows[0].roles
    });
    
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const getAcc = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const pageSize = Number(req.query.pageSize) || 20;
    const offset = (page - 1) * pageSize;

    const dataQuery = `
      SELECT *
      FROM akun
      ORDER BY email ASC
      LIMIT $1 OFFSET $2
    `;

    const countQuery = `
      SELECT COUNT(*)::int AS total
      FROM akun
    `;

    const [dataRes, countRes] = await Promise.all([
      pool.query(dataQuery, [pageSize, offset]),
      pool.query(countQuery),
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
    console.error('getAcc error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const createAccount = async (req, res) => {
  const { email, password, roles } = req.body;

  if (!email || !password || !roles) {
    return res.status(400).json({ message: 'email, password, roles required' });
  }

  try {
    const userRecord = await admin.auth().createUser({ email, password });

    const uid = userRecord.uid;

    await pool.query(
      'INSERT INTO akun (id_akun, email, pass, roles) VALUES ($1, $2, $3, $4)',
      [uid, email, password, roles]
    );

    return res.status(201).json({ uid, email, roles });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error creating account', error: err.message });
  }
};

export const updatePassword = async (req, res) => {
  const { uid, newPassword } = req.body;

  if (!uid || !newPassword) {
    return res.status(400).json({ message: 'uid dan newPassword required' });
  }

  try {
    await admin.auth().updateUser(uid, { password: newPassword });

    await pool.query(
      'UPDATE akun SET pass = $1 WHERE id_akun = $2',
      [newPassword, uid]
    );

    return res.status(200).json({ message: 'Password updated' });
  } catch (err) {
    console.error('updatePassword error:', err);
    return res
      .status(500)
      .json({ message: 'Error updating password', error: err.message });
  }
};

export const updateRoles = async (req, res) => {
  const { uid, roles } = req.body;

  if (!uid || !roles) {
    return res.status(400).json({ message: 'uid dan roles required' });
  }

  try {
    const result = await pool.query(
      'UPDATE akun SET roles = $1 WHERE id_akun = $2 RETURNING id_akun, email, roles',
      [roles, uid]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Account not found' });
    }

    return res.status(200).json({ message: 'Roles updated', user: result.rows[0] });
  } catch (err) {
    console.error('updateRoles error:', err);
    return res
      .status(500)
      .json({ message: 'Error updating roles', error: err.message });
  }
};

export const deleteAccount = async (req, res) => {
  const { uid } = req.body;

  if (!uid) {
    return res.status(400).json({ message: 'uid required' });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    await admin.auth().deleteUser(uid); 
    // tabel lain yang FK ke akun, hapus dulu atau pakai ON DELETE CASCADE
    await client.query('DELETE FROM akun WHERE id_akun = $1', [uid]);

    await client.query('COMMIT');

    return res.status(200).json({ success: true, message: 'Account deleted' });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('deleteAccount error:', err);
    return res
      .status(500)
      .json({ success: false, message: 'Error deleting account', error: err.message });
  } finally {
    client.release();
  }
};
