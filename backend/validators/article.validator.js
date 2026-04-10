const sanitizeHtml = require('sanitize-html');

const ALLOWED_TAGS = [
  'h1', 'h2', 'h3', 'h4', 'p', 'br', 'blockquote',
  'ul', 'ol', 'li', 'strong', 'b', 'em', 'i', 'u', 's',
  'a', 'img', 'pre', 'code', 'span'
];

const ALLOWED_ATTRIBUTES = {
  a: ['href', 'target', 'rel'],
  img: ['src', 'alt', 'title'],
  '*': ['class']
};

function isSafeImageUrl(url) {
  if (!url) return true;
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  return /^\/uploads\/[A-Za-z0-9._~\/%+-]+$/.test(trimmed) || /^https?:\/\/[^\s"'<>]+$/i.test(trimmed);
}

function parseSortOrder(value, fallback = 0) {
  if (value === undefined || value === null || value === '') return fallback;
  const num = Number(value);
  if (!Number.isInteger(num)) return null;
  return num;
}

function sanitizeArticleHtml(input) {
  if (typeof input !== 'string') {
    return '';
  }

  return sanitizeHtml(input, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: ALLOWED_ATTRIBUTES,
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: {
      img: ['http', 'https']
    },
    allowProtocolRelative: false
  }).trim();
}

class ArticleValidator {
  validateCreate(data) {
    const errors = [];
    const { title, content, cover_image, sort_order } = data;

    const safeContent = sanitizeArticleHtml(content);

    if (!title || !safeContent) {
      errors.push('标题和内容为必填项');
    }

    const parsedSortOrder = parseSortOrder(sort_order, 0);
    if (parsedSortOrder === null) {
      errors.push('排序值必须是整数');
    }

    if (!isSafeImageUrl(cover_image)) {
      errors.push('封面图地址无效');
    }

    return {
      errors,
      data: {
        title: title || '',
        cover_image: (cover_image || '').trim(),
        content: safeContent,
        sort_order: parsedSortOrder !== null ? parsedSortOrder : 0
      }
    };
  }

  validateUpdate(data, existing) {
    const errors = [];
    const { title, content, cover_image, sort_order } = data;

    const parsedSortOrder = parseSortOrder(sort_order, existing.sort_order);
    if (parsedSortOrder === null) {
      errors.push('排序值必须是整数');
    }

    if (cover_image !== undefined && !isSafeImageUrl(cover_image)) {
      errors.push('封面图地址无效');
    }

    const safeContent = content !== undefined ? sanitizeArticleHtml(content) : existing.content;
    if (content !== undefined && !safeContent) {
      errors.push('文章内容不能为空');
    }

    return {
      errors,
      data: {
        title: title !== undefined ? title : existing.title,
        content: safeContent,
        cover_image: cover_image !== undefined ? String(cover_image).trim() : existing.cover_image,
        sort_order: parsedSortOrder !== null ? parsedSortOrder : existing.sort_order
      }
    };
  }
}

module.exports = new ArticleValidator();
