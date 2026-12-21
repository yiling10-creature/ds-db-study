(function () {
  const LS = {
    DONE: "htu_pro_done_v2",
    WRONG: "htu_pro_wrong_v2",
    THEME: "htu_pro_theme_v2",
    XP: "htu_pro_xp_v2",
    ACH: "htu_pro_ach_v2",
    CARDS: "htu_pro_cards_v2",
    EXAM_DATE: "htu_pro_examdate_v2",
    WRITTEN: "htu_pro_written_v2"
  };

  const RANKS = [
    { lv: 1, min: 0, title: "期末备考萌新" },
    { lv: 2, min: 80, title: "指针不迷路新手" },
    { lv: 3, min: 180, title: "链表防断链剑客" },
    { lv: 4, min: 300, title: "KMP 滑窗破译员" },
    { lv: 5, min: 450, title: "二叉树遍历大师" },
    { lv: 6, min: 620, title: "SQL 查询魔法师" },
    { lv: 7, min: 820, title: "3NF 范式洁癖者" },
    { lv: 8, min: 1050, title: "并发封锁守护神" },
    { lv: 9, min: 1320, title: "期末95+预备王者" },
    { lv: 10, min: 1650, title: "408 & F67 双冠战神" }
  ];

  const ACHIEVEMENTS = [
    { id: "ach_first", ico: "🌱", name: "破冰启航", desc: "点亮第 1 个核心知识点" },
    { id: "ach_kmp", ico: "🔍", name: "KMP 破译官", desc: "在实验室玩转 KMP 滑窗动画" },
    { id: "ach_avl", ico: "🌳", name: "AVL 平衡大师", desc: "在实验室亲眼触发 AVL 旋转" },
    { id: "ach_3nf", ico: "🧩", name: "3NF 洁癖患者", desc: "用求解器分析候选码与范式" },
    { id: "ach_tx", ico: "🔥", name: "断电抢救专家", desc: "玩转检查点沙盘或前驱图" },
    { id: "ach_cards", ico: "🃏", name: "速背翻卡达人", desc: "斩杀 5 张以上 3D 记忆卡片" },
    { id: "ach_combo", ico: "⚡", name: "五连击学霸", desc: "自测测验连续答对 5 题" },
    { id: "ach_xp200", ico: "👑", name: "期末预备战神", desc: "累计获得 200 点学习 XP" }
  ];

  const THEMES = [
    { cls: "theme-light", icon: "☀️", name: "晨光书院" },
    { cls: "theme-paper", icon: "📜", name: "护眼羊皮纸" },
    { cls: "theme-dark", icon: "🌙", name: "深海极客" }
  ];

  let state = {
    mode: "home", // home | ds | db | lab | cards | quiz | written | wrong
    chapIdx: 0,
    quizFilter: "ds", // ds | db | mix15
    writtenSub: "ds",
    cardFilter: "all", // all | ds | db | todo
    cardIdx: 0,
    cardFlipped: false,
    combo: 0,
    quizScore: 0,
    quizTried: 0,
    search: "",
    themeIdx: Number(localStorage.getItem(LS.THEME) || 0) % 3,
    done: JSON.parse(localStorage.getItem(LS.DONE) || "{}"),
    wrong: JSON.parse(localStorage.getItem(LS.WRONG) || "{}"),
    xp: Number(localStorage.getItem(LS.XP) || 0),
    ach: JSON.parse(localStorage.getItem(LS.ACH) || "{}"),
    cardsDone: JSON.parse(localStorage.getItem(LS.CARDS) || "{}"),
    writtenSaved: JSON.parse(localStorage.getItem(LS.WRITTEN) || "{}"),
    examDate: localStorage.getItem(LS.EXAM_DATE) || "2027-01-08"
  };

  const mainEl = document.getElementById("mainContent");
  const tocEl = document.getElementById("tocContainer");
  const searchInput = document.getElementById("searchInput");
  const wrongBadge = document.getElementById("wrongBadge");
  const sidebarEl = document.getElementById("sidebar");

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ==================== 撒花粒子与成就弹窗 ==================== */
  function fireConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const cols = ["#2563eb", "#7c3aed", "#16a34a", "#f59e0b", "#ec4899", "#06b6d4"];
    const pieces = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 140,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 10,
      col: cols[Math.floor(Math.random() * cols.length)]
    }));
    let frame = 0;
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot * Math.PI / 180);
        ctx.fillStyle = p.col;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (++frame < 95) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(step);
  }

  function showToast(ico, title, desc) {
    const stack = document.getElementById("toastStack");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<div class="toast-icon">${ico}</div><div><div class="toast-title">${escapeHtml(title)}</div><div class="toast-desc">${escapeHtml(desc)}</div></div>`;
    stack.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transform = "translateY(10px)"; el.style.transition = "all 0.25s"; setTimeout(() => el.remove(), 260); }, 2800);
  }

  function getRank(xp) {
    let cur = RANKS[0], nxt = RANKS[1];
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].min) { cur = RANKS[i]; nxt = RANKS[i + 1] || null; }
    }
    return { cur, nxt };
  }

  function awardXP(amount, reason) {
    const oldLv = getRank(state.xp).cur.lv;
    state.xp += amount;
    localStorage.setItem(LS.XP, String(state.xp));
    const newRank = getRank(state.xp).cur;
    updateHeaderStats();
    if (newRank.lv > oldLv) {
      fireConfetti();
      showToast("🎉", `升级啦！Lv.${newRank.lv} ${newRank.title}`, `刚刚：${reason}（+${amount} XP）`);
    } else {
      showToast("✨", `+${amount} XP`, reason);
    }
    if (state.xp >= 200) unlockAch("ach_xp200");
  }

  function unlockAch(id) {
    if (state.ach[id]) return;
    const obj = ACHIEVEMENTS.find(a => a.id === id);
    if (!obj) return;
    state.ach[id] = true;
    localStorage.setItem(LS.ACH, JSON.stringify(state.ach));
    fireConfetti();
    showToast(obj.ico, `解锁勋章：${obj.name}`, obj.desc);
  }

  function getStats() {
    const dsSecs = [], dbSecs = [];
    window.COURSE_DS.chapters.forEach(c => c.sections.forEach(s => dsSecs.push(s.id)));
    window.COURSE_DB.chapters.forEach(c => c.sections.forEach(s => dbSecs.push(s.id)));
    const dsDone = dsSecs.filter(id => state.done[id]).length;
    const dbDone = dbSecs.filter(id => state.done[id]).length;
    return { dsTotal: dsSecs.length, dsDone, dbTotal: dbSecs.length, dbDone, total: dsSecs.length + dbSecs.length, done: dsDone + dbDone };
  }

  function updateHeaderStats() {
    const st = getStats();
    const pct = st.total ? Math.round((st.done / st.total) * 100) : 0;
    document.getElementById("progressPct").textContent = pct + "%";
    document.getElementById("progressBar").style.width = pct + "%";
    document.getElementById("progressSub").textContent = `已掌握 ${st.done} / ${st.total} 个核心小节`;
    wrongBadge.textContent = Object.keys(state.wrong).length;

    const { cur, nxt } = getRank(state.xp);
    document.getElementById("xpLv").textContent = `Lv.${cur.lv}`;
    document.getElementById("xpVal").textContent = `${state.xp} XP`;
    document.getElementById("rankTitle").textContent = `Lv.${cur.lv} ${cur.title}`;
    if (nxt) {
      const span = nxt.min - cur.min;
      const prog = Math.min(100, Math.round(((state.xp - cur.min) / span) * 100));
      document.getElementById("xpNextSub").textContent = `距下一级还差 ${nxt.min - state.xp} XP`;
      document.getElementById("xpBar").style.width = prog + "%";
    } else {
      document.getElementById("xpNextSub").textContent = "已登顶满级战神！";
      document.getElementById("xpBar").style.width = "100%";
    }

    // Countdown
    const now = new Date();
    const tgt = new Date(state.examDate + "T09:00:00");
    const days = Math.max(0, Math.ceil((tgt - now) / 86400000));
    document.getElementById("countdownText").textContent = days > 0 ? `距期末 ${days} 天` : "期末冲刺日!";
  }

  function renderSidebar() {
    if (state.mode === "ds" || state.mode === "db") {
      const course = state.mode === "db" ? window.COURSE_DB : window.COURSE_DS;
      tocEl.innerHTML = course.chapters.map((ch, idx) => {
        const chDone = ch.sections.filter(s => state.done[s.id]).length;
        return `
          <div class="toc-chap">
            <button class="toc-chap-btn ${idx === state.chapIdx ? "active" : ""}" data-ch="${idx}">
              <span>${ch.shortTitle}</span>
              <span style="font-size:11.5px;color:var(--text-muted)">${chDone}/${ch.sections.length}</span>
            </button>
            <div class="toc-sec-list ${idx === state.chapIdx ? "" : "hidden"}">
              ${ch.sections.map(sec => `
                <button class="toc-sec-btn ${state.done[sec.id] ? "done" : ""}" data-sec="${sec.id}">
                  <span>${state.done[sec.id] ? "●" : "○"}</span>
                  <span>${sec.title}</span>
                </button>`).join("")}
            </div>
          </div>`;
      }).join("");
      tocEl.querySelectorAll(".toc-chap-btn").forEach(btn => {
        btn.onclick = () => { state.chapIdx = Number(btn.dataset.ch); state.search = ""; searchInput.value = ""; render(); window.scrollTo({ top: 0, behavior: "smooth" }); sidebarEl.classList.remove("open"); };
      });
      tocEl.querySelectorAll(".toc-sec-btn").forEach(btn => {
        btn.onclick = () => { const el = document.getElementById("sec-" + btn.dataset.sec); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); sidebarEl.classList.remove("open"); };
      });
    } else if (state.mode === "lab") {
      const labs = [
        ["lab-sort", "1. ⚡ 排序柱状图动画剧场"],
        ["lab-tree", "2. 🌳 AVL / BST 实时画树"],
        ["lab-kmp", "3. 🔍 KMP 滑窗与 next 算器"],
        ["lab-hash", "4. 📦 哈希线性 vs 拉链对比"],
        ["lab-norm", "5. 🧩 候选码与范式求解器"],
        ["lab-tx", "6. 🔥 检查点沙盘与前驱图"]
      ];
      tocEl.innerHTML = labs.map(([id, label], i) => `<div class="toc-chap"><button class="toc-chap-btn ${i === 0 ? "active" : ""}" onclick="document.getElementById('${id}').scrollIntoView({behavior:'smooth'})">${label}</button></div>`).join("");
    } else if (state.mode === "quiz") {
      tocEl.innerHTML = `
        <div class="toc-chap"><button class="toc-chap-btn ${state.quizFilter === "ds" ? "active" : ""}" id="qfDs">📘 数据结构全套（30题）</button></div>
        <div class="toc-chap"><button class="toc-chap-btn ${state.quizFilter === "db" ? "active" : ""}" id="qfDb">🗄️ 数据库原理全套（30题）</button></div>
        <div class="toc-chap"><button class="toc-chap-btn ${state.quizFilter === "mix15" ? "active" : ""}" id="qfMix">⚡ 双科随机15题极速模考</button></div>`;
      document.getElementById("qfDs").onclick = () => { state.quizFilter = "ds"; state.combo = 0; state.quizScore = 0; state.quizTried = 0; render(); };
      document.getElementById("qfDb").onclick = () => { state.quizFilter = "db"; state.combo = 0; state.quizScore = 0; state.quizTried = 0; render(); };
      document.getElementById("qfMix").onclick = () => { state.quizFilter = "mix15"; state.combo = 0; state.quizScore = 0; state.quizTried = 0; render(); };
    } else if (state.mode === "written") {
      tocEl.innerHTML = `
        <div class="toc-chap"><button class="toc-chap-btn ${state.writtenSub === "ds" ? "active" : ""}" id="wsDs">📘 数据结构 8 大必考大题</button></div>
        <div class="toc-chap"><button class="toc-chap-btn ${state.writtenSub === "db" ? "active" : ""}" id="wsDb">🗄️ 数据库原理 8 大必考大题</button></div>`;
      document.getElementById("wsDs").onclick = () => { state.writtenSub = "ds"; render(); };
      document.getElementById("wsDb").onclick = () => { state.writtenSub = "db"; render(); };
    } else if (state.mode === "cards") {
      tocEl.innerHTML = `
        <div class="toc-chap"><button class="toc-chap-btn ${state.cardFilter === "all" ? "active" : ""}" id="cfAll">🃏 全部必背翻卡（44张）</button></div>
        <div class="toc-chap"><button class="toc-chap-btn ${state.cardFilter === "ds" ? "active" : ""}" id="cfDs">📘 只看数据结构（22张）</button></div>
        <div class="toc-chap"><button class="toc-chap-btn ${state.cardFilter === "db" ? "active" : ""}" id="cfDb">🗄️ 只看数据库原理（22张）</button></div>
        <div class="toc-chap"><button class="toc-chap-btn ${state.cardFilter === "todo" ? "active" : ""}" id="cfTodo">🔥 仅刷还没斩杀的卡片</button></div>`;
      [["cfAll", "all"], ["cfDs", "ds"], ["cfDb", "db"], ["cfTodo", "todo"]].forEach(([bid, val]) => {
        document.getElementById(bid).onclick = () => { state.cardFilter = val; state.cardIdx = 0; state.cardFlipped = false; render(); };
      });
    } else {
      tocEl.innerHTML = `
        <div class="callout tip" style="margin:0;font-size:13px">
          <span class="callout-title">高效通关路线建议</span>
          ① 先在两科图文教材里顺着读，每节动笔算随堂例题；<br/>
          ② 卡壳的难点直接进「6大动画实验室」亲手演示；<br/>
          ③ 睡前刷 10 张「3D 翻卡」；<br/>
          ④ 考前刷完 60 道自测 + 16 道大题，期末稳冲 90+！
        </div>`;
    }
  }

  /* ==================== 🏠 总览大厅 ==================== */
  function ringCardHtml(title, done, total, color, targetMode, desc) {
    const pct = total ? Math.round((done / total) * 100) : 0;
    const C = 2 * Math.PI * 32;
    const off = C * (1 - pct / 100);
    return `
      <div class="ring-card" style="cursor:pointer" data-jump="${targetMode}">
        <svg class="ring-svg" viewBox="0 0 80 80">
          <circle class="ring-bg" cx="40" cy="40" r="32"/>
          <circle class="ring-fg" cx="40" cy="40" r="32" stroke="${color}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
        </svg>
        <div>
          <div style="font-weight:800;font-size:16.5px">${title} <span style="color:${color}">${pct}%</span></div>
          <div style="font-size:13px;color:var(--text-muted);margin:3px 0">${desc}</div>
          <div style="font-size:12.5px;font-weight:700">已掌握 ${done} / ${total} 个小节 →</div>
        </div>
      </div>`;
  }

  function renderHome() {
    const st = getStats();
    const unlockedCount = Object.keys(state.ach).length;
    const cardsDoneCount = Object.keys(state.cardsDone).length;
    mainEl.innerHTML = `
      <div class="hero-card">
        <span class="hero-tag">🚀 河师大期末冲刺 × 28考研双核引擎</span>
        <h1>欢迎来到你的专属《数据结构 &amp; 数据库》互动助学工坊！</h1>
        <p>把枯燥教材彻底拆成了大白话图文、28 张高清配图、6 个动态可视化实验室、44 张 3D 记忆翻卡、60 道连击自测和 16 道大题踩分实战。刷完这里，期末拿高分，顺手把 408 数据结构和安大复试 F67 数据库一起打通！</p>
        <div class="hero-meta">
          <span class="meta-badge">🖼️ 28 张高清配图</span>
          <span class="meta-badge">⚡ 6 大动画实验室</span>
          <span class="meta-badge">🃏 44 张 3D 翻卡（已斩杀 ${cardsDoneCount}）</span>
          <span class="meta-badge">🏆 60 道自测 + 16 道大题</span>
          <span class="meta-badge">🎖️ 已解锁勋章 ${unlockedCount} / ${ACHIEVEMENTS.length}</span>
        </div>
      </div>

      <div class="ring-grid">
        ${ringCardHtml("📘 数据结构（8大章）", st.dsDone, st.dsTotal, "#2563eb", "ds", "14张配图 · 衔接 408 第一大科")}
        ${ringCardHtml("🗄️ 数据库原理（7大章）", st.dbDone, st.dbTotal, "#16a34a", "db", "14张配图 · 衔接安大复试 F67")}
      </div>

      <div class="dash-grid">
        <div class="dash-card" data-jump="lab">
          <div class="dash-icon">⚡</div>
          <h3>6 大动画交互实验室</h3>
          <p>排序柱状图动画、AVL 实时画树旋转、KMP 滑窗、哈希对比、候选码自动求解器、检查点沙盘与 SVG 前驱图！</p>
        </div>
        <div class="dash-card" data-jump="cards">
          <div class="dash-icon">🃏</div>
          <h3>44 张 3D 速背翻卡</h3>
          <p>丝滑 3D 翻面动画 + 键盘快捷键，把所有必背口诀、公式、SQL 陷阱压成 10 秒一张卡，躺着也能背！</p>
        </div>
        <div class="dash-card" data-jump="quiz">
          <div class="dash-icon">🏆</div>
          <h3>60 题连击闯关自测</h3>
          <p>支持按科刷题或双科随机 15 题极速模考，连击 Combo 加经验，错题自动飞进错题本！</p>
        </div>
        <div class="dash-card" data-jump="written">
          <div class="dash-icon">✍️</div>
          <h3>16 道大题手写实战</h3>
          <p>模拟真实期末应用题/SQL/代码大题：在线打草稿 + 逐条阅卷踩分点自评，彻底克服怕写大题！</p>
        </div>
      </div>

      <div class="section-card">
        <div class="sec-head" style="margin-bottom:14px">
          <h2>🎖️ 我的期末通关勋章墙（${unlockedCount} / ${ACHIEVEMENTS.length}）</h2>
          <span style="font-size:13px;color:var(--text-muted)">探索教材、实验室、翻卡与测验自动点亮</span>
        </div>
        <div class="badge-grid">
          ${ACHIEVEMENTS.map(a => `
            <div class="ach-card ${state.ach[a.id] ? "unlocked" : ""}">
              <div class="ach-ico">${a.ico}</div>
              <div class="ach-name">${a.name}</div>
              <div class="ach-desc">${a.desc}</div>
            </div>`).join("")}
        </div>
      </div>
    `;
    mainEl.querySelectorAll("[data-jump]").forEach(el => {
      el.onclick = () => switchMode(el.dataset.jump);
    });
  }

  /* ==================== 📘 课程正文渲染 ==================== */
  function renderSectionCard(sec) {
    const isDone = !!state.done[sec.id];
    const figsHtml = (sec.figures || []).map(f => `
      <div class="figure-box">
        <img src="${f.src}" alt="${escapeHtml(f.caption)}" data-caption="${escapeHtml(f.caption)}" />
        <div class="figure-cap">${f.caption}（点击图片可全屏放大）</div>
      </div>`).join("");

    const exHtml = (sec.examples || []).map((ex, i) => `
      <div class="example-box">
        <div class="example-header">
          <span>💡 随堂例题 ${i + 1}：${ex.title}</span>
          <span style="font-size:12px;opacity:0.85">先动笔想 30 秒再展开</span>
        </div>
        <div class="example-body">
          <div class="prose">${ex.question}</div>
          <div class="example-actions">
            ${ex.hint ? `<button class="btn js-hint-btn">给个思路提示</button>` : ""}
            <button class="btn primary js-sol-btn">展开完整手把手解析</button>
          </div>
          ${ex.hint ? `<div class="example-hint hidden"><strong>思路提示：</strong>${ex.hint}</div>` : ""}
          <div class="example-sol hidden"><strong>完整解答：</strong><div class="prose" style="margin-top:6px">${ex.solution}</div></div>
        </div>
      </div>`).join("");

    return `
      <article class="section-card" id="sec-${sec.id}">
        <div class="sec-head">
          <h2>${sec.title}</h2>
          <button class="master-btn ${isDone ? "done" : ""}" data-done-id="${sec.id}">
            ${isDone ? "✓ 已掌握 (+25XP)" : "○ 标记已掌握"}
          </button>
        </div>
        <div class="prose">${sec.body}</div>
        ${figsHtml}
        ${exHtml}
      </article>`;
  }

  function bindArticleEvents() {
    mainEl.querySelectorAll(".master-btn").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.doneId;
        if (state.done[id]) {
          delete state.done[id];
        } else {
          state.done[id] = true;
          awardXP(25, "掌握核心知识点");
          unlockAch("ach_first");
        }
        localStorage.setItem(LS.DONE, JSON.stringify(state.done));
        updateHeaderStats();
        renderSidebar();
        btn.classList.toggle("done", !!state.done[id]);
        btn.textContent = state.done[id] ? "✓ 已掌握 (+25XP)" : "○ 标记已掌握";
      };
    });
    mainEl.querySelectorAll(".js-hint-btn").forEach(btn => {
      btn.onclick = () => {
        const b = btn.closest(".example-body").querySelector(".example-hint");
        b.classList.toggle("hidden");
        btn.textContent = b.classList.contains("hidden") ? "给个思路提示" : "收起提示";
      };
    });
    mainEl.querySelectorAll(".js-sol-btn").forEach(btn => {
      btn.onclick = () => {
        const b = btn.closest(".example-body").querySelector(".example-sol");
        b.classList.toggle("hidden");
        btn.textContent = b.classList.contains("hidden") ? "展开完整手把手解析" : "收起解析";
      };
    });
    mainEl.querySelectorAll(".figure-box img").forEach(img => {
      img.onclick = () => {
        document.getElementById("lightboxImg").src = img.src;
        document.getElementById("lightboxCaption").textContent = img.dataset.caption || "";
        document.getElementById("lightbox").classList.remove("hidden");
      };
    });
  }

  function renderChapter() {
    const course = state.mode === "db" ? window.COURSE_DB : window.COURSE_DS;
    const ch = course.chapters[state.chapIdx];
    const prev = state.chapIdx > 0 ? course.chapters[state.chapIdx - 1] : null;
    const next = state.chapIdx < course.chapters.length - 1 ? course.chapters[state.chapIdx + 1] : null;
    mainEl.innerHTML = `
      <div class="hero-card">
        <span class="hero-tag">${course.name} · 第 ${state.chapIdx + 1} / ${course.chapters.length} 章</span>
        <h1>${ch.title}</h1>
        <p>${ch.intro}</p>
        ${ch.weight ? `<div class="hero-meta"><span class="meta-badge">🎯 ${ch.weight}</span></div>` : ""}
      </div>
      ${ch.sections.map(renderSectionCard).join("")}
      <div class="chap-nav">
        ${prev ? `<button class="btn" id="prevChapBtn">← 上一章：${prev.shortTitle}</button>` : `<span></span>`}
        ${next ? `<button class="btn primary" id="nextChapBtn">下一章：${next.shortTitle} →</button>` : `<button class="btn primary" id="goQuizBtn">全书完结！进入 30 题闯关测验 →</button>`}
      </div>`;
    bindArticleEvents();
    if (prev) document.getElementById("prevChapBtn").onclick = () => { state.chapIdx--; render(); window.scrollTo({ top: 0, behavior: "smooth" }); };
    if (next) document.getElementById("nextChapBtn").onclick = () => { state.chapIdx++; render(); window.scrollTo({ top: 0, behavior: "smooth" }); };
    const goQ = document.getElementById("goQuizBtn");
    if (goQ) goQ.onclick = () => { state.quizFilter = state.mode; switchMode("quiz"); };
  }

  /* ==================== 🃏 3D 抽认卡 ==================== */
  function getFilteredCards() {
    const all = [...window.COURSE_DS.flashcards, ...window.COURSE_DB.flashcards];
    if (state.cardFilter === "ds") return window.COURSE_DS.flashcards;
    if (state.cardFilter === "db") return window.COURSE_DB.flashcards;
    if (state.cardFilter === "todo") return all.filter(c => !state.cardsDone[c.id]);
    return all;
  }

  function renderCards() {
    const cards = getFilteredCards();
    if (state.cardIdx >= cards.length) state.cardIdx = 0;
    const cur = cards[state.cardIdx];
    const doneCnt = Object.keys(state.cardsDone).length;
    mainEl.innerHTML = `
      <div class="hero-card">
        <span class="hero-tag">🃏 3D 翻转记忆卡片（已斩杀 ${doneCnt} / 44 张）</span>
        <h1>睡前 10 分钟速背：把高频公式与口诀焊进脑子</h1>
        <p>点击卡片（或按键盘 <strong>空格键</strong>）3D 翻转查看答案，按 <strong>← / →</strong> 切换下一张。彻底背熟的点「秒懂斩杀」涨经验！</p>
      </div>
      ${cur ? `
        <div style="text-align:center;font-weight:700;color:var(--text-muted);font-size:14px">
          第 ${state.cardIdx + 1} / ${cards.length} 张 ${state.cardsDone[cur.id] ? "· <span style='color:var(--green)'>✓ 已斩杀</span>" : ""}
        </div>
        <div class="flash-stage">
          <div id="flashCard" class="flash-card ${state.cardFlipped ? "flipped" : ""}">
            <div class="flash-face flash-front">
              <span class="flash-badge">${cur.tag}</span>
              <div class="flash-q">${cur.q}</div>
              <div style="margin-top:20px;font-size:12.5px;color:var(--text-muted)">点击卡片或按空格翻面看答案 ↻</div>
            </div>
            <div class="flash-face flash-back">
              <span class="flash-badge" style="color:var(--green)">参考记忆口诀</span>
              <div class="flash-a">${cur.a}</div>
            </div>
          </div>
        </div>
        <div class="flash-controls">
          <button class="btn" id="cardPrev">◀ 上一张</button>
          <button class="btn" id="cardFlipBtn">↻ 翻转卡片 (空格)</button>
          <button class="btn green" id="cardKill">✓ 秒懂，斩杀！(+8 XP)</button>
          <button class="btn warn" id="cardAgain">🔥 还没熟，留着再背</button>
          <button class="btn" id="cardNext">下一张 ▶</button>
        </div>` : `<div class="section-card" style="text-align:center">🎉 太强了！当前筛选下的卡片已经全部斩杀完毕！点左侧切换「全部必背翻卡」可以再复盘。</div>`}
    `;
    if (!cur) return;
    const toggleFlip = () => { state.cardFlipped = !state.cardFlipped; document.getElementById("flashCard").classList.toggle("flipped", state.cardFlipped); };
    document.getElementById("flashCard").onclick = toggleFlip;
    document.getElementById("cardFlipBtn").onclick = toggleFlip;
    document.getElementById("cardPrev").onclick = () => { state.cardIdx = (state.cardIdx - 1 + cards.length) % cards.length; state.cardFlipped = false; renderCards(); };
    document.getElementById("cardNext").onclick = () => { state.cardIdx = (state.cardIdx + 1) % cards.length; state.cardFlipped = false; renderCards(); };
    document.getElementById("cardKill").onclick = () => {
      if (!state.cardsDone[cur.id]) {
        state.cardsDone[cur.id] = true;
        localStorage.setItem(LS.CARDS, JSON.stringify(state.cardsDone));
        awardXP(8, `斩杀记忆卡：${cur.tag}`);
        if (Object.keys(state.cardsDone).length >= 5) unlockAch("ach_cards");
      }
      state.cardIdx = (state.cardIdx + 1) % Math.max(1, getFilteredCards().length);
      state.cardFlipped = false;
      renderCards();
    };
    document.getElementById("cardAgain").onclick = () => {
      delete state.cardsDone[cur.id];
      localStorage.setItem(LS.CARDS, JSON.stringify(state.cardsDone));
      state.cardIdx = (state.cardIdx + 1) % cards.length;
      state.cardFlipped = false;
      renderCards();
    };
  }

  /* ==================== 🏆 连击闯关测验与错题本 ==================== */
  function renderQuiz(list, title, subtitle) {
    mainEl.innerHTML = `
      <div class="hero-card">
        <span class="hero-tag">${state.mode === "wrong" ? "📌 专属错题本复盘" : "🏆 期末高频连击自测"}</span>
        <h1>${title}</h1>
        <p>${subtitle}</p>
      </div>
      ${state.mode === "quiz" ? `
        <div class="quiz-bar">
          <div>本轮进度：<strong id="qStatProg">0 / ${list.length}</strong> ｜ 答对：<strong id="qStatRight" style="color:var(--green)">0</strong></div>
          <div class="combo-badge" id="qStatCombo">🔥 当前连击：0 Combo</div>
          <button class="btn" id="qResetBtn">重置本轮重新刷</button>
        </div>` : ""}
      ${list.length ? list.map((q, idx) => `
        <div class="quiz-item" data-qid="${q.id}">
          <div class="quiz-q">${idx + 1}. ${q.q}</div>
          <div class="quiz-opts">
            ${q.options.map((opt, oi) => `<div class="quiz-opt" data-oi="${oi}"><strong>${"ABCD"[oi]}.</strong> <span>${opt}</span></div>`).join("")}
          </div>
          <div class="quiz-exp hidden">
            <div><strong>正确答案：${"ABCD"[q.ans]}</strong></div>
            <div style="margin-top:4px">${q.exp}</div>
            <div style="margin-top:8px"><button class="btn js-wrong-toggle" data-qid="${q.id}">${state.wrong[q.id] ? "从错题本移除" : "手动收藏进错题本"}</button></div>
          </div>
        </div>`).join("") : `<div class="section-card">错题本目前空空如也！去「闯关测验」挑一套题试试身手，答错的题会自动收进这里。</div>`}
    `;

    const resetBtn = document.getElementById("qResetBtn");
    if (resetBtn) resetBtn.onclick = () => { state.combo = 0; state.quizScore = 0; state.quizTried = 0; render(); };

    mainEl.querySelectorAll(".quiz-item").forEach(card => {
      const qid = card.dataset.qid;
      const qObj = list.find(x => x.id === qid);
      const opts = card.querySelectorAll(".quiz-opt");
      const exp = card.querySelector(".quiz-exp");
      const wBtn = card.querySelector(".js-wrong-toggle");

      opts.forEach(optEl => {
        optEl.onclick = () => {
          if (card.dataset.answered) return;
          card.dataset.answered = "1";
          const picked = Number(optEl.dataset.oi);
          state.quizTried++;
          if (picked === qObj.ans) {
            optEl.classList.add("correct");
            state.quizScore++;
            state.combo++;
            awardXP(12, `答对自测题（${state.combo} 连击！）`);
            if (state.combo >= 5) unlockAch("ach_combo");
          } else {
            optEl.classList.add("wrong");
            opts[qObj.ans].classList.add("correct");
            state.combo = 0;
            state.wrong[qid] = qObj;
            localStorage.setItem(LS.WRONG, JSON.stringify(state.wrong));
            updateHeaderStats();
            wBtn.textContent = "已自动加入错题本（点此移除）";
          }
          if (state.mode === "quiz") {
            document.getElementById("qStatProg").textContent = `${state.quizTried} / ${list.length}`;
            document.getElementById("qStatRight").textContent = state.quizScore;
            document.getElementById("qStatCombo").textContent = `🔥 当前连击：${state.combo} Combo`;
          }
          exp.classList.remove("hidden");
        };
      });

      wBtn.onclick = () => {
        if (state.wrong[qid]) { delete state.wrong[qid]; wBtn.textContent = "手动收藏进错题本"; }
        else { state.wrong[qid] = qObj; wBtn.textContent = "从错题本移除"; }
        localStorage.setItem(LS.WRONG, JSON.stringify(state.wrong));
        updateHeaderStats();
        if (state.mode === "wrong") render();
      };
    });
  }

  /* ==================== ✍️ 16 道大题手写实战（配草稿区与踩分自评） ==================== */
  function renderWritten() {
    const course = state.writtenSub === "db" ? window.COURSE_DB : window.COURSE_DS;
    mainEl.innerHTML = `
      <div class="hero-card">
        <span class="hero-tag">✍️ ${course.name} · 8 道期末压轴大题实战区</span>
        <h1>别光用眼睛看！在下面敲出你的步骤、SQL 或代码，再按阅卷踩分点自评</h1>
        <p>你的草稿会自动保存在本地。每道题勾完阅卷踩分点就能领 +20 XP，考前把这 16 道大题亲手过一遍，大题基本全稳！</p>
      </div>
      ${course.written.map(w => {
        const saved = state.writtenSaved[w.id] || { draft: "", checks: [] };
        return `
          <div class="section-card" data-wid="${w.id}">
            <div class="sec-head">
              <h2>${w.title}</h2>
              <span class="meta-badge" style="color:var(--primary)">${saved.done ? "✓ 已自评过" : "待实战"}</span>
            </div>
            <div class="prose"><p>${w.question}</p></div>
            <textarea class="scratch-area js-draft" placeholder="在这里写下你的手算步骤、关系代数、SQL 语句或 C 代码（自动保存）...">${escapeHtml(saved.draft || "")}</textarea>
            <div class="example-actions">
              <button class="btn primary js-w-reveal">展开参考答案 &amp; 阅卷踩分点</button>
            </div>
            <div class="js-w-panel hidden" style="margin-top:14px">
              <div class="example-sol" style="margin-top:0">
                <strong>参考答案：</strong>
                <div class="prose" style="margin-top:6px">${w.answer}</div>
              </div>
              <div style="margin-top:12px;font-weight:800;font-size:14.5px">📋 阅卷踩分点自评（做到哪条勾哪条）：</div>
              <ul class="rubric-list">
                ${w.rubric.map((r, ri) => `
                  <li>
                    <input type="checkbox" class="js-rubric" data-ri="${ri}" ${(saved.checks || []).includes(ri) ? "checked" : ""}/>
                    <span>${r}</span>
                  </li>`).join("")}
              </ul>
              <button class="btn green js-w-finish">完成本题自评（+20 XP）</button>
            </div>
          </div>`;
      }).join("")}
    `;

    mainEl.querySelectorAll("[data-wid]").forEach(card => {
      const wid = card.dataset.wid;
      const saveCard = () => {
        const draft = card.querySelector(".js-draft").value;
        const checks = [...card.querySelectorAll(".js-rubric:checked")].map(c => Number(c.dataset.ri));
        const prev = state.writtenSaved[wid] || {};
        state.writtenSaved[wid] = { ...prev, draft, checks };
        localStorage.setItem(LS.WRITTEN, JSON.stringify(state.writtenSaved));
      };
      card.querySelector(".js-draft").oninput = saveCard;
      card.querySelectorAll(".js-rubric").forEach(cb => cb.onchange = saveCard);
      card.querySelector(".js-w-reveal").onclick = (e) => {
        const p = card.querySelector(".js-w-panel");
        p.classList.toggle("hidden");
        e.target.textContent = p.classList.contains("hidden") ? "展开参考答案 & 阅卷踩分点" : "收起参考答案";
      };
      card.querySelector(".js-w-finish").onclick = () => {
        saveCard();
        if (!state.writtenSaved[wid].done) {
          state.writtenSaved[wid].done = true;
          localStorage.setItem(LS.WRITTEN, JSON.stringify(state.writtenSaved));
          awardXP(20, "完成一道期末大题实战自评");
          card.querySelector(".meta-badge").textContent = "✓ 已自评过";
        } else {
          showToast("👍", "自评已保存", "继续攻克下一道大题吧！");
        }
      };
    });
  }

  /* ==================== 🔍 全局搜索 ==================== */
  function renderSearch(q) {
    const kw = q.trim().toLowerCase();
    const hits = [];
    [["数据结构", window.COURSE_DS], ["数据库原理", window.COURSE_DB]].forEach(([sub, course]) => {
      course.chapters.forEach(ch => {
        ch.sections.forEach(sec => {
          const txt = (sec.title + " " + sec.body + " " + (sec.examples || []).map(e => e.title + e.question + e.solution).join(" ")).toLowerCase();
          if (txt.includes(kw)) hits.push({ sub, chTitle: ch.shortTitle, sec });
        });
      });
    });
    mainEl.innerHTML = `
      <div class="hero-card">
        <span class="hero-tag">🔍 全站即时检索</span>
        <h1>关键词「${escapeHtml(q)}」命中 ${hits.length} 个核心知识点</h1>
        <p>清空顶部搜索框即可回到原页面。</p>
      </div>
      ${hits.length ? hits.map(h => `<div style="font-size:12.5px;color:var(--primary);font-weight:800;margin:0 0 6px 4px">${h.sub} · ${h.chTitle}</div>${renderSectionCard(h.sec)}`).join("") : `<div class="section-card">没搜到，换个短词试试（如 <code>KMP</code>、<code>AVL</code>、<code>哈夫曼</code>、<code>范式</code>、<code>索引</code>、<code>幻读</code>、<code>检查点</code>）。</div>`}
    `;
    bindArticleEvents();
  }

  function switchMode(m) {
    state.mode = m;
    state.chapIdx = 0;
    state.search = "";
    searchInput.value = "";
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === m));
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render() {
    updateHeaderStats();
    renderSidebar();
    if (state.search.trim()) { renderSearch(state.search); return; }
    if (state.mode === "home") renderHome();
    else if (state.mode === "ds" || state.mode === "db") renderChapter();
    else if (state.mode === "lab") window.renderInteractiveLabs(mainEl, { escapeHtml, awardXP, unlockAch });
    else if (state.mode === "cards") renderCards();
    else if (state.mode === "written") renderWritten();
    else if (state.mode === "quiz") {
      let list, title;
      if (state.quizFilter === "ds") { list = window.COURSE_DS.quiz; title = "数据结构 · 30 道高频闯关测验"; }
      else if (state.quizFilter === "db") { list = window.COURSE_DB.quiz; title = "数据库原理 · 30 道高频闯关测验"; }
      else {
        const pool = [...window.COURSE_DS.quiz, ...window.COURSE_DB.quiz];
        list = pool.sort(() => Math.random() - 0.5).slice(0, 15);
        title = "⚡ 双科随机 15 题极速模考";
      }
      renderQuiz(list, title, "点击选项立刻批改并弹出解析，连续答对 5 题解锁「五连击学霸」勋章，错题自动收入错题本！");
    } else if (state.mode === "wrong") {
      const list = Object.values(state.wrong);
      renderQuiz(list, `📌 我的专属错题本（共 ${list.length} 题）`, "考前专门清零这些错题，每彻底搞懂一道可以点按钮移出。");
    }
  }

  /* ==================== 全局事件与主题绑定 ==================== */
  document.querySelectorAll(".tab-btn").forEach(btn => btn.onclick = () => switchMode(btn.dataset.mode));
  document.getElementById("brandHome").onclick = () => switchMode("home");
  searchInput.oninput = () => { state.search = searchInput.value; render(); };
  document.getElementById("menuToggle").onclick = () => sidebarEl.classList.toggle("open");
  document.getElementById("xpChip").onclick = () => switchMode("home");

  // 3 主题切换
  function applyTheme() {
    const t = THEMES[state.themeIdx];
    document.body.classList.remove("theme-light", "theme-paper", "theme-dark");
    document.body.classList.add(t.cls);
    document.getElementById("themeToggle").textContent = t.icon;
  }
  applyTheme();
  document.getElementById("themeToggle").onclick = () => {
    state.themeIdx = (state.themeIdx + 1) % THEMES.length;
    localStorage.setItem(LS.THEME, String(state.themeIdx));
    applyTheme();
    showToast(THEMES[state.themeIdx].icon, `已切换主题：${THEMES[state.themeIdx].name}`, "随时可再点击切换");
  };

  // 字号 & 沉浸专注模式
  document.getElementById("fontToggle").onclick = (e) => {
    const on = document.body.classList.toggle("large-font");
    e.target.textContent = on ? "A-" : "A+";
  };
  document.getElementById("focusToggle").onclick = () => {
    document.getElementById("appLayout").classList.toggle("focus-mode");
  };

  // 自定义考试倒计时
  document.getElementById("countdownBtn").onclick = () => {
    const v = prompt("请输入你的期末考试日期（格式 YYYY-MM-DD）：", state.examDate);
    if (v && /^\d{4}-\d{2}-\d{2}$/.test(v.trim())) {
      state.examDate = v.trim();
      localStorage.setItem(LS.EXAM_DATE, state.examDate);
      updateHeaderStats();
    }
  };

  // 顶部滚动进度条
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0;
    document.getElementById("scrollProgressFill").style.width = pct + "%";
  });

  // 键盘快捷键（灯箱 ESC + 翻卡空格与左右切卡）
  const lb = document.getElementById("lightbox");
  document.getElementById("lightboxClose").onclick = () => lb.classList.add("hidden");
  lb.querySelector(".lightbox-backdrop").onclick = () => lb.classList.add("hidden");
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") lb.classList.add("hidden");
    if (state.mode === "cards" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      if (e.code === "Space") { e.preventDefault(); const b = document.getElementById("cardFlipBtn"); if (b) b.click(); }
      else if (e.key === "ArrowLeft") { const b = document.getElementById("cardPrev"); if (b) b.click(); }
      else if (e.key === "ArrowRight") { const b = document.getElementById("cardNext"); if (b) b.click(); }
    }
  });

  render();
})();
