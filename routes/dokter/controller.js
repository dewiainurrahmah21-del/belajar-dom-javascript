
const db = require("../../config/db");

module.exports = {
  // GET: Menampilkan semua dokter
  listDokter: async (req, res) => {
    try {
      const [rows] = await db.query(
        "SELECT * FROM dokter ORDER BY id_dokter DESC"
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

  // GET: Menampilkan dokter berdasarkan ID
  detailDokter: async (req, res) => {
    try {
      const { id } = req.params;

      const [rows] = await db.query(
        "SELECT * FROM dokter WHERE id_dokter = ?",
        [id]
      );

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Data dokter tidak ditemukan"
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

  // POST: Menambahkan dokter
  createDokter: async (req, res) => {
    try {
      const { nama_dokter, spesialis } = req.body;

      if (!nama_dokter || !spesialis) {
        return res.status(400).json({
          success: false,
          message: "Nama dokter dan spesialis wajib diisi"
        });
      }

      const [result] = await db.query(
        "INSERT INTO dokter (nama_dokter, spesialis) VALUES (?, ?)",
        [nama_dokter, spesialis]
      );

      res.status(201).json({
        success: true,
        message: "Data dokter berhasil ditambahkan",
        id_dokter: result.insertId
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // PUT: Mengubah data dokter
  updateDokter: async (req, res) => {
    try {
      const { id } = req.params;
      const { nama_dokter, spesialis } = req.body;

      if (!nama_dokter || !spesialis) {
        return res.status(400).json({
          success: false,
          message: "Nama dokter dan spesialis wajib diisi"
        });
      }

      const [result] = await db.query(
        "UPDATE dokter SET nama_dokter = ?, spesialis = ? WHERE id_dokter = ?",
        [nama_dokter, spesialis, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Data dokter tidak ditemukan"
        });
      }

      res.status(200).json({
        success: true,
        message: "Data dokter berhasil diperbarui"
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // DELETE: Menghapus dokter
  deleteDokter: async (req, res) => {
    try {
      const { id } = req.params;

      const [result] = await db.query(
        "DELETE FROM dokter WHERE id_dokter = ?",
        [id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Data dokter tidak ditemukan"
        });
      }

      res.status(200).json({
        success: true,
        message: "Data dokter berhasil dihapus"
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
};
