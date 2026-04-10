const sanitizeHtml = require('sanitize-html');

function isSafeImageUrl(url) {
  if (!url) return true;
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  return /^\/uploads\/[A-Za-z0-9._~/%-]+$/.test(trimmed) || /^https?:\/\/[^\s"'<>]+$/i.test(trimmed);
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
    allowedTags: [
      'h1',
      'h2',
      'h3',
      'h4',
      'p',
      'br',
      'blockquote',
      'ul',
      'ol',
      'li',
      'strong',
      'b',
      'em',
      'i',
      'u',
      's',
      'a',
      'img',
      'pre',
      'code',
      'span'
    ],
    allowedAttributes: {
      a: ['href', 'target', 'rel'],
      img: ['src', 'alt', 'title'],
      '*': ['class']
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: {
      img: ['http', 'https']
    },
    allowProtocolRelative: false
  }).trim();
}

module.exports = {
  isSafeImageUrl,
  parseSortOrder,
  sanitizeArticleHtml
};
