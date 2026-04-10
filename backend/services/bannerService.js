const BannerModel = require('../models/Banner');
const bannerValidator = require('../validators/bannerValidator');
const logger = require('../utils/logger');

const BannerService = {
  getAllBanners: () => {
    try {
      return BannerModel.getAll();
    } catch (err) {
      logger.error('获取 Banner 列表失败:', err.message);
      throw new Error('获取数据失败');
    }
  },

  getEnabledBanners: () => {
    try {
      return BannerModel.getEnabled();
    } catch (err) {
      logger.error('获取已启用 Banner 失败:', err.message);
      throw new Error('获取数据失败');
    }
  },

  getBannerById: (id) => {
    try {
      return BannerModel.getById(id);
    } catch (err) {
      logger.error('获取 Banner 详情失败:', err.message);
      throw new Error('获取数据失败');
    }
  },

  createBanner: (input) => {
    try {
      const { errors, data } = bannerValidator.sanitizeBannerInput(input);

      if (errors.length > 0) {
        return { success: false, error: errors[0] };
      }

      const result = BannerModel.create(data);
      logger.info('创建 Banner 成功, ID:', result.lastInsertRowid);
      return { success: true, data: { id: result.lastInsertRowid } };
    } catch (err) {
      logger.error('创建 Banner 失败:', err.message);
      throw new Error('创建失败');
    }
  },

  updateBanner: (id, input) => {
    try {
      const existing = BannerModel.getById(id);
      if (!existing) {
        return { success: false, notFound: true, error: 'Banner 不存在' };
      }

      const { errors, data } = bannerValidator.sanitizeBannerInput(input, existing);
      if (errors.length > 0) {
        return { success: false, error: errors[0] };
      }

      BannerModel.update(id, data);
      logger.info('更新 Banner 成功, ID:', id);
      return { success: true };
    } catch (err) {
      logger.error('更新 Banner 失败:', err.message);
      throw new Error('更新失败');
    }
  },

  deleteBanner: (id) => {
    try {
      const existing = BannerModel.getById(id);
      if (!existing) {
        return { success: false, notFound: true, error: 'Banner 不存在' };
      }

      BannerModel.delete(id);
      logger.info('删除 Banner 成功, ID:', id);
      return { success: true };
    } catch (err) {
      logger.error('删除 Banner 失败:', err.message);
      throw new Error('删除失败');
    }
  }
};

module.exports = BannerService;
