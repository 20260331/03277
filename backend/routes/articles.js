const express = require('express');
const router = express.Router();
const ArticleService = require('../services/articleService');
const { requireApiAuth } = require('../middleware/auth');

router.get('/', (req, res) => {
  try {
    const articles = ArticleService.getAllArticles();
    res.json({ success: true, data: articles });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const article = ArticleService.getArticleById(req.params.id);
    if (!article) {
      return res.status(404).json({ success: false, message: '文章不存在' });
    }
    res.json({ success: true, data: article });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', requireApiAuth, (req, res) => {
  try {
    const result = ArticleService.createArticle(req.body);
    if (!result.success) {
      return res.status(400).json({ success: false, message: result.error });
    }
    res.json({ success: true, data: result.data, message: '创建成功' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id', requireApiAuth, (req, res) => {
  try {
    const result = ArticleService.updateArticle(req.params.id, req.body);
    if (result.notFound) {
      return res.status(404).json({ success: false, message: result.error });
    }
    if (!result.success) {
      return res.status(400).json({ success: false, message: result.error });
    }
    res.json({ success: true, message: '更新成功' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/:id', requireApiAuth, (req, res) => {
  try {
    const result = ArticleService.deleteArticle(req.params.id);
    if (result.notFound) {
      return res.status(404).json({ success: false, message: result.error });
    }
    res.json({ success: true, message: '删除成功' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
