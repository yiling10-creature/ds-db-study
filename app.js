(function () {
  const LS = {
    DONE: "htu_pro_done_v2",
    WRONG: "htu_pro_wrong_v2",
    THEME: "htu_pro_theme_v2",
    XP: "htu_pro_xp_v2",
    ACH: "htu_pro_ach_v2",
    CARDS: "htu_pro_cards_v2",
    EXAM_DATE: "htu_pro_examdate_v2",
    WRITTEN: "htu_pro_written_v2",
    NOTES: "htu_pro_notes_v2"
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
    { id: "ach_sql", ico: "💻", name: "SQL 实战高手", desc: "在 SQL 沙盒中亲手通关一道查询题" },
    { id: "ach_cards", ico: "🃏", name: "速背翻卡达人", desc: "斩杀 5 张以上 3D 记忆卡片" },
    { id: "ach_combo", ico: "⚡", name: "五连击学霸", desc: "自测测验连续答对 5 题" },
    { id: "ach_exam", ico: "🎯", name: "模拟考场达人", desc: "完成一次全真限时模拟考并生成诊断" },
    { id: "ach_xp200", ico: "👑", name: "期末预备战神", desc: "累计获得 200 点学习 XP" }
  ];

  const THEMES = [
    { cls: "theme-light", icon: "☀️", name: "晨光书院" },
    { cls: "theme-paper", icon: "📜", name: "护眼羊皮纸" },
    { cls: "theme-dark", icon: "🌙", name: "深海极客" }
  ];

  function safeReadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  let state = {
    mode: "home", // home | ds | db | lab | sql | cards | quiz | written | cheat | wrong
    chapIdx: 0,
    quizFilter: "ds", // ds | db | mix15 | exam_ds | exam_db | exam_mix
    writtenSub: "ds",
    cheatSub: "all", // all | ds | db
    cardFilter: "all", // all | ds | db | todo
    cardIdx: 0,
    cardFlipped: false,
    combo: 0,
    quizScore: 0,
    quizTried: 0,
    examSession: null,
    examTimerId: null,
    search: "",
    themeIdx: Number(localStorage.getItem(LS.THEME) || 0) % 3,
    done: safeReadJSON(LS.DONE, {}),
    wrong: safeReadJSON(LS.WRONG, {}),
    xp: Number(localStorage.getItem(LS.XP) || 0),
    ach: safeReadJSON(LS.ACH, {}),
    cardsDone: safeReadJSON(LS.CARDS, {}),
    writtenSaved: safeReadJSON(LS.WRITTEN, {}),
    notes: safeReadJSON(LS.NOTES, {}),
    examDate: localStorage.getItem(LS.EXAM_DATE) || "2027-01-08"
  };

  const mainEl = document.getElementById("mainContent");
  const tocEl = document.getElementById("tocContainer");
  const searchInput = document.getElementById("searchInput");
  const searchWrap = document.getElementById("searchWrap");
  const wrongBadge = document.getElementById("wrongBadge");
  const sidebarEl = document.getElementById("sidebar");

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function clearExamTimer() {
    if (state.examTimerId) {
      clearInterval(state.examTimerId);
      state.examTimerId = null;
    }
  }

  function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function getQuizChapterInfo(qid) {
    const m = String(qid).match(/^(ds|db)q(\d+)$/i);
    if (!m) return { sub: "ds", chapIdx: 0, subName: "数据结构", chapTitle: "第1章 绪论与复杂度" };
    const sub = m[1].toLowerCase();
    const num = Number(m[2]);
    let chapIdx = 0;
    if (sub === "ds") {
      if (num <= 3) chapIdx = 0;
      else if (num <= 6) chapIdx = 1;
      else if (num <= 13) chapIdx = 2;
      else if (num <= 19) chapIdx = 3;
      else if (num <= 24) chapIdx = 4;
      else if (num <= 27) chapIdx = 5;
      else chapIdx = 6;
    } else {
      if (num <= 4) chapIdx = 0;
      else if (num === 5) chapIdx = 1;
      else if (num <= 8) chapIdx = 2;
      else if (num <= 18) chapIdx = 3;
      else if (num <= 21) chapIdx = 4;
      else if (num <= 24) chapIdx = 5;
      else chapIdx = 6;
    }
    const course = sub === "db" ? window.COURSE_DB : window.COURSE_DS;
    const safeIdx = Math.min(chapIdx, course.chapters.length - 1);
    return {
      sub,
      chapIdx: safeIdx,
      subName: sub === "db" ? "数据库" : "数据结构",
      chapTitle: course.chapters[safeIdx].shortTitle
    };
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

    const now = new Date();
    const tgt = new Date(state.examDate + "T09:00:00");
    const days = Math.max(0, Math.ceil((tgt - now) / 86400000));
    document.getElementById("countdownText").textContent = days > 0 ? `距期末 ${days} 天` : "期末冲刺日!";
  }

  function persistAllState() {
    localStorage.setItem(LS.DONE, JSON.stringify(state.done));
    localStorage.setItem(LS.WRONG, JSON.stringify(state.wrong));
    localStorage.setItem(LS.XP, String(state.xp));
    localStorage.setItem(LS.ACH, JSON.stringify(state.ach));
    localStorage.setItem(LS.CARDS, JSON.stringify(state.cardsDone));
    localStorage.setItem(LS.WRITTEN, JSON.stringify(state.writtenSaved));
    localStorage.setItem(LS.NOTES, JSON.stringify(state.notes));
    localStorage.setItem(LS.EXAM_DATE, state.examDate);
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
              ${ch.sections.map(sec => {
                const hasNote = !!(state.notes[sec.id] && state.notes[sec.id].trim());
                return `
                  <button class="toc-sec-btn ${state.done[sec.id] ? "done" : ""}" data-sec="${sec.id}">
                    <span>${state.done[sec.id] ? "●" : "○"}</span>
                    <span>${sec.title}${hasNote ? "<span class='note-dot' title='已写个人笔记'></span>" : ""}</span>
                  </button>`;
              }).join("")}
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
      tocEl.innerHTML = labs.map(([id, label], i) => `<div class="toc-chap"><button class="toc-chap-btn ${i === 0 ? "active" : ""}" data-lab-id="${id}">${label}</button></div>`).join("");
      tocEl.querySelectorAll("[data-lab-id]").forEach(btn => {
        btn.onclick = () => {
          const el = document.getElementById(btn.dataset.labId);
          if (el) el.scrollIntoView({ behavior: "smooth" });
          sidebarEl.classList.remove("open");
        };
      });
    } else if (state.mode === "sql") {
      const chs = window.SQL_SANDBOX ? window.SQL_SANDBOX.SQL_CHALLENGES : [];
      tocEl.innerHTML = chs.map((c, i) => `
        <div class="toc-chap">
          <button class="toc-chap-btn ${i === 0 ? "active" : ""}" data-sql-idx="${i}">${escapeHtml(c.title)}</button>
        </div>`).join("");
      tocEl.querySelectorAll("[data-sql-idx]").forEach(btn => {
        btn.onclick = () => {
          const i = Number(btn.dataset.sqlIdx);
          tocEl.querySelectorAll(".toc-chap-btn").forEach((b, idx) => b.classList.toggle("active", idx === i));
          const tab = document.querySelector(`#sqlChTabs button[data-ci="${i}"]`);
          if (tab) tab.click();
          const box = document.getElementById("sqlPromptBox");
          if (box) box.scrollIntoView({ behavior: "smooth", block: "center" });
          sidebarEl.classList.remove("open");
        };
      });
    } else if (state.mode === "quiz") {
      const items = [
        ["exam_mix", "⏱️ 双科全真模拟考（20题/30分）"],
        ["exam_ds", "⏱️ 数据结构全真模拟考（20题）"],
        ["exam_db", "⏱️ 数据库全真模拟考（20题）"],
        ["ds", "📘 数据结构连击刷题（30题）"],
        ["db", "🗄️ 数据库原理连击刷题（30题）"],
        ["mix15", "⚡ 双科随机15题极速练习"]
      ];
      tocEl.innerHTML = items.map(([k, label]) => `
        <div class="toc-chap">
          <button class="toc-chap-btn ${state.quizFilter === k ? "active" : ""}" data-qf="${k}">${label}</button>
        </div>`).join("");
      tocEl.querySelectorAll("[data-qf]").forEach(btn => {
        btn.onclick = () => {
          selectQuizFilter(btn.dataset.qf);
          sidebarEl.classList.remove("open");
        };
      });
    } else if (state.mode === "written") {
      tocEl.innerHTML = `
        <div class="toc-chap"><button class="toc-chap-btn ${state.writtenSub === "ds" ? "active" : ""}" id="wsDs">📘 数据结构 8 大必考大题</button></div>
        <div class="toc-chap"><button class="toc-chap-btn ${state.writtenSub === "db" ? "active" : ""}" id="wsDb">🗄️ 数据库原理 8 大必考大题</button></div>`;
      document.getElementById("wsDs").onclick = () => { state.writtenSub = "ds"; render(); sidebarEl.classList.remove("open"); };
      document.getElementById("wsDb").onclick = () => { state.writtenSub = "db"; render(); sidebarEl.classList.remove("open"); };
    } else if (state.mode === "cheat") {
      tocEl.innerHTML = `
        <div class="toc-chap"><button class="toc-chap-btn ${state.cheatSub === "all" ? "active" : ""}" data-cs="all">📋 双科终极速查小抄（全12卡）</button></div>
        <div class="toc-chap"><button class="toc-chap-btn ${state.cheatSub === "ds" ? "active" : ""}" data-cs="ds">📘 仅看数据结构速查（6卡）</button></div>
        <div class="toc-chap"><button class="toc-chap-btn ${state.cheatSub === "db" ? "active" : ""}" data-cs="db">🗄️ 仅看数据库原理速查（6卡）</button></div>
        <div class="toc-chap"><button class="btn primary" style="width:100%" id="sidePrintBtn">🖨️ 一键打印 / 存为 PDF</button></div>`;
      tocEl.querySelectorAll("[data-cs]").forEach(btn => {
        btn.onclick = () => { state.cheatSub = btn.dataset.cs; render(); sidebarEl.classList.remove("open"); };
      });
      document.getElementById("sidePrintBtn").onclick = () => window.print();
    } else if (state.mode === "cards") {
      tocEl.innerHTML = `
        <div class="toc-chap"><button class="toc-chap-btn ${state.cardFilter === "all" ? "active" : ""}" id="cfAll">🃏 全部必背翻卡（44张）</button></div>
        <div class="toc-chap"><button class="toc-chap-btn ${state.cardFilter === "ds" ? "active" : ""}" id="cfDs">📘 只看数据结构（22张）</button></div>
        <div class="toc-chap"><button class="toc-chap-btn ${state.cardFilter === "db" ? "active" : ""}" id="cfDb">🗄️ 只看数据库原理（22张）</button></div>
        <div class="toc-chap"><button class="toc-chap-btn ${state.cardFilter === "todo" ? "active" : ""}" id="cfTodo">🔥 仅刷还没斩杀的卡片</button></div>`;
      [["cfAll", "all"], ["cfDs", "ds"], ["cfDb", "db"], ["cfTodo", "todo"]].forEach(([bid, val]) => {
        document.getElementById(bid).onclick = () => { state.cardFilter = val; state.cardIdx = 0; state.cardFlipped = false; render(); sidebarEl.classList.remove("open"); };
      });
    } else {
      tocEl.innerHTML = `
        <div class="callout tip" style="margin:0;font-size:13px">
          <span class="callout-title">高效通关路线建议</span>
          ① 教材里顺着读并随手记「老师重点笔记」；<br/>
          ② 卡壳直接进「6大动画」与「SQL沙盒」实操；<br/>
          ③ 睡前刷 10 张「3D 翻卡」；<br/>
          ④ 用「全真限时模拟考」查漏补缺，考前打印「速查小抄」稳冲 90+！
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
    const noteCount = Object.values(state.notes).filter(v => v && v.trim()).length;
    mainEl.innerHTML = `
      <div class="hero-card">
        <span class="hero-tag">🚀 河师大期末冲刺 × 28考研双核引擎 · 支持断网离线与手机同步</span>
        <h1>欢迎来到你的专属《数据结构 &amp; 数据库》互动助学工坊！</h1>
        <p>把枯燥教材彻底拆成了大白话图文、28 张高清配图、6 个动态可视化实验室、离线 SQL 实战沙盒、44 张 3D 翻卡、全真限时模拟考+薄弱章节诊断和 1 页速查小抄。期末拿高分，顺手把 408 数据结构和安大复试 F67 数据库一起打通！</p>
        <div class="hero-meta">
          <span class="meta-badge">🖼️ 28 张高清配图</span>
          <span class="meta-badge">💻 8 关离线 SQL 沙盒</span>
          <span class="meta-badge">🃏 44 张 3D 翻卡（已斩杀 ${cardsDoneCount}）</span>
          <span class="meta-badge">📝 个人重点笔记（${noteCount} 条）</span>
          <span class="meta-badge">🎖️ 勋章 ${unlockedCount} / ${ACHIEVEMENTS.length}</span>
          <button class="btn primary" id="homeSyncBtn" style="padding:5px 12px;font-size:13px">🔄 电脑 ↔ 手机进度同步</button>
        </div>
      </div>

      <div class="ring-grid">
        ${ringCardHtml("📘 数据结构（8大章）", st.dsDone, st.dsTotal, "#2563eb", "ds", "14张配图 · 衔接 408 第一大科")}
        ${ringCardHtml("🗄️ 数据库原理（7大章）", st.dbDone, st.dbTotal, "#16a34a", "db", "14张配图 · 衔接安大复试 F67")}
      </div>

      <div class="dash-grid">
        <div class="dash-card" data-jump="sql">
          <div class="dash-icon">💻</div>
          <h3>离线 SQL 实战沙盒（8 关自动判题）</h3>
          <p>免装 MySQL，手机也能真刀真枪敲 SQL！内置 Student/Course/SC 三表含 NULL 陷阱，运行立刻出表并验对错！</p>
        </div>
        <div class="dash-card" data-jump="lab">
          <div class="dash-icon">⚡</div>
          <h3>6 大动画交互实验室</h3>
          <p>排序柱状图动画、AVL 实时画树旋转、KMP 滑窗、哈希对比、候选码自动求解器、检查点沙盘与 SVG 前驱图！</p>
        </div>
        <div class="dash-card" data-jump="quiz">
          <div class="dash-icon">🏆</div>
          <h3>全真模拟考场 + 薄弱章诊断</h3>
          <p>支持 30 分钟全真限时模考（20题/100分），交卷自动出分并精准定位薄弱章节，一键直达补漏！</p>
        </div>
        <div class="dash-card" data-jump="cheat">
          <div class="dash-icon">📋</div>
          <h3>考前速查小抄（一键存 PDF）</h3>
          <p>双科全部公式、8大排序表、SQL 6步顺序、范式与检查点口诀浓缩进 12 张精排版小抄，考前 10 分钟速览！</p>
        </div>
        <div class="dash-card" data-jump="cards">
          <div class="dash-icon">🃏</div>
          <h3>44 张 3D 速背翻卡</h3>
          <p>丝滑 3D 翻面动画 + 键盘快捷键，把所有必背口诀、公式、SQL 陷阱压成 10 秒一张卡，躺着也能背！</p>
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
          <span style="font-size:13px;color:var(--text-muted)">探索教材、实验室、SQL沙盒、翻卡与模拟考自动点亮</span>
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
    const hs = document.getElementById("homeSyncBtn");
    if (hs) hs.onclick = () => openSyncModal();
  }

  /* ==================== 📘 课程正文渲染（含个人笔记与一键展开解析） ==================== */
  function renderSectionCard(sec) {
    const isDone = !!state.done[sec.id];
    const noteText = state.notes[sec.id] || "";
    const hasNote = !!noteText.trim();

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
          <div class="example-actions no-print">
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
          <button class="master-btn no-print ${isDone ? "done" : ""}" data-done-id="${sec.id}">
            ${isDone ? "✓ 已掌握 (+25XP)" : "○ 标记已掌握"}
          </button>
        </div>
        <div class="prose">${sec.body}</div>
        ${figsHtml}
        ${exHtml}
        <div class="note-box no-print" data-note-box="${sec.id}">
          <div class="note-head js-note-toggle">
            <span>
              📝 我的笔记 / 老师划重点
              <span class="note-dot ${hasNote ? "" : "hidden"}"></span>
              <span class="js-note-hint" style="font-weight:500;margin-left:6px;font-size:12px">${hasNote ? "（已记录，点击查看/编辑）" : "（点击展开记笔记，自动保存并支持同步）"}</span>
            </span>
            <span class="js-note-arrow">▾</span>
          </div>
          <div class="js-note-body hidden" style="margin-top:8px">
            <textarea class="scratch-area js-sec-note" style="min-height:86px;margin:0" data-sec-id="${sec.id}" placeholder="写下老师课上划的重点、自己的记忆口诀或容易踩的坑（输入即自动保存，并包含在手机同步码中）...">${escapeHtml(noteText)}</textarea>
          </div>
        </div>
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
    mainEl.querySelectorAll(".js-note-toggle").forEach(head => {
      head.onclick = () => {
        const box = head.closest(".note-box");
        const body = box.querySelector(".js-note-body");
        const arrow = box.querySelector(".js-note-arrow");
        const nowHidden = body.classList.toggle("hidden");
        arrow.textContent = nowHidden ? "▾" : "▴";
        if (!nowHidden) {
          const ta = box.querySelector(".js-sec-note");
          if (ta) ta.focus();
        }
      };
    });
    mainEl.querySelectorAll(".js-sec-note").forEach(ta => {
      ta.oninput = () => {
        const sid = ta.dataset.secId;
        const val = ta.value;
        const box = ta.closest(".note-box");
        const dot = box.querySelector(".note-dot");
        const hint = box.querySelector(".js-note-hint");
        if (val.trim()) {
          state.notes[sid] = val;
          dot.classList.remove("hidden");
          hint.textContent = "（已自动保存）";
        } else {
          delete state.notes[sid];
          dot.classList.add("hidden");
          hint.textContent = "（点击展开记笔记，自动保存并支持同步）";
        }
        localStorage.setItem(LS.NOTES, JSON.stringify(state.notes));
      };
    });
  }

  function renderChapter() {
    const course = state.mode === "db" ? window.COURSE_DB : window.COURSE_DS;
    const ch = course.chapters[state.chapIdx];
    const prev = state.chapIdx > 0 ? course.chapters[state.chapIdx - 1] : null;
    const next = state.chapIdx < course.chapters.length - 1 ? course.chapters[state.chapIdx + 1] : null;
    const totalExamples = ch.sections.reduce((acc, s) => acc + (s.examples ? s.examples.length : 0), 0);

    mainEl.innerHTML = `
      <div class="hero-card">
        <span class="hero-tag">${course.name} · 第 ${state.chapIdx + 1} / ${course.chapters.length} 章</span>
        <h1>${ch.title}</h1>
        <p>${ch.intro}</p>
        <div class="hero-meta" style="align-items:center">
          ${ch.weight ? `<span class="meta-badge">🎯 ${ch.weight}</span>` : ""}
          ${totalExamples ? `<button class="btn no-print" id="toggleAllSolBtn" style="padding:5px 12px;font-size:13px">📖 一键展开本章全部 ${totalExamples} 道解析</button>` : ""}
        </div>
      </div>
      ${ch.sections.map(renderSectionCard).join("")}
      <div class="chap-nav no-print">
        ${prev ? `<button class="btn" id="prevChapBtn">← 上一章：${prev.shortTitle}</button>` : `<span></span>`}
        ${next ? `<button class="btn primary" id="nextChapBtn">下一章：${next.shortTitle} →</button>` : `<button class="btn primary" id="goQuizBtn">全书完结！进入全真模拟考场 →</button>`}
      </div>`;

    bindArticleEvents();

    const toggleAllBtn = document.getElementById("toggleAllSolBtn");
    if (toggleAllBtn) {
      let expanded = false;
      toggleAllBtn.onclick = () => {
        expanded = !expanded;
        mainEl.querySelectorAll(".example-sol").forEach(el => el.classList.toggle("hidden", !expanded));
        mainEl.querySelectorAll(".js-sol-btn").forEach(b => {
          b.textContent = expanded ? "收起解析" : "展开完整手把手解析";
        });
        toggleAllBtn.textContent = expanded
          ? `📕 一键收起本章全部解析`
          : `📖 一键展开本章全部 ${totalExamples} 道解析`;
      };
    }

    if (prev) document.getElementById("prevChapBtn").onclick = () => { state.chapIdx--; render(); window.scrollTo({ top: 0, behavior: "smooth" }); };
    if (next) document.getElementById("nextChapBtn").onclick = () => { state.chapIdx++; render(); window.scrollTo({ top: 0, behavior: "smooth" }); };
    const goQ = document.getElementById("goQuizBtn");
    if (goQ) goQ.onclick = () => { state.quizFilter = state.mode === "db" ? "exam_db" : "exam_ds"; switchMode("quiz"); };
  }

  /* ==================== 📋 考前终极速查小抄（支持一键打印/存 PDF） ==================== */
  function renderCheatSheet() {
    const dsCards = [
      {
        title: "1. 复杂度速判 + 链表防断链口诀",
        html: `<ul>
          <li><strong>复杂度层级：</strong><code>O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(2ⁿ)</code></li>
          <li><strong>顺序表 vs 链表：</strong>顺序表按位随机存取 <code>O(1)</code>，插删 <code>O(n)</code>；链表插删已知前驱 <code>O(1)</code>，查找 <code>O(n)</code>。</li>
          <li><strong>单链表防断链铁律：</strong>在 <code>p</code> 后插 <code>s</code>，必先连后面再改前面：<code>s-&gt;next = p-&gt;next; p-&gt;next = s;</code></li>
          <li><strong>头插法 = 原地逆置！</strong> 尾插法保持原序；带头结点统一空表与非空表操作。</li>
        </ul>`
      },
      {
        title: "2. 栈、循环队列与 KMP 手算模板",
        html: `<ul>
          <li><strong>循环队列（牺牲一格，容量 N）：</strong>队空 <code>front == rear</code>；队满 <code>(rear+1)%N == front</code>；元素数 <code>(rear-front+N)%N</code>。</li>
          <li><strong>出栈序列合法性：</strong>大数先出，后面比它小的数必须按<strong>严格降序</strong>出栈；总合法数 = 卡特兰数 <code>C(2n,n)/(n+1)</code>。</li>
          <li><strong>KMP next 数组（下标从 1 起）：</strong><code>next[1]=0, next[2]=1</code>；其余看前面子串「最长相等真前后缀长度 + 1」。</li>
          <li><strong>nextval 修正：</strong>若 <code>p[j] == p[next[j]]</code>，则 <code>nextval[j] = nextval[next[j]]</code>，否则不变。</li>
        </ul>`
      },
      {
        title: "3. 二叉树公式、遍历还原与哈夫曼树",
        html: `<ul>
          <li><strong>万能叶子公式：</strong><code>n₀ = n₂ + 1</code>；总边数 <code>n - 1 = n₁ + 2n₂</code>；完全二叉树有 n 结点则高 <code>⌊log₂n⌋ + 1</code>。</li>
          <li><strong>还原唯一二叉树：</strong>必须有<strong>中序</strong>！前序首个 / 后序末个定根，中序劈开左右子树递归还原。</li>
          <li><strong>树/森林 → 二叉树：</strong>「左孩子，右兄弟」；树先根 = 二叉树先序，树后根 = 二叉树中序！</li>
          <li><strong>哈夫曼 WPL：</strong>每次挑权值最小的 2 棵合并；<code>WPL = Σ(叶权 × 路径长) = 所有非叶结点权值之和</code>！</li>
        </ul>`
      },
      {
        title: "4. 图论四大算法与 AOV / AOE",
        html: `<ul>
          <li><strong>遍历与存储：</strong>稠密图用邻接矩阵 <code>O(V²)</code>，稀疏图用邻接表 <code>O(V+E)</code>；BFS 需队列（无权最短路），DFS 需栈/递归。</li>
          <li><strong>最小生成树：</strong><strong>Prim 加点</strong> <code>O(V²)</code> 适稠密图；<strong>Kruskal 按边权升序加边+并查集判环</strong> <code>O(E log E)</code> 适稀疏图。</li>
          <li><strong>最短路径：</strong><strong>Dijkstra</strong> 贪心选最近点松弛，<strong>绝不能有负权边</strong>；<strong>Floyd</strong> 三重循环 <code>k-i-j</code> 求全源最短路。</li>
          <li><strong>拓扑与关键路径：</strong>AOV 每次删入度 0 点，输出不足 V 个说明有环；AOE 中 <code>ve</code> 从前往后取 max，<code>vl</code> 从后往前取 min，<code>e == l</code> 为关键活动。</li>
        </ul>`
      },
      {
        title: "5. 查找、AVL 旋转、B+树与哈希",
        html: `<ul>
          <li><strong>折半查找：</strong>仅限有序顺序表，最坏 <code>⌊log₂n⌋ + 1</code> 次；<code>ASL成功 = Σ(层数×每层结点数)/n</code>。</li>
          <li><strong>AVL 四种旋转：</strong>找离插入点最近的失衡祖先（|BF|=2）：<code>LL→右旋</code>、<code>RR→左旋</code>、<code>LR→先左后右</code>、<code>RL→先右后左</code>。</li>
          <li><strong>B树 vs B+树：</strong>B+树关键字全在叶子且叶子用指针连成有序链表，非叶仅做索引，支持高效范围查询（MySQL InnoDB）。</li>
          <li><strong>哈希 ASL：</strong>线性探测易「聚集」，失败查找要数到<strong>第一个空槽</strong>（算上空槽本身！）；拉链法不聚集，失败不计空指针或按教材约定。</li>
        </ul>`
      },
      {
        title: "6. 八大排序终极对照与稳定性口诀",
        html: `<div class="table-wrap" style="margin:4px 0"><table class="nice-table" style="font-size:12.5px">
          <thead><tr><th>排序</th><th>平均</th><th>最坏</th><th>空间</th><th>稳?</th></tr></thead>
          <tbody>
            <tr><td>直接插入</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳</td></tr>
            <tr><td>希尔排序</td><td>O(n^1.3)</td><td>O(n²)</td><td>O(1)</td><td>不稳</td></tr>
            <tr><td>冒泡排序</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳</td></tr>
            <tr><td>快速排序</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)</td><td>不稳</td></tr>
            <tr><td>简单选择</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>不稳</td></tr>
            <tr><td>堆排序</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td><td>不稳</td></tr>
            <tr><td>二路归并</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>稳</td></tr>
            <tr><td>基数排序</td><td>O(d(n+r))</td><td>O(d(n+r))</td><td>O(r)</td><td>稳</td></tr>
          </tbody></table></div>
          <p style="margin:6px 0 0;font-size:12.8px"><strong>秒记口诀：</strong>「<strong>快些选堆</strong>不稳定，<strong>插冒归基</strong>稳如山！」快排有序时退化 <code>O(n²)</code>；堆排建堆 <code>O(n)</code> 适 Top-K。</p>`
      }
    ];

    const dbCards = [
      {
        title: "7. 三级模式、两级独立性与完整性",
        html: `<ul>
          <li><strong>三级模式：</strong><strong>外模式</strong>（视图/用户视角，多个）— <strong>模式</strong>（基本表逻辑结构，唯一）— <strong>内模式</strong>（物理存储与索引，唯一）。</li>
          <li><strong>两级独立性：</strong>外模式/模式映像 → <strong>逻辑独立性</strong>；模式/内模式映像 → <strong>物理独立性</strong>。</li>
          <li><strong>三大完整性：</strong><strong>实体完整性</strong>（主码全属性非空且唯一）；<strong>参照完整性</strong>（外码要么取空，要么等于被参照表主码值）；<strong>用户定义完整性</strong>（CHECK / NOT NULL）。</li>
        </ul>`
      },
      {
        title: "8. 关系代数 5 大符号与「除运算」模板",
        html: `<ul>
          <li><strong>选择 <code>σ条件(R)</code>：</strong>横切选行；<strong>投影 <code>π列(R)</code>：</strong>竖切选列并自动去重；<strong>连接 <code>⋈</code>：</strong>等值拼接。</li>
          <li><strong>自然连接 vs 等值连接：</strong>自然连接自动按所有同名属性等值匹配并<strong>去掉重复列</strong>。</li>
          <li><strong>除运算 <code>R ÷ S</code>（必考“全部”）：</strong>找选修了全部课程的学生：<code>πSno,Cno(SC) ÷ πCno(Course)</code>。</li>
          <li><strong>找“没选某课”必用差运算 <code>−</code>：</strong>全体学生学号 <code>−</code> 选了该课的学生学号！</li>
        </ul>`
      },
      {
        title: "9. SQL 黄金执行顺序与 5 大防坑模板",
        html: `<ul>
          <li><strong>执行顺序：</strong><code>FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY</code>。</li>
          <li><strong>5 大避坑铁律：</strong>① <code>WHERE</code> 里绝不能写聚合函数，过滤分组用 <code>HAVING</code>；② 判空必写 <code>IS NULL</code> 绝不能 <code>= NULL</code>；③ <code>COUNT(*)</code> 算 NULL 行，<code>COUNT(列)</code> 跳过 NULL；④ 统计含 0 选课人必用 <code>LEFT JOIN</code>；⑤ <code>LIKE '张_'</code> 匹配两字，<code>%</code> 匹配任意长。</li>
          <li><strong>双重 NOT EXISTS 查“全选”：</strong><code>WHERE NOT EXISTS (SELECT * FROM Course C WHERE NOT EXISTS (SELECT * FROM SC WHERE SC.Sno=S.Sno AND SC.Cno=C.Cno))</code>。</li>
        </ul>`
      },
      {
        title: "10. E-R 图转关系模式 3 条铁律",
        html: `<ul>
          <li><strong>每个实体 → 1 张表</strong>，实体主码做表主码。</li>
          <li><strong>1:1 联系：</strong>可并入任意一端（放对方主码做外码 + 联系属性）。</li>
          <li><strong>1:N 联系：</strong>「1 端主码 + 联系属性」直接放进 <strong>N 端</strong> 表中做外码，不需单独建表。</li>
          <li><strong>M:N 联系：</strong><strong>必须单独建 1 张关系表</strong>！主码 = 两端主码的组合，并带上联系自身的属性（如 SC 表的 Grade）。</li>
        </ul>`
      },
      {
        title: "11. 候选码「四类属性法」与 1NF→BCNF",
        html: `<ul>
          <li><strong>找候选码神技：</strong>按函数依赖 F 把属性分 4 类：<strong>L类</strong>（只在左）必在码中；<strong>R类</strong>（只在右）绝不在码中；<strong>N类</strong>（未出现）必在码中；<strong>LR类</strong>（左右都有）试补。先求 <code>(L∪N)⁺</code>，若包含全属性则唯一候选码！</li>
          <li><strong>1NF：</strong>属性不可再分（无表中表）。</li>
          <li><strong>2NF：</strong>消除了<strong>非主属性对码的部分函数依赖</strong>（单属性码必满足 2NF）。</li>
          <li><strong>3NF：</strong>消除了<strong>非主属性对码的传递函数依赖</strong>。</li>
          <li><strong>BCNF：</strong>每个非平凡依赖 <code>X→Y</code> 的左部 X <strong>必为超码</strong>（彻底消除主属性部分与传递依赖）。</li>
        </ul>`
      },
      {
        title: "12. 事务 ACID、并发封锁与检查点恢复",
        html: `<ul>
          <li><strong>ACID：</strong>原子性(A-日志)、一致性(C-目标)、隔离性(I-锁/MVCC)、持久性(D-REDO)。</li>
          <li><strong>并发 3 异常与 3 级封锁：</strong>① 丢失修改 → 1级（改前加X锁至提交）；② 脏读 → 2级（读前加S锁读完即放）；③ 不可重复读 → 3级（读前加S锁至提交）。</li>
          <li><strong>两段锁 2PL：</strong>先只申请锁（扩展）、放第一把锁后只释放（收缩）→ 保证<strong>冲突可串行化</strong>，但<strong>不能防死锁</strong>！</li>
          <li><strong>检查点恢复红线口诀：</strong>崩溃时看事务：① 检查点前已提交 → <strong>不管</strong>；② 跨检查点且崩溃前已提交 → <strong>REDO</strong>；③ 崩溃时仍未提交 → <strong>UNDO</strong>！</li>
        </ul>`
      }
    ];

    const list = state.cheatSub === "ds" ? dsCards : state.cheatSub === "db" ? dbCards : [...dsCards, ...dbCards];
    mainEl.innerHTML = `
      <div class="hero-card">
        <span class="hero-tag">📋 期末考前 10 分钟终极速查小抄（已适配 A4 打印与 PDF 导出）</span>
        <h1>双科核心公式、算法口诀、SQL 铁律与范式一页打尽</h1>
        <p>进考场前把这 ${list.length} 张卡片快速过一遍，90% 的选择、填空、大题核心得分点都在这里！点击下方按钮可直接打印或「另存为 PDF」存到手机随时翻。</p>
        <div class="hero-meta no-print" style="align-items:center">
          <button class="btn primary" id="printCheatBtn">🖨️ 一键打印 / 另存为 PDF</button>
          <button class="btn ${state.cheatSub === "all" ? "primary" : ""}" data-csub="all">全部（12卡）</button>
          <button class="btn ${state.cheatSub === "ds" ? "primary" : ""}" data-csub="ds">只看数据结构（6卡）</button>
          <button class="btn ${state.cheatSub === "db" ? "primary" : ""}" data-csub="db">只看数据库（6卡）</button>
        </div>
      </div>
      <div class="cheat-grid">
        ${list.map(c => `<div class="cheat-card"><h3>${c.title}</h3>${c.html}</div>`).join("")}
      </div>
    `;
    document.getElementById("printCheatBtn").onclick = () => window.print();
    mainEl.querySelectorAll("[data-csub]").forEach(b => {
      b.onclick = () => { state.cheatSub = b.dataset.csub; render(); };
    });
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

  /* ==================== 🏆 连击练习 + 全真限时模拟考（配薄弱章诊断） ==================== */
  function shuffleCopy(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function selectQuizFilter(qf) {
    clearExamTimer();
    state.quizFilter = qf;
    state.combo = 0;
    state.quizScore = 0;
    state.quizTried = 0;
    if (qf.startsWith("exam_")) {
      startExamSession(qf);
    } else {
      state.examSession = null;
    }
    render();
  }

  function startExamSession(qf) {
    clearExamTimer();
    let list, title;
    if (qf === "exam_ds") {
      list = shuffleCopy(window.COURSE_DS.quiz).slice(0, 20);
      title = "⏱️ 数据结构全真限时模拟考（20题 · 满分100分）";
    } else if (qf === "exam_db") {
      list = shuffleCopy(window.COURSE_DB.quiz).slice(0, 20);
      title = "⏱️ 数据库原理全真限时模拟考（20题 · 满分100分）";
    } else {
      const ds10 = shuffleCopy(window.COURSE_DS.quiz).slice(0, 10);
      const db10 = shuffleCopy(window.COURSE_DB.quiz).slice(0, 10);
      list = shuffleCopy([...ds10, ...db10]);
      title = "⏱️ 双科压轴全真限时模拟考（各10题共20题 · 满分100分）";
    }
    state.examSession = { filter: qf, list, title, picks: {}, submitted: false, remaining: 1800 };
    state.examTimerId = setInterval(() => {
      if (!state.examSession || state.examSession.submitted) { clearExamTimer(); return; }
      state.examSession.remaining--;
      const el = document.getElementById("examTimerVal");
      if (el) el.textContent = formatTimer(Math.max(0, state.examSession.remaining));
      if (state.examSession.remaining <= 0) {
        submitMockExam(true);
      }
    }, 1000);
  }

  function submitMockExam(autoByTimeout) {
    const sess = state.examSession;
    if (!sess || sess.submitted) return;
    clearExamTimer();
    sess.submitted = true;

    let right = 0;
    sess.list.forEach(q => {
      const p = sess.picks[q.id];
      if (p === q.ans) {
        right++;
      } else {
        state.wrong[q.id] = q;
      }
    });
    localStorage.setItem(LS.WRONG, JSON.stringify(state.wrong));
    updateHeaderStats();

    const score = right * 5;
    if (score >= 80) fireConfetti();
    awardXP(20 + Math.round(score / 4), autoByTimeout ? `时间到自动交卷（${score}分）` : `完成全真模拟考（${score}分）`);
    unlockAch("ach_exam");
    renderMockExam();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function quizQuickSwitchHtml() {
    const opts = [
      ["exam_mix", "⏱️ 双科模考"],
      ["exam_ds", "⏱️ DS模考"],
      ["exam_db", "⏱️ DB模考"],
      ["ds", "📘 DS 30题"],
      ["db", "🗄️ DB 30题"],
      ["mix15", "⚡ 随机15题"]
    ];
    return `
      <div class="hero-meta" style="margin-top:12px">
        ${opts.map(([k, lbl]) => `<button class="btn ${state.quizFilter === k ? "primary" : ""}" data-quick-qf="${k}" style="padding:5px 11px;font-size:13px">${lbl}</button>`).join("")}
      </div>`;
  }

  function renderMockExam() {
    if (!state.examSession || state.examSession.filter !== state.quizFilter) {
      startExamSession(state.quizFilter);
    }
    const sess = state.examSession;
    const answeredCount = Object.keys(sess.picks).length;

    let reportHtml = "";
    if (sess.submitted) {
      let right = 0;
      const chapMap = new Map();
      sess.list.forEach(q => {
        const info = getQuizChapterInfo(q.id);
        const key = `${info.sub}_${info.chapIdx}`;
        if (!chapMap.has(key)) chapMap.set(key, { ...info, total: 0, right: 0 });
        const rec = chapMap.get(key);
        rec.total++;
        if (sess.picks[q.id] === q.ans) { right++; rec.right++; }
      });
      const score = right * 5;
      const grade = score >= 90 ? "S 级（期末稳拿 90+！）" : score >= 80 ? "A 级（很稳，再补几处薄弱章！）" : score >= 60 ? "B 级（过关稳了，瞄准下面红橙章提分！）" : "C 级（抓紧按下面诊断报告逐章补漏！）";
      const diags = [...chapMap.values()].sort((a, b) => (a.right / a.total) - (b.right / b.total));

      reportHtml = `
        <div class="section-card" style="border-color:var(--primary);background:linear-gradient(145deg,var(--surface-solid),var(--primary-soft))">
          <div class="sec-head" style="margin-bottom:10px">
            <h2>📊 模拟考成绩单与薄弱章节诊断报告</h2>
            <span class="meta-badge" style="font-size:15px;color:var(--primary)">得分：<strong>${score} / 100</strong>（答对 ${right}/${sess.list.length}）</span>
          </div>
          <p style="margin:0 0 14px;font-weight:700;font-size:15px">综合评级：${grade} · 本卷全部错题已自动收进「📌 错题本」！</p>
          <div style="font-weight:800;font-size:14px;margin-bottom:10px">🎯 按章节正确率排序（越靠前越需要立刻补漏）：</div>
          ${diags.map(d => {
            const pct = Math.round((d.right / d.total) * 100);
            const col = pct < 60 ? "var(--red)" : pct < 85 ? "var(--orange)" : "var(--green)";
            return `
              <div class="diag-row">
                <div class="diag-head">
                  <span><strong>[${d.subName}] ${d.chapTitle}</strong></span>
                  <span style="display:flex;align-items:center;gap:8px">
                    <strong style="color:${col}">${d.right}/${d.total}（${pct}%）</strong>
                    ${pct < 100 ? `<button class="btn js-diag-jump" data-sub="${d.sub}" data-ch="${d.chapIdx}" style="padding:3px 10px;font-size:12px">👉 去补这章</button>` : `<span style="color:var(--green);font-size:12px;font-weight:700">✓ 全对</span>`}
                  </span>
                </div>
                <div class="diag-track"><div class="diag-fill" style="width:${pct}%;background:${col}"></div></div>
              </div>`;
          }).join("")}
          <div class="example-actions" style="margin-top:14px">
            <button class="btn primary" id="examRestartBtn">🔄 重新抽一套新卷再考一次</button>
          </div>
        </div>`;
    }

    mainEl.innerHTML = `
      <div class="hero-card">
        <span class="hero-tag">⏱️ 全真模拟考场（提交后统一阅卷 + 章节诊断）</span>
        <h1>${sess.title}</h1>
        <p>每题 5 分，限时 30 分钟。作答期间可随时改选答案，点击交卷后立即生成「薄弱章节诊断条」并自动收录错题！</p>
        ${quizQuickSwitchHtml()}
      </div>
      ${reportHtml}
      <div class="quiz-bar" style="position:sticky;top:64px;z-index:20">
        <div>已作答：<strong id="examAnsCnt">${answeredCount}</strong> / ${sess.list.length}</div>
        <div class="exam-timer">⏳ <span id="examTimerVal">${formatTimer(Math.max(0, sess.remaining))}</span></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${sess.submitted
            ? `<button class="btn primary" id="examNewBtn">🔄 重新抽卷</button>`
            : `<button class="btn primary" id="examSubmitBtn">📝 立即交卷并生成诊断</button><button class="btn" id="examNewBtn">换一套题</button>`}
        </div>
      </div>
      ${sess.list.map((q, idx) => {
        const picked = sess.picks[q.id];
        const info = getQuizChapterInfo(q.id);
        return `
          <div class="quiz-item" data-qid="${q.id}">
            <div class="quiz-q">
              <span style="font-size:12px;font-weight:700;color:var(--primary);margin-right:6px">[${info.subName}]</span>
              ${idx + 1}. ${q.q}
            </div>
            <div class="quiz-opts">
              ${q.options.map((opt, oi) => {
                let cls = "quiz-opt";
                let style = "";
                if (sess.submitted) {
                  if (oi === q.ans) cls += " correct";
                  else if (picked === oi) cls += " wrong";
                } else if (picked === oi) {
                  style = "border-color:var(--primary);background:var(--primary-soft);font-weight:700;";
                }
                return `<div class="${cls}" style="${style}" data-oi="${oi}"><strong>${"ABCD"[oi]}.</strong> <span>${opt}</span></div>`;
              }).join("")}
            </div>
            ${sess.submitted ? `
              <div class="quiz-exp">
                <div><strong>正确答案：${"ABCD"[q.ans]}</strong> ${picked === q.ans ? "· <span style='color:var(--green)'>✓ 你答对了</span>" : picked === undefined ? "· <span style='color:var(--red)'>未作答（已入错题本）</span>" : `· <span style='color:var(--red)'>你选了 ${"ABCD"[picked]}（已入错题本）</span>`}</div>
                <div style="margin-top:4px">${q.exp}</div>
              </div>` : ""}
          </div>`;
      }).join("")}
    `;

    mainEl.querySelectorAll("[data-quick-qf]").forEach(b => b.onclick = () => selectQuizFilter(b.dataset.quickQf));
    mainEl.querySelectorAll(".js-diag-jump").forEach(b => {
      b.onclick = () => {
        clearExamTimer();
        state.mode = b.dataset.sub;
        state.chapIdx = Number(b.dataset.ch);
        document.querySelectorAll(".tab-btn").forEach(tb => tb.classList.toggle("active", tb.dataset.mode === state.mode));
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    const newBtn = document.getElementById("examNewBtn");
    if (newBtn) newBtn.onclick = () => { startExamSession(state.quizFilter); renderMockExam(); window.scrollTo({ top: 0, behavior: "smooth" }); };
    const restartBtn = document.getElementById("examRestartBtn");
    if (restartBtn) restartBtn.onclick = () => { startExamSession(state.quizFilter); renderMockExam(); window.scrollTo({ top: 0, behavior: "smooth" }); };
    const subBtn = document.getElementById("examSubmitBtn");
    if (subBtn) subBtn.onclick = () => {
      const cnt = Object.keys(sess.picks).length;
      if (cnt < sess.list.length && !confirm(`还有 ${sess.list.length - cnt} 道题没选，确定现在交卷吗？`)) return;
      submitMockExam(false);
    };

    if (!sess.submitted) {
      mainEl.querySelectorAll(".quiz-item").forEach(card => {
        const qid = card.dataset.qid;
        const opts = card.querySelectorAll(".quiz-opt");
        opts.forEach(optEl => {
          optEl.onclick = () => {
            const oi = Number(optEl.dataset.oi);
            sess.picks[qid] = oi;
            opts.forEach((el, idx) => {
              el.style.borderColor = idx === oi ? "var(--primary)" : "";
              el.style.background = idx === oi ? "var(--primary-soft)" : "";
              el.style.fontWeight = idx === oi ? "700" : "";
            });
            const cntEl = document.getElementById("examAnsCnt");
            if (cntEl) cntEl.textContent = Object.keys(sess.picks).length;
          };
        });
      });
    }
  }

  function renderQuiz(list, title, subtitle) {
    mainEl.innerHTML = `
      <div class="hero-card">
        <span class="hero-tag">${state.mode === "wrong" ? "📌 专属错题本复盘" : "🏆 期末高频连击自测"}</span>
        <h1>${title}</h1>
        <p>${subtitle}</p>
        ${state.mode === "quiz" ? quizQuickSwitchHtml() : ""}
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
        </div>`).join("") : `<div class="section-card">错题本目前空空如也！去「模拟考场」刷一套题试试身手，答错的题会自动收进这里。</div>`}
    `;

    mainEl.querySelectorAll("[data-quick-qf]").forEach(b => b.onclick = () => selectQuizFilter(b.dataset.quickQf));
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
        <p>你的草稿会自动保存在本地，并可通过「🔄 同步码」同步到手机。每道题勾完阅卷踩分点就能领 +20 XP！</p>
        <div class="hero-meta">
          <button class="btn ${state.writtenSub === "ds" ? "primary" : ""}" id="wTopDs">📘 数据结构 8 道大题</button>
          <button class="btn ${state.writtenSub === "db" ? "primary" : ""}" id="wTopDb">🗄️ 数据库原理 8 道大题</button>
        </div>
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

    document.getElementById("wTopDs").onclick = () => { state.writtenSub = "ds"; render(); };
    document.getElementById("wTopDb").onclick = () => { state.writtenSub = "db"; render(); };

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
          const noteTxt = state.notes[sec.id] || "";
          const txt = (sec.title + " " + sec.body + " " + noteTxt + " " + (sec.examples || []).map(e => e.title + e.question + e.solution).join(" ")).toLowerCase();
          if (txt.includes(kw)) hits.push({ sub, chTitle: ch.shortTitle, sec });
        });
      });
    });
    mainEl.innerHTML = `
      <div class="hero-card">
        <span class="hero-tag">🔍 全站即时检索（同时检索正文、例题与个人笔记）</span>
        <h1>关键词「${escapeHtml(q)}」命中 ${hits.length} 个核心知识点</h1>
        <p>清空顶部搜索框即可回到原页面。</p>
      </div>
      ${hits.length ? hits.map(h => `<div style="font-size:12.5px;color:var(--primary);font-weight:800;margin:0 0 6px 4px">${h.sub} · ${h.chTitle}</div>${renderSectionCard(h.sec)}`).join("") : `<div class="section-card">没搜到，换个短词试试（如 <code>KMP</code>、<code>AVL</code>、<code>哈夫曼</code>、<code>范式</code>、<code>索引</code>、<code>幻读</code>、<code>检查点</code>）。</div>`}
    `;
    bindArticleEvents();
  }

  /* ==================== 🔄 电脑 ↔ 手机进度同步码 ==================== */
  function buildSyncPayload() {
    return {
      v: 3,
      ts: new Date().toISOString(),
      done: state.done,
      wrong: state.wrong,
      xp: state.xp,
      ach: state.ach,
      cardsDone: state.cardsDone,
      writtenSaved: state.writtenSaved,
      notes: state.notes,
      examDate: state.examDate
    };
  }

  function encodeSyncCode() {
    const json = JSON.stringify(buildSyncPayload());
    return "HTU28:" + btoa(unescape(encodeURIComponent(json)));
  }

  function decodeSyncCode(raw) {
    const t = String(raw || "").trim();
    if (!t) throw new Error("请先粘贴同步码或 JSON 备份内容！");
    let jsonStr = t;
    if (t.startsWith("HTU28:")) {
      jsonStr = decodeURIComponent(escape(atob(t.slice(6).trim())));
    }
    const obj = JSON.parse(jsonStr);
    if (!obj || typeof obj !== "object") throw new Error("同步码格式无效");
    return obj;
  }

  const syncModal = document.getElementById("syncModal");
  function openSyncModal() {
    document.getElementById("syncExportArea").value = encodeSyncCode();
    document.getElementById("syncImportArea").value = "";
    syncModal.classList.remove("hidden");
  }
  function closeSyncModal() {
    syncModal.classList.add("hidden");
  }

  document.getElementById("syncBtn").onclick = openSyncModal;
  document.getElementById("syncClose").onclick = closeSyncModal;
  document.getElementById("syncBackdrop").onclick = closeSyncModal;

  document.getElementById("syncCopyBtn").onclick = () => {
    const ta = document.getElementById("syncExportArea");
    const val = ta.value;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(() => {
        showToast("📋", "同步码已复制！", "发到微信文件传输助手，在手机或电脑上粘贴即可同步");
      }).catch(() => {
        ta.select(); document.execCommand("copy");
        showToast("📋", "同步码已复制！", "直接去另一台设备粘贴恢复即可");
      });
    } else {
      ta.select(); document.execCommand("copy");
      showToast("📋", "同步码已复制！", "直接去另一台设备粘贴恢复即可");
    }
  };

  document.getElementById("syncDownloadBtn").onclick = () => {
    const blob = new Blob([JSON.stringify(buildSyncPayload(), null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `ds-db-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("💾", "JSON 备份已下载", "随时可以把文件内容贴回同步框恢复进度");
  };

  function applyImportedData(imp, mergeMode) {
    if (mergeMode) {
      state.done = { ...state.done, ...(imp.done || {}) };
      state.wrong = { ...state.wrong, ...(imp.wrong || {}) };
      state.ach = { ...state.ach, ...(imp.ach || {}) };
      state.cardsDone = { ...state.cardsDone, ...(imp.cardsDone || {}) };
      state.xp = Math.max(state.xp, Number(imp.xp || 0));
      if (imp.examDate) state.examDate = imp.examDate;
      const mergedNotes = { ...state.notes };
      Object.entries(imp.notes || {}).forEach(([k, v]) => {
        if (!v || !String(v).trim()) return;
        if (!mergedNotes[k] || mergedNotes[k] === v) mergedNotes[k] = v;
        else if (!mergedNotes[k].includes(v)) mergedNotes[k] = mergedNotes[k] + "\n---\n" + v;
      });
      state.notes = mergedNotes;
      const mergedWritten = { ...state.writtenSaved };
      Object.entries(imp.writtenSaved || {}).forEach(([k, v]) => {
        if (!mergedWritten[k]) mergedWritten[k] = v;
        else {
          const cur = mergedWritten[k];
          mergedWritten[k] = {
            draft: (v.draft || "").length > (cur.draft || "").length ? v.draft : cur.draft,
            checks: [...new Set([...(cur.checks || []), ...(v.checks || [])])],
            done: !!(cur.done || v.done)
          };
        }
      });
      state.writtenSaved = mergedWritten;
    } else {
      state.done = imp.done || {};
      state.wrong = imp.wrong || {};
      state.ach = imp.ach || {};
      state.cardsDone = imp.cardsDone || {};
      state.xp = Number(imp.xp || 0);
      state.notes = imp.notes || {};
      state.writtenSaved = imp.writtenSaved || {};
      if (imp.examDate) state.examDate = imp.examDate;
    }
    persistAllState();
    closeSyncModal();
    fireConfetti();
    render();
    showToast("🔄", mergeMode ? "进度智能合并成功！" : "已覆盖为导入进度！", "已掌握章节、错题、翻卡、个人笔记与 XP 已全部更新");
  }

  document.getElementById("syncMergeBtn").onclick = () => {
    try {
      const imp = decodeSyncCode(document.getElementById("syncImportArea").value);
      applyImportedData(imp, true);
    } catch (err) {
      showToast("⚠️", "同步码解析失败", err.message);
    }
  };

  document.getElementById("syncOverwriteBtn").onclick = () => {
    try {
      const imp = decodeSyncCode(document.getElementById("syncImportArea").value);
      if (!confirm("确定要用导入的同步码【完全覆盖】本机当前学习进度吗？")) return;
      applyImportedData(imp, false);
    } catch (err) {
      showToast("⚠️", "同步码解析失败", err.message);
    }
  };

  function switchMode(m) {
    clearExamTimer();
    state.mode = m;
    state.chapIdx = 0;
    state.search = "";
    searchInput.value = "";
    searchWrap.classList.remove("mobile-open");
    sidebarEl.classList.remove("open");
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
    else if (state.mode === "sql") window.SQL_SANDBOX.render(mainEl, { escapeHtml, awardXP, unlockAch });
    else if (state.mode === "cheat") renderCheatSheet();
    else if (state.mode === "cards") renderCards();
    else if (state.mode === "written") renderWritten();
    else if (state.mode === "quiz") {
      if (state.quizFilter.startsWith("exam_")) {
        renderMockExam();
      } else {
        let list, title;
        if (state.quizFilter === "ds") { list = window.COURSE_DS.quiz; title = "数据结构 · 30 道高频闯关测验"; }
        else if (state.quizFilter === "db") { list = window.COURSE_DB.quiz; title = "数据库原理 · 30 道高频闯关测验"; }
        else {
          list = shuffleCopy([...window.COURSE_DS.quiz, ...window.COURSE_DB.quiz]).slice(0, 15);
          title = "⚡ 双科随机 15 题极速练习";
        }
        renderQuiz(list, title, "点击选项立刻批改并弹出解析，连续答对 5 题解锁「五连击学霸」勋章，错题自动收入错题本！");
      }
    } else if (state.mode === "wrong") {
      const list = Object.values(state.wrong);
      renderQuiz(list, `📌 我的专属错题本（共 ${list.length} 题）`, "考前专门清零这些错题，每彻底搞懂一道可以点按钮移出。");
    }
  }

  /* ==================== 全局事件、手机搜索、主题与 PWA 离线缓存 ==================== */
  document.querySelectorAll(".tab-btn").forEach(btn => btn.onclick = () => switchMode(btn.dataset.mode));
  document.getElementById("brandHome").onclick = () => switchMode("home");
  searchInput.oninput = () => { state.search = searchInput.value; render(); };
  document.getElementById("menuToggle").onclick = () => sidebarEl.classList.toggle("open");
  document.getElementById("xpChip").onclick = () => switchMode("home");

  const mobileSearchBtn = document.getElementById("mobileSearchBtn");
  if (mobileSearchBtn) {
    mobileSearchBtn.onclick = () => {
      const open = searchWrap.classList.toggle("mobile-open");
      if (open) searchInput.focus();
    };
  }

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

  document.getElementById("fontToggle").onclick = (e) => {
    const on = document.body.classList.toggle("large-font");
    e.target.textContent = on ? "A-" : "A+";
  };
  document.getElementById("focusToggle").onclick = () => {
    document.getElementById("appLayout").classList.toggle("focus-mode");
  };

  document.getElementById("countdownBtn").onclick = () => {
    const v = prompt("请输入你的期末考试日期（格式 YYYY-MM-DD）：", state.examDate);
    if (v && /^\d{4}-\d{2}-\d{2}$/.test(v.trim())) {
      state.examDate = v.trim();
      localStorage.setItem(LS.EXAM_DATE, state.examDate);
      updateHeaderStats();
    }
  };

  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0;
    document.getElementById("scrollProgressFill").style.width = pct + "%";
  });

  const lb = document.getElementById("lightbox");
  document.getElementById("lightboxClose").onclick = () => lb.classList.add("hidden");
  lb.querySelector(".lightbox-backdrop").onclick = () => lb.classList.add("hidden");
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      lb.classList.add("hidden");
      closeSyncModal();
    }
    if (state.mode === "cards" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      if (e.code === "Space") { e.preventDefault(); const b = document.getElementById("cardFlipBtn"); if (b) b.click(); }
      else if (e.key === "ArrowLeft") { const b = document.getElementById("cardPrev"); if (b) b.click(); }
      else if (e.key === "ArrowRight") { const b = document.getElementById("cardNext"); if (b) b.click(); }
    }
  });

  // 安全注册 PWA Service Worker（仅在 http/https 环境下注册，本地 file:// 自动切换提示）
  const offlineBadge = document.getElementById("offlineBadge");
  if (offlineBadge) {
    if (location.protocol === "file:") {
      offlineBadge.textContent = "💻 本地离线文件模式（免联网）";
    } else if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").then(() => {
        offlineBadge.textContent = "📡 已开启断网离线缓存（28图全缓存）";
      }).catch(() => {
        offlineBadge.textContent = "🌐 在线学习模式（支持随时同步）";
      });
    } else {
      offlineBadge.textContent = "🌐 在线学习模式";
    }
  }

  render();
})();
