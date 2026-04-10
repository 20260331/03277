const articleService = require('../services/article.service');
const response = require('../utils/response');
const logger = require('../utils/logger');

class ArticleController {
  async getAll(req, res) {
    try {
      const articles = articleService.getAllArticles();
      return response.success(res, articles);
    } catch (err) {
      logger.error('获取文章列表失败:', err.message);
      return response.error(res, '获取数据失败');
    }
  }

  async getById(req, res) {
    try {
      const article = articleService.getArticleById(req.params.id);
      if (!article) {
        return response.notFound(res, '文章不存在');
      }
      return response.success(res, article);
    } catch (err) {
      logger.error('获取文章详情失败:', err.message);
      return response.error(res, '获取数据失败');
    }
  }

  async create(req, res) {
    try {
      const result = articleService.createArticle(req.body);

      if (!result.success) {
        return response.badRequest(res, result.errors[0]);
      }

      logger.info('创建文章成功, ID:', result.id);
      return response.success(res, { id: result.id }, '创建成功');
    } catch (err) {
      logger.error('创建文章失败:', err.message);
      return response.error(res, '创建失败');
    }
  }

  async update(req, res) {
    try {
      const result = articleService.updateArticle(req.params.id, req.body);

      if (result.notFound) {
        return response.notFound(res, '文章不存在');
      }

      if (!result.success) {
        return response.badRequest(res, result.errors[0]);
      }

      logger.info('更新文章成功, ID:', req.params.id);
      return response.success(res, null, '更新成功');
    } catch (err) {
      logger.error('更新文章失败:', err.message);
      return response.error(res, '更新失败');
    }
  }

  async delete(req, res) {
    try {
      const result = articleService.deleteArticle(req.params.id);

      if (result.notFound) {
        return response.notFound(res, '文章不存在');
      }

      logger.info('删除文章成功, ID:', req.params.id);
      return response.success(res, null, '删除成功');
    } catch (err) {
      logger.error('删除文章失败:', err.message);
      return response.error(res, '删除失败');
    }
  }
}

module.exports = new ArticleController();
