const articleRepository = require('../repositories/article.repository');
const articleValidator = require('../validators/article.validator');
const { getBeijingTime } = require('../utils/datetime');

class ArticleService {
  getAllArticles() {
    return articleRepository.findAll();
  }

  getArticleById(id) {
    return articleRepository.findById(id);
  }

  createArticle(data) {
    const { errors, data: validatedData } = articleValidator.validateCreate(data);

    if (errors.length > 0) {
      return { success: false, errors };
    }

    const now = getBeijingTime();
    const result = articleRepository.create({
      ...validatedData,
      created_at: now,
      updated_at: now
    });

    return {
      success: true,
      id: result.lastInsertRowid
    };
  }

  updateArticle(id, data) {
    const existing = articleRepository.findById(id);
    if (!existing) {
      return { success: false, notFound: true };
    }

    const { errors, data: validatedData } = articleValidator.validateUpdate(data, existing);

    if (errors.length > 0) {
      return { success: false, errors };
    }

    const now = getBeijingTime();
    articleRepository.update(id, {
      ...validatedData,
      updated_at: now
    });

    return { success: true };
  }

  deleteArticle(id) {
    const existing = articleRepository.findById(id);
    if (!existing) {
      return { success: false, notFound: true };
    }

    articleRepository.delete(id);
    return { success: true };
  }
}

module.exports = new ArticleService();
