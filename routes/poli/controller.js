
const db = require("../../config/db");

module.exports = {
  // GET: Menampilkan semua poli
  listPoli: async (req, res) => {
    try {
      const [rows] = await db.query(
        "SELECT * FROM poli ORDER BY id_poli DESC"
      );

      res.status(200).json({
        success: true,
        data: rows
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // GET: Menampilkan poli berdasarkan ID
  detailPoli: async (req, res) => {
    try {
      const { id } = req.params;

      const [rows] = await db.query(
        "SELECT * FROM poli WHERE id_poli = ?",
        [id]
      );

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Data poli tidak ditemukan"
        });
      }

      res.status(200).json({
        success: true,
        data: rows[0]
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // POST: Menambahkan poli
  createPoli: async (req, res) => {
    try {
      const { nama_poli } = req.body;

      if (!nama_poli || !nama_poli.trim()) {
        return res.status(400).json({
          success: false,
          message: "Nama poli wajib diisi"
        });
      }

      const [result] = await db.query(
        "INSERT INTO poli (nama_poli) VALUES (?)",
        [nama_poli.trim()]
      );

      res.status(201).json({
        success: true,
        message: "Data poli berhasil ditambahkan",
        id_poli: result.insertId
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // PUT: Mengubah data poli
  updatePoli: async (req, res) => {
    try {
      const { id } = req.params;
      const { nama_poli } = req.body;

      if (!nama_poli || !nama_poli.trim()) {
        return res.status(400).json({
          success: false,
          message: "Nama poli wajib diisi"
        });
      }

      const [result] = await db.query(
        "UPDATE poli SET nama_poli = ? WHERE id_poli = ?",
        [nama_poli.trim(), id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Data poli tidak ditemukan"
        });
      }

      res.status(200).json({
        success: true,
        message: "Data poli berhasil diperbarui"
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // DELETE: Menghapus poli
  deletePoli: async (req, res) => {
    try {
      const { id } = req.params;

      const [result] = await db.query(
        "DELETE FROM poli WHERE id_poli = ?",
        [id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Data poli tidak ditemukan"
        });
      }

      res.status(200).json({
        success: true,
        message: "Data poli berhasil dihapus"
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
};
