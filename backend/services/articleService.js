const ArticleModel = require('../models/Article');
const articleValidator = require('../validators/articleValidator');
const logger = require('../utils/logger');

const ArticleService = {
  getAllArticles: () => {
    try {
      return ArticleModel.getAll();
    } catch (err) {
      logger.error('获取文章列表失败:', err.message);
      throw new Error('获取数据失败');
    }
  },

  getArticleById: (id) => {
    try {
      return ArticleModel.getById(id);
    } catch (err) {
      logger.error('获取文章详情失败:', err.message);
      throw new Error('获取数据失败');
    }
  },

  createArticle: (input) => {
    try {
      const { title, content, cover_image, sort_order } = input;
      const safeContent = articleValidator.sanitizeArticleHtml(content);

      if (!title || !safeContent) {
        return { success: false, error: '标题和内容为必填项' };
      }

      const parsedSortOrder = articleValidator.parseSortOrder(sort_order, 0);
      if (parsedSortOrder === null) {
        return { success: false, error: '排序值必须是整数' };
      }

      if (!articleValidator.isSafeImageUrl(cover_image)) {
        return { success: false, error: '封面图地址无效' };
      }

      const data = {
        title,
        cover_image: (cover_image || '').trim(),
        content: safeContent,
        sort_order: parsedSortOrder
      };

      const result = ArticleModel.create(data);
      logger.info('创建文章成功, ID:', result.lastInsertRowid);
      return { success: true, data: { id: result.lastInsertRowid } };
    } catch (err) {
      logger.error('创建文章失败:', err.message);
      throw new Error('创建失败');
    }
  },

  updateArticle: (id, input) => {
    try {
      const existing = ArticleModel.getById(id);
      if (!existing) {
        return { success: false, notFound: true, error: '文章不存在' };
      }

      const { title, content, cover_image, sort_order } = input;

      const parsedSortOrder = articleValidator.parseSortOrder(sort_order, existing.sort_order);
      if (parsedSortOrder === null) {
        return { success: false, error: '排序值必须是整数' };
      }

      if (!articleValidator.isSafeImageUrl(cover_image)) {
        return { success: false, error: '封面图地址无效' };
      }

      const safeContent = articleValidator.sanitizeArticleHtml(content);
      if (content !== undefined && !safeContent) {
        return { success: false, error: '文章内容不能为空' };
      }

      const data = {
        title: title || existing.title,
        content: content !== undefined ? safeContent : existing.content,
        cover_image: cover_image !== undefined ? String(cover_image).trim() : existing.cover_image,
        sort_order: parsedSortOrder
      };

      ArticleModel.update(id, data);
      logger.info('更新文章成功, ID:', id);
      return { success: true };
    } catch (err) {
      logger.error('更新文章失败:', err.message);
      throw new Error('更新失败');
    }
  },

  deleteArticle: (id) => {
    try {
      const existing = ArticleModel.getById(id);
      if (!existing) {
        return { success: false, notFound: true, error: '文章不存在' };
      }

      ArticleModel.delete(id);
      logger.info('删除文章成功, ID:', id);
      return { success: true };
    } catch (err) {
      logger.error('删除文章失败:', err.message);
      throw new Error('删除失败');
    }
  }
};

module.exports = ArticleService;
