/* =========================================================
   简历内容（唯一来源）
   - resume.html 注入到 .sheet
   - index.html 的「关于我 · 画幅」注入到 .sheet--live
   - 内容与《徐诗淇 13538597719 中央民族大学 数字经济 27.1月初到岗
     一周五天 大于六个月.pdf》逐句对齐；改简历 = 改这里
   - 原版 PDF 在 assets/pdf/xushiqi-resume.pdf，可直接下载
   ========================================================= */
window.RESUME_HTML = `
<div class="sheet-head">
  <div class="sheet-head__main">
    <h1>徐诗淇</h1>
    <div class="role">Content × Product · 2027 届</div>
    <div class="sheet-contact">
      <a href="tel:13538597719">13538597719</a>
      <i>·</i>
      <a href="mailto:13538597719@163.com">13538597719@163.com</a>
      <i>·</i>
      <span>北京 · 20 岁</span>
    </div>
    <div class="sheet-avail">2027.1 月初可到岗 · 每周 5 天 · 可实习 6 个月以上</div>
  </div>
  <img class="sheet-photo" src="assets/img/portrait/xushiqi.jpg" alt="徐诗淇证件照" width="480" height="640">
</div>

<section>
  <h2>教育背景 <em>Education</em></h2>
  <div class="row">
    <b>中央民族大学 · 数字经济专业（本科）</b>
    <span>2024.09 — 至今</span>
  </div>
  <p class="sub">GPA 4.05 / 5.0</p>
  <p>核心课程：数字经济概论、数据获取与知识分析、Python 程序设计、统计学、计量经济学、数据库原理</p>
</section>

<section>
  <h2>项目经历 <em>Projects</em></h2>

  <div class="entry">
    <div class="row">
      <b>大学生创新创业训练项目 —— 非物质文化遗产的产业化困境与数字化破局路径</b>
    </div>
    <ul>
      <li>围绕无为剔墨纱灯数字化传播与产业转化项目，参与用户调研、短视频内容策划、文创产品设计及「剔墨纱灯云馆」平台功能规划，搭建「价值升维—公众转化」分析模型。</li>
      <li>项目累计完成 <b>110 份</b>用户问卷调研，「剔墨纱灯云馆」获得 <b>3469 名</b>用户访问、<b>4031 次</b>虚拟互动，虚拟产品购买意向达 <b>1304 次</b>，形成了从内容挖掘、产品转化、平台承接到公众反馈的阶段性实践闭环。</li>
    </ul>
  </div>

  <div class="entry">
    <div class="row">
      <b>青苗计划 —— 创建排湾语智能语音应用数据集</b>
    </div>
    <ul>
      <li>参与排湾语智能语音应用数据集建设，负责音频与文本数据整理、结构化分类及项目文档撰写，协助完成公开教材网站资源采集、双语言文本拆分、音频格式标准化及成果验收流程。</li>
      <li>项目最终构建包含 <b>40 万+ 字符</b>文本、<b>2 万+ 秒</b>音频的排湾语数据集，形成 MP3 / WAV 双格式音频库及标准化数据处理流程。</li>
    </ul>
  </div>

  <div class="entry">
    <div class="row">
      <b>第四届「同心筑梦」寒假招生宣传实践项目 —— 项目组长</b>
    </div>
    <ul>
      <li>担任宣讲团组长，统筹项目策划、团队分工、内容筹备及现场执行，围绕高三学生升学需求，梳理历年招生录取数据，策划院校介绍、专业选择及志愿填报等宣讲内容，开展现场宣讲与互动答疑。</li>
      <li>带领团队完成从前期筹备、宣传物料准备、现场宣讲到后期总结的全流程实践，最终形成招生宣讲 PPT、实践报告书及寒招现场视频等成果。</li>
    </ul>
  </div>
</section>

<section>
  <h2>校园经历 <em>Campus</em></h2>
  <div class="row">
    <b>中央民族大学 团委组织部 · 宣传部委员</b>
    <span>2024.10 — 2026.07</span>
  </div>
  <ul>
    <li>在任期间，主要负责部门的内容运营与活动统筹工作。</li>
    <li>内容运营与视觉设计：负责院级公众号推文的编写与排版，独立完成活动海报、门票等宣传物料设计，并剪辑合唱比赛背景视频，具备从内容生产到视觉呈现的综合能力。</li>
    <li>活动策划与统筹执行：主导编写活动策划案并举办心理剧活动，统筹筹备、现场执行与后期宣传；负责会议、主题活动文字纪要整理。</li>
  </ul>
</section>

<section>
  <h2>荣誉奖项 <em>Honors</em></h2>
  <ul class="honors">
    <li>专业奖学金二等奖</li>
    <li>第 17 届全国大学生数学竞赛 · 非数学 B 类国家三等奖</li>
    <li>大学生科学研究与创业行动计划项目 · 省级奖项</li>
  </ul>
</section>

<section>
  <h2>技能证书 <em>Skills &amp; Certificates</em></h2>
  <dl class="kv">
    <dt>技能</dt>
    <dd>能熟练使用 Excel、MySQL、PowerPoint、Word、可画、秀米、剪映等软件，能独立完成文案撰写、海报设计，掌握基本 Python、Stata 软件使用方法。</dd>
    <dt>证书 / 执照</dt>
    <dd>计算机二级 MS、英语（CET-4）、英语（CET-6）、普通话证书</dd>
  </dl>
</section>
`;
