const express = require("express");
const router = express.Router();

const dokterController = require("./controller");

router.get("/", dokterController.listDokter);
router.get("/:id", dokterController.detailDokter);
router.post("/", dokterController.createDokter);
router.put("/:id", dokterController.updateDokter);
router.delete("/:id", dokterController.deleteDokter);

module.exports = router;
