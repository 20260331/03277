const POSITION_MODES = ['preset', 'custom'];
const PRESET_POSITIONS = [
  'top-left', 'top-center', 'top-right',
  'middle-left', 'center', 'middle-right',
  'bottom-left', 'bottom-center', 'bottom-right'
];
const TEXT_ALIGNS = ['left', 'center', 'right'];

function parseEnabled(value) {
  if (value === true || value === 1 || value === '1') return 1;
  if (value === false || value === 0 || value === '0') return 0;
  return null;
}

function clampNumber(value, min, max, fallback) {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(Math.max(value, min), max);
}

function isValidImageUrl(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();

  if (!trimmed) return false;

  const localUploadPattern = /^\/uploads\/[A-Za-z0-9._~\/%+-]+$/;
  const remotePattern = /^https?:\/\/[^\s"'<>]+$/i;

  return localUploadPattern.test(trimmed) || remotePattern.test(trimmed);
}

class BannerValidator {
  validate(data, defaults = {}) {
    const errors = [];

    const imageRaw = data.image !== undefined ? data.image : defaults.image;
    if (typeof imageRaw !== 'string' || !imageRaw.trim()) {
      errors.push('图片为必填项');
    }
    const image = typeof imageRaw === 'string' ? imageRaw.trim() : '';
    if (image && !isValidImageUrl(image)) {
      errors.push('图片地址不合法，仅支持 /uploads/... 或 http(s) 地址');
    }

    const titleRaw = data.title !== undefined ? data.title : defaults.title;
    if (typeof titleRaw !== 'string' || !titleRaw.trim()) {
      errors.push('标题为必填项');
    }
    const title = typeof titleRaw === 'string' ? titleRaw.trim() : '';

    const subtitleRaw = data.subtitle !== undefined ? data.subtitle : defaults.subtitle;
    const subtitle = typeof subtitleRaw === 'string' ? subtitleRaw.trim() : '';

    const sortRaw = data.sort_order !== undefined ? data.sort_order : defaults.sort_order;
    const sortParsed = Number(sortRaw !== undefined ? sortRaw : 0);
    if (!Number.isInteger(sortParsed)) {
      errors.push('排序值必须是整数');
    }
    const sort_order = Number.isInteger(sortParsed) ? sortParsed : 0;

    const enabledRaw = data.enabled !== undefined ? data.enabled : defaults.enabled;
    const enabled = parseEnabled(enabledRaw !== undefined ? enabledRaw : 1);
    if (enabled === null) {
      errors.push('启用状态必须是 0 或 1');
    }

    const modeRaw = data.position_mode !== undefined ? data.position_mode : defaults.position_mode;
    const position_mode = typeof modeRaw === 'string' ? modeRaw : 'preset';
    if (!POSITION_MODES.includes(position_mode)) {
      errors.push('位置模式必须是 preset 或 custom');
    }

    const textAlignRaw = data.text_align !== undefined ? data.text_align : defaults.text_align;
    const text_align = typeof textAlignRaw === 'string' ? textAlignRaw : 'center';
    if (!TEXT_ALIGNS.includes(text_align)) {
      errors.push('文本对齐方式必须是 left、center 或 right');
    }

    const presetRaw = data.preset_position !== undefined ? data.preset_position : defaults.preset_position;
    const preset_position = typeof presetRaw === 'string' ? presetRaw : 'center';
    if (position_mode === 'preset' && !PRESET_POSITIONS.includes(preset_position)) {
      errors.push('预设位置不合法');
    }

    const customXRaw = data.custom_x !== undefined ? data.custom_x : defaults.custom_x;
    const customXParsed = Number(customXRaw !== undefined ? customXRaw : 50);
    if (position_mode === 'custom') {
      if (!Number.isFinite(customXParsed)) {
        errors.push('X 坐标必须是数字');
      } else if (customXParsed < 0 || customXParsed > 100) {
        errors.push('X 坐标必须在 0-100 之间');
      }
    }
    const custom_x = clampNumber(customXParsed, 0, 100, 50);

    const customYRaw = data.custom_y !== undefined ? data.custom_y : defaults.custom_y;
    const customYParsed = Number(customYRaw !== undefined ? customYRaw : 50);
    if (position_mode === 'custom') {
      if (!Number.isFinite(customYParsed)) {
        errors.push('Y 坐标必须是数字');
      } else if (customYParsed < 0 || customYParsed > 100) {
        errors.push('Y 坐标必须在 0-100 之间');
      }
    }
    const custom_y = clampNumber(customYParsed, 0, 100, 50);

    return {
      errors,
      data: {
        image,
        title,
        subtitle,
        sort_order,
        enabled: enabled === null ? 1 : enabled,
        position_mode,
        preset_position: PRESET_POSITIONS.includes(preset_position) ? preset_position : 'center',
        custom_x,
        custom_y,
        text_align
      }
    };
  }
}

module.exports = new BannerValidator();
