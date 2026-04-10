const express = require('express');
const router = express.Router();
const logger = require('../utils/logger');
const { requireApiAuth } = require('../middleware/auth');

const articleValidator = require('../validators/article.validator');
const articleRepository = require('../repositories/article.repository');

router.get('/', (req, res) => {
  try {
    const articles = articleRepository.findAll();
    res.json({ success: true, data: articles });
  } catch (err) {
    logger.error('获取文章列表失败:', err.message);
    res.status(500).json({ success: false, message: '获取数据失败' });
  }
});

router.get('/:id', (req, res) => {
  try {
    const article = articleRepository.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ success: false, message: '文章不存在' });
    }
    res.json({ success: true, data: article });
  } catch (err) {
    logger.error('获取文章详情失败:', err.message);
    res.status(500).json({ success: false, message: '获取数据失败' });
  }
});

router.post('/', requireApiAuth, (req, res) => {
  try {
    const { errors, data } = articleValidator.validateCreateArticle(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors[0] });
    }

    const result = articleRepository.create(data);
    logger.info('创建文章成功, ID:', result.lastInsertRowid);
    res.json({ success: true, data: { id: result.lastInsertRowid }, message: '创建成功' });
  } catch (err) {
    logger.error('创建文章失败:', err.message);
    res.status(500).json({ success: false, message: '创建失败' });
  }
});

router.put('/:id', requireApiAuth, (req, res) => {
  try {
    const id = req.params.id;
    const existing = articleRepository.findById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: '文章不存在' });
    }

    const { errors, data } = articleValidator.validateUpdateArticle(req.body, existing);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors[0] });
    }

    articleRepository.update(id, data);
    logger.info('更新文章成功, ID:', id);
    res.json({ success: true, message: '更新成功' });
  } catch (err) {
    logger.error('更新文章失败:', err.message);
    res.status(500).json({ success: false, message: '更新失败' });
  }
});

router.delete('/:id', requireApiAuth, (req, res) => {
  try {
    const id = req.params.id;
    const existing = articleRepository.findById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: '文章不存在' });
    }

    articleRepository.remove(id);
    logger.info('删除文章成功, ID:', id);
    res.json({ success: true, message: '删除成功' });
  } catch (err) {
    logger.error('删除文章失败:', err.message);
    res.status(500).json({ success: false, message: '删除失败' });
  }
});

module.exports = router;
