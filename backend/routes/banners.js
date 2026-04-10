const express = require('express');
const router = express.Router();
const bannerController = require('../controllers/banner.controller');
const { requireApiAuth } = require('../middleware/auth');

router.get('/', bannerController.getAll);
router.get('/enabled', bannerController.getEnabled);
router.get('/:id', bannerController.getById);
router.post('/', requireApiAuth, bannerController.create);
router.put('/:id', requireApiAuth, bannerController.update);
router.delete('/:id', requireApiAuth, bannerController.delete);

module.exports = router;
