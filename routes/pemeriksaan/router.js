
const express = require("express");
const {
  listPemeriksaan,
  savePemeriksaan,
  updatePemeriksaan,
  deletePemeriksaan,
} = require("./controller");
const route = express.Router();

route.get("", listPemeriksaan);
route.post("", savePemeriksaan);
route.patch("/:id", updatePemeriksaan);
route.delete("/:id", deletePemeriksaan);

module.exports = route;
