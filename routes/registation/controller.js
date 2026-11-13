const db = require('../../config/db');

module.exports = {
  listRegistration: async (req, res) => {
    try {
      let { page = 1, size = 10 } = req.query;
      page = parseInt(page);
      size = parseInt(size);

      const offset = (page - 1) * size;

      const [rows] = await db.query(
        'SELECT * FROM registration_patient ORDER BY id DESC LIMIT ? OFFSET ?',
        [size, offset]
      );

      const [countResult] = await db.query('SELECT COUNT(*) as total FROM registration_patient');
      const totalData = countResult[0].total;
      const totalPages = Math.ceil(totalData / size);

      return res.json({
        success: true,
        pagination: {
          page: page,
          size: size,
          totalData: totalData,
          totalPages: totalPages
        },
        data: rows,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: 'Failed to fetch registration_patient',
      });
    }
  },

  saveRegistration: async (req, res) => {
    try {
      const { no_rm, nik, name_patient, date_of_birth, poli, status } = req.body;

      if (!no_rm || !nik || !name_patient || !date_of_birth || !poli || !status) {
        return res.status(400).json({
          success: false,
          message: 'All fields are required',
        });
      }

      const nikRegex = /^\d{16}$/;
      if (!nikRegex.test(nik)) {
        return res.status(400).json({
          success: false,
          message: 'NIK Harus 16 Angka',
        });
      }

      const [result] = await db.execute(
        `INSERT INTO registration_patient 
         (no_rm, nik, name_patient, date_of_birth, poli, status)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [no_rm, nik, name_patient, date_of_birth, poli, status]
      );

      return res.status(201).json({
        success: true,
        message: 'Registration Success',
        id: result.insertId,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: 'Failed to save registration',
      });
    }
  },
updateRegistration: async (req, res) => {
    try {
    const { id } = req.params;
      const { no_rm, nik, name_patient, date_of_birth, poli, status } = req.body;
    const fields = { no_rm, nik, name_patient, date_of_birth, poli, status };
    const updates = Object.entries(fields).filter(([, value]) => value !== undefined);

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one field is required',
      });
    }

    if (nik !== undefined && !/^\d{16}$/.test(String(nik))) {
      return res.status(400).json({
        success: false,
        message: 'NIK Harus 16 Angka',
      });
    }

    const [existingRows] = await db.query(
      'SELECT id FROM registration_patient WHERE id = ?',
      [id],
    );

    if (existingRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Data registration not found',
      });
    }

    const setClause = updates.map(([field]) => `${field} = ?`).join(', ');
    const values = updates.map(([, value]) => value);

    await db.execute(
      `UPDATE registration_patient SET ${setClause} WHERE id = ?`,
      [...values, id],
    );

    return res.status(200).json({
      success: true,
      message: 'Registration updated',
      id: Number(id),
    });
  } catch (error) {
    console.error(error);
      return res.status(500).json({
        success: false,
        message: 'Failed to update registration',
      });
    }
  },

  deleteRegistration: async (req, res) => {
    try {
      const { id } = req.params;
      const [result] = await db.execute(
        'DELETE FROM registration_patient WHERE id = ?',
        [id],
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Data registration not found',
        });
      }

      return res.json({
        success: true,
        message: 'Registration deleted',
        id: Number(id),
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: 'Failed to delete registration',
      });
    }
  },
};