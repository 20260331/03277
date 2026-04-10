function seedArticles(db) {
  const insertArticle = db.prepare(`
    INSERT INTO articles (title, cover_image, content, sort_order, created_at, updated_at)
    VALUES (?, ?, ?, ?, datetime('now', '+8 hours'), datetime('now', '+8 hours'))
  `);
  const hasArticleByTitle = db.prepare('SELECT id FROM articles WHERE title = ? LIMIT 1');

  const articleSeeds = [
    {
      title: '从 0 到 1 打造现代官网的设计思路',
      cover_image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80',
      sort_order: 1,
      content:
        '<p>一个优秀的官网不只是信息陈列，更是品牌气质的延伸。我们从视觉层次、留白节奏和内容结构出发，让用户在第一屏就理解你的价值。</p><p>通过 Banner、文章卡片和详情页的联动，形成完整的内容消费路径，提升停留时长与转化效率。</p>'
    },
    {
      title: '为什么内容管理要支持富文本与封面图',
      cover_image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
      sort_order: 2,
      content:
        '<p>封面图决定点击率，正文排版决定阅读完成率。支持本地上传封面图可以让运营同学快速发布内容，减少开发介入。</p><p>富文本编辑器则能覆盖大多数图文场景，让内容表达更自由。</p>'
    },
    {
      title: '后台管理体验优化清单',
      cover_image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      sort_order: 3,
      content:
        '<p>好的后台体验强调“可见、可控、可回退”。列表结构清晰、空状态友好、错误提示准确，是提高效率的关键。</p><p>我们还建议对常用操作提供默认值和即时反馈，减少误操作成本。</p>'
    },
    {
      title: '前后端一体化项目的 Docker 交付实践',
      cover_image: 'https://picsum.photos/seed/docker-delivery-practice/1200/675',
      sort_order: 4,
      content:
        '<p>统一的 Docker 交付可以显著降低环境差异带来的问题。通过 volume 持久化上传目录和数据库文件，既保证数据安全，也便于迁移。</p><p>配合健康检查与日志策略，就能建立稳定的本地与测试运行环境。</p>'
    }
  ];

  articleSeeds.forEach((item) => {
    const exists = hasArticleByTitle.get(item.title);
    if (!exists) {
      insertArticle.run(item.title, item.cover_image, item.content, item.sort_order);
    }
  });

  db.prepare(
    `
      UPDATE articles
      SET cover_image = ?
      WHERE title = ?
    `
  ).run(
    'https://picsum.photos/seed/docker-delivery-practice/1200/675',
    '前后端一体化项目的 Docker 交付实践'
  );
}

module.exports = seedArticles;
