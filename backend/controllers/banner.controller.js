const bannerService = require('../services/banner.service');
const response = require('../utils/response');
const logger = require('../utils/logger');

class BannerController {
  async getAll(req, res) {
    try {
      const banners = bannerService.getAllBanners();
      return response.success(res, banners);
    } catch (err) {
      logger.error('获取 Banner 列表失败:', err.message);
      return response.error(res, '获取数据失败');
    }
  }

  async getEnabled(req, res) {
    try {
      const banners = bannerService.getEnabledBanners();
      return response.success(res, banners);
    } catch (err) {
      logger.error('获取已启用 Banner 失败:', err.message);
      return response.error(res, '获取数据失败');
    }
  }

  async getById(req, res) {
    try {
      const banner = bannerService.getBannerById(req.params.id);
      if (!banner) {
        return response.notFound(res, 'Banner 不存在');
      }
      return response.success(res, banner);
    } catch (err) {
      logger.error('获取 Banner 详情失败:', err.message);
      return response.error(res, '获取数据失败');
    }
  }

  async create(req, res) {
    try {
      const result = bannerService.createBanner(req.body);

      if (!result.success) {
        return response.badRequest(res, result.errors[0]);
      }

      logger.info('创建 Banner 成功, ID:', result.id);
      return response.success(res, { id: result.id }, '创建成功');
    } catch (err) {
      logger.error('创建 Banner 失败:', err.message);
      return response.error(res, '创建失败');
    }
  }

  async update(req, res) {
    try {
      const result = bannerService.updateBanner(req.params.id, req.body);

      if (result.notFound) {
        return response.notFound(res, 'Banner 不存在');
      }

      if (!result.success) {
        return response.badRequest(res, result.errors[0]);
      }

      logger.info('更新 Banner 成功, ID:', req.params.id);
      return response.success(res, null, '更新成功');
    } catch (err) {
      logger.error('更新 Banner 失败:', err.message);
      return response.error(res, '更新失败');
    }
  }

  async delete(req, res) {
    try {
      const result = bannerService.deleteBanner(req.params.id);

      if (result.notFound) {
        return response.notFound(res, 'Banner 不存在');
      }

      logger.info('删除 Banner 成功, ID:', req.params.id);
      return response.success(res, null, '删除成功');
    } catch (err) {
      logger.error('删除 Banner 失败:', err.message);
      return response.error(res, '删除失败');
    }
  }
}

module.exports = new BannerController();
