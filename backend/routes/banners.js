const express = require('express');
const router = express.Router();
const BannerService = require('../services/bannerService');
const { requireApiAuth } = require('../middleware/auth');

router.get('/', (req, res) => {
  try {
    const banners = BannerService.getAllBanners();
    res.json({ success: true, data: banners });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/enabled', (req, res) => {
  try {
    const banners = BannerService.getEnabledBanners();
    res.json({ success: true, data: banners });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const banner = BannerService.getBannerById(req.params.id);
    if (!banner) {
      return res.status(404).json({ success: false, message: 'Banner 不存在' });
    }
    res.json({ success: true, data: banner });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', requireApiAuth, (req, res) => {
  try {
    const result = BannerService.createBanner(req.body);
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
    const result = BannerService.updateBanner(req.params.id, req.body);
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
    const result = BannerService.deleteBanner(req.params.id);
    if (result.notFound) {
      return res.status(404).json({ success: false, message: result.error });
    }
    res.json({ success: true, message: '删除成功' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
