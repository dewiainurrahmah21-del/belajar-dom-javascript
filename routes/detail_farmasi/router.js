const express = require('express');
const router = express.Router();

const detailFarmasiController = require('./controller');

router.get('/', detailFarmasiController.listDetailFarmasi);
router.post('/', detailFarmasiController.saveDetailFarmasi);
router.put('/:id', detailFarmasiController.updateDetailFarmasi);
router.delete('/:id', detailFarmasiController.deleteDetailFarmasi);

module.exports = router;