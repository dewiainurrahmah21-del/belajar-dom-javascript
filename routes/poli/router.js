const express = require("express");
const router = express.Router();

const poliController = require("./controller");

router.get("/", poliController.listPoli);
router.get("/:id", poliController.detailPoli);
router.post("/", poliController.createPoli);
router.put("/:id", poliController.updatePoli);
router.delete("/:id", poliController.deletePoli);

module.exports = router;
