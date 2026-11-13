
const db = require("../../config/db");

module.exports = {
  // GET: Menampilkan jadwal dokter beserta nama dokter dan poli
  listJadwal: async (req, res) => {
    try {
      const [rows] = await db.query(`
        SELECT
          j.id_jadwal,
          j.id_dokter,
          d.nama_dokter,
          j.id_poli,
          p.nama_poli,
          j.hari,
          j.jam_mulai,
          j.jam_selesai
        FROM jadwal_dokter j
        JOIN dokter d ON j.id_dokter = d.id_dokter
        JOIN poli p ON j.id_poli = p.id_poli
        ORDER BY j.id_jadwal DESC
      `);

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

  // GET: Detail jadwal berdasarkan ID
  detailJadwal: async (req, res) => {
    try {
      const { id } = req.params;

      const [rows] = await db.query(`
        SELECT
          j.id_jadwal,
          j.id_dokter,
          d.nama_dokter,
          j.id_poli,
          p.nama_poli,
          j.hari,
          j.jam_mulai,
          j.jam_selesai
        FROM jadwal_dokter j
        JOIN dokter d ON j.id_dokter = d.id_dokter
        JOIN poli p ON j.id_poli = p.id_poli
        WHERE j.id_jadwal = ?
      `, [id]);

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Jadwal dokter tidak ditemukan"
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

  // POST: Menambahkan jadwal dokter
  createJadwal: async (req, res) => {
    try {
      const {
        id_dokter,
        id_poli,
        hari,
        jam_mulai,
        jam_selesai
      } = req.body;

      if (
        !id_dokter || !id_poli || !hari ||
        !jam_mulai || !jam_selesai
      ) {
        return res.status(400).json({
          success: false,
          message: "Semua data jadwal wajib diisi"
        });
      }

      const hariValid = [
        "Senin", "Selasa", "Rabu", "Kamis",
        "Jumat", "Sabtu", "Minggu"
      ];

      if (!hariValid.includes(hari)) {
        return res.status(400).json({
          success: false,
          message: "Hari praktik tidak valid"
        });
      }

      const [dokter] = await db.query(
        "SELECT id_dokter FROM dokter WHERE id_dokter = ?",
        [id_dokter]
      );

      if (dokter.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Dokter tidak ditemukan"
        });
      }

      const [poli] = await db.query(
        "SELECT id_poli FROM poli WHERE id_poli = ?",
        [id_poli]
      );

      if (poli.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Poli tidak ditemukan"
        });
      }

      if (jam_mulai >= jam_selesai) {
        return res.status(400).json({
          success: false,
          message: "Jam selesai harus setelah jam mulai"
        });
      }

      const [result] = await db.query(
        `INSERT INTO jadwal_dokter
        (id_dokter, id_poli, hari, jam_mulai, jam_selesai)
        VALUES (?, ?, ?, ?, ?)`,
        [id_dokter, id_poli, hari, jam_mulai, jam_selesai]
      );

      res.status(201).json({
        success: true,
        message: "Jadwal dokter berhasil ditambahkan",
        id_jadwal: result.insertId
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // PUT: Mengubah jadwal dokter
  updateJadwal: async (req, res) => {
    try {
      const { id } = req.params;
      const {
        id_dokter,
        id_poli,
        hari,
        jam_mulai,
        jam_selesai
      } = req.body;

      if (
        !id_dokter || !id_poli || !hari ||
        !jam_mulai || !jam_selesai
      ) {
        return res.status(400).json({
          success: false,
          message: "Semua data jadwal wajib diisi"
        });
      }

      const hariValid = [
        "Senin", "Selasa", "Rabu", "Kamis",
        "Jumat", "Sabtu", "Minggu"
      ];

      if (!hariValid.includes(hari)) {
        return res.status(400).json({
          success: false,
          message: "Hari praktik tidak valid"
        });
      }

      if (jam_mulai >= jam_selesai) {
        return res.status(400).json({
          success: false,
          message: "Jam selesai harus setelah jam mulai"
        });
      }

      const [result] = await db.query(
        `UPDATE jadwal_dokter
        SET id_dokter = ?, id_poli = ?, hari = ?,
            jam_mulai = ?, jam_selesai = ?
        WHERE id_jadwal = ?`,
        [id_dokter, id_poli, hari, jam_mulai, jam_selesai, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Jadwal dokter tidak ditemukan"
        });
      }

      res.status(200).json({
        success: true,
        message: "Jadwal dokter berhasil diperbarui"
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // DELETE: Menghapus jadwal dokter
  deleteJadwal: async (req, res) => {
    try {
      const { id } = req.params;

      const [result] = await db.query(
        "DELETE FROM jadwal_dokter WHERE id_jadwal = ?",
        [id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Jadwal dokter tidak ditemukan"
        });
      }

      res.status(200).json({
        success: true,
        message: "Jadwal dokter berhasil dihapus"
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
};
