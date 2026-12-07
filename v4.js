/* =========================================================
   v4.js — 画幅开合、作品渲染、筛选、灯箱
   ========================================================= */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------- 数据渲染 ---------------- */
  var grid = $("#worksGrid");
  var list = [];

  (window.WORKS || []).forEach(function (w) {
    list.push(w);
    var el;
    if (w.cat === "article") {
      el = document.createElement("a");
      el.className = "work work--article";
      el.href = w.href || "#";
      el.target = "_blank";
      el.rel = "noopener";
      el.innerHTML =
        (w.cover
          ? '<img class="cover" src="' + w.cover + '" alt="' + (w.real || w.title) +
            '" loading="lazy" decoding="async">'
          : "") +
        '<span class="body">' +
          '<span class="no">' + String(list.length).padStart(2, "0") + "</span>" +
          '<span class="t">' + w.title + "</span>" +
          (w.real ? '<span class="real">' + w.real + "</span>" : "") +
          '<span class="go">阅读原文 ↗</span>' +
        "</span>";
    } else {
      el = document.createElement("a");
      el.className = "work";
      el.href = w.src;
      el.setAttribute("data-full", w.src);
      el.setAttribute("data-cap", w.title + " · " + (w.meta || ""));
      el.innerHTML =
        '<img src="' + w.src + '" alt="' + w.title + '" loading="lazy">' +
        "<figcaption>" + w.title + "</figcaption>";
    }
    el.setAttribute("data-cat", w.cat);
    el.setAttribute("data-idx", list.length - 1);
    grid.appendChild(el);
  });

  var bgrid = $("#behindGrid");
  (window.BEHIND || []).forEach(function (b, i) {
    var f = document.createElement("figure");
    f.innerHTML =
      '<img src="' + b.src + '" alt="' + b.title + '" loading="lazy">' +
      "<figcaption><span>" + b.title + "</span><i>" + String(i + 1).padStart(2, "0") + "</i></figcaption>";
    f.querySelector("img").addEventListener("click", function () {
      openLb(b.src, b.title);
    });
    bgrid.appendChild(f);
  });

  /* ---------------- 筛选 / 视图 ---------------- */
  var filters = $("#filters");
  var curF = "all", curV = "grid";

  function applyFilter() {
    $$(".work", grid).forEach(function (w) {
      var ok = curF === "all" || w.getAttribute("data-cat") === curF;
      w.style.display = ok ? "" : "none";
    });
    grid.classList.toggle("is-arc", curV === "arc");
    // 手机端：摄影 / 推文用两列，海报与物料保持单列（宽图看细节）
    grid.classList.toggle("cols2", curF === "photo" || curF === "article");
    grid.classList.toggle("cols1", curF === "poster" || curF === "material");
    if (curV === "arc") layoutArc();
  }

  function isNarrow() { return window.innerWidth <= 620; }

  function layoutArc() {
    var items = $$(".work", grid).filter(function (w) { return w.style.display !== "none"; });
    var n = items.length;
    if (!n) return;
    if (isNarrow()) { items.forEach(function (el) { el.style.transform = ""; }); return; }
    items.forEach(function (el, i) {
      var t = n === 1 ? 0.5 : i / (n - 1);          // 0 → 1
      var x = t - 0.5;                                 // -0.5 → 0.5
      var y = Math.cos(x * Math.PI * 1.12) * -1;       // 弧线
      var rot = x * 14;
      el.style.transform = "translateY(" + (y * 58).toFixed(1) + "px) rotate(" + rot.toFixed(1) + "deg)";
    });
  }

  if (filters) {
    filters.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.hasAttribute("data-f")) {
        curF = b.getAttribute("data-f");
        $$("button[data-f]", filters).forEach(function (x) { x.classList.toggle("on", x === b); });
      } else if (b.hasAttribute("data-v")) {
        curV = b.getAttribute("data-v");
        $$("button[data-v]", filters).forEach(function (x) { x.classList.toggle("on", x === b); });
      }
      applyFilter();
    });
  }
  applyFilter();

  /* ---------------- 画幅 ---------------- */
  var canvas = $("#canvas"), scroller = $("#scroll");
  var barTitle = $("#barTitle"), barEn = $("#barEn"), barCount = $("#barCount"), barDot = $("#barDot");
  var panels = { projects: "01", works: "02", behind: "03", about: "04" };
  var order = ["projects", "works", "behind", "about"];
  var current = null;

  function openPanel(id, push) {
    if (!panels[id]) id = "projects";
    current = id;
    $$(".panel").forEach(function (p) {
      p.classList.toggle("on", p.getAttribute("data-panel") === id);
    });
    var meta = (window.SECTIONS || {})[id] || {};
    barTitle.textContent = meta.title || id;
    barEn.textContent = meta.en || "";
    barCount.textContent = panels[id] + " / 04";
    barDot.style.background = meta.color || "var(--coral)";
    canvas.classList.add("on");
    canvas.setAttribute("aria-hidden", "false");
    document.documentElement.style.overflow = "hidden";
    scroller.scrollTop = 0;
    if (push !== false) history.replaceState(null, "", "#" + id);
  }

  function closePanel() {
    canvas.classList.remove("on");
    canvas.setAttribute("aria-hidden", "true");
    document.documentElement.style.overflow = "";
    current = null;
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  }

  $$(".bucket").forEach(function (b) {
    b.addEventListener("click", function () { openPanel(b.getAttribute("data-part")); });
  });
  $("#close").addEventListener("click", closePanel);
  canvas.addEventListener("mousedown", function (e) { if (e.target === canvas) closePanel(); });

  $$("[data-goto]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      openPanel(a.getAttribute("data-goto"));
    });
  });

  document.addEventListener("keydown", function (e) {
    if (lb.classList.contains("on")) return;
    if (e.key === "Escape" && current) closePanel();
    if (current && /^[1-4]$/.test(e.key)) openPanel(order[parseInt(e.key, 10) - 1]);
  });

  var startTab = (location.hash || "").replace("#", "");
  if (panels[startTab]) openPanel(startTab, false);


  var wasNarrow = isNarrow();
  window.addEventListener("resize", function () {
    var now = isNarrow();
    if (now !== wasNarrow) { wasNarrow = now; applyFilter(); }
  }, { passive: true });

  /* ---------------- 灯箱 ---------------- */
  var lb = $("#lb"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  var lbItems = [], lbIndex = 0;

  function collect() {
    lbItems = $$(".work img", grid).filter(function (im) {
      return im.closest(".work").style.display !== "none";
    });
  }
  function showLb(i) {
    if (!lbItems.length) return;
    lbIndex = (i + lbItems.length) % lbItems.length;
    var im = lbItems[lbIndex];
    lbImg.src = im.getAttribute("src");
    lbImg.alt = im.getAttribute("alt") || "";
    lbCap.textContent = ((im.closest(".work").getAttribute("data-cap") || im.alt || "") + "  ·  " + (lbIndex + 1) + " / " + lbItems.length);
  }
  function openLb(src, title) {
    collect();
    if (src) {
      var hit = lbItems.findIndex(function (im) { return im.getAttribute("src") === src; });
      lbItems = hit >= 0 ? lbItems : [];
      lbIndex = hit >= 0 ? hit : 0;
      if (hit < 0) { lbImg.src = src; lbCap.textContent = title || ""; }
      else showLb(hit);
    } else showLb(0);
    lb.classList.add("on");
  }
  function closeLb() { lb.classList.remove("on"); }

  grid.addEventListener("click", function (e) {
    var img = e.target.closest(".work img");
    if (!img) return;
    e.preventDefault();
    openLb(img.getAttribute("src"), img.getAttribute("alt"));
  });
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", function () { showLb(lbIndex - 1); });
  $("#lbNext").addEventListener("click", function () { showLb(lbIndex + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("on")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showLb(lbIndex - 1);
    if (e.key === "ArrowRight") showLb(lbIndex + 1);
  });

  /* ---------------- 指针视差（桌面、克制的 ±6px） ---------------- */
  (function parallax() {
    var stage = document.querySelector(".stage");
    var row = stage && stage.querySelector(".buckets");
    if (!stage || !row) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    function tick() {
      cx += (tx - cx) * 0.10;
      cy += (ty - cy) * 0.10;
      row.style.transform = "translate3d(" + cx.toFixed(2) + "px," + cy.toFixed(2) + "px,0)";
      if (Math.abs(tx - cx) > 0.08 || Math.abs(ty - cy) > 0.08) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = null;
        if (!tx && !ty) row.style.transform = "";
      }
    }
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * -9;
      ty = ((e.clientY - r.top) / r.height - 0.5) * -5;
      if (!raf) raf = requestAnimationFrame(tick);
    });
    stage.addEventListener("pointerleave", function () {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    });
  })();

  /* ---------------- 画幅内容分批入场 ---------------- */
  (function stagger() {
    var canvas = document.querySelector(".canvas");
    if (!canvas) return;
    var fired = false;
    canvas.addEventListener("animationend", function (e) {
      if (e.target !== canvas) return;
      if (!canvas.classList.contains("on")) return;
      if (e.animationName !== "veilin" || fired) return;
      fired = true;
      var items = canvas.querySelectorAll(".pcard, .work, .behind figure, .abox");
      items.forEach(function (el, i) {
        el.style.animation = "none";
        void el.offsetWidth;
        el.style.animation = "cardIn .5s cubic-bezier(.22,.8,.3,1) both";
        el.style.animationDelay = Math.min(i * 45, 420) + "ms";
      });
    });
    canvas.addEventListener("transitionend", function () {
      if (!canvas.classList.contains("on")) fired = false;
    });
  })();

  /* ---------------- 简历注入 ---------------- */
  document.querySelectorAll("[data-resume]").forEach(function (el) {
    if (!window.RESUME_HTML) return;
    el.innerHTML = window.RESUME_HTML;
  });

})();
