
const db = require("../../config/db");

const validateBody = (body) => {
  const { registration_id, tinggi_badan, berat_badan, tensi_darah } = body || {};
  const registrationIdValue = String(registration_id ?? "").trim();
  const tinggiBadanValue = Number(tinggi_badan);
  const beratBadanValue = Number(berat_badan);
  const tensiDarahValue = String(tensi_darah ?? "").trim();

  if (
    registrationIdValue === "" ||
    String(tinggi_badan ?? "") === "" ||
    String(berat_badan ?? "") === "" ||
    tensiDarahValue === ""
  ) {
    return "registration_id, tinggi_badan, berat_badan, dan tensi_darah wajib diisi";
  }

  if (!Number.isInteger(Number(registration_id)) || Number(registration_id) <= 0) {
    return "registration_id harus berupa angka bulat positif";
  }

  if (
    Number.isNaN(tinggiBadanValue) ||
    Number.isNaN(beratBadanValue) ||
    tinggiBadanValue <= 0 ||
    beratBadanValue <= 0
  ) {
    return "tinggi_badan dan berat_badan harus berupa angka positif";
  }

  if (!/^\d{2,3}\/\d{2,3}$/.test(tensiDarahValue)) {
    return "tensi_darah harus berformat 120/80";
  }

  return null;
};

const ensureRegistrationExists = async (registrationId) => {
  const [reg] = await db.execute(
    "SELECT id FROM registration_patient WHERE id = ?",
    [registrationId],
  );

  if (reg.length === 0) {
    return false;
  }

  return true;
};

module.exports = {
  listPemeriksaan: async (req, res) => {
    try {
      const page = Number(req.query.page);
      const size = Number(req.query.size);
      const safePage = Number.isInteger(page) && page > 0 ? page : 1;
      const safeSize = Number.isInteger(size) && size > 0 ? size : 10;
      const offset = (safePage - 1) * safeSize;

      const [rows] = await db.query(
        `SELECT *
         FROM pemeriksaan_patient
         ORDER BY id DESC LIMIT ? OFFSET ?`,
        [safeSize, offset],
      );

      const [[{ total }]] = await db.query(
        "SELECT COUNT(*) AS total FROM pemeriksaan_patient",
      );

      res.json({ success: true, data: rows, page: safePage, size: safeSize, total });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: "Failed to get pemeriksaan list",
        error: error.message,
      });
    }
  },

  savePemeriksaan: async (req, res) => {
    try {
      const errorMessage = validateBody(req.body);
      if (errorMessage) {
        return res.status(400).json({ success: false, message: errorMessage });
      }

      const {
        registration_id,
        tinggi_badan,
        berat_badan,
        tensi_darah,
        catatan = null,
      } = req.body;

      const isRegistrationExists = await ensureRegistrationExists(registration_id);
      if (!isRegistrationExists) {
        return res
          .status(404)
          .json({ success: false, message: "Registration not found" });
      }

      const [result] = await db.execute(
        `INSERT INTO pemeriksaan_patient
         (registration_id, tinggi_badan, berat_badan, tensi_darah, catatan)
         VALUES (?, ?, ?, ?, ?)`,
        [registration_id, tinggi_badan, berat_badan, tensi_darah, catatan],
      );

      res.status(200).json({
        success: true,
        message: "Pemeriksaan Success",
        id: result.insertId,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: "Failed to save pemeriksaan",
        error: error.message,
      });
    }
  },

  updatePemeriksaan: async (req, res) => {
    try {
      const { id } = req.params;

      const errorMessage = validateBody(req.body);
      if (errorMessage) {
        return res.status(400).json({ success: false, message: errorMessage });
      }

      const {
        registration_id,
        tinggi_badan,
        berat_badan,
        tensi_darah,
        catatan = null,
      } = req.body;

      const isRegistrationExists = await ensureRegistrationExists(registration_id);
      if (!isRegistrationExists) {
        return res
          .status(404)
          .json({ success: false, message: "Registration not found" });
      }

      const [result] = await db.execute(
        `UPDATE pemeriksaan_patient
         SET registration_id = ?, tinggi_badan = ?, berat_badan = ?, tensi_darah = ?, catatan = ?
         WHERE id = ?`,
        [registration_id, tinggi_badan, berat_badan, tensi_darah, catatan, id],
      );

      if (result.affectedRows === 0) {
        return res
          .status(404)
          .json({ success: false, message: "Pemeriksaan not found" });
      }

      res.json({ success: true, message: "Update Success", id: Number(id) });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: "Failed to update pemeriksaan",
        error: error.message,
      });
    }
  },

  deletePemeriksaan: async (req, res) => {
    try {
      const { id } = req.params;

      const [result] = await db.execute(
        "DELETE FROM pemeriksaan_patient WHERE id = ?",
        [id],
      );

      if (result.affectedRows === 0) {
        return res
          .status(404)
          .json({ success: false, message: "Pemeriksaan not found" });
      }

      res.json({ success: true, message: "Delete Success", id: Number(id) });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: "Failed to delete pemeriksaan",
        error: error.message,
      });
    }
  },
};
