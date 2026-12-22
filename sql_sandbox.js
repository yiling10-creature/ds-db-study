(function () {
  // 经典教学三表：Student, Course, SC（含 NULL 值与未选课学生，覆盖全部期末考点！）
  const INITIAL_DB = {
    Student: [
      { Sno: "S01", Sname: "张明", Ssex: "男", Sage: 20, Sdept: "CS" },
      { Sno: "S02", Sname: "李红", Ssex: "女", Sage: 19, Sdept: "CS" },
      { Sno: "S03", Sname: "王刚", Ssex: "男", Sage: 21, Sdept: "AI" },
      { Sno: "S04", Sname: "赵雪", Ssex: "女", Sage: 20, Sdept: "CS" },
      { Sno: "S05", Sname: "张伟", Ssex: "男", Sage: 22, Sdept: "AI" },
      { Sno: "S06", Sname: "刘芳", Ssex: "女", Sage: 19, Sdept: "SE" }
    ],
    Course: [
      { Cno: "C01", Cname: "数据结构", Cpno: null, Ccredit: 4 },
      { Cno: "C02", Cname: "数据库", Cpno: "C01", Ccredit: 4 },
      { Cno: "C03", Cname: "操作系统", Cpno: "C01", Ccredit: 3 }
    ],
    SC: [
      { Sno: "S01", Cno: "C01", Grade: 92 },
      { Sno: "S01", Cno: "C02", Grade: 88 },
      { Sno: "S01", Cno: "C03", Grade: 85 },
      { Sno: "S02", Cno: "C01", Grade: 78 },
      { Sno: "S02", Cno: "C02", Grade: 95 },
      { Sno: "S03", Cno: "C01", Grade: 82 },
      { Sno: "S03", Cno: "C02", Grade: null },
      { Sno: "S04", Cno: "C01", Grade: 66 },
      { Sno: "S04", Cno: "C02", Grade: 84 },
      { Sno: "S04", Cno: "C03", Grade: 90 },
      { Sno: "S05", Cno: "C02", Grade: 73 }
      // 注意：S06 刘芳一门课都没选！S03 的 C02 成绩是 NULL！S01 和 S04 选修了全部 3 门课！
    ]
  };

  function cloneDb() {
    return JSON.parse(JSON.stringify(INITIAL_DB));
  }

  /* ==================== 纯 JS 教学级 SQL 解析与执行引擎 ==================== */
  function stripComments(sql) {
    return sql.replace(/--[^\n]*/g, " ").replace(/\/\*[\s\S]*?\*\//g, " ").trim().replace(/;+\s*$/, "");
  }

  function splitTopLevel(str, sepRegex) {
    const res = [];
    let depth = 0, inStr = false, cur = "";
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === "'" && str[i - 1] !== "\\") { inStr = !inStr; cur += ch; continue; }
      if (!inStr) {
        if (ch === "(") depth++;
        else if (ch === ")") depth--;
        else if (depth === 0) {
          const rest = str.slice(i);
          const m = rest.match(sepRegex);
          if (m && m.index === 0) {
            res.push(cur.trim());
            cur = "";
            i += m[0].length - 1;
            continue;
          }
        }
      }
      cur += ch;
    }
    if (cur.trim()) res.push(cur.trim());
    return res;
  }

  function findTopKeyword(str, kw) {
    let depth = 0, inStr = false;
    const re = new RegExp("^\\b" + kw + "\\b", "i");
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === "'" && str[i - 1] !== "\\") { inStr = !inStr; continue; }
      if (!inStr) {
        if (ch === "(") depth++;
        else if (ch === ")") depth--;
        else if (depth === 0 && (i === 0 || /\s|\)/.test(str[i - 1]))) {
          const m = str.slice(i).match(re);
          if (m) return { idx: i, len: m[0].length };
        }
      }
    }
    return null;
  }

  function lookupCol(row, ident, outerCtx, allowStripPrefix = false) {
    const key = ident.trim();
    if (key in row) return row[key];
    const low = key.toLowerCase();
    for (const k of Object.keys(row)) {
      if (k.toLowerCase() === low) return row[k];
    }
    if (!key.includes(".")) {
      const suffix = "." + low;
      for (const k of Object.keys(row)) {
        if (k.toLowerCase().endsWith(suffix)) return row[k];
      }
    }
    if (outerCtx) return lookupCol(outerCtx, ident, null, allowStripPrefix);
    if (allowStripPrefix && key.includes(".")) {
      const bare = low.split(".").pop();
      for (const k of Object.keys(row)) {
        if (k.toLowerCase() === bare) return row[k];
      }
    }
    return undefined;
  }

  function evalScalar(expr, row, outerCtx, db) {
    const s = expr.trim();
    if (/^NULL$/i.test(s)) return null;
    if (/^'([^']*)'$/.test(s)) return s.slice(1, -1);
    if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
    if (s.startsWith("(") && s.endsWith(")")) {
      // Check balanced outer parens
      let d = 0, ok = true, inS = false;
      for (let i = 0; i < s.length - 1; i++) {
        if (s[i] === "'") inS = !inS;
        if (!inS) { if (s[i] === "(") d++; else if (s[i] === ")") d--; if (d === 0) { ok = false; break; } }
      }
      if (ok) {
        const inner = s.slice(1, -1).trim();
        if (/^SELECT\b/i.test(inner)) {
          const sub = runSelect(inner, db, { ...(outerCtx || {}), ...row });
          if (!sub.rows.length) return null;
          return sub.rows[0][sub.cols[0]];
        }
        return evalScalar(inner, row, outerCtx, db);
      }
    }
    // Simple arithmetic + - * /
    const addParts = splitTopLevel(s, /^\s*([+-])\s*/);
    if (addParts.length > 1) {
      // Rebuild with operators
      let val = evalScalar(addParts[0], row, outerCtx, db);
      let pos = s.indexOf(addParts[0]) + addParts[0].length;
      for (let i = 1; i < addParts.length; i++) {
        const op = s.slice(pos).trim()[0];
        const rhs = evalScalar(addParts[i], row, outerCtx, db);
        if (val === null || rhs === null) return null;
        val = op === "+" ? Number(val) + Number(rhs) : Number(val) - Number(rhs);
        pos = s.indexOf(addParts[i], pos) + addParts[i].length;
      }
      return val;
    }
    const v = lookupCol(row, s, outerCtx);
    return v === undefined ? null : v;
  }

  function evalAgg(expr, groupRows, outerCtx, db) {
    const s = expr.trim();
    const m = s.match(/^(COUNT|SUM|AVG|MAX|MIN)\s*\(\s*(DISTINCT\s+)?(.+?)\s*\)$/i);
    if (!m) return evalScalar(s, groupRows[0] || {}, outerCtx, db);
    const fn = m[1].toUpperCase();
    const isDist = !!m[2];
    const arg = m[3].trim();
    if (fn === "COUNT" && arg === "*") return groupRows.length;
    let vals = groupRows.map(r => evalScalar(arg, r, outerCtx, db)).filter(v => v !== null && v !== undefined);
    if (isDist) vals = [...new Set(vals)];
    if (fn === "COUNT") return vals.length;
    if (!vals.length) return null;
    const nums = vals.map(Number);
    if (fn === "SUM") return nums.reduce((a, b) => a + b, 0);
    if (fn === "AVG") return Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2));
    if (fn === "MAX") return Math.max(...nums);
    if (fn === "MIN") return Math.min(...nums);
    return null;
  }

  function sqlLike(val, pat) {
    if (val === null || val === undefined) return false;
    const esc = String(pat).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*").replace(/_/g, ".");
    return new RegExp("^" + esc + "$").test(String(val));
  }

  function evalCond(cond, rowOrGroup, isGroup, outerCtx, db) {
    const s = cond.trim();
    if (!s) return true;
    // Strip wrapping parens
    if (s.startsWith("(") && s.endsWith(")")) {
      let d = 0, ok = true, inS = false;
      for (let i = 0; i < s.length - 1; i++) {
        if (s[i] === "'") inS = !inS;
        if (!inS) { if (s[i] === "(") d++; else if (s[i] === ")") d--; if (d === 0) { ok = false; break; } }
      }
      if (ok) return evalCond(s.slice(1, -1), rowOrGroup, isGroup, outerCtx, db);
    }

    // OR (lowest precedence)
    const orParts = splitTopLevel(s, /^\bOR\b/i);
    if (orParts.length > 1) return orParts.some(p => evalCond(p, rowOrGroup, isGroup, outerCtx, db));

    // AND (handle BETWEEN ... AND ... carefully!)
    const andParts = [];
    {
      let depth = 0, inS = false, cur = "", inBetween = false;
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === "'" && s[i - 1] !== "\\") { inS = !inS; cur += ch; continue; }
        if (!inS) {
          if (ch === "(") depth++;
          else if (ch === ")") depth--;
          else if (depth === 0 && (i === 0 || /\s|\)/.test(s[i - 1]))) {
            if (/^\bBETWEEN\b/i.test(s.slice(i))) inBetween = true;
            else if (/^\bAND\b/i.test(s.slice(i))) {
              if (inBetween) { inBetween = false; }
              else { andParts.push(cur.trim()); cur = ""; i += 2; continue; }
            }
          }
        }
        cur += ch;
      }
      if (cur.trim()) andParts.push(cur.trim());
    }
    if (andParts.length > 1) return andParts.every(p => evalCond(p, rowOrGroup, isGroup, outerCtx, db));

    const mergedRow = isGroup ? (rowOrGroup[0] || {}) : rowOrGroup;
    const subOuter = { ...(outerCtx || {}), ...mergedRow };
    const evalV = (ex) => isGroup ? evalAgg(ex, rowOrGroup, outerCtx, db) : evalScalar(ex, rowOrGroup, outerCtx, db);

    // NOT EXISTS / EXISTS
    const mEx = s.match(/^(NOT\s+)?EXISTS\s*\(([\s\S]+)\)$/i);
    if (mEx) {
      const sub = runSelect(mEx[2].trim(), db, subOuter);
      return mEx[1] ? sub.rows.length === 0 : sub.rows.length > 0;
    }

    // NOT (...)
    if (/^NOT\s+/i.test(s)) return !evalCond(s.replace(/^NOT\s+/i, ""), rowOrGroup, isGroup, outerCtx, db);

    // IS [NOT] NULL
    const mNull = s.match(/^(.+?)\s+IS\s+(NOT\s+)?NULL$/i);
    if (mNull) {
      const v = evalV(mNull[1]);
      return mNull[2] ? v !== null && v !== undefined : v === null || v === undefined;
    }

    // [NOT] BETWEEN a AND b
    const mBet = s.match(/^(.+?)\s+(NOT\s+)?BETWEEN\s+(.+?)\s+AND\s+(.+)$/i);
    if (mBet) {
      const v = evalV(mBet[1]), a = evalV(mBet[3]), b = evalV(mBet[4]);
      if (v === null || a === null || b === null) return false;
      const hit = v >= a && v <= b;
      return mBet[2] ? !hit : hit;
    }

    // [NOT] LIKE
    const mLike = s.match(/^(.+?)\s+(NOT\s+)?LIKE\s+(.+)$/i);
    if (mLike) {
      const v = evalV(mLike[1]), p = evalV(mLike[3]);
      const hit = sqlLike(v, p);
      return mLike[2] ? !hit : hit;
    }

    // [NOT] IN (...)
    const mIn = s.match(/^(.+?)\s+(NOT\s+)?IN\s*\(([\s\S]+)\)$/i);
    if (mIn) {
      const v = evalV(mIn[1]);
      if (v === null || v === undefined) return false;
      const inner = mIn[3].trim();
      let list;
      if (/^SELECT\b/i.test(inner)) {
        const sub = runSelect(inner, db, subOuter);
        list = sub.rows.map(r => r[sub.cols[0]]);
      } else {
        list = splitTopLevel(inner, /^,/).map(x => evalV(x));
      }
      if (mIn[2]) {
        if (list.some(x => x === null || x === undefined)) return false; // 真实三值逻辑：NOT IN 遇 NULL 返回 false！
        return !list.some(x => x == v);
      }
      return list.some(x => x !== null && x == v);
    }

    // Comparison = <> != >= <= > <
    const ops = ["<>", "!=", ">=", "<=", "=", ">", "<"];
    let depth = 0, inS = false;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === "'" && s[i - 1] !== "\\") { inS = !inS; continue; }
      if (!inS) {
        if (s[i] === "(") depth++;
        else if (s[i] === ")") depth--;
        else if (depth === 0) {
          for (const op of ops) {
            if (s.slice(i, i + op.length) === op) {
              const L = evalV(s.slice(0, i));
              const R = evalV(s.slice(i + op.length));
              if (L === null || R === null || L === undefined || R === undefined) return false;
              if (op === "=") return L == R;
              if (op === "<>" || op === "!=") return L != R;
              if (op === ">=") return L >= R;
              if (op === "<=") return L <= R;
              if (op === ">") return L > R;
              if (op === "<") return L < R;
            }
          }
        }
      }
    }
    throw new Error("无法解析条件表达式：" + s);
  }

  function findTable(db, name) {
    const low = name.toLowerCase();
    for (const k of Object.keys(db)) if (k.toLowerCase() === low) return { name: k, rows: db[k] };
    throw new Error(`找不到数据表「${name}」（当前可用表：Student, Course, SC）`);
  }

  function prefixRow(row, alias) {
    const out = {};
    for (const [k, v] of Object.entries(row)) {
      out[`${alias}.${k}`] = v;
      if (!(k in out)) out[k] = v;
    }
    return out;
  }

  function parseFrom(fromStr, db, outerCtx) {
    // Support: Table [alias], comma joins, [INNER|LEFT] JOIN Table [alias] ON cond
    const parts = splitTopLevel(fromStr, /^,/);
    let current = null;
    for (const part of parts) {
      // Split JOIN clauses
      const tokens = [];
      let rem = part.trim();
      const joinRe = /\b(LEFT\s+(?:OUTER\s+)?JOIN|INNER\s+JOIN|JOIN)\b/i;
      let first = true;
      while (rem) {
        let depth = 0, inS = false, foundIdx = -1, foundType = "";
        for (let i = 0; i < rem.length; i++) {
          if (rem[i] === "'") inS = !inS;
          if (!inS) {
            if (rem[i] === "(") depth++;
            else if (rem[i] === ")") depth--;
            else if (depth === 0 && !first) {
              const m = rem.slice(i).match(joinRe);
              if (m && m.index === 0) { foundIdx = i; foundType = m[1].toUpperCase(); break; }
            }
          }
        }
        if (first) {
          const m = rem.match(joinRe);
          if (m) {
            tokens.push({ join: null, body: rem.slice(0, m.index).trim() });
            rem = rem.slice(m.index);
            first = false;
          } else {
            tokens.push({ join: null, body: rem.trim() });
            break;
          }
        } else {
          const mHead = rem.match(joinRe);
          const jType = mHead[1].toUpperCase().startsWith("LEFT") ? "LEFT" : "INNER";
          const afterHead = rem.slice(mHead[0].length).trim();
          const mNext = afterHead.match(joinRe);
          if (mNext) {
            tokens.push({ join: jType, body: afterHead.slice(0, mNext.index).trim() });
            rem = afterHead.slice(mNext.index);
          } else {
            tokens.push({ join: jType, body: afterHead });
            break;
          }
        }
      }

      for (const tk of tokens) {
        let tblPart = tk.body, onCond = null;
        if (tk.join) {
          const onPos = findTopKeyword(tk.body, "ON");
          if (onPos) {
            tblPart = tk.body.slice(0, onPos.idx).trim();
            onCond = tk.body.slice(onPos.idx + onPos.len).trim();
          }
        }
        const mTbl = tblPart.match(/^([A-Za-z_]\w*)(?:\s+(?:AS\s+)?([A-Za-z_]\w*))?$/i);
        if (!mTbl) throw new Error("无法解析表名：" + tblPart);
        const t = findTable(db, mTbl[1]);
        const alias = mTbl[2] || t.name;
        const tRows = t.rows.map(r => prefixRow(r, alias));

        if (current === null) {
          current = tRows;
        } else if (tk.join === "LEFT") {
          const nullRight = {};
          if (t.rows[0]) Object.keys(t.rows[0]).forEach(k => { nullRight[`${alias}.${k}`] = null; });
          const next = [];
          for (const lr of current) {
            let matched = false;
            for (const rr of tRows) {
              const comb = { ...lr, ...rr };
              if (!onCond || evalCond(onCond, comb, false, outerCtx, db)) {
                next.push(comb);
                matched = true;
              }
            }
            if (!matched) next.push({ ...lr, ...nullRight });
          }
          current = next;
        } else {
          const next = [];
          for (const lr of current) {
            for (const rr of tRows) {
              const comb = { ...lr, ...rr };
              if (!onCond || evalCond(onCond, comb, false, outerCtx, db)) next.push(comb);
            }
          }
          current = next;
        }
      }
    }
    return current || [];
  }

  function runSelect(sql, db, outerCtx = null) {
    const s = stripComments(sql);
    const mSel = s.match(/^SELECT\s+(DISTINCT\s+)?([\s\S]+)$/i);
    if (!mSel) throw new Error("目前支持标准 SELECT / UPDATE 语句，请以 SELECT 开头！");
    const isDistinct = !!mSel[1];
    const rest = mSel[2];

    const kwFrom = findTopKeyword(rest, "FROM");
    if (!kwFrom) throw new Error("缺少 FROM 子句！");
    const selectClause = rest.slice(0, kwFrom.idx).trim();
    const afterFrom = rest.slice(kwFrom.idx + kwFrom.len).trim();

    // Locate WHERE / GROUP BY / HAVING / ORDER BY
    const marks = [];
    ["WHERE", "GROUP\\s+BY", "HAVING", "ORDER\\s+BY"].forEach(kw => {
      const f = findTopKeyword(afterFrom, kw);
      if (f) marks.push({ name: kw.replace("\\s+", " "), idx: f.idx, len: f.len });
    });
    marks.sort((a, b) => a.idx - b.idx);

    const clauses = { FROM: marks.length ? afterFrom.slice(0, marks[0].idx).trim() : afterFrom };
    for (let i = 0; i < marks.length; i++) {
      const end = i + 1 < marks.length ? marks[i + 1].idx : afterFrom.length;
      clauses[marks[i].name] = afterFrom.slice(marks[i].idx + marks[i].len, end).trim();
    }

    // 1. FROM / JOIN
    let rows = parseFrom(clauses.FROM, db, outerCtx);
    // 2. WHERE
    if (clauses.WHERE) rows = rows.filter(r => evalCond(clauses.WHERE, r, false, outerCtx, db));

    // Check if aggregation used
    const selItems = splitTopLevel(selectClause, /^,/);
    const hasAgg = selItems.some(it => /\b(COUNT|SUM|AVG|MAX|MIN)\s*\(/i.test(it));

    // 3. GROUP BY & 4. HAVING
    let groups;
    if (clauses["GROUP BY"]) {
      const gCols = splitTopLevel(clauses["GROUP BY"], /^,/);
      const map = new Map();
      for (const r of rows) {
        const key = JSON.stringify(gCols.map(c => evalScalar(c, r, outerCtx, db)));
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(r);
      }
      groups = [...map.values()];
    } else if (hasAgg) {
      groups = [rows];
    } else {
      groups = rows.map(r => [r]);
    }

    if (clauses.HAVING) {
      groups = groups.filter(g => evalCond(clauses.HAVING, g, true, outerCtx, db));
    }

    // 5. SELECT projection
    let cols = [];
    const outRows = [];
    if (selectClause.trim() === "*") {
      if (groups.length && groups[0].length) {
        const sample = groups[0][0];
        cols = Object.keys(sample).filter(k => !k.includes("."));
        groups.forEach(g => {
          const obj = {};
          cols.forEach(c => { obj[c] = sample ? g[0][c] : null; });
          outRows.push(obj);
        });
      }
    } else {
      const parsedSel = selItems.map(it => {
        const mAs = it.match(/^([\s\S]+?)\s+AS\s+([A-Za-z_]\w*)$/i) || it.match(/^([\s\S]+?)\s+([A-Za-z_]\w*)$/);
        if (mAs && !/^(COUNT|SUM|AVG|MAX|MIN)$/i.test(mAs[2])) {
          return { expr: mAs[1].trim(), alias: mAs[2].trim() };
        }
        const cleanName = it.includes(".") && !/\(/.test(it) ? it.split(".").pop().trim() : it.trim();
        return { expr: it.trim(), alias: cleanName };
      });
      cols = parsedSel.map(p => p.alias);
      groups.forEach(g => {
        if (!g.length && !hasAgg) return;
        const obj = {};
        parsedSel.forEach(p => { obj[p.alias] = evalAgg(p.expr, g, outerCtx, db); });
        outRows.push(obj);
      });
    }

    // DISTINCT
    let finalRows = outRows;
    if (isDistinct) {
      const seen = new Set();
      finalRows = outRows.filter(r => {
        const sig = JSON.stringify(cols.map(c => r[c]));
        if (seen.has(sig)) return false;
        seen.add(sig);
        return true;
      });
    }

    // 6. ORDER BY
    if (clauses["ORDER BY"]) {
      const orders = splitTopLevel(clauses["ORDER BY"], /^,/).map(o => {
        const m = o.match(/^(.+?)(?:\s+(ASC|DESC))?$/i);
        return { col: m[1].trim(), desc: (m[2] || "ASC").toUpperCase() === "DESC" };
      });
      finalRows.sort((a, b) => {
        for (const o of orders) {
          const va = lookupCol(a, o.col, null, true);
          const vb = lookupCol(b, o.col, null, true);
          if (va === vb) continue;
          if (va === null) return 1;
          if (vb === null) return -1;
          return (va > vb ? 1 : -1) * (o.desc ? -1 : 1);
        }
        return 0;
      });
    }

    return { cols, rows: finalRows };
  }

  const SQL_CHALLENGES = [
    {
      id: "sql1",
      title: "关卡1：三表连接 + 条件过滤 + 降序",
      prompt: "查询选修了「数据库」课程且成绩大于 80 分的学生学号（Sno）、姓名（Sname）和成绩（Grade），按成绩降序排列。",
      answer: "SELECT S.Sno, S.Sname, SC.Grade\nFROM Student S\nJOIN SC ON S.Sno = SC.Sno\nJOIN Course C ON SC.Cno = C.Cno\nWHERE C.Cname = '数据库' AND SC.Grade > 80\nORDER BY SC.Grade DESC;"
    },
    {
      id: "sql2",
      title: "关卡2：分组统计 + HAVING 过滤",
      prompt: "统计每个系（Sdept）的学生人数（别名 StuCnt）和平均年龄（别名 AvgAge），只输出学生人数 >= 2 人的系。",
      answer: "SELECT Sdept, COUNT(*) AS StuCnt, AVG(Sage) AS AvgAge\nFROM Student\nGROUP BY Sdept\nHAVING COUNT(*) >= 2;"
    },
    {
      id: "sql3",
      title: "关卡3：LEFT JOIN 防漏人陷阱！",
      prompt: "查询【所有学生】（包括一门课也没选的 S06 刘芳！）的学号、姓名及选课门数（别名 CourseCnt），按选课门数降序。",
      answer: "SELECT S.Sno, S.Sname, COUNT(SC.Cno) AS CourseCnt\nFROM Student S\nLEFT JOIN SC ON S.Sno = SC.Sno\nGROUP BY S.Sno, S.Sname\nORDER BY CourseCnt DESC;"
    },
    {
      id: "sql4",
      title: "关卡4：NULL 值判空雷区",
      prompt: "查询选课成绩为空（尚未出分）的学生学号（Sno）、姓名（Sname）和课程号（Cno）。（记住不能写 = NULL！）",
      answer: "SELECT S.Sno, S.Sname, SC.Cno\nFROM Student S\nJOIN SC ON S.Sno = SC.Sno\nWHERE SC.Grade IS NULL;"
    },
    {
      id: "sql5",
      title: "关卡5：模糊查询 LIKE",
      prompt: "查询所有姓「张」且名字恰好只有 2 个字的学生学号（Sno）和姓名（Sname）。",
      answer: "SELECT Sno, Sname\nFROM Student\nWHERE Sname LIKE '张_';"
    },
    {
      id: "sql6",
      title: "关卡6：相关子查询（高于本课程平均分）",
      prompt: "查询选课成绩高于【该门课程平均成绩】的选课记录（Sno, Cno, Grade）。",
      answer: "SELECT Sno, Cno, Grade\nFROM SC x\nWHERE Grade > (\n    SELECT AVG(Grade) FROM SC y WHERE y.Cno = x.Cno\n);"
    },
    {
      id: "sql7",
      title: "关卡7：NOT EXISTS（没有选修 C03 的学生）",
      prompt: "查询【没有选修】课程号 'C03' 的学生学号（Sno）和姓名（Sname）。",
      answer: "SELECT Sno, Sname\nFROM Student S\nWHERE NOT EXISTS (\n    SELECT * FROM SC WHERE SC.Sno = S.Sno AND SC.Cno = 'C03'\n);"
    },
    {
      id: "sql8",
      title: "关卡8（终极压轴！）：双重 NOT EXISTS 查全选",
      prompt: "查询【选修了全部课程】的学生学号（Sno）和姓名（Sname）。",
      answer: "SELECT Sno, Sname\nFROM Student S\nWHERE NOT EXISTS (\n    SELECT * FROM Course C\n    WHERE NOT EXISTS (\n        SELECT * FROM SC WHERE SC.Sno = S.Sno AND SC.Cno = C.Cno\n    )\n);"
    }
  ];

  function compareResults(resA, resB) {
    if (resA.rows.length !== resB.rows.length || resA.cols.length !== resB.cols.length) return false;
    const norm = (r) => r.rows.map(row => r.cols.map(c => row[c])).map(arr => JSON.stringify(arr)).sort();
    return JSON.stringify(norm(resA)) === JSON.stringify(norm(resB));
  }

  window.SQL_SANDBOX = {
    INITIAL_DB,
    SQL_CHALLENGES,
    runSelect: (sql) => runSelect(sql, cloneDb()),
    compareResults,
    render: function (mainEl, helpers) {
      const { escapeHtml, awardXP, unlockAch } = helpers;
      let curIdx = 0;

      function tableHtml(cols, rows) {
        if (!cols.length) return `<div style="color:var(--text-muted)">（空结果）</div>`;
        return `
          <div class="table-wrap" style="margin:6px 0">
            <table class="nice-table">
              <thead><tr>${cols.map(c => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead>
              <tbody>
                ${rows.length ? rows.map(r => `<tr>${cols.map(c => `<td>${r[c] === null || r[c] === undefined ? "<span style='color:var(--red);font-style:italic'>NULL</span>" : escapeHtml(r[c])}</td>`).join("")}</tr>`).join("") : `<tr><td colspan="${cols.length}" style="text-align:center;color:var(--text-muted)">查询结果 0 行</td></tr>`}
              </tbody>
            </table>
          </div>`;
      }

      mainEl.innerHTML = `
        <div class="hero-card">
          <span class="hero-tag">💻 离线纯前端 SQL 实战沙盒（免装 MySQL，手机也能跑！）</span>
          <h1>真刀真枪敲 SQL：运行立刻出表 + 自动对照标准答案判对错！</h1>
          <p>内置经典 <code>Student</code>（6人，含未选课的 S06 刘芳）、<code>Course</code>（3门课）和 <code>SC</code>（含 NULL 成绩）三张表，完美支持 <code>JOIN / LEFT JOIN / GROUP BY / HAVING / LIKE / IS NULL / 相关子查询 / 双重 NOT EXISTS</code>！</p>
        </div>

        <div class="section-card">
          <div class="sec-head" style="margin-bottom:10px">
            <h2>📊 内置演示表一览（随时对照字段名写 SQL）</h2>
            <button class="btn" id="toggleTablesBtn">收起演示表</button>
          </div>
          <div id="demoTablesWrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px">
            <div><strong style="color:var(--primary)">Student（学生表）</strong>${tableHtml(Object.keys(INITIAL_DB.Student[0]), INITIAL_DB.Student)}</div>
            <div><strong style="color:var(--green)">Course（课程表）</strong>${tableHtml(Object.keys(INITIAL_DB.Course[0]), INITIAL_DB.Course)}</div>
            <div><strong style="color:var(--orange)">SC（选课表，含 NULL）</strong>${tableHtml(Object.keys(INITIAL_DB.SC[0]), INITIAL_DB.SC)}</div>
          </div>
        </div>

        <div class="lab-card">
          <h2>🎯 8 道期末必考 SQL 通关练习</h2>
          <div class="lab-controls" id="sqlChTabs">
            ${SQL_CHALLENGES.map((c, i) => `<button class="btn ${i === 0 ? "primary" : ""}" data-ci="${i}">关卡${i + 1}</button>`).join("")}
          </div>
          <div id="sqlPromptBox" class="callout key"></div>
          <textarea id="sqlEditor" class="scratch-area" style="min-height:145px;font-size:14.5px" spellcheck="false"></textarea>
          <div class="lab-controls">
            <button class="btn primary" id="sqlRunBtn">▶ 运行 SQL 并验题</button>
            <button class="btn" id="sqlFillAns">填入标准答案学习</button>
            <button class="btn warn" id="sqlClearBtn">清空</button>
          </div>
          <div id="sqlResultBox" class="lab-output">点击「▶ 运行 SQL 并验题」查看实时执行结果！</div>
        </div>
      `;

      document.getElementById("toggleTablesBtn").onclick = (e) => {
        const w = document.getElementById("demoTablesWrap");
        w.classList.toggle("hidden");
        e.target.textContent = w.classList.contains("hidden") ? "展开演示表" : "收起演示表";
      };

      function loadChallenge(idx) {
        curIdx = idx;
        const ch = SQL_CHALLENGES[idx];
        document.querySelectorAll("#sqlChTabs button").forEach((b, i) => b.classList.toggle("primary", i === idx));
        document.getElementById("sqlPromptBox").innerHTML = `<span class="callout-title">${ch.title}</span>${ch.prompt}`;
        document.getElementById("sqlEditor").value = idx === 0 ? "SELECT S.Sno, S.Sname, SC.Grade\nFROM Student S\nJOIN SC ON S.Sno = SC.Sno\nJOIN Course C ON SC.Cno = C.Cno\nWHERE C.Cname = '数据库' AND SC.Grade > 80\nORDER BY SC.Grade DESC;" : "SELECT \nFROM ";
        document.getElementById("sqlResultBox").innerHTML = "在上方输入 SQL 后点击「▶ 运行 SQL 并验题」查看结果。";
      }

      document.querySelectorAll("#sqlChTabs button").forEach(b => b.onclick = () => loadChallenge(Number(b.dataset.ci)));
      document.getElementById("sqlClearBtn").onclick = () => { document.getElementById("sqlEditor").value = ""; };
      document.getElementById("sqlFillAns").onclick = () => { document.getElementById("sqlEditor").value = SQL_CHALLENGES[curIdx].answer; };

      document.getElementById("sqlRunBtn").onclick = () => {
        const code = document.getElementById("sqlEditor").value.trim();
        const ch = SQL_CHALLENGES[curIdx];
        const out = document.getElementById("sqlResultBox");
        try {
          const userRes = runSelect(code, cloneDb());
          const stdRes = runSelect(ch.answer, cloneDb());
          const pass = compareResults(userRes, stdRes);
          if (pass) {
            awardXP(20, `SQL 实战通关：${ch.title}`);
            unlockAch("ach_sql");
          }
          out.innerHTML = `
            <div style="font-weight:800;font-size:15px;margin-bottom:8px;color:${pass ? "var(--green)" : "var(--orange)"}">
              ${pass ? "🎉 完全正确！你的查询结果与标准答案 100% 一致！（共 " + userRes.rows.length + " 行）" : "⚡ 运行成功（共 " + userRes.rows.length + " 行），但与当前关卡期望结果还不一致，可对照下方期望结果调整："}
            </div>
            <div style="font-weight:700;font-size:13.5px">你的运行结果：</div>
            ${tableHtml(userRes.cols, userRes.rows)}
            ${pass ? "" : `<div style="font-weight:700;font-size:13.5px;margin-top:10px;color:var(--primary)">当前关卡期望结果（共 ${stdRes.rows.length} 行）：</div>${tableHtml(stdRes.cols, stdRes.rows)}`}
          `;
        } catch (err) {
          out.innerHTML = `<div class="callout danger" style="margin:0"><span class="callout-title">SQL 语法或执行提示</span>${escapeHtml(err.message)}</div>`;
        }
      };

      loadChallenge(0);
    }
  };
})();
