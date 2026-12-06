/* =========================================================
   简历内容（唯一来源）
   - resume.html 注入到 .sheet
   - index.html 的「关于我 · 画幅」注入到 .sheet--live
   改简历 = 改这里 + 同步 projects.js 里的项目数据
   ========================================================= */
window.RESUME_HTML = `
<div class="sheet-head">
  <div>
    <h1>徐诗淇</h1>
    <div class="role">Content Operation · Product Planning</div>
  </div>
  <div class="sheet-contact">
    13538597719<br>
    13538597719@163.com<br>
    北京 · 20 岁
  </div>
</div>

<section>
  <h2>求职意向 / Objective</h2>
  <p>运营（内容运营 / 用户运营）、产品（产品策划 / 产品运营）方向实习。数字经济专业背景，兼具数据思维、内容创意、用户意识与项目执行能力。<b>2027.1 月初可到岗，每周 5 天，可实习 6 个月以上。</b></p>
</section>

<section>
  <h2>教育背景 / Education</h2>
  <div class="row">
    <b>中央民族大学 · 数字经济（本科）</b>
    <span>2024.09 — 至今</span>
  </div>
  <p style="margin-top:6px">GPA 4.05 / 5.0　·　核心课程：数字经济概论、数据获取与知识分析、Python 程序设计、统计学、计量经济学、数据库原理</p>
</section>

<section>
  <h2>校园经历 / Campus Experience</h2>
  <div class="row">
    <b>中央民族大学 团委组织部 · 宣传部委员</b>
    <span>2024.10 — 2026.07</span>
  </div>
  <ul style="margin-top:6px">
    <li>内容运营与视觉设计：负责院级公众号推文的编写与排版，独立完成活动海报、门票等宣传物料设计，并剪辑合唱比赛背景视频，具备从内容生产到视觉呈现的综合能力；</li>
    <li>活动策划与统筹执行：主导编写活动策划案并举办心理剧活动，统筹筹备、现场执行与后期宣传；负责会议与主题活动文字纪要整理。</li>
  </ul>
</section>

<section>
  <h2>项目经历 / Projects</h2>

  <div class="row">
    <b>非物质文化遗产的产业化困境与数字化破局路径 —— 剔墨纱灯云馆</b>
    <span>省级大创项目 · 2024—2025</span>
  </div>
  <ul style="margin-top:6px">
    <li>参与用户调研、短视频内容策划、文创产品设计及「剔墨纱灯云馆」平台功能规划，搭建「价值升维—公众转化」分析模型；</li>
    <li>项目累计完成 <b>110 份</b>用户问卷调研，「剔墨纱灯云馆」获得 <b>3469 名</b>用户访问、<b>4031 次</b>虚拟互动，虚拟产品购买意向达 <b>1304 次</b>；</li>
    <li>形成从内容挖掘、产品转化、平台承接到公众反馈的阶段性实践闭环，以省级立项结题。</li>
  </ul>

  <div class="row" style="margin-top:16px">
    <b>青苗计划 —— 排湾语智能语音应用数据集建设</b>
    <span>科研项目 · 2024—2025</span>
  </div>
  <ul style="margin-top:6px">
    <li>负责音频与文本数据整理、结构化分类及项目文档撰写，协助完成公开教材网站资源采集、双语文本拆分、音频格式标准化及成果验收；</li>
    <li>最终构建包含 <b>40 万+ 字符</b>文本、<b>2 万+ 秒</b>音频的排湾语数据集，形成 MP3 / WAV 双格式音频库及标准化数据处理流程。</li>
  </ul>

  <div class="row" style="margin-top:16px">
    <b>第四届「同心筑梦」寒假招生宣传实践 —— 项目组长</b>
    <span>东莞市第六高级中学 · 2025</span>
  </div>
  <ul style="margin-top:6px">
    <li>担任宣讲团组长，统筹项目策划、团队分工、内容筹备及现场执行，围绕高三学生升学需求梳理历年招生录取数据，策划院校介绍、专业选择及志愿填报等宣讲内容；</li>
    <li>带领团队完成从前期筹备、宣传物料准备、现场宣讲到后期总结的全流程，最终形成宣讲 PPT、实践报告书及寒招现场视频等成果。</li>
  </ul>
</section>

<section>
  <h2>荣誉奖项 / Honors</h2>
  <ul>
    <li>专业奖学金二等奖</li>
    <li>第 17 届全国大学生数学竞赛 · 非数学 B 类国家三等奖</li>
    <li>大学生科学研究与创业行动计划项目 · 省级奖项</li>
  </ul>
</section>

<section>
  <h2>技能与证书 / Skills &amp; Certificates</h2>
  <dl class="kv">
    <dt>办公与数据</dt><dd>Excel（数据透视 / 函数）、MySQL、Python 基础、Stata 基础、PowerPoint、Word</dd>
    <dt>设计工具</dt><dd>可画、秀米、剪映；能独立完成文案撰写与海报设计</dd>
    <dt>证书</dt><dd>计算机二级 MS、英语 CET-4、英语 CET-6、普通话证书</dd>
  </dl>
</section>

<section>
  <h2>自我评价 / About</h2>
  <p>习惯先理解人、再动手做内容：做项目会先想清楚「谁在看、为什么看、看完做什么」。既能独立完成从调研到落地的完整链路，也能在团队里把分工和时间线盯到位。相信好的运营与产品，都始于对人的理解，成于把细节推到底的耐心。</p>
</section>
`;
