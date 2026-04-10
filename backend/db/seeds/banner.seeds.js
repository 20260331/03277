function seedBanners(db) {
  const insertBanner = db.prepare(`
    INSERT INTO banners (
      image, title, subtitle, sort_order, enabled,
      position_mode, preset_position, custom_x, custom_y, text_align
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const hasBannerByTitle = db.prepare('SELECT id FROM banners WHERE title = ? LIMIT 1');

  const bannerSeeds = [
    {
      image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80',
      title: '品牌故事，从这里开始',
      subtitle: '探索设计、技术与内容融合的现代官网体验',
      sort_order: 1,
      enabled: 1,
      position_mode: 'preset',
      preset_position: 'middle-left',
      custom_x: 50,
      custom_y: 50,
      text_align: 'left'
    },
    {
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80',
      title: '每一篇文章，都是一次沉浸式阅读',
      subtitle: '支持富文本排版与图文组合，聚焦内容表达',
      sort_order: 2,
      enabled: 1,
      position_mode: 'preset',
      preset_position: 'center',
      custom_x: 50,
      custom_y: 50,
      text_align: 'center'
    },
    {
      image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1600&q=80',
      title: '后台管理，轻量但强大',
      subtitle: 'Banner 与文章统一管理，排序与状态控制更直观',
      sort_order: 3,
      enabled: 1,
      position_mode: 'preset',
      preset_position: 'bottom-right',
      custom_x: 50,
      custom_y: 50,
      text_align: 'right'
    }
  ];

  bannerSeeds.forEach((item) => {
    const exists = hasBannerByTitle.get(item.title);
    if (!exists) {
      insertBanner.run(
        item.image,
        item.title,
        item.subtitle,
        item.sort_order,
        item.enabled,
        item.position_mode,
        item.preset_position,
        item.custom_x,
        item.custom_y,
        item.text_align
      );
    }
  });
}

module.exports = seedBanners;
