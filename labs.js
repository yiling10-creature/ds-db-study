window.renderInteractiveLabs = function (mainEl, helpers) {
  const { escapeHtml, awardXP, unlockAch } = helpers;

  mainEl.innerHTML = `
    <div class="hero-card">
      <span class="hero-tag">⚡ 6 大动画交互实验室</span>
      <h1>动起来学理论：亲眼看懂排序、AVL 旋转、KMP、哈希、范式与事务</h1>
      <p>光看静态文字总觉得抽象？这里内置了 6 个交互模拟器，随便输几组数据点播放，把考试最容易翻车的难点全部变成看得见的动画！每次玩懂一个实验还能涨 XP 经验并解锁勋章。</p>
    </div>

    <!-- LAB 1: 排序算法柱状图动画剧场 -->
    <section class="lab-card" id="lab-sort">
      <h2>1. ⚡ 排序算法柱状图动画剧场</h2>
      <p class="lab-desc">支持冒泡、直接插入、简单选择、快速排序！观察每一步比较（橙色）、交换（红色）、枢轴（紫色）与最终归位（绿色），配实时中文解说。</p>
      <div class="lab-controls">
        <select id="sortAlgo">
          <option value="quick">快速排序（挖坑/分区）</option>
          <option value="bubble">冒泡排序（大数沉底）</option>
          <option value="insert">直接插入排序（摸扑克牌）</option>
          <option value="select">简单选择排序（每趟挑最小）</option>
        </select>
        <input id="sortInput" value="49, 38, 65, 97, 76, 13, 27" style="width:240px" />
        <button class="btn primary" id="sortBuild">载入数组</button>
        <button class="btn" id="sortRand">随机一组</button>
        <button class="btn" id="sortPrev">◀ 上一步</button>
        <button class="btn green" id="sortPlay">▶ 自动播放</button>
        <button class="btn" id="sortNext">下一步 ▶</button>
        <span id="sortStepBadge" style="font-size:13px;font-weight:700;color:var(--text-muted)">0 / 0</span>
      </div>
      <div class="lab-output">
        <div id="sortNote" class="lab-narration">点击「自动播放」或「下一步」开始观看排序过程！</div>
        <div id="sortStage" class="sort-stage"></div>
      </div>
    </section>

    <!-- LAB 2: BST / AVL 实时画树 + 旋转提示 + 四种遍历动画 -->
    <section class="lab-card" id="lab-tree">
      <h2>2. 🌳 AVL 平衡树 &amp; BST 实时画树与遍历动画器</h2>
      <p class="lab-desc">一边插数字一边看树实时长出来！切换「AVL 自动旋转」vs「普通 BST（看有序输入退化成歪棍子）」，还能一键动画演示先序/中序/后序/层序遍历！</p>
      <div class="lab-controls">
        <select id="treeMode">
          <option value="avl">AVL 平衡树（自动 LL/RR/LR/RL 旋转）</option>
          <option value="bst">普通 BST（不旋转，看退化！）</option>
        </select>
        <input id="treeVal" type="number" placeholder="输个整数" style="width:105px" />
        <button class="btn primary" id="treeInsert">插入结点</button>
        <button class="btn" id="treePresetAll">一键演示4种旋转(30,20,10,25,28,40,35)</button>
        <button class="btn" id="treePresetDeg">演示有序退化(10,20,30,40,50)</button>
        <button class="btn warn" id="treeClear">清空</button>
      </div>
      <div class="lab-controls">
        <span style="font-size:13px;font-weight:700;color:var(--text-muted)">遍历动画：</span>
        <button class="btn" data-trav="pre">先序(根左右)</button>
        <button class="btn" data-trav="in">中序(左根右)</button>
        <button class="btn" data-trav="post">后序(左右根)</button>
        <button class="btn" data-trav="level">层序(队列)</button>
      </div>
      <div class="lab-output">
        <div id="treeNote" class="lab-narration">试试点击「一键演示4种旋转」，亲眼看它如何自动触发 LL / LR / RR / RL 旋转！</div>
        <div id="treeSvgWrap" style="text-align:center;min-height:240px"></div>
      </div>
    </section>

    <!-- LAB 3: KMP next + 滑窗匹配动画 -->
    <section class="lab-card" id="lab-kmp">
      <h2>3. 🔍 KMP next 步步算 + 字符串滑窗匹配动画</h2>
      <p class="lab-desc">不仅逐格拆解 next 数组，还能单步观看模式串在主串上滑动匹配：翻车时主串指针 i 绝不回头！</p>
      <div class="lab-controls">
        <label>主串 S: <input id="kmpText" value="ababaabababaab" style="width:185px" /></label>
        <label>模式串 P: <input id="kmpPat" value="ababaab" style="width:140px" /></label>
        <button class="btn primary" id="kmpRun">计算并开始匹配</button>
        <button class="btn" id="kmpStepPrev">◀ 上一步</button>
        <button class="btn green" id="kmpStepNext">下一步匹配 ▶</button>
        <span id="kmpStepInfo" style="font-size:13px;font-weight:700;color:var(--text-muted)"></span>
      </div>
      <div class="lab-output">
        <div id="kmpMatchView" style="margin-bottom:14px"></div>
        <div id="kmpNextTable"></div>
      </div>
    </section>

    <!-- LAB 4: 哈希表双模式对比 -->
    <section class="lab-card" id="lab-hash">
      <h2>4. 📦 哈希表「线性探测 vs 拉链法」双模式 ASL 对比器</h2>
      <p class="lab-desc">同时演示开放定址（线性探测）和链地址法（拉链法），高亮每一次冲突，自动算清成功/失败 ASL 的分母区别！</p>
      <div class="lab-controls">
        <label>表长 m: <input id="hashM" type="number" value="11" style="width:68px" /></label>
        <label>取模 p: <input id="hashP" type="number" value="11" style="width:68px" /></label>
        <label>关键字: <input id="hashKeys" value="22, 41, 53, 46, 30, 13, 12" style="width:240px" /></label>
        <button class="btn primary" id="hashRun">一键双模式对比</button>
      </div>
      <div id="hashOut" class="lab-output"></div>
    </section>

    <!-- LAB 5: 候选码 + 范式判定 + 二元无损连接检验 -->
    <section class="lab-card" id="lab-norm">
      <h2>5. 🧩 数据库「四类属性求候选码」+ 范式判定 + 无损连接检验器</h2>
      <p class="lab-desc">输入属性和函数依赖，自动分出 L/N/R/LR 四类属性、找出全部候选码、判定最高范式并给出拆解建议。</p>
      <div class="lab-controls">
        <input id="normAttrs" value="A,B,C,D" style="width:140px" />
        <input id="normFds" value="AB->C, C->D, D->A" style="width:260px" />
        <button class="btn primary" id="normRun">求解候选码与范式</button>
      </div>
      <div class="lab-controls">
        <button class="btn" data-norm-a="S,C,G,T,D" data-norm-f="SC->G, C->T, T->D">例1：烂大表(1NF)</button>
        <button class="btn" data-norm-a="A,B,C,D" data-norm-f="AB->C, C->D, D->A">例2：多码(3NF非BCNF)</button>
        <button class="btn" data-norm-a="A,B,C" data-norm-f="A->B, B->C">例3：传递依赖(2NF)</button>
        <button class="btn" data-norm-a="A,B,C" data-norm-f="AB->C, C->B">例4：经典BCNF反例</button>
      </div>
      <div id="normOut" class="lab-output"></div>
    </section>

    <!-- LAB 6: 检查点交互沙盘 + SVG 冲突前驱图 -->
    <section class="lab-card" id="lab-tx">
      <h2>6. 🔥 事务检查点 Checkpoint 互动沙盘 &amp; SVG 冲突前驱图判环器</h2>
      <p class="lab-desc">上半部分：点击切换每个事务的开始/提交状态，亲眼看系统断电后该 REDO 还是 UNDO！下半部分：输入任意调度序列，实时画 SVG 前驱图并标红死环！</p>
      <div class="lab-output" style="margin-bottom:14px">
        <div style="font-weight:800;margin-bottom:8px;color:var(--primary)">【互动沙盘】点击每个事务右侧按钮切换它的状态（绿线=检查点，红线=断电）：</div>
        <div id="cpSandbox"></div>
      </div>
      <div class="lab-controls">
        <input id="txInput" value="R1(A), W2(A), R2(B), W3(B), R3(C), W1(C)" style="width:370px" />
        <button class="btn primary" id="txRun">画 SVG 冲突前驱图</button>
        <button class="btn" data-tx-preset="R1(X), W2(X), W1(Y), R2(Y)">例：无环(可串行化)</button>
        <button class="btn" data-tx-preset="R1(A), W2(A), R2(B), W3(B), R3(C), W1(C)">例：三元环(不可串行化)</button>
      </div>
      <div id="txOut" class="lab-output"></div>
    </section>
  `;

  /* ==================== LAB 1: SORTING ANIMATOR ==================== */
  let sortFrames = [], sortIdx = 0, sortTimer = null;

  function genSortFrames(algo, initArr) {
    const a = [...initArr];
    const frames = [];
    const n = a.length;
    const snap = (note, opts = {}) => frames.push({ arr: [...a], note, ...opts });
    snap(`初始数组：[${a.join(", ")}]，准备开始演示！`);

    if (algo === "bubble") {
      const sorted = new Set();
      for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
          snap(`第 ${i + 1} 趟：比较相邻元素 ${a[j]} 和 ${a[j + 1]}`, { comparing: [j, j + 1], sorted: [...sorted] });
          if (a[j] > a[j + 1]) {
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
            swapped = true;
            snap(`发现左边更大，交换！变成 ${a[j]} 和 ${a[j + 1]}`, { swapping: [j, j + 1], sorted: [...sorted] });
          }
        }
        sorted.add(n - 1 - i);
        snap(`第 ${i + 1} 趟结束：本趟最大元素 ${a[n - 1 - i]} 已沉底永久归位！`, { sorted: [...sorted] });
        if (!swapped) break;
      }
      snap(`冒泡排序全部完成！最终有序：[${a.join(", ")}]`, { sorted: a.map((_, i) => i) });
    } else if (algo === "insert") {
      const sorted = [0];
      snap(`直接插入：把第 1 张牌 ${a[0]} 当成左手里已排好的牌`, { sorted: [...sorted] });
      for (let i = 1; i < n; i++) {
        const key = a[i];
        snap(`摸到新牌 ${key}（下标 ${i}），准备往左边有序区插入`, { pivot: [i], sorted: [...sorted] });
        let j = i - 1;
        while (j >= 0 && a[j] > key) {
          snap(`${a[j]} > ${key}，把 ${a[j]} 往右挪一格腾位置`, { comparing: [j, j + 1], sorted: [...sorted] });
          a[j + 1] = a[j];
          j--;
        }
        a[j + 1] = key;
        sorted.push(i);
        snap(`把 ${key} 稳稳插进下标 ${j + 1}！前 ${i + 1} 个元素已有序`, { swapping: [j + 1], sorted: [...sorted] });
      }
      snap(`直接插入排序完成！最终有序：[${a.join(", ")}]`, { sorted: a.map((_, i) => i) });
    } else if (algo === "select") {
      const sorted = [];
      for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        snap(`第 ${i + 1} 趟：假设当前最小是 ${a[minIdx]}（下标 ${minIdx}），往后扫描找更小的`, { pivot: [minIdx], sorted: [...sorted] });
        for (let j = i + 1; j < n; j++) {
          snap(`比较当前最小 ${a[minIdx]} 和 ${a[j]}`, { pivot: [minIdx], comparing: [j], sorted: [...sorted] });
          if (a[j] < a[minIdx]) {
            minIdx = j;
            snap(`发现更小的 ${a[minIdx]}！更新最小值位置为下标 ${minIdx}`, { pivot: [minIdx], sorted: [...sorted] });
          }
        }
        if (minIdx !== i) {
          [a[i], a[minIdx]] = [a[minIdx], a[i]];
          snap(`把找到的最小值 ${a[i]} 换到下标 ${i}！`, { swapping: [i, minIdx], sorted: [...sorted] });
        }
        sorted.push(i);
        snap(`第 ${i + 1} 趟结束：${a[i]} 永久归位！`, { sorted: [...sorted] });
      }
      snap(`简单选择排序完成！最终有序：[${a.join(", ")}]`, { sorted: a.map((_, i) => i) });
    } else {
      const fixed = new Set();
      function qsort(lo, hi) {
        if (lo >= hi) { if (lo === hi) fixed.add(lo); return; }
        const pivVal = a[lo];
        let l = lo, r = hi;
        snap(`快排区间 [${lo}..${hi}]：选首元素 ${pivVal} 为枢轴并挖坑！`, { pivot: [lo], sorted: [...fixed] });
        while (l < r) {
          while (l < r && a[r] >= pivVal) {
            snap(`右指针看 ${a[r]} >= ${pivVal}，不动继续左移`, { pivot: [l], comparing: [r], sorted: [...fixed] });
            r--;
          }
          if (l < r) {
            a[l] = a[r];
            snap(`右指针找到更小的 ${a[r]}，填进左坑下标 ${l}！`, { swapping: [l, r], sorted: [...fixed] });
            l++;
          }
          while (l < r && a[l] <= pivVal) {
            snap(`左指针看 ${a[l]} <= ${pivVal}，不动继续右移`, { pivot: [r], comparing: [l], sorted: [...fixed] });
            l++;
          }
          if (l < r) {
            a[r] = a[l];
            snap(`左指针找到更大的 ${a[l]}，填进右坑下标 ${r}！`, { swapping: [l, r], sorted: [...fixed] });
            r--;
          }
        }
        a[l] = pivVal;
        fixed.add(l);
        snap(`左右相遇于下标 ${l}，填入枢轴 ${pivVal}！左边全 ≤ ${pivVal}，右边全 ≥ ${pivVal}！`, { sorted: [...fixed], pivot: [l] });
        qsort(lo, l - 1);
        qsort(l + 1, hi);
      }
      qsort(0, n - 1);
      snap(`快速排序全部完成！最终有序：[${a.join(", ")}]`, { sorted: a.map((_, i) => i) });
    }
    return frames;
  }

  function renderSortFrame() {
    const f = sortFrames[sortIdx];
    if (!f) return;
    document.getElementById("sortNote").textContent = f.note;
    document.getElementById("sortStepBadge").textContent = `${sortIdx + 1} / ${sortFrames.length}`;
    const maxV = Math.max(...f.arr, 10);
    document.getElementById("sortStage").innerHTML = f.arr.map((v, i) => {
      const h = Math.max(30, Math.round((v / maxV) * 168));
      let cls = "";
      if ((f.swapping || []).includes(i)) cls = "swapping";
      else if ((f.pivot || []).includes(i)) cls = "pivot";
      else if ((f.comparing || []).includes(i)) cls = "comparing";
      else if ((f.sorted || []).includes(i)) cls = "sorted";
      return `<div class="sort-bar-wrap"><div class="sort-bar ${cls}" style="height:${h}px">${v}</div><div class="sort-idx">[${i}]</div></div>`;
    }).join("");
  }

  function stopSortPlay() {
    if (sortTimer) { clearInterval(sortTimer); sortTimer = null; }
    const btn = document.getElementById("sortPlay");
    if (btn) btn.textContent = "▶ 自动播放";
  }

  function buildSort() {
    stopSortPlay();
    const algo = document.getElementById("sortAlgo").value;
    const nums = document.getElementById("sortInput").value.split(/[,，\s]+/).map(Number).filter(x => !Number.isNaN(x)).slice(0, 12);
    if (nums.length < 2) return;
    sortFrames = genSortFrames(algo, nums);
    sortIdx = 0;
    renderSortFrame();
  }

  document.getElementById("sortBuild").onclick = buildSort;
  document.getElementById("sortAlgo").onchange = buildSort;
  document.getElementById("sortRand").onclick = () => {
    const r = Array.from({ length: 8 }, () => Math.floor(Math.random() * 88) + 10);
    document.getElementById("sortInput").value = r.join(", ");
    buildSort();
  };
  document.getElementById("sortPrev").onclick = () => { stopSortPlay(); if (sortIdx > 0) { sortIdx--; renderSortFrame(); } };
  document.getElementById("sortNext").onclick = () => { stopSortPlay(); if (sortIdx < sortFrames.length - 1) { sortIdx++; renderSortFrame(); } };
  document.getElementById("sortPlay").onclick = () => {
    if (sortTimer) { stopSortPlay(); return; }
    if (sortIdx >= sortFrames.length - 1) sortIdx = 0;
    document.getElementById("sortPlay").textContent = "⏸ 暂停播放";
    awardXP(10, "观看排序动画剧场");
    sortTimer = setInterval(() => {
      if (sortIdx < sortFrames.length - 1) { sortIdx++; renderSortFrame(); }
      else stopSortPlay();
    }, 620);
  };
  buildSort();

  /* ==================== LAB 2: LIVE AVL & BST TREE ==================== */
  let treeRoot = null, treeLastMsg = "", travTimer = null;

  function hOf(n) { return n ? n.h : 0; }
  function updH(n) { if (n) n.h = Math.max(hOf(n.l), hOf(n.r)) + 1; return n; }
  function bfOf(n) { return n ? hOf(n.l) - hOf(n.r) : 0; }

  function rotR(y) {
    const x = y.l, T2 = x.r;
    x.r = y; y.l = T2;
    updH(y); updH(x);
    return x;
  }
  function rotL(x) {
    const y = x.r, T2 = y.l;
    y.l = x; x.r = T2;
    updH(x); updH(y);
    return y;
  }

  function insertNode(n, val, isAvl) {
    if (!n) return { v: val, l: null, r: null, h: 1 };
    if (val < n.v) n.l = insertNode(n.l, val, isAvl);
    else if (val > n.v) n.r = insertNode(n.r, val, isAvl);
    else { treeLastMsg = `数字 ${val} 已经在树里了（不重复插入）。`; return n; }
    updH(n);
    if (!isAvl) return n;
    const bf = bfOf(n);
    if (bf > 1 && val < n.l.v) {
      treeLastMsg = `插入 ${val} 后，结点 ${n.v} 触发【LL 型失衡】→ 对 ${n.v} 右单旋，把 ${n.l.v} 提上去！`;
      unlockAch("ach_avl");
      return rotR(n);
    }
    if (bf < -1 && val > n.r.v) {
      treeLastMsg = `插入 ${val} 后，结点 ${n.v} 触发【RR 型失衡】→ 对 ${n.v} 左单旋，把 ${n.r.v} 提上去！`;
      unlockAch("ach_avl");
      return rotL(n);
    }
    if (bf > 1 && val > n.l.v) {
      treeLastMsg = `插入 ${val} 后，结点 ${n.v} 触发【LR 折线失衡】→ 先左旋 ${n.l.v} 再右旋 ${n.v}，提中间数 ${n.l.r.v} 当新根！`;
      unlockAch("ach_avl");
      n.l = rotL(n.l);
      return rotR(n);
    }
    if (bf < -1 && val < n.r.v) {
      treeLastMsg = `插入 ${val} 后，结点 ${n.v} 触发【RL 折线失衡】→ 先右旋 ${n.r.v} 再左旋 ${n.v}，提中间数 ${n.r.l.v} 当新根！`;
      unlockAch("ach_avl");
      n.r = rotR(n.r);
      return rotL(n);
    }
    return n;
  }

  function drawTreeSvg(highlightVal = null) {
    const wrap = document.getElementById("treeSvgWrap");
    if (!treeRoot) {
      wrap.innerHTML = `<div style="padding:45px;color:var(--text-muted)">树还是空的，输入数字点「插入结点」或点上方预设演示！</div>`;
      return;
    }
    const W = 720, levelH = 68;
    const depth = hOf(treeRoot);
    const H = Math.max(220, depth * levelH + 55);
    const edges = [], nodes = [];
    function layout(n, x, y, dx) {
      if (!n) return;
      if (n.l) { edges.push([x, y, x - dx, y + levelH]); layout(n.l, x - dx, y + levelH, Math.max(30, dx / 2)); }
      if (n.r) { edges.push([x, y, x + dx, y + levelH]); layout(n.r, x + dx, y + levelH, Math.max(30, dx / 2)); }
      nodes.push({ v: n.v, x, y, bf: bfOf(n) });
    }
    layout(treeRoot, W / 2, 34, Math.min(180, W / 4));
    wrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:720px;height:auto">
        ${edges.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--text-muted)" stroke-width="2.2" opacity="0.65"/>`).join("")}
        ${nodes.map(nd => {
          const isHi = highlightVal === nd.v;
          const fill = isHi ? "#f97316" : (Math.abs(nd.bf) > 1 ? "#ef4444" : "#2563eb");
          return `
            <g>
              <circle cx="${nd.x}" cy="${nd.y}" r="21" fill="${fill}" stroke="#fff" stroke-width="2.5"/>
              <text x="${nd.x}" y="${nd.y + 5}" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">${nd.v}</text>
              <text x="${nd.x + 25}" y="${nd.y - 12}" fill="var(--text-muted)" font-size="10.5" font-weight="700">BF:${nd.bf}</text>
            </g>`;
        }).join("")}
      </svg>`;
  }

  function doTreeInsert(val) {
    if (travTimer) { clearInterval(travTimer); travTimer = null; }
    const isAvl = document.getElementById("treeMode").value === "avl";
    treeLastMsg = `已插入 ${val}，当前树高 ${hOf(treeRoot) || 1}（节点旁 BF 为左高-右高平衡因子）。`;
    treeRoot = insertNode(treeRoot, val, isAvl);
    document.getElementById("treeNote").textContent = treeLastMsg;
    drawTreeSvg(val);
  }

  document.getElementById("treeInsert").onclick = () => {
    const inp = document.getElementById("treeVal");
    const v = Number(inp.value);
    if (inp.value === "" || Number.isNaN(v)) return;
    doTreeInsert(v);
    inp.value = "";
    inp.focus();
  };
  document.getElementById("treeClear").onclick = () => {
    if (travTimer) clearInterval(travTimer);
    treeRoot = null;
    document.getElementById("treeNote").textContent = "已清空整棵树。";
    drawTreeSvg();
  };

  function runTreePreset(seq, mode) {
    if (travTimer) clearInterval(travTimer);
    document.getElementById("treeMode").value = mode;
    treeRoot = null;
    let i = 0;
    awardXP(15, "体验 AVL/BST 动态画树");
    travTimer = setInterval(() => {
      if (i < seq.length) { doTreeInsert(seq[i++]); }
      else { clearInterval(travTimer); travTimer = null; }
    }, 780);
  }
  document.getElementById("treePresetAll").onclick = () => runTreePreset([30, 20, 10, 25, 28, 40, 35], "avl");
  document.getElementById("treePresetDeg").onclick = () => runTreePreset([10, 20, 30, 40, 50], "bst");

  document.querySelectorAll("[data-trav]").forEach(btn => {
    btn.onclick = () => {
      if (!treeRoot) return;
      if (travTimer) clearInterval(travTimer);
      const type = btn.dataset.trav;
      const order = [];
      function dfs(n) {
        if (!n) return;
        if (type === "pre") order.push(n.v);
        dfs(n.l);
        if (type === "in") order.push(n.v);
        dfs(n.r);
        if (type === "post") order.push(n.v);
      }
      if (type === "level") {
        const q = [treeRoot];
        while (q.length) { const u = q.shift(); order.push(u.v); if (u.l) q.push(u.l); if (u.r) q.push(u.r); }
      } else dfs(treeRoot);
      const names = { pre: "先序（根左右）", in: "中序（左根右，BST 必递增！）", post: "后序（左右根）", level: "层序（队列逐层）" };
      let k = 0;
      travTimer = setInterval(() => {
        if (k < order.length) {
          drawTreeSvg(order[k]);
          document.getElementById("treeNote").textContent = `${names[type]} 正在访问：${order.slice(0, k + 1).join(" → ")}`;
          k++;
        } else { clearInterval(travTimer); travTimer = null; }
      }, 650);
    };
  });
  [30, 20, 40, 10, 25].forEach(v => { treeRoot = insertNode(treeRoot, v, true); });
  drawTreeSvg();

  /* ==================== LAB 3: KMP SLIDING WINDOW + NEXT ==================== */
  let kmpSteps = [], kmpStepIdx = 0;

  function computeNext1(p) {
    const n = p.length, next = [0]; // 1-indexed
    const rows = [];
    for (let j = 1; j <= n; j++) {
      if (j === 1) { next[1] = 0; rows.push({ j, ch: p[0], sub: "（无）", match: "固定规定", L: "-", val: 0 }); }
      else if (j === 2) { next[2] = 1; rows.push({ j, ch: p[1], sub: p[0], match: "无真前后缀", L: 0, val: 1 }); }
      else {
        const sub = p.slice(0, j - 1);
        let L = 0, m = "无";
        for (let len = sub.length - 1; len >= 1; len--) {
          if (sub.slice(0, len) === sub.slice(sub.length - len)) { L = len; m = `"${sub.slice(0, len)}"`; break; }
        }
        next[j] = L + 1;
        rows.push({ j, ch: p[j - 1], sub, match: m, L, val: L + 1 });
      }
    }
    return { next, rows };
  }

  function runKmpLab() {
    const S = document.getElementById("kmpText").value.trim();
    const P = document.getElementById("kmpPat").value.trim();
    if (!S || !P) return;
    const { next, rows } = computeNext1(P);
    kmpSteps = [];
    let i = 1, j = 1;
    let guard = 0;
    while (i <= S.length && j <= P.length && guard++ < 150) {
      if (j === 0 || S[i - 1] === P[j - 1]) {
        kmpSteps.push({
          i, j, offset: i - j, ok: true,
          note: j === 0 ? `j=0，主串 i 右移到 ${i + 1}，模式串从第 1 位重对齐` : `匹配成功！S[${i}]='${S[i - 1]}' == P[${j}]='${P[j - 1]}'，继续比下一位！`
        });
        i++; j++;
      } else {
        kmpSteps.push({
          i, j, offset: i - j, ok: false,
          note: `失配！S[${i}]='${S[i - 1]}' ≠ P[${j}]='${P[j - 1]}' → 主串 i=${i} 绝不回头，查 next[${j}]=${next[j]}，模式串向右一滑对齐！`
        });
        j = next[j];
      }
    }
    if (j > P.length) {
      kmpSteps.push({ i: i - 1, j: P.length, offset: i - 1 - P.length, done: true, note: `🎉 匹配成功！模式串出现在主串第 ${i - P.length} 位（下标从 1 起）！` });
    }
    kmpStepIdx = 0;
    renderKmpStep(S, P);
    document.getElementById("kmpNextTable").innerHTML = `
      <div style="font-weight:800;margin-bottom:6px;color:var(--primary)">next[1..${P.length}] = [ ${next.slice(1).join(", ")} ]</div>
      <table class="nice-table">
        <thead><tr><th>下标 j</th><th>字符 P[j]</th><th>前 j-1 位子串</th><th>最长相等真前后缀</th><th>L</th><th>next[j]=L+1</th></tr></thead>
        <tbody>${rows.map(r => `<tr><td>${r.j}</td><td><strong>${escapeHtml(r.ch)}</strong></td><td><code>${escapeHtml(r.sub)}</code></td><td>${escapeHtml(r.match)}</td><td>${r.L}</td><td><strong style="color:var(--red)">${r.val}</strong></td></tr>`).join("")}</tbody>
      </table>`;
    unlockAch("ach_kmp");
  }

  function renderKmpStep(S, P) {
    const st = kmpSteps[kmpStepIdx];
    if (!st) return;
    document.getElementById("kmpStepInfo").textContent = `匹配步 ${kmpStepIdx + 1} / ${kmpSteps.length}`;
    const sCells = S.split("").map((ch, idx) => {
      const pos = idx + 1;
      let cls = "";
      if (st.done && pos > st.offset && pos <= st.offset + P.length) cls = "match";
      else if (pos === st.i && st.j > 0) cls = st.ok ? "match" : "mismatch";
      else if (pos > st.offset && pos < st.i) cls = "match";
      return `<span class="kmp-cell ${cls}">${escapeHtml(ch)}</span>`;
    }).join("");
    const spacers = Array(Math.max(0, st.offset)).fill(`<span class="kmp-cell spacer"></span>`).join("");
    const pCells = P.split("").map((ch, idx) => {
      const pos = idx + 1;
      let cls = "";
      if (st.done) cls = "match";
      else if (pos === st.j) cls = st.ok ? "match" : "mismatch";
      else if (pos < st.j) cls = "match";
      return `<span class="kmp-cell ${cls}">${escapeHtml(ch)}</span>`;
    }).join("");
    document.getElementById("kmpMatchView").innerHTML = `
      <div class="lab-narration">${escapeHtml(st.note)}</div>
      <div class="kmp-row"><span style="width:52px;font-weight:700;font-size:13px">主串 S:</span>${sCells}</div>
      <div class="kmp-row"><span style="width:52px;font-weight:700;font-size:13px">模式 P:</span>${spacers}${pCells}</div>`;
  }

  document.getElementById("kmpRun").onclick = () => { awardXP(10, "完成 KMP 滑窗模拟"); runKmpLab(); };
  document.getElementById("kmpStepPrev").onclick = () => {
    if (kmpStepIdx > 0) { kmpStepIdx--; renderKmpStep(document.getElementById("kmpText").value.trim(), document.getElementById("kmpPat").value.trim()); }
  };
  document.getElementById("kmpStepNext").onclick = () => {
    if (kmpStepIdx < kmpSteps.length - 1) { kmpStepIdx++; renderKmpStep(document.getElementById("kmpText").value.trim(), document.getElementById("kmpPat").value.trim()); }
  };
  runKmpLab();

  /* ==================== LAB 4: HASH LINEAR VS CHAINING ==================== */
  function runHash() {
    const m = Math.max(3, Math.min(25, Number(document.getElementById("hashM").value) || 11));
    const p = Math.max(2, Math.min(m, Number(document.getElementById("hashP").value) || m));
    const keys = document.getElementById("hashKeys").value.split(/[,，\s]+/).map(Number).filter(x => !Number.isNaN(x));
    const table = Array(m).fill(null);
    const chains = Array.from({ length: p }, () => []);
    let succLin = 0, cntLin = 0, succCh = 0;

    keys.forEach(k => {
      const h = ((k % p) + p) % p;
      chains[h].push(k);
      succCh += chains[h].length;
      if (cntLin < m) {
        let pos = h, step = 1;
        while (table[pos] !== null) { pos = (pos + 1) % m; step++; }
        table[pos] = { val: k, step };
        succLin += step;
        cntLin++;
      }
    });
    let failLin = 0;
    for (let addr = 0; addr < p; addr++) {
      let pos = addr, c = 1;
      while (table[pos] !== null && c <= m) { pos = (pos + 1) % m; c++; }
      failLin += c;
    }
    const failCh = chains.reduce((acc, arr) => acc + arr.length, 0);

    document.getElementById("hashOut").innerHTML = `
      <div style="font-weight:800;color:var(--primary);margin-bottom:6px">① 开放定址 · 线性探测法（橙色格 = 发生过冲突往后挪）</div>
      <div class="slot-grid">
        ${table.map((cell, i) => `
          <div class="slot-cell ${cell ? (cell.step > 1 ? "collided" : "filled") : ""}">
            <div class="slot-idx">[${i}]</div>
            <div class="slot-val">${cell ? cell.val : "空"}</div>
            <div class="slot-idx">${cell ? `查${cell.step}次` : "-"}</div>
          </div>`).join("")}
      </div>
      <div class="callout tip" style="margin:8px 0 16px">
        线性探测：<strong>ASL(成功) = ${succLin}/${cntLin} = ${(cntLin ? succLin / cntLin : 0).toFixed(2)}</strong> ｜
        <strong>ASL(失败) = ${failLin}/${p} = ${(failLin / p).toFixed(2)}</strong>
      </div>
      <div style="font-weight:800;color:var(--purple);margin-bottom:6px">② 链地址法（拉链法：同余数全挂成小链表，永不发生二次聚集！）</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:6px;font-size:13.5px">
        ${chains.map((ch, i) => `<div style="padding:6px 10px;border-radius:8px;background:var(--surface-solid);border:1px solid var(--border)"><strong>[${i}]</strong> → ${ch.length ? ch.join(" → ") : "<span style='color:var(--text-muted)'>NULL</span>"}</div>`).join("")}
      </div>
      <div class="callout key" style="margin:10px 0 0">
        链地址法：<strong>ASL(成功) = ${succCh}/${keys.length} = ${(keys.length ? succCh / keys.length : 0).toFixed(2)}</strong> ｜
        平均链长（不计空指针）<strong>ASL(失败) = ${failCh}/${p} = ${(failCh / p).toFixed(2)}</strong>
      </div>`;
  }
  document.getElementById("hashRun").onclick = () => { awardXP(10, "完成哈希双模式对比"); runHash(); };
  runHash();

  /* ==================== LAB 5: CANDIDATE KEY + NORMALIZATION ==================== */
  function runNorm() {
    const attrs = document.getElementById("normAttrs").value.split(/[,，\s]+/).map(s => s.trim()).filter(Boolean);
    const fdRaw = document.getElementById("normFds").value.split(/[,，;；]+/).map(s => s.trim()).filter(Boolean);
    const fds = [];
    fdRaw.forEach(item => {
      const parts = item.split("->");
      if (parts.length !== 2) return;
      const lhs = [...new Set(parts[0].trim().split("").filter(ch => attrs.includes(ch)))];
      const rhs = [...new Set(parts[1].trim().split("").filter(ch => attrs.includes(ch)))];
      if (lhs.length && rhs.length) fds.push({ lhs, rhs });
    });
    function closure(start) {
      const res = new Set(start);
      let chg = true;
      while (chg) {
        chg = false;
        for (const fd of fds) {
          if (fd.lhs.every(x => res.has(x))) {
            for (const y of fd.rhs) if (!res.has(y)) { res.add(y); chg = true; }
          }
        }
      }
      return res;
    }
    const inL = new Set(), inR = new Set();
    fds.forEach(fd => { fd.lhs.forEach(x => inL.add(x)); fd.rhs.forEach(y => inR.add(y)); });
    const L = [], R = [], LR = [], N = [];
    attrs.forEach(a => {
      if (inL.has(a) && inR.has(a)) LR.push(a);
      else if (inL.has(a)) L.push(a);
      else if (inR.has(a)) R.push(a);
      else N.push(a);
    });
    const base = [...L, ...N];
    const candKeys = [];
    const isSuper = arr => closure(arr).size === attrs.length;
    const hasSub = arr => { const s = new Set(arr); return candKeys.some(k => k.every(x => s.has(x))); };
    for (let sz = 0; sz <= LR.length; sz++) {
      (function comb(st, ch) {
        if (ch.length === sz) {
          const c = [...base, ...ch];
          if (c.length && !hasSub(c) && isSuper(c)) candKeys.push(c);
          return;
        }
        for (let i = st; i < LR.length; i++) comb(i + 1, [...ch, LR[i]]);
      })(0, []);
    }
    const prime = new Set();
    candKeys.forEach(k => k.forEach(a => prime.add(a)));
    const nonPrime = attrs.filter(a => !prime.has(a));

    let is2 = true, is3 = true, isB = true;
    const reasons = [];
    for (const fd of fds) {
      for (const y of fd.rhs) {
        if (fd.lhs.includes(y)) continue;
        const sup = isSuper(fd.lhs);
        if (!sup) {
          isB = false;
          reasons.push(`依赖 <code>${fd.lhs.join("")}→${y}</code> 的左边 <code>${fd.lhs.join("")}</code> 不是超码 → <strong>破坏 BCNF</strong>`);
        }
        if (!prime.has(y)) {
          const proper = candKeys.some(k => fd.lhs.length < k.length && fd.lhs.every(x => k.includes(x)));
          if (proper) { is2 = false; is3 = false; reasons.push(`非主属性 <code>${y}</code> 部分依赖于候选码的一部分 <code>${fd.lhs.join("")}</code> → <strong>破坏 2NF</strong>`); }
          else if (!sup) { is3 = false; reasons.push(`非主属性 <code>${y}</code> 经非超码 <code>${fd.lhs.join("")}</code> 传递依赖于码 → <strong>破坏 3NF</strong>`); }
        }
      }
    }
    const lv = isB ? "BCNF（最高洁净度！）" : (is3 ? "3NF（但不满足 BCNF）" : (is2 ? "2NF（但不满足 3NF）" : "1NF（存在部分依赖，急需拆表！）"));
    document.getElementById("normOut").innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:12px">
        <div class="callout danger" style="margin:0"><span class="callout-title">L类（仅在左·必进码）</span>${L.join(", ") || "无"}</div>
        <div class="callout warn" style="margin:0"><span class="callout-title">N类（都没出现·必进码）</span>${N.join(", ") || "无"}</div>
        <div class="callout" style="margin:0"><span class="callout-title">R类（仅在右·绝不进码）</span>${R.join(", ") || "无"}</div>
        <div class="callout key" style="margin:0"><span class="callout-title">LR类（两边都有·备选）</span>${LR.join(", ") || "无"}</div>
      </div>
      <p style="margin:6px 0"><strong>全部候选码：</strong> <span style="color:var(--primary);font-weight:900;font-size:16px">${candKeys.map(k => "(" + k.join("") + ")").join("、") || "无"}</span></p>
      <p style="margin:6px 0"><strong>主属性：</strong> ${[...prime].join(", ")} ｜ <strong>非主属性：</strong> ${nonPrime.join(", ") || "无（全是主属性！）"}</p>
      <p style="margin:6px 0"><strong>最高满足范式：</strong> <span style="color:var(--green);font-weight:900;font-size:16px">${lv}</span></p>
      ${reasons.length ? `<ul style="margin:8px 0 0;padding-left:20px;font-size:14px">${reasons.map(r => `<li>${r}</li>`).join("")}</ul>` : `<div class="callout tip" style="margin:8px 0 0">完美！每一条非平凡函数依赖的左边都是超码，干净达到 BCNF！</div>`}
    `;
  }
  document.getElementById("normRun").onclick = () => { awardXP(15, "使用候选码与范式自动求解器"); unlockAch("ach_3nf"); runNorm(); };
  document.querySelectorAll("[data-norm-a]").forEach(b => b.onclick = () => {
    document.getElementById("normAttrs").value = b.dataset.normA;
    document.getElementById("normFds").value = b.dataset.normF;
    runNorm();
  });
  runNorm();

  /* ==================== LAB 6: CHECKPOINT SANDBOX + SVG PRECEDENCE GRAPH ==================== */
  const cpStates = [
    { name: "T1", mode: 0 },
    { name: "T2", mode: 1 },
    { name: "T3", mode: 2 },
    { name: "T4", mode: 3 }
  ];
  const cpModes = [
    { label: "检查点前已提交", left: 8, width: 30, col: "#94a3b8", act: "无需操作", actCol: "var(--text-muted)", desc: "检查点时已强制刷盘" },
    { label: "跨检查点后提交", left: 18, width: 52, col: "#16a34a", act: "REDO 重做", actCol: "var(--green)", desc: "已提交但可能未落盘" },
    { label: "检查点后未提交", left: 52, width: 33, col: "#dc2626", act: "UNDO 撤销", actCol: "var(--red)", desc: "断电时仍未提交" },
    { label: "跨检查点未提交", left: 24, width: 61, col: "#ea580c", act: "UNDO 撤销", actCol: "var(--orange)", desc: "断电时仍未提交" }
  ];

  function renderCpSandbox() {
    document.getElementById("cpSandbox").innerHTML = cpStates.map((t, i) => {
      const m = cpModes[t.mode];
      return `
        <div class="cp-row">
          <strong>${t.name}</strong>
          <div class="cp-track">
            <div class="cp-line-chk" title="检查点"></div>
            <div class="cp-line-crash" title="断电故障"></div>
            <div class="cp-bar" style="left:${m.left}%;width:${m.width}%;background:${m.col}"></div>
          </div>
          <div style="text-align:right">
            <button class="btn" style="padding:3px 8px;font-size:12px" data-cp-i="${i}">${m.label} ↻</button>
            <div style="font-size:12px;font-weight:800;color:${m.actCol};margin-top:3px">→ ${m.act}</div>
          </div>
        </div>`;
    }).join("");
    document.querySelectorAll("[data-cp-i]").forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.cpI);
        cpStates[idx].mode = (cpStates[idx].mode + 1) % cpModes.length;
        renderCpSandbox();
        unlockAch("ach_tx");
      };
    });
  }
  renderCpSandbox();

  function runTx() {
    const raw = document.getElementById("txInput").value.split(/[,，;\s]+/).map(s => s.trim()).filter(Boolean);
    const ops = [], txSet = new Set();
    raw.forEach(s => {
      const m = s.match(/^([RrWw])(\d+)\(([^)]+)\)$/);
      if (m) {
        const type = m[1].toUpperCase(), tx = "T" + m[2], item = m[3].trim();
        ops.push({ type, tx, item, raw: `${type}${m[2]}(${item})` });
        txSet.add(tx);
      }
    });
    const edges = new Map(), logs = [];
    for (let i = 0; i < ops.length; i++) {
      for (let j = i + 1; j < ops.length; j++) {
        if (ops[i].tx !== ops[j].tx && ops[i].item === ops[j].item && (ops[i].type === "W" || ops[j].type === "W")) {
          const key = `${ops[i].tx}->${ops[j].tx}`;
          if (!edges.has(key)) edges.set(key, { u: ops[i].tx, v: ops[j].tx, items: new Set() });
          edges.get(key).items.add(ops[i].item);
          logs.push(`${ops[i].raw} 先于 ${ops[j].raw}（操作 ${ops[i].item}）→ <strong>${ops[i].tx} → ${ops[j].tx}</strong>`);
        }
      }
    }
    const nodes = [...txSet].sort();
    const indeg = {}, adj = {};
    nodes.forEach(n => { indeg[n] = 0; adj[n] = []; });
    edges.forEach(({ u, v }) => { adj[u].push(v); indeg[v]++; });
    const q = nodes.filter(n => indeg[n] === 0), topo = [];
    while (q.length) { const u = q.shift(); topo.push(u); adj[u].forEach(v => { if (--indeg[v] === 0) q.push(v); }); }
    const ok = topo.length === nodes.length;

    // Draw SVG directed precedence graph
    const cx = 200, cy = 95, R = 64;
    const pos = {};
    nodes.forEach((n, i) => {
      const ang = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(1, nodes.length);
      pos[n] = { x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang) };
    });
    const edgeColor = ok ? "#16a34a" : "#dc2626";
    const svgEdges = [...edges.values()].map(e => {
      const p1 = pos[e.u], p2 = pos[e.v];
      const dx = p2.x - p1.x, dy = p2.y - p1.y, L = Math.hypot(dx, dy) || 1;
      const x1 = p1.x + (dx / L) * 24, y1 = p1.y + (dy / L) * 24;
      const x2 = p2.x - (dx / L) * 26, y2 = p2.y - (dy / L) * 26;
      const mx = (x1 + x2) / 2 - (dy / L) * 14, my = (y1 + y2) / 2 + (dx / L) * 14;
      return `
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${edgeColor}" stroke-width="2.5" marker-end="url(#txArr)"/>
        <text x="${mx}" y="${my}" text-anchor="middle" fill="${edgeColor}" font-size="11" font-weight="800">${[...e.items].join("/")}</text>`;
    }).join("");
    const svgNodes = nodes.map(n => `
      <circle cx="${pos[n].x}" cy="${pos[n].y}" r="21" fill="#7c3aed" stroke="#fff" stroke-width="2.5"/>
      <text x="${pos[n].x}" y="${pos[n].y + 5}" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">${n}</text>`).join("");

    document.getElementById("txOut").innerHTML = `
      <div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
        <svg viewBox="0 0 400 190" style="width:360px;max-width:100%;height:auto;background:var(--surface-solid);border-radius:10px;border:1px solid var(--border)">
          <defs><marker id="txArr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="${edgeColor}"/></marker></defs>
          ${svgEdges}${svgNodes}
        </svg>
        <div style="flex:1;min-width:240px">
          <div style="font-weight:900;font-size:15.5px;margin-bottom:8px;color:${ok ? "var(--green)" : "var(--red)"}">
            ${ok ? `✓ 前驱图无环！冲突可串行化，等价串行顺序：${topo.join(" → ")}` : "✕ 前驱图存在有向环！不是冲突可串行化的！"}
          </div>
          <div style="font-size:13.5px;color:var(--text-muted)">${logs.join("<br/>") || "无冲突对"}</div>
        </div>
      </div>`;
  }
  document.getElementById("txRun").onclick = () => { awardXP(15, "绘制冲突前驱图"); unlockAch("ach_tx"); runTx(); };
  document.querySelectorAll("[data-tx-preset]").forEach(b => b.onclick = () => { document.getElementById("txInput").value = b.dataset.txPreset; runTx(); });
  runTx();
};
