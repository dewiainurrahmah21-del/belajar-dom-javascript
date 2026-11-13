const db = require('../../config/db');

module.exports = {
  listDetailFarmasi: async (req, res) => {
    try {
      let { page = 1, size = 10 } = req.query;
      page = parseInt(page);
      size = parseInt(size);

      const offset = (page - 1) * size;

      const [rows] = await db.query(
        `SELECT detail_farmasi.*, farmasi.no_resep
         FROM detail_farmasi
         JOIN farmasi ON detail_farmasi.id_farmasi = farmasi.id
         ORDER BY detail_farmasi.id DESC
         LIMIT ? OFFSET ?`,
        [size, offset]
      );

      const [countResult] = await db.query(
        'SELECT COUNT(*) as total FROM detail_farmasi'
      );

      const totalData = countResult[0].total;
      const totalPages = Math.ceil(totalData / size);

      return res.json({
        success: true,
        pagination: {
          page,
          size,
          totalData,
          totalPages
        },
        data: rows,
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: 'Failed to fetch detail farmasi',
      });
    }
  },
    saveDetailFarmasi: async (req, res) => {
    try {
      const {
        id_farmasi,
        nama_obat,
        qty_obat,
        satuan_obat,
        harga_obat
      } = req.body;

      if (
        !id_farmasi ||
        !nama_obat ||
        !qty_obat ||
        !satuan_obat ||
        harga_obat === undefined ||
        harga_obat === null
      ) {
        return res.status(400).json({
          success: false,
          message: 'Semua data detail farmasi wajib diisi',
        });
      }

      if (
        !Number.isInteger(Number(id_farmasi)) ||
        !Number.isInteger(Number(qty_obat)) ||
        Number(qty_obat) <= 0 ||
        !Number.isFinite(Number(harga_obat)) ||
        Number(harga_obat) < 0
      ) {
        return res.status(400).json({
          success: false,
          message: 'ID farmasi dan jumlah obat harus berupa angka bulat, harga tidak boleh negatif',
        });
      }

      const total_harga = Number(qty_obat) * Number(harga_obat);

     await db.execute(
  `UPDATE farmasi
   SET total_harga = (
     SELECT COALESCE(SUM(total_harga), 0)
     FROM detail_farmasi
     WHERE id_farmasi = ?
   )
   WHERE id = ?`,
  [id_farmasi, id_farmasi]
);

      return res.status(201).json({
        success: true,
        message: 'Detail farmasi berhasil disimpan',
        id: result.insertId,
        total_harga: total_harga
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: 'Failed to save detail farmasi',
      });
    }
  },
    updateDetailFarmasi: async (req, res) => {
    try {
      const { id } = req.params;
      const {
        id_farmasi,
        nama_obat,
        qty_obat,
        satuan_obat,
        harga_obat
      } = req.body;

      if (
        !id_farmasi ||
        !nama_obat ||
        !qty_obat ||
        !satuan_obat ||
        harga_obat === undefined ||
        harga_obat === null
      ) {
        return res.status(400).json({
          success: false,
          message: 'Semua data detail farmasi wajib diisi',
        });
      }

      if (
        !Number.isInteger(Number(id_farmasi)) ||
        !Number.isInteger(Number(qty_obat)) ||
        Number(qty_obat) <= 0 ||
        !Number.isFinite(Number(harga_obat)) ||
        Number(harga_obat) < 0
      ) {
        return res.status(400).json({
          success: false,
          message: 'Data jumlah atau harga obat tidak valid',
        });
      }

      const total_harga = Number(qty_obat) * Number(harga_obat);

      const [result] = await db.execute(
        `UPDATE detail_farmasi
         SET id_farmasi = ?, nama_obat = ?, qty_obat = ?,
             satuan_obat = ?, harga_obat = ?, total_harga = ?
         WHERE id = ?`,
        [
          id_farmasi,
          nama_obat,
          qty_obat,
          satuan_obat,
          harga_obat,
          total_harga,
          id
        ]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Detail farmasi tidak ditemukan',
        });
      }

      return res.json({
        success: true,
        message: 'Detail farmasi berhasil diperbarui',
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: 'Failed to update detail farmasi',
      });
    }
  },
    deleteDetailFarmasi: async (req, res) => {
    try {
      const { id } = req.params;

      const [result] = await db.execute(
        'DELETE FROM detail_farmasi WHERE id = ?',
        [id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Detail farmasi tidak ditemukan',
        });
      }

      return res.json({
        success: true,
        message: 'Detail farmasi berhasil dihapus',
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: 'Failed to delete detail farmasi',
      });
    }
  },
};