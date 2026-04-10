const express = require('express');
const router = express.Router();
const logger = require('../utils/logger');
const { requireApiAuth } = require('../middleware/auth');

const bannerValidator = require('../validators/banner.validator');
const bannerRepository = require('../repositories/banner.repository');

router.get('/', (req, res) => {
  try {
    const banners = bannerRepository.findAll();
    res.json({ success: true, data: banners });
  } catch (err) {
    logger.error('获取 Banner 列表失败:', err.message);
    res.status(500).json({ success: false, message: '获取数据失败' });
  }
});

router.get('/enabled', (req, res) => {
  try {
    const banners = bannerRepository.findEnabled();
    res.json({ success: true, data: banners });
  } catch (err) {
    logger.error('获取已启用 Banner 失败:', err.message);
    res.status(500).json({ success: false, message: '获取数据失败' });
  }
});

router.get('/:id', (req, res) => {
  try {
    const banner = bannerRepository.findById(req.params.id);
    if (!banner) {
      return res.status(404).json({ success: false, message: 'Banner 不存在' });
    }
    res.json({ success: true, data: banner });
  } catch (err) {
    logger.error('获取 Banner 详情失败:', err.message);
    res.status(500).json({ success: false, message: '获取数据失败' });
  }
});

router.post('/', requireApiAuth, (req, res) => {
  try {
    const { errors, data } = bannerValidator.sanitizeBannerInput(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors[0] });
    }

    const result = bannerRepository.create(data);
    logger.info('创建 Banner 成功, ID:', result.lastInsertRowid);
    res.json({ success: true, data: { id: result.lastInsertRowid }, message: '创建成功' });
  } catch (err) {
    logger.error('创建 Banner 失败:', err.message);
    res.status(500).json({ success: false, message: '创建失败' });
  }
});

router.put('/:id', requireApiAuth, (req, res) => {
  try {
    const id = req.params.id;
    const existing = bannerRepository.findById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Banner 不存在' });
    }

    const { errors, data } = bannerValidator.sanitizeBannerInput(req.body, existing);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors[0] });
    }

    bannerRepository.update(id, data);
    logger.info('更新 Banner 成功, ID:', id);
    res.json({ success: true, message: '更新成功' });
  } catch (err) {
    logger.error('更新 Banner 失败:', err.message);
    res.status(500).json({ success: false, message: '更新失败' });
  }
});

router.delete('/:id', requireApiAuth, (req, res) => {
  try {
    const id = req.params.id;
    const existing = bannerRepository.findById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Banner 不存在' });
    }

    bannerRepository.remove(id);
    logger.info('删除 Banner 成功, ID:', id);
    res.json({ success: true, message: '删除成功' });
  } catch (err) {
    logger.error('删除 Banner 失败:', err.message);
    res.status(500).json({ success: false, message: '删除失败' });
  }
});

module.exports = router;
