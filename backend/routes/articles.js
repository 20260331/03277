const express = require('express');
const router = express.Router();
const articleController = require('../controllers/article.controller');
const { requireApiAuth } = require('../middleware/auth');

router.get('/', articleController.getAll);
router.get('/:id', articleController.getById);
router.post('/', requireApiAuth, articleController.create);
router.put('/:id', requireApiAuth, articleController.update);
router.delete('/:id', requireApiAuth, articleController.delete);

module.exports = router;
