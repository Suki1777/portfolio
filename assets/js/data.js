/* =========================================================
   作品与现场的数据。改这里 = 改网页。
   ========================================================= */
window.WORKS = [
  /* ---------- 海报 ---------- */
  { cat: "poster", src: "assets/img/works/jiangke.webp",
    title: "为书之道 · 讲课比赛", meta: "2024 · 海报设计", tag: "Poster" },
  { cat: "poster", src: "assets/img/works/ruishe.webp",
    title: "“瑞蛇迎春，年味拾光”征集", meta: "2025 · 活动海报", tag: "Poster" },
  { cat: "poster", src: "assets/img/works/jingshi.webp",
    title: "经世致用 · 济梦扬帆", meta: "2024 · 主视觉", tag: "Key Visual" },
  { cat: "poster", src: "assets/img/works/graduation.webp",
    title: "经济学院 2025 毕业典礼", meta: "2025 · 主视觉", tag: "Key Visual" },

  /* ---------- 活动物料 ---------- */
  { cat: "material", src: "assets/img/works/ticket-front.webp",
    title: "元旦晚会入场券 · 正面", meta: "2024 · 活动物料", tag: "Ticket" },
  { cat: "material", src: "assets/img/works/ticket-back.webp",
    title: "入场券 · 副券与提示", meta: "2024 · 活动物料", tag: "Ticket" },
  { cat: "material", src: "assets/img/works/invitation.webp",
    title: "志愿者表彰大会 · 邀请函", meta: "2024 · 活动物料", tag: "Invitation" },

  /* ---------- 摄影 ---------- */
  { cat: "photo", src: "assets/img/recruit/r1.webp",
    title: "寒招现场 · 发放材料", meta: "2025 · 东莞", tag: "Photo" },
  { cat: "photo", src: "assets/img/recruit/r3.webp",
    title: "寒招现场 · 宣讲布置", meta: "2025 · 东莞", tag: "Photo" },
  { cat: "photo", src: "assets/img/recruit/r4.webp",
    title: "寒招现场 · 宣讲场景", meta: "2025 · 东莞", tag: "Photo" },
  { cat: "photo", src: "assets/img/behind/b9-market.webp",
    title: "秋畔集韵 · 市集", meta: "2024 · 校园", tag: "Photo" },
  { cat: "photo", src: "assets/img/behind/b8-booth.webp",
    title: "活动现场 · 摊位", meta: "2024 · 校园", tag: "Photo" },
  { cat: "photo", src: "assets/img/behind/b3-drama.webp",
    title: "舞台纪实 · 心理剧", meta: "2024 · 剧场", tag: "Photo" },

  /* ---------- 公众号推文 ---------- */
  { cat: "article", title: "活动策划与图文排版", tag: "Article",
    href: "https://mp.weixin.qq.com/s/VWCA9Tlm4ELcL8EUyOQ91A",
    cover: "assets/img/works/article-1.webp", real: "经济学院第一届“经英领航”学生骨干培训班圆满结束" },
  { cat: "article", title: "选题构思与文案表达", tag: "Article",
    href: "https://mp.weixin.qq.com/s/pUkU8uEz2_4iHgS4hGGItg",
    cover: "assets/img/works/article-2.webp", real: "校园火灾安全警示与防火知识普及" },
  { cat: "article", title: "信息组织与视觉呈现", tag: "Article",
    href: "https://mp.weixin.qq.com/s/ruiFK4XnZzBHBtJhQsF1fA",
    cover: "assets/img/works/article-3.webp", real: "经济学院举行 2024 年教职工荣休仪式" },
  { cat: "article", title: "校园活动记录", tag: "Article",
    href: "https://mp.weixin.qq.com/s/QI58cIQx2SuW4711L7-eyQ",
    cover: "assets/img/works/article-4.webp", real: "“瑞蛇迎春，年味拾光”——新春独特记忆作品征集" },
  { cat: "article", title: "活动预热与传播", tag: "Article",
    href: "https://mp.weixin.qq.com/s/udaYY75DC6VrolLBK2w99g",
    cover: "assets/img/works/article-5.webp", real: "经济学院春季运动会热血启航" },
  { cat: "article", title: "总结与复盘", tag: "Article",
    href: "https://mp.weixin.qq.com/s/aYZnU7lsFt8XEdnr3EN_VA",
    cover: "assets/img/works/article-6.webp", real: "叮咚，这里有一本寒假大冒险手册等待你查阅" }
];

window.BEHIND = [
  { src: "assets/img/behind/b1-choir.webp",  title: "合唱 · 彩排",     rot: -2.2 },
  { src: "assets/img/behind/b2-family.webp", title: "“家园” · 舞台",   rot: 1.6 },
  { src: "assets/img/behind/b3-drama.webp",  title: "心理剧 · 演出",   rot: -1.2 },
  { src: "assets/img/behind/b4-lantern.webp",title: "灯影 · 舞蹈",     rot: 2.4 },
  { src: "assets/img/behind/b5-stage.webp",  title: "舞台剧 · 走位",   rot: -1.8 },
  { src: "assets/img/behind/b6-field.webp",  title: "田径场 · 布置",   rot: 1.1 },
  { src: "assets/img/behind/b7-board.webp",  title: "签到板 · 手作",   rot: -2.6 },
  { src: "assets/img/behind/b8-booth.webp",  title: "市集 · 布展",     rot: 1.9 },
  { src: "assets/img/behind/b9-market.webp", title: "秋畔集韵 · 现场", rot: -1.4 }
];

window.SECTIONS = {
  projects: { title: "核心项目",   en: "Featured Projects", color: "#E4572E" },
  works:    { title: "精选作品",   en: "Selected Works",    color: "#2F6BA8" },
  behind:   { title: "幕后与现场", en: "Beyond the Screen", color: "#E2A63C" },
  about:    { title: "关于我",     en: "About & Resume",    color: "#6E9B4E" }
};
