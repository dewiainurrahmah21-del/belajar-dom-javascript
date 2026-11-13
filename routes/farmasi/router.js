const express = require('express');
const router = express.Router();

const farmasiController = require('./controller');

router.get('/', farmasiController.listFarmasi);
router.post('/', farmasiController.saveFarmasi);
router.put('/:id', farmasiController.updateFarmasi);
router.delete('/:id', farmasiController.deleteFarmasi);

module.exports = router;