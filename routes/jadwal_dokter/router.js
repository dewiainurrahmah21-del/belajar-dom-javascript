const express = require("express");
const router = express.Router();

const jadwalController = require("./controller");

router.get("/", jadwalController.listJadwal);
router.get("/:id", jadwalController.detailJadwal);
router.post("/", jadwalController.createJadwal);
router.put("/:id", jadwalController.updateJadwal);
router.delete("/:id", jadwalController.deleteJadwal);

module.exports = router;
