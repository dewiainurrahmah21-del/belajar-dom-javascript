
const db = require('../../config/db');

module.exports = {
  listFarmasi: async (req, res) => {
    try {
      let { page = 1, size = 10 } = req.query;
      page = parseInt(page);
      size = parseInt(size);

      const offset = (page - 1) * size;

      const [rows] = await db.query(
        'SELECT * FROM farmasi ORDER BY id DESC LIMIT ? OFFSET ?',
        [size, offset]
      );

      const [countResult] = await db.query(
        'SELECT COUNT(*) as total FROM farmasi'
      );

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
        message: 'Failed to fetch farmasi',
      });
    }
  },
    saveFarmasi: async (req, res) => {
    try {
      const { id_registration, no_resep, total_harga } = req.body;

      if (!id_registration || !no_resep || total_harga === undefined || total_harga === null) {
        return res.status(400).json({
          success: false,
          message: 'id_registration, no_resep, dan total_harga wajib diisi',
        });
      }

      if (!Number.isInteger(Number(id_registration)) ||
          !Number.isFinite(Number(total_harga)) ||
          Number(total_harga) < 0) {
        return res.status(400).json({
          success: false,
          message: 'ID pendaftaran harus berupa angka bulat dan total harga tidak boleh negatif',
        });
      }

      const [result] = await db.execute(
        `INSERT INTO farmasi
         (id_registration, no_resep, total_harga)
         VALUES (?, ?, ?)`,
        [id_registration, no_resep, total_harga]
      );

      return res.status(201).json({
        success: true,
        message: 'Farmasi berhasil disimpan',
        id: result.insertId,
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: 'Failed to save farmasi',
      });
    }
  },
    updateFarmasi: async (req, res) => {
    try {
      const { id } = req.params;
      const { id_registration, no_resep, total_harga } = req.body;

      if (!id_registration || !no_resep || total_harga === undefined || total_harga === null) {
        return res.status(400).json({
          success: false,
          message: 'Semua data farmasi wajib diisi',
        });
      }

      const [result] = await db.execute(
        `UPDATE farmasi
         SET id_registration = ?, no_resep = ?, total_harga = ?
         WHERE id = ?`,
        [id_registration, no_resep, total_harga, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Data farmasi tidak ditemukan',
        });
      }

      return res.json({
        success: true,
        message: 'Data farmasi berhasil diperbarui',
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: 'Failed to update farmasi',
      });
    }
  },
    deleteFarmasi: async (req, res) => {
    try {
      const { id } = req.params;

      const [result] = await db.execute(
        'DELETE FROM farmasi WHERE id = ?',
        [id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Data farmasi tidak ditemukan',
        });
      }

      return res.json({
        success: true,
        message: 'Data farmasi berhasil dihapus',
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: 'Failed to delete farmasi',
      });
    }
  },
};
