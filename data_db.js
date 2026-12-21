window.COURSE_DB = {
  name: "数据库原理",
  chapters: [
    {
      shortTitle: "第1章 绪论与三级模式",
      title: "第一章：数据库为什么要分三层？——三级模式与两级映像",
      weight: "期末约占 10 分 · 简答题第一高频",
      intro: "别被课本第一页“外模式、模式、内模式、逻辑独立性、物理独立性”绕晕！这一章用「开餐厅」打个比方，10 秒彻底分清三层结构和两个独立性，期末简答白拿满分。",
      sections: [
        {
          id: "db-1-1",
          title: "1.1 四个入门缩写 与 数据模型三要素",
          body: `
            <p>自己写小脚本存点数据，用 CSV 或 JSON 就够了；可一旦给全校几万人抢选课、或者给银行几百万人同时转账，必须解决<strong>高并发不打架、断电不丢账、不同人看不同权限</strong>三大难题——这就是数据库登场的意义！</p>
            <ul>
              <li><strong>DB（Database，数据库）</strong>：老实躺在硬盘里的那一大堆有组织、可共享的数据本身。</li>
              <li><strong>DBMS（Database Management System，数据库管理系统）</strong>：帮你读写和管理数据的软件（MySQL、SQLite、PostgreSQL、Oracle）。你发出的每条 SQL 都是交给 DBMS 去干活的。</li>
              <li><strong>DBS（Database System，数据库系统）</strong>：整个大生态 = DB + DBMS + 应用系统 + DBA（数据库管理员）。</li>
              <li><strong>数据模型三要素（填空必背！）</strong>：<strong>数据结构</strong>（长什么样，如二维表）、<strong>数据操作</strong>（支持哪些增删改查）、<strong>数据的完整性约束条件</strong>（哪些非法数据严禁填进来）。</li>
            </ul>
          `,
          examples: [
            {
              title: "辨析 DB、DBMS、DBS 与数据模型三要素",
              question: "<p>（1）你项目里用到的 SQLite 和 MySQL，严格属于 DB、DBMS 还是 DBS？<br/>（2）数据模型由哪三部分组成？</p>",
              hint: "SQLite / MySQL 是管理数据的「软件」，不是数据本身。",
              solution: "<p>（1）属于 <strong>DBMS（数据库管理系统）</strong>。<br/>（2）数据模型三要素：<strong>数据结构、数据操作、数据的完整性约束条件</strong>。</p>"
            }
          ]
        },
        {
          id: "db-1-2",
          title: "1.2 三级模式 + 两级映像（开餐厅 10 秒记牢独立性）",
          body: `
            <p>数据库设计师最怕“后台改一次硬盘存储，前台全公司代码跟着炸”。于是数据库把架构拆成了三层（三级模式），中间放了两层“翻译官”（两级映像），看图 1 一眼看穿：</p>
            <ul>
              <li><strong>外模式（子模式 / 视图）</strong>：像给不同顾客发的<strong>菜单</strong>——学生端只看个人成绩，老师端能看全班成绩。全库可以有<strong>多个外模式</strong>。</li>
              <li><strong>模式（逻辑模式）</strong>：像贴在后厨墙上的<strong>唯一总菜谱</strong>——定义了全库所有的基本表结构与约束。全库<strong>只有 1 个模式</strong>。</li>
              <li><strong>内模式（存储模式）</strong>：像冷库里货架怎么摆——数据在硬盘上怎么分页、建什么 B+ 树索引、有没有压缩。全库<strong>只有 1 个内模式</strong>。</li>
            </ul>
            <div class="callout key">
              <span class="callout-title">期末简答题黄金踩分句（一个字别写混！）</span>
              • <strong>外模式 / 模式映像 → 保证「逻辑独立性」</strong>：全局表结构变了（加列、拆表），只需改这层映像，用户视图和应用程序不用改！<br/>
              • <strong>模式 / 内模式映像 → 保证「物理独立性」</strong>：硬盘存储方式或索引变了，只需改这层映像，全局逻辑表和应用程序不用改！
            </div>
          `,
          figures: [
            { src: "images/db_01_three_schema.png", caption: "图1：用「开餐厅」类比数据库三级模式与两级映像（逻辑独立性 vs 物理独立性）" }
          ],
          examples: [
            {
              title: "生活场景秒判物理独立性 vs 逻辑独立性",
              question: "<p>场景 A：DBA 给成绩表加了 B+ 树索引加快查询，前台代码一行未改。<br/>场景 B：学校把一张学生大表拆成了“基本表”和“宿舍表”，改了视图定义后前台查学号姓名的代码仍正常运行。<br/>请问 A 和 B 分别体现了哪种数据独立性？</p>",
              hint: "动硬盘/索引是内模式（物理）；拆表/加列是逻辑模式（逻辑）。",
              solution: "<p>场景 A 动了底层存储索引 → <strong>物理独立性</strong>（靠模式/内模式映像）；<br/>场景 B 动了全局基本表逻辑结构 → <strong>逻辑独立性</strong>（靠外模式/模式映像）。</p>"
            }
          ]
        }
      ]
    },

    {
      shortTitle: "第2章 关系模型与完整性",
      title: "第二章：关系模型——一张圈层图理清各种「码」和三大防呆规矩",
      weight: "期末约占 10–12 分 · 选择与概念判断重灾区",
      intro: "超码、候选码、主码、外码、主属性、实体完整性、参照完整性……这些词听着像绕口令，其实就是一张表格里「怎么认出唯一的人」和「怎么拦截垃圾数据」两件简单事。",
      sections: [
        {
          id: "db-2-1",
          title: "2.1 一张圈层图理清所有「码」和「主属性」",
          body: `
            <p>关系模型里，“关系”就是<strong>规范的二维表</strong>，“元组”就是<strong>一行</strong>，“属性”就是<strong>一列</strong>。拿 <code>Student(学号, 身份证号, 姓名, 学院号)</code> 来分清所有名词：</p>
            <ul>
              <li><strong>超码（Super Key）</strong>：只要能唯一锁定某个学生的列组合都算超码（允许带累赘，比如 <code>{学号, 姓名}</code>）。</li>
              <li><strong>候选码（Candidate Key）</strong>：把超码里多余累赘全砍掉，留下来的<strong>最小超码</strong>（再砍一列就不唯一了！如 <code>{学号}</code>、<code>{身份证号}</code>）。</li>
              <li><strong>主码（Primary Key）</strong>：从多个候选码里钦定一个当日常代表（如选 <code>学号</code>）。</li>
              <li><strong>主属性 vs 非主属性（最高频陷阱！）</strong>：<strong>只要出现在任意一个候选码里的列，都叫主属性！</strong> 所以 <code>身份证号</code> 哪怕没当主码，依然是主属性！剩下 <code>姓名、学院号</code> 才是非主属性。</li>
              <li><strong>外码（Foreign Key）</strong>：学生表里的 <code>学院号</code> 指向 <code>College(学院号, 学院名)</code> 的主码，把两张表连起来。</li>
            </ul>
          `,
          figures: [
            { src: "images/db_02_keys_integrity.png", caption: "图2：超码/候选码/主码/主属性同心圈层关系 与 数据库三大完整性拦截规矩" }
          ],
          examples: [
            {
              title: "避坑练习：主属性到底看主码还是看所有候选码？",
              question: "<p>已知表 <code>User(uid, phone, email, nick)</code>，其中 <code>uid</code>、<code>phone</code>、<code>email</code> 都能各自唯一确定一个用户，系统选定 <code>uid</code> 为主码。请问该表有几个主属性、几个非主属性？</p>",
              hint: "先列出全部候选码，把所有候选码里的列全部圈起来！",
              solution: "<p>全部候选码是 <code>{uid}</code>、<code>{phone}</code>、<code>{email}</code>。它们包含的属性全是主属性，所以有 <strong>3 个主属性（uid, phone, email）</strong>，只有 <strong>1 个非主属性（nick）</strong>！</p>"
            }
          ]
        },
        {
          id: "db-2-2",
          title: "2.2 三大完整性约束（实体 / 参照 / 用户自定义）",
          body: `
            <ol>
              <li><strong>实体完整性（管主码）</strong>：主码（包括联合主码中的<strong>每一列</strong>）绝不允许为 <code>NULL</code>！</li>
              <li><strong>参照完整性（管外码）</strong>：外码的值要么是 <code>NULL</code>，要么必须在被参照表的主码里真实存在！</li>
              <li><strong>用户自定义完整性（管业务语义）</strong>：如 <code>CHECK (Grade BETWEEN 0 AND 100)</code>、<code>NOT NULL</code>、<code>UNIQUE</code>。</li>
            </ol>
            <div class="callout warn">
              <span class="callout-title">延伸考点：外码删改时的三种违约处理策略</span>
              当你想删除 <code>College</code> 表里的“计算机学院”，但学生表里还有 500 个学生外码指着它时，DBMS 有三种处理策略：① <strong>拒绝执行（NO ACTION / RESTRICT）</strong>（默认，最安全）；② <strong>级联删除（CASCADE）</strong>（把这 500 个学生也一起删掉，慎用！）；③ <strong>置为空值（SET NULL）</strong>（把这 500 个学生的学院号改成 NULL）。
            </div>
          `,
          examples: [
            {
              title: "外码能不能取 NULL？",
              question: "<p>判断题：“因为外码参照了另一张表的主码，而主码不能为 NULL，所以外码也绝对不能为 NULL。” 这句话对吗？</p>",
              hint: "新生刚录入系统还没分班（班级号外码），能先空着吗？如果这个外码同时又是本表的主码呢？",
              solution: "<p><strong>错！</strong> 参照完整性允许普通外码取 <code>NULL</code>（比如新生暂时没分班）。<strong>只有当这个外码同时也是本表主码（或主码的一部分）时</strong>，才因为实体完整性而不允许取 NULL（比如选课表 <code>SC(<u>Sno, Cno</u>, Grade)</code> 里的 <code>Sno</code> 和 <code>Cno</code> 都不能为 NULL）。</p>"
            }
          ]
        }
      ]
    },

    {
      shortTitle: "第3章 关系代数",
      title: "第三章：关系代数——用数学符号写查询",
      weight: "期末约占 10–15 分 · 必考 2~3 道表达式编写",
      intro: "关系代数听着像数学系课程，其实它就是 SQL 的「数学简写版」！记住 5 个基本符号和「看到‘全部’就用除法 ÷」的铁律，这 15 分直接白捡。",
      sections: [
        {
          id: "db-3-1",
          title: "3.1 五大基本运算、自然连接 与 除法（÷）彻底看懂",
          body: `
            <p><strong>5 种基本运算（必背）</strong>：<strong>并（∪）、差（-）、笛卡尔积（×）、投影（π）、选择（σ）</strong>。其余运算（交 ∩、连接 ⋈、除 ÷）全都可以由这 5 种组合推导出来。</p>
            <ul>
              <li><strong>选择 σ<sub>条件</sub>(R)</strong>：横着切，挑出满足条件的行（对应 <code>WHERE</code>）。</li>
              <li><strong>投影 π<sub>列名</sub>(R)</strong>：竖着切，只留想要的列且自动去重（对应 <code>SELECT DISTINCT</code>）。</li>
              <li><strong>笛卡尔积 R × S</strong>：两两暴力拼接，行数 = <code>m × n</code>，列数 = <code>k₁ + k₂</code>。</li>
              <li><strong>自然连接 R ⋈ S</strong>：按所有同名列相等拼接，并<strong>自动去掉重复的同名列</strong>。</li>
              <li><strong>差 R - S</strong>：写<strong>“没有 / 未选 / 除…之外”</strong>的唯一法宝！</li>
              <li><strong>除法 R ÷ S</strong>：只要题目出现<strong>“全部 / 所有”</strong>，秒用除法！记住公式：<code>π<sub>主体,目标</sub>(关联表) ÷ π<sub>目标</sub>(目标全集表)</code>。</li>
            </ul>
          `,
          figures: [
            { src: "images/db_03_rel_algebra.png", caption: "图3：关系代数四大高频运算一眼看懂（横切选择、竖切投影、自然连接、除法）" }
          ],
          examples: [
            {
              title: "关系代数经典三连击（查人、查没选、查全选）",
              question: "<p>已知图书库 <code>Book(Bno, Bname, Author)</code>、<code>Reader(Rno, Rname)</code>、<code>Borrow(Rno, Bno)</code>，写出关系代数：<br/>（1）借过 <code>'王珊'</code> 写的书的读者姓名；<br/>（2）<strong>从未借过书</strong>的读者号 <code>Rno</code>；<br/>（3）借过 <code>'王珊'</code> 写的<strong>全部图书</strong>的读者号 <code>Rno</code>。</p>",
              hint: "第（3）题是除法进阶：除数不再是全部图书，而是「王珊写的所有书号」π_Bno(σ_Author='王珊'(Book))！",
              solution: `<ol>
                <li><code>π<sub>Rname</sub>(σ<sub>Author='王珊'</sub>(Book ⋈ Borrow ⋈ Reader))</code></li>
                <li><code>π<sub>Rno</sub>(Reader) - π<sub>Rno</sub>(Borrow)</code></li>
                <li><code>π<sub>Rno, Bno</sub>(Borrow) ÷ π<sub>Bno</sub>(σ<sub>Author='王珊'</sub>(Book))</code></li>
              </ol>`
            }
          ]
        }
      ]
    },

    {
      shortTitle: "第4章 SQL、NULL陷阱与索引",
      title: "第四章：SQL 实战模板、NULL 三值逻辑雷区、索引与触发器",
      weight: "期末约占 25–30 分 · 全卷第一大分值区！",
      intro: "这一章占了卷面近三分之一！你本来就熟悉 SQLite/MySQL，现在把 SQL 真实执行顺序、NULL 三值逻辑雷区、双重 NOT EXISTS、B+ 树索引失效坑、视图和触发器一次打通，SQL 大题冲满分！",
      sections: [
        {
          id: "db-4-1",
          title: "4.1 SQL 真实执行顺序 与 NULL 三值逻辑四大雷区",
          body: `
            <p>写 SQL 时 <code>SELECT</code> 排第一，但数据库真正执行时严格走图 4 的顺序：<strong>FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT/DISTINCT → ORDER BY</strong>。因此：<code>WHERE</code> 在分组前过滤行（严禁写 <code>COUNT/AVG</code>），<code>HAVING</code> 在分组后过滤组（专门配合聚合函数）。</p>
            <p><strong>更隐蔽的失分杀手是 <code>NULL</code>（空值）！</strong> 在 SQL 里布尔逻辑不是只有 TRUE/FALSE，而是<strong>三值逻辑（TRUE / FALSE / UNKNOWN）</strong>——任何东西拿去跟 <code>NULL</code> 比大小、做算术、放进 <code>NOT IN</code>，结果全变成 <code>UNKNOWN</code> 或 <code>NULL</code>！看懂图 13 里的四大雷区，考试绝不中招！</p>
          `,
          figures: [
            { src: "images/db_04_sql_order.png", caption: "图4：SQL 查询语句 6 步真实执行顺序流水线" },
            { src: "images/db_13_sql_null_traps.png", caption: "图13：SQL 最隐蔽的失分杀手 —— NULL 空值「三值逻辑」四大雷区" }
          ],
          examples: [
            {
              title: "NULL 值与聚合函数陷阱题",
              question: "<p>某选课表 <code>SC</code> 共有 5 条记录，成绩列 <code>Grade</code> 分别为 <code>80, 90, 100, NULL, NULL</code>。请问下面三个表达式的结果分别是多少？<br/>① <code>COUNT(*)</code>　② <code>COUNT(Grade)</code>　③ <code>AVG(Grade)</code></p>",
              hint: "记住 COUNT(*) 数总行数，其余聚合函数全把 NULL 当空气跳过！",
              solution: "<p>① <code>COUNT(*) = 5</code>；<br/>② <code>COUNT(Grade) = 3</code>；<br/>③ <code>AVG(Grade) = (80 + 90 + 100) / 3 = 90</code>（注意分母是 <strong>3</strong>，不是 5！）。</p>"
            }
          ]
        },
        {
          id: "db-4-2",
          title: "4.2 外连接、双重 NOT EXISTS、视图、授权与触发器",
          body: `
            <p>把期末必考的 4 套高阶 SQL 语法一次打包带走（对照图 5）：</p>
            <ul>
              <li><strong>INNER JOIN vs LEFT JOIN</strong>：查“所有学生及其选课数（含 0 门课）”必须用 <code>LEFT JOIN</code> + <code>COUNT(SC.Cno)</code>！</li>
              <li><strong>双重 <code>NOT EXISTS</code></strong>：表达“选修了全部课程” = “不存在一门课 C，该学生没选过”。</li>
              <li><strong>视图（View）</strong>：虚表，只存 SQL 定义不存实际数据。含 <code>GROUP BY</code>、聚合函数、<code>DISTINCT</code>、多表连接的视图一般<strong>不可直接更新</strong>。加 <code>WITH CHECK OPTION</code> 可防止通过视图插改出不符合视图条件的数据。</li>
              <li><strong>授权与触发器</strong>：<code>GRANT SELECT, UPDATE(Sage) ON Student TO U1 WITH GRANT OPTION;</code>；<strong>触发器（Trigger）</strong>叫 <strong>ECA 规则（Event 事件 - Condition 条件 - Action 动作）</strong>，比如“每当向选课表 INSERT 一行时，自动检查成绩是否合法或自动更新课程已选人数”。</li>
            </ul>
          `,
          figures: [
            { src: "images/db_05_sql_join_subquery.png", caption: "图5：INNER JOIN vs LEFT JOIN 维恩图 与 双重 NOT EXISTS 三步直译法" }
          ],
          examples: [
            {
              title: "左连接 + 建表约束 + 双重 NOT EXISTS 实战",
              question: "<p>写出以下两条 SQL：<br/>（1）查询<strong>所有学生</strong>（包括一门课都没选的学生）的学号、姓名及选课门数；<br/>（2）查询至少选修了学号 <code>'S01'</code> 所选<strong>全部课程</strong>的其他学生学号。</p>",
              hint: "（1）LEFT JOIN + COUNT(SC.Cno)；（2）把“不存在 S01 选了但当前学生 S 没选的课”翻译成双重 NOT EXISTS！",
              solution: `<pre><code>-- (1) 所有学生及选课数（含0门课！）
SELECT S.Sno, S.Sname, COUNT(SC.Cno) AS CourseCnt
FROM Student S
LEFT JOIN SC ON S.Sno = SC.Sno
GROUP BY S.Sno, S.Sname;

-- (2) 至少选修了 S01 所选全部课程的其他学生
SELECT DISTINCT S.Sno
FROM Student S
WHERE S.Sno &lt;&gt; 'S01'
  AND NOT EXISTS (
      SELECT * FROM SC sc1
      WHERE sc1.Sno = 'S01'
        AND NOT EXISTS (
            SELECT * FROM SC sc2
            WHERE sc2.Sno = S.Sno AND sc2.Cno = sc1.Cno
        )
  );</code></pre>`
            }
          ]
        },
        {
          id: "db-4-3",
          title: "4.3 数据库索引加速原理与 4 大索引失效坑（期末+面试加分！）",
          body: `
            <p>为什么 2000 万行的表，加个索引一毫秒就能查出结果？因为数据库在底层建了一棵<strong>矮胖的 B+ 树索引</strong>——3 层高就能索引两千万条记录，查任何一条数据最多只需 <strong>3 次磁盘 I/O</strong>！</p>
            <p>但索引不是越多越好：<strong>查询爽了，增删改（INSERT/UPDATE/DELETE）就慢了</strong>，因为每次改表都得顺带维护 B+ 树！区分度极低的列（比如“性别”只有男/女）建了索引反而拖慢性能。看懂下面图 12，期末简答和以后大厂面试全通杀！</p>
          `,
          figures: [
            { src: "images/db_12_bplus_index_lookup.png", caption: "图12：数据库 B+ 树索引加速原理、建索引原则与 4 大索引失效坑" }
          ],
          examples: [
            {
              title: "一眼揪出导致索引失效的 SQL 写法",
              question: "<p>假设 <code>Student</code> 表的 <code>Sname</code>（姓名）和 <code>Sage</code>（年龄）都建了 B+ 树索引，下面哪条 SQL <strong>无法走索引</strong>（会退化成全表扫描）？<br/>A. <code>WHERE Sname LIKE '张%'</code><br/>B. <code>WHERE Sname LIKE '%张'</code><br/>C. <code>WHERE Sage = 20</code></p>",
              hint: "查字典按拼音字母开头查很快（张%），但如果让你查所有最后一个字带“张”的人（%张），字典目录根本用不上！",
              solution: "<p><strong>选 B！</strong> 模糊查询百分号 <code>%</code> 放在最前面（左通配）破坏了 B+ 树的有序前缀，索引直接失效退化成全表扫描；而 <code>'张%'</code> 可以正常走索引范围查找。</p>"
            }
          ]
        }
      ]
    },

    {
      shortTitle: "第5章 数据库设计与E-R图",
      title: "第五章：数据库设计——画规范 E-R 图并转成关系表",
      weight: "期末约占 15 分 · 最稳拿满分的送分大题",
      intro: "记住六大设计阶段顺序，再死盯图 6 里的「1:n 进 n 端、m:n 独立建表、主码下划线+指明外码」三大铁律，考场这 15 分稳稳到手。",
      sections: [
        {
          id: "db-5-1",
          title: "5.1 六大设计阶段 与 E-R 图转关系模式铁律",
          body: `
            <p>标准数据库设计 6 阶段（顺序必背）：<strong>① 需求分析 → ② 概念结构设计（画 E-R 图） → ③ 逻辑结构设计（转关系表 + 规范化） → ④ 物理结构设计（建索引/存取路径） → ⑤ 数据库实施 → ⑥ 运行和维护</strong>。</p>
            <p><strong>E-R 图转表铁律</strong>（对照图 6）：</p>
            <ul>
              <li>每个<strong>实体</strong>单独建 1 张表；</li>
              <li><strong>1:n 联系</strong> → 把 <strong>1 端主码</strong>和联系属性合并到 <strong>n 端表</strong>里作外码（放 1 端会塞不下多个值，违反 1NF！）；</li>
              <li><strong>m:n 联系</strong> → <strong>必须单独新建一张关系表</strong>，以两端实体的主码组合作为联合主码（且各自作外码），带上联系自身属性；</li>
              <li><strong>1:1 联系</strong> → 合并到任意一端表里，或者单独建表都合法。</li>
            </ul>
          `,
          figures: [
            { src: "images/db_06_er_to_table.png", caption: "图6：E-R 图画法规范 与 转换关系模式（1:n 并入 n 端，m:n 独立建表）" }
          ],
          examples: [
            {
              title: "含 1:1、1:n、m:n 三种联系的综合 E-R 转换",
              question: "<p>某校宿舍管理：宿舍楼（楼号、楼名）；宿管阿姨（工号、姓名），每栋楼只有 1 位宿管，每位宿管只管 1 栋楼；学生（学号、姓名），一栋楼住多名学生，每人只住一栋楼；维修单涉及学生报修设备（设备号、设备名），一名学生可报修多种设备，一种设备也可被多名学生报修，记录报修时间。请写出转换后的全部关系模式（标明主外码）。</p>",
              hint: "楼-宿管是 1:1（合并到一端即可）；楼-学生是 1:n（楼号进学生表）；学生-设备是 m:n（独立建报修表）！",
              solution: `<ul>
                <li><code>宿舍楼(<u>楼号</u>, 楼名, 宿管工号)</code> —— 外码：<code>宿管工号</code> 参照 <code>宿管(工号)</code>（也可反过来把楼号放宿管表）</li>
                <li><code>宿管(<u>工号</u>, 姓名)</code></li>
                <li><code>学生(<u>学号</u>, 姓名, 楼号)</code> —— 外码：<code>楼号</code> 参照 <code>宿舍楼(楼号)</code></li>
                <li><code>设备(<u>设备号</u>, 设备名)</code></li>
                <li><code>报修(<u>学号, 设备号, 报修时间</u>)</code> —— 外码：<code>学号</code> 参照 <code>学生</code>，<code>设备号</code> 参照 <code>设备</code></li>
              </ul>`
            }
          ]
        }
      ]
    },

    {
      shortTitle: "第6章 范式与规范化理论",
      title: "第六章：关系规范化理论——拆解“烂大表”与秒求候选码",
      weight: "期末约占 15–18 分 · 复试 F67 核心拉分章！",
      intro: "别被课本里的希腊字母吓跑！先看图 7 明白为什么必须拆表，再掌握图 9 的「四类属性分类法」，配合顶部「6大动画实验室 → 工具 5」练 5 分钟，任何范式大题 3 分钟全对！",
      sections: [
        {
          id: "db-6-1",
          title: "6.1 烂大表的 4 大灾难 与 1NF→2NF→3NF→BCNF 进化阶梯",
          body: `
            <p>把学号、课号、成绩、老师、老师所在系全硬塞在一张表里，会立刻爆发图 7 中的 4 大灾难：<strong>数据冗余、更新异常、插入异常、删除异常</strong>。规范化就是一步步把它拆干净（图 8）：</p>
            <ul>
              <li><strong>1NF</strong>：每列都是不可再分的原子值（关系表天然满足）。</li>
              <li><strong>2NF</strong>：在 1NF 基础上，消灭<strong>非主属性</strong>对码的<strong>部分函数依赖</strong>（如码是 <code>(S,C)</code>，但 <code>C → T</code> 只依赖码的一半）。<em>偷懒判法：若所有候选码都是单列，或没有非主属性，自动满足 2NF！</em></li>
              <li><strong>3NF</strong>：在 2NF 基础上，消灭<strong>非主属性</strong>对码的<strong>传递函数依赖</strong>（如 <code>C → T → D</code>）。<em>偷懒判法：如果表里<strong>全是主属性</strong>（无非主属性），自动满足 3NF！</em></li>
              <li><strong>BCNF（终极洁癖！）</strong>：连主属性也不放过——要求<strong>每一条非平凡函数依赖 X → Y 的决定因素 X，都必须包含码（是超码）</strong>！</li>
            </ul>
          `,
          figures: [
            { src: "images/db_07_bad_table_anomalies.png", caption: "图7：烂大表引发的「数据冗余 / 更新 / 插入 / 删除」4 大操作异常现场直击" },
            { src: "images/db_08_normalization.png", caption: "图8：关系模式从 1NF → 2NF → 3NF → BCNF 逐级拆干净过程" }
          ],
          examples: [
            {
              title: "为什么说 BCNF 一定满足 3NF，但 3NF 不一定满足 BCNF？",
              question: "<p>已知关系 <code>R(S, J, T)</code>（学生、课程、教师），规定：每个学生每门课只有 1 位老师（<code>(S,J)→T</code>），每位老师只教 1 门课（<code>T→J</code>），每门课可有多个老师教。请问候选码是什么？它满足 3NF 吗？满足 BCNF 吗？</p>",
              hint: "S 只在左必在码中！试试 (S,J)+ 和 (S,T)+，看看所有属性是不是全是主属性！",
              solution: "<p>① <code>S</code> 是 L 类必在码中，<code>J, T</code> 是 LR 类：<code>(S,J)+ = {S,J,T}</code>、<code>(S,T)+ = {S,T,J}</code>，所以有两个候选码 <strong><code>(S,J)</code> 和 <code>(S,T)</code></strong>。<br/>② 主属性是 <code>S, J, T</code>（<strong>无非主属性</strong>），因此<strong>自动满足 3NF</strong>！<br/>③ 但看依赖 <code>T → J</code>：左边单独一个 <code>T</code> 不是超码，所以<strong>不满足 BCNF</strong>！（这就是教材最经典的「满足 3NF 但不满足 BCNF」样板题！）</p>"
            }
          ]
        },
        {
          id: "db-6-2",
          title: "6.2 四类属性分类法求候选码 与 分解的两项体检（无损 & 保依赖）",
          body: `
            <p>对照图 9 走三步求候选码：<strong>① 分出 L（只在左，必进码）、N（都没出现，必进码）、R（只在右，绝不进码）、LR（两边都有，备选）；② 求 (L+N) 的闭包，推齐全部列即唯一候选码；③ 推不齐就逐个加 1 个/2 个 LR 类求闭包，推齐且不含已找出的码就是候选码！</strong></p>
            <p>拆完表要做两项体检，防止拆坏了：</p>
            <ul>
              <li><strong>无损连接性</strong>（拆完再自然连接拼回来，绝不能凭空多出假行！）：一分为二成 <code>R₁</code> 和 <code>R₂</code> 时，只要公共列 <strong><code>R₁ ∩ R₂</code> 能推出 <code>R₁</code> 或 <code>R₂</code> 任意一表的全部属性</strong>（即公共列是至少一张子表的超码），就 100% 无损连接！</li>
              <li><strong>保持函数依赖</strong>：原来 <code>F</code> 里的每一条依赖规则，在各子表里合并起来依然能推出来，没有被拆散丢失。<em>（必考结论：分解到 3NF 总是可以同时做到「既无损又保持依赖」；但分解到 BCNF 一定能做到无损，有时不得不牺牲保持函数依赖！）</em></li>
            </ul>
          `,
          figures: [
            { src: "images/db_09_candidate_key_method.png", caption: "图9：四类属性分类法（L / N / R / LR）三步秒求全部候选码流程图" }
          ],
          examples: [
            {
              title: "秒判二元分解是否无损 & 保持依赖",
              question: "<p>已知 <code>R(A, B, C)</code>，<code>F = { A→B, B→C }</code>。比较下面两种拆法：<br/>拆法 1：<code>R₁(A, B)</code> 与 <code>R₂(A, C)</code>；<br/>拆法 2：<code>R₁(A, B)</code> 与 <code>R₂(B, C)</code>。</p>",
              hint: "看公共列是不是其中一张表的码（判无损）；再看 A→B 和 B→C 两条规则还在不在各自的表里（判保依赖）！",
              solution: "<p>• <strong>拆法 1</strong>：公共列 <code>A</code> 是 R₁ 的码（<code>A→B</code>），所以<strong>无损连接</strong>；但 <code>B</code> 和 <code>C</code> 被拆开了，丢掉了规则 <code>B→C</code>，<strong>不保持函数依赖</strong>！<br/>• <strong>拆法 2</strong>：公共列 <code>B</code> 是 R₂ 的码（<code>B→C</code>），<strong>无损连接</strong>；且 R₁ 保住了 <code>A→B</code>，R₂ 保住了 <code>B→C</code>，<strong>完美保持函数依赖</strong>！（这才是正确的 3NF 分解！）</p>"
            }
          ]
        }
      ]
    },

    {
      shortTitle: "第7章 事务、隔离级别与恢复",
      title: "第七章：事务 ACID、隔离级别、并发封锁与断电恢复",
      weight: "期末约占 15–18 分 · 简答 + 前驱图 + 检查点必考",
      intro: "这一章既有故事感又超实用！从银行转账讲透 ACID，到并发三异常与 MySQL 默认的可重复读隔离级别，再到画冲突前驱图和检查点时间轴，看完直接去「6大动画实验室 → 工具 6」亲手点两下沙盘，绝对满分！",
      sections: [
        {
          id: "db-7-1",
          title: "7.1 事务 ACID、并发异常、三级封锁协议 与 SQL 四大隔离级别",
          body: `
            <p>把“张三余额 -500”和“李四余额 +500”捆成一个整体，就是一个<strong>事务</strong>。四大铁律 <strong>ACID</strong>：<strong>原子性（A，全做或全不做）</strong>、<strong>一致性（C，总账守恒合法）</strong>、<strong>隔离性（I，并发互不干扰）</strong>、<strong>持久性（D，提交后断电不丢）</strong>。</p>
            <p>并发不加锁会惹出图 10 里的三类事故：<strong>丢失修改</strong>（一级封锁协议防）、<strong>读脏数据</strong>（二级封锁协议加防）、<strong>不可重复读</strong>（三级封锁协议全防）。</p>
            <p><strong>再多懂一个期末与面试双杀考点——SQL 四大事务隔离级别（看图 14）</strong>：其实它就是把上面三类异常再加一个<strong>「幻读」</strong>打包成 4 个档位！<strong>怎么区分“不可重复读”和“幻读”？</strong> 一句话分清：不可重复读是别人 <code>UPDATE</code> 改了<strong>同一行的值</strong>；幻读是别人 <code>INSERT/DELETE</code> 导致你两次查询出来的<strong>总行数突然多出或少了几行</strong>（像见了鬼一样）！<strong>MySQL（InnoDB）默认隔离级别是「可重复读（Repeatable Read）」</strong>，Oracle 默认是「读已提交（Read Committed）」。</p>
          `,
          figures: [
            { src: "images/db_10_acid_anomalies_locks.png", caption: "图10：并发三类数据异常时间轴对照 与 S/X 锁相容矩阵、三级封锁协议" },
            { src: "images/db_14_isolation_levels.png", caption: "图14：SQL 四大事务隔离级别全景矩阵（读未提交 → 可串行化）" }
          ],
          examples: [
            {
              title: "辨别幻读 vs 不可重复读",
              question: "<p>事务 T1 先统计计算机系学生人数是 50 人；此时 T2 新插入了 2 名计算机系学生并提交；T1 再次统计变成 52 人。这属于不可重复读还是幻读？</p>",
              hint: "看看是原来某条记录的列值被改了，还是凭空多出了新的记录行？",
              solution: "<p>属于<strong>幻读（Phantom Read）</strong>！因为是其他事务执行 <code>INSERT</code> 新增了满足查询条件的新行，导致两次查询结果的<strong>记录行数</strong>发生变化。</p>"
            }
          ]
        },
        {
          id: "db-7-2",
          title: "7.2 冲突前驱图、两段锁协议（2PL）与检查点故障恢复",
          body: `
            <p><strong>冲突前驱图判可串行化</strong>：找出所有不同事务对同一数据的<strong>含写冲突对（R-W、W-R、W-W；R-R 不冲突！）</strong>，谁在前谁画箭头指向谁。<strong>无环 = 冲突可串行化（正确）；有环 = 不可串行化（错误）！</strong></p>
            <p><strong>两段锁协议（2PL）</strong>：先只加锁不放锁（扩展阶段），再只放锁不加锁（收缩阶段）。遵守 2PL <strong>一定可串行化（充分条件）</strong>，但<strong>仍可能发生死锁</strong>（如 T1 锁 A 等 B、T2 锁 B 等 A）。解决死锁两大思路：预防（一次封锁法 / 顺序封锁法）和检测解除（画<strong>等待图</strong>判环，挑代价最小的事务回滚）。</p>
            <p><strong>WAL 先写日志原则 + 检查点（Checkpoint）断电恢复</strong>：修改数据前必须先写日志！断电重启时对照图 11 死守三句话：<strong>① 检查点前已提交 → 不管；② 检查点后才提交 → REDO 重做；③ 断电时仍未提交 → 全部 UNDO 撤销！</strong></p>
          `,
          figures: [
            { src: "images/db_11_serial_checkpoint.png", caption: "图11：检查点 Checkpoint 故障恢复时间轴、冲突前驱图判环与 2PL 速记" }
          ],
          examples: [
            {
              title: "区分前驱图（判可串行化）与等待图（判死锁）",
              question: "<p>为什么说数据库里既要画「前驱图」，有时又要画「等待图」？它们有什么共同判定规律？</p>",
              hint: "两张图都是有向图，都是靠有没有「环」下结论，但边代表的意思不一样！",
              solution: "<p>• <strong>前驱图（优先图）</strong>：边表示“读写冲突先后顺序”，<strong>无环</strong>代表并发调度是冲突可串行化的（正确），<strong>有环</strong>代表不可串行化。<br/>• <strong>事务等待图</strong>：边 <code>T1 → T2</code> 表示“T1 正在等待 T2 释放锁”，一旦出现<strong>有向环</strong>，就说明系统发生了<strong>死锁</strong>！</p>"
            }
          ]
        }
      ]
    }
  ],

  /* ==================== 30 道模拟自测选择题 ==================== */
  quiz: [
    { id: "dbq1", q: "数据库系统中，保证数据「逻辑独立性」的是哪一层映像？", options: ["外模式 / 模式映像", "模式 / 内模式映像", "外模式 / 内模式映像", "概念 / 物理映像"], ans: 0, exp: "外模式/模式映像保证逻辑独立性；模式/内模式映像保证物理独立性。" },
    { id: "dbq2", q: "关系模型中，规定主码（及联合主码的每一列）都不能取 NULL 值，这属于？", options: ["参照完整性", "实体完整性", "用户自定义完整性", "域完整性"], ans: 1, exp: "主码非空是实体完整性；外码参照主码或为 NULL 是参照完整性。" },
    { id: "dbq3", q: "一个数据库里，外模式、模式、内模式的个数分别是？", options: ["1个、1个、1个", "多个、1个、1个", "1个、多个、1个", "多个、多个、1个"], ans: 1, exp: "外模式可以有多个（不同用户视图），全局模式和内模式各只有 1 个。" },
    { id: "dbq4", q: "数据模型的三要素不包括下面哪一项？", options: ["数据结构", "数据操作", "数据的完整性约束", "编程语言版本"], ans: 3, exp: "数据模型三要素：数据结构、数据操作、数据的完整性约束条件。" },
    { id: "dbq5", q: "表 Student(学号, 身份证号, 姓名) 中学号和身份证号都能唯一认人，选学号为主码，则身份证号是？", options: ["非主属性", "主属性", "外码", "不是候选码"], ans: 1, exp: "凡是包含在任意一个候选码中的属性都是主属性！" },
    { id: "dbq6", q: "关系代数的 5 种基本运算是？", options: ["并、交、差、投影、选择", "并、差、笛卡尔积、投影、选择", "并、差、连接、投影、选择", "并、交、连接、除、投影"], ans: 1, exp: "五种基本运算是并、差、笛卡尔积、投影、选择。" },
    { id: "dbq7", q: "自然连接与等值连接相比，最核心的区别是自然连接要求同名属性相等，并且？", options: ["不去掉重复列", "自动去掉结果中的重复属性列", "结果行数必定更多", "只能用于单张表"], ans: 1, exp: "自然连接会自动合并去掉重复的同名属性列。" },
    { id: "dbq8", q: "关系 R 有 6 行、S 有 5 行，则笛卡尔积 R × S 共有多少行？", options: ["11", "30", "6", "5"], ans: 1, exp: "笛卡尔积行数 = m × n = 6 × 5 = 30。" },
    { id: "dbq9", q: "SQL 查询语句的真实执行顺序是？", options: ["SELECT → FROM → WHERE → GROUP BY", "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY", "FROM → GROUP BY → WHERE → SELECT", "WHERE → FROM → SELECT → HAVING"], ans: 1, exp: "先 FROM 连表，再 WHERE 筛行，再 GROUP BY 分组，再 HAVING 筛组，最后 SELECT 和 ORDER BY。" },
    { id: "dbq10", q: "在 SQL 中筛选“平均分大于 85 分的课程”，条件 AVG(Grade) > 85 必须写在？", options: ["WHERE", "GROUP BY", "HAVING", "ORDER BY"], ans: 2, exp: "聚合函数条件必须写在分组之后的 HAVING 子句里。" },
    { id: "dbq11", q: "表中 5 行成绩分别为 80, 90, 100, NULL, NULL，则 AVG(Grade) 等于？", options: ["54", "90", "NULL", "报错"], ans: 1, exp: "AVG 自动忽略 NULL，按 (80+90+100)/3 = 90 计算！" },
    { id: "dbq12", q: "在 SQL 中判断还书日期 Rdate 为空，正确写法是？", options: ["WHERE Rdate = NULL", "WHERE Rdate == NULL", "WHERE Rdate IS NULL", "WHERE Rdate IN (NULL)"], ans: 2, exp: "SQL 三值逻辑中 = NULL 永远得 UNKNOWN，必须写 IS NULL！" },
    { id: "dbq13", q: "若要统计所有学生（包含一门课都没选的学生）的选课门数，应采用？", options: ["INNER JOIN + COUNT(*)", "LEFT JOIN + COUNT(SC.Cno)", "RIGHT JOIN + COUNT(*)", "CROSS JOIN"], ans: 1, exp: "LEFT JOIN 保住没选课的学生，COUNT(SC.Cno) 跳过 NULL 使没选课者准确记为 0！" },
    { id: "dbq14", q: "清空表 SC 所有数据但保留表结构，应执行？", options: ["DROP TABLE SC;", "DELETE FROM SC;", "ALTER TABLE SC DROP;", "REMOVE TABLE SC;"], ans: 1, exp: "DELETE 删数据留结构；DROP TABLE 连表结构一起彻底删除。" },
    { id: "dbq15", q: "下列关于视图（View）的说法中，错误的是？", options: ["视图是虚表，只存定义不存实际数据", "视图能简化查询并提供数据安全保护", "所有视图都可以任意执行 INSERT 和 UPDATE", "基本表更新后，从视图查到的数据也跟着变"], ans: 2, exp: "含分组、聚合、DISTINCT、多表连接的视图通常不可直接更新。" },
    { id: "dbq16", q: "SQL 授权语句 GRANT ... WITH GRANT OPTION 的含义是？", options: ["允许用户删除表", "允许被授权用户将此权限再转授给其他用户", "授予全局超级管理员权限", "自动建索引"], ans: 1, exp: "WITH GRANT OPTION 允许权限传递转授，收回时配合 CASCADE 级联回收。" },
    { id: "dbq17", q: "下列哪条 SQL 查询最容易导致 B+ 树索引失效（退化为全表扫描）？", options: ["WHERE Sname LIKE '李%'", "WHERE Sname LIKE '%李'", "WHERE Sno = '202401'", "WHERE Sage BETWEEN 18 AND 22"], ans: 1, exp: "左通配 '%李' 无法利用 B+ 树的有序前缀，导致索引失效！" },
    { id: "dbq18", q: "触发器（Trigger）通常被称为 ECA 规则，三个字母分别代表？", options: ["实体-联系-属性", "事件-条件-动作", "加密-校验-审计", "执行-提交-中止"], ans: 1, exp: "Event（触发事件如 INSERT/UPDATE）、Condition（条件）、Action（自动执行的动作）。" },
    { id: "dbq19", q: "把 E-R 图转换为关系模式并进行规范化优化，属于数据库设计的哪个阶段？", options: ["需求分析", "概念结构设计", "逻辑结构设计", "物理结构设计"], ans: 2, exp: "画 E-R 图是概念设计，转关系模式并规范化是逻辑结构设计。" },
    { id: "dbq20", q: "将 E-R 图中的 1:n 联系转换为关系模式，通常做法是？", options: ["把 n 端主码加入 1 端表", "把 1 端主码及联系属性加入 n 端表作外码", "把两张表合并成一张", "忽略不转换"], ans: 1, exp: "1 端主码放进 n 端表里作外码，每行只需填 1 个值，完全满足 1NF！" },
    { id: "dbq21", q: "将 E-R 图中的 m:n 联系转换为关系模式，必须？", options: ["并入 m 端表", "并入 n 端表", "单独新建一个关系模式，以两端主码组合为主码", "并入任意一端"], ans: 2, exp: "多对多联系必须独立建表，联合主码为两端主码组合。" },
    { id: "dbq22", q: "消除关系模式中「非主属性对码的部分函数依赖」，可使模式从 1NF 升级到？", options: ["2NF", "3NF", "BCNF", "4NF"], ans: 0, exp: "1NF→2NF 消非主属性部分依赖；2NF→3NF 消非主属性传递依赖。" },
    { id: "dbq23", q: "关系 R(A,B,C,D)，F={AB→C, C→D, D→A}，全部属性都是主属性，则 R 最高属于？", options: ["1NF", "2NF", "3NF（非 BCNF）", "BCNF"], ans: 2, exp: "无非主属性自动满足 3NF；但 C→D、D→A 左边不是超码，不满足 BCNF！" },
    { id: "dbq24", q: "将 R(A,B,C)（F={A→B, B→C}）拆为 R1(A,B) 和 R2(A,C)，该分解具有什么性质？", options: ["既无损又保依赖", "无损连接，但不保持函数依赖", "不无损，但保依赖", "既不无损也不保依赖"], ans: 1, exp: "公共列 A 是 R1 的码故无损；但丢了 B→C，不保持函数依赖。" },
    { id: "dbq25", q: "事务 T1 修改数据未提交，T2 读走后 T1 回滚，导致 T2 读到无效数据，这属于？", options: ["丢失修改", "不可重复读", "读“脏”数据", "幻读"], ans: 2, exp: "读到未提交随后又回滚的数据是最典型的读“脏”数据。" },
    { id: "dbq26", q: "事务 T1 两次按同一条件统计行数，中途 T2 插入新行提交导致 T1 第二次多出几行，这叫？", options: ["丢失修改", "读脏数据", "幻读", "死锁"], ans: 2, exp: "因他人 INSERT/DELETE 导致同一事务两次查询行数变化叫幻读。" },
    { id: "dbq27", q: "MySQL（InnoDB 存储引擎）默认的事务隔离级别是？", options: ["读未提交", "读已提交", "可重复读（Repeatable Read）", "可串行化"], ans: 2, exp: "MySQL InnoDB 默认是可重复读；Oracle 默认是读已提交。" },
    { id: "dbq28", q: "能同时防止丢失修改、读脏数据和不可重复读的封锁协议是？", options: ["一级封锁协议", "二级封锁协议", "三级封锁协议", "不加锁"], ans: 2, exp: "三级封锁协议要求 X 锁和 S 锁都持有到事务结束才释放，三类异常全防。" },
    { id: "dbq29", q: "关于两段锁协议（2PL），下面说法正确的是？", options: ["遵守 2PL 一定不会发生死锁", "遵守 2PL 一定是冲突可串行化的", "可串行化调度必遵守 2PL", "2PL 允许释放锁后再加新锁"], ans: 1, exp: "遵守 2PL 是冲突可串行化的充分条件，但仍可能发生死锁！" },
    { id: "dbq30", q: "断电故障重启恢复时，对「检查点前已提交」、「检查点后已提交」、「故障时未提交」三类事务应分别执行？", options: ["REDO、UNDO、不管", "不管、REDO、UNDO", "UNDO、REDO、不管", "全 REDO"], ans: 1, exp: "口诀：前已交不管，后已交 REDO，断电未交全 UNDO！" }
  ],

  /* ==================== 8 道期末大题手写实战（配草稿区与逐条踩分点） ==================== */
  written: [
    {
      id: "dbw1",
      title: "大题 1：三级模式、两级映像与数据独立性简答（10 分）",
      question: "简述数据库系统的三级模式结构和两级映像，并说明它们如何分别保证数据的逻辑独立性与物理独立性。",
      rubric: ["准确答出外模式（视图，多个）、模式（全局逻辑，唯一）、内模式（物理存储，唯一）（4分）", "答出外模式/模式映像保证逻辑独立性（模式改，程序不变）（3分）", "答出模式/内模式映像保证物理独立性（内模式改，模式和程序不变）（3分）"],
      answer: "<p>① <strong>三级模式</strong>：外模式（用户视图，多个）、模式（全局逻辑结构，唯一）、内模式（物理存储与索引结构，唯一）。<br/>② <strong>外模式/模式映像</strong>：当全局逻辑模式改变时，修改该映像可使外模式保持不变，从而应用程序无需修改，保证了<strong>逻辑独立性</strong>。<br/>③ <strong>模式/内模式映像</strong>：当物理存储结构（内模式）改变时，修改该映像可使逻辑模式不变，从而应用程序无需修改，保证了<strong>物理独立性</strong>。</p>"
    },
    {
      id: "dbw2",
      title: "大题 2：关系代数综合编写（12 分）",
      question: "设有 <code>Student(Sno, Sname, Ssex, Sage, Sdept)</code>、<code>Course(Cno, Cname, Ccredit)</code>、<code>SC(Sno, Cno, Grade)</code>。用关系代数写出：① 计算机系所有女生的学号和姓名；② 选修了 C01 课程的学生姓名和成绩；③ 选修了全部课程的学生学号。",
      rubric: ["① σ 与 π 嵌套及条件准确（4分）", "② 正确使用自然连接 Student ⋈ SC 再筛选投影（4分）", "③ 正确写出除法 π_Sno,Cno(SC) ÷ π_Cno(Course)（4分）"],
      answer: "<p>① <code>π<sub>Sno,Sname</sub>(σ<sub>Sdept='CS' ∧ Ssex='女'</sub>(Student))</code><br/>② <code>π<sub>Sname,Grade</sub>(σ<sub>Cno='C01'</sub>(Student ⋈ SC))</code><br/>③ <code>π<sub>Sno,Cno</sub>(SC) ÷ π<sub>Cno</sub>(Course)</code></p>"
    },
    {
      id: "dbw3",
      title: "大题 3：SQL 查询、分组与更新综合（15 分）",
      question: "基于学生选课库写出 SQL：① 查选了 '数据库' 且成绩 &gt; 80 的学号、姓名、成绩（按成绩降序）；② 查每个系人数和平均年龄，只输出人数 ≥ 30 的系；③ 给 CS 系所有选修 C01 的学生成绩加 5 分。",
      rubric: ["① 三表 JOIN + WHERE 条件 + ORDER BY DESC（5分）", "② GROUP BY Sdept + HAVING COUNT(*) >= 30（5分）", "③ UPDATE SC SET Grade=Grade+5 搭配子查询或连接准确（5分）"],
      answer: `<pre><code>-- ①
SELECT S.Sno, S.Sname, SC.Grade
FROM Student S JOIN SC ON S.Sno=SC.Sno JOIN Course C ON SC.Cno=C.Cno
WHERE C.Cname='数据库' AND SC.Grade&gt;80
ORDER BY SC.Grade DESC;

-- ②
SELECT Sdept, COUNT(*) AS Cnt, AVG(Sage) AS AvgAge
FROM Student GROUP BY Sdept HAVING COUNT(*) &gt;= 30;

-- ③
UPDATE SC SET Grade = Grade + 5
WHERE Cno='C01' AND Sno IN (SELECT Sno FROM Student WHERE Sdept='CS');</code></pre>`
    },
    {
      id: "dbw4",
      title: "大题 4：SQL 进阶——双重 NOT EXISTS、视图与授权（15 分）",
      question: "写出 SQL：① 查选修了全部课程的学生姓名；② 建立视图 V_CS_Stu，含 CS 系学生学号、姓名及及格（≥60）课程的总学分；③ 把 Student 表查询权和 Sage 列修改权授给 U1 并允许转授。",
      rubric: ["① 双重 NOT EXISTS 逻辑正确，内外关联条件无误（6分）", "② CREATE VIEW + JOIN + WHERE Grade>=60 + GROUP BY（5分）", "③ GRANT SELECT, UPDATE(Sage) ON TABLE Student TO U1 WITH GRANT OPTION（4分）"],
      answer: `<pre><code>-- ①
SELECT Sname FROM Student S
WHERE NOT EXISTS (
    SELECT * FROM Course C
    WHERE NOT EXISTS (SELECT * FROM SC WHERE SC.Sno=S.Sno AND SC.Cno=C.Cno)
);

-- ②
CREATE VIEW V_CS_Stu(Sno, Sname, TotalCredit) AS
SELECT S.Sno, S.Sname, SUM(C.Ccredit)
FROM Student S JOIN SC ON S.Sno=SC.Sno JOIN Course C ON SC.Cno=C.Cno
WHERE S.Sdept='CS' AND SC.Grade&gt;=60
GROUP BY S.Sno, S.Sname;

-- ③
GRANT SELECT, UPDATE(Sage) ON TABLE Student TO U1 WITH GRANT OPTION;</code></pre>`
    },
    {
      id: "dbw5",
      title: "大题 5：E-R 图设计与逻辑结构转换（15 分）",
      question: "学院(学院号,学院名)有多个教师(工号,姓名)和多个学生(学号,姓名)，每名教师/学生只属一学院；教师与课程(课程号,课程名)为 m:n 讲授关系（记学期、课时）；学生与课程为 m:n 选修关系（记成绩）。写出转换后的 6 个关系模式，标明主码与外码。",
      rubric: ["学院、课程两个独立实体表主码正确（3分）", "教师、学生表正确吸收 1:n 联系外码「学院号」（4分）", "讲授、选修两个 m:n 联系独立建表且联合主码+联系属性完整（6分）", "准确指出所有外码参照关系（2分）"],
      answer: "<ul><li><code>学院(<u>学院号</u>, 学院名)</code></li><li><code>教师(<u>工号</u>, 姓名, 学院号)</code> [外码：学院号]</li><li><code>学生(<u>学号</u>, 姓名, 学院号)</code> [外码：学院号]</li><li><code>课程(<u>课程号</u>, 课程名)</code></li><li><code>讲授(<u>工号, 课程号</u>, 学期, 课时)</code> [外码：工号、课程号]</li><li><code>选修(<u>学号, 课程号</u>, 成绩)</code> [外码：学号、课程号]</li></ul>"
    },
    {
      id: "dbw6",
      title: "大题 6：烂大表规范化分解至 3NF（15 分）",
      question: "设 <code>R(S, C, G, T, D)</code>，<code>F = { (S,C)→G, C→T, T→D }</code>。① 求候选码；② 判断最高属于第几范式并说明理由；③ 分解为满足 3NF 的模式集合，检验无损连接性与保持函数依赖性。",
      rubric: ["① 准确求出唯一候选码 (S, C)（3分）", "② 指出存在部分依赖 C→T/C→D，最高属于 1NF（4分）", "③ 正确分解为 R1(S,C,G)、R21(C,T)、R22(T,D)（5分）", "④ 正确说明既无损连接（公共列 C、T 均为子表码）又保持全部函数依赖（3分）"],
      answer: "<p>① <code>S, C</code> 为 L 类，<code>(S,C)+ = {S,C,G,T,D}</code> → 唯一候选码 <strong>(S, C)</strong>。<br/>② 最高属于 <strong>1NF</strong>（非主属性 T、D 部分依赖于码的一部分 C）。<br/>③ 拆至 3NF（亦达 BCNF）：<code>R1(<u>S,C</u>, G)</code>、<code>R21(<u>C</u>, T)</code>、<code>R22(<u>T</u>, D)</code>。公共属性 C、T 分别为子表主码（无损连接），全部依赖均保留（保持依赖）。</p>"
    },
    {
      id: "dbw7",
      title: "大题 7：多候选码 + 3NF 与 BCNF 严格判定（15 分）",
      question: "设 <code>R(A, B, C, D)</code>，<code>F = { AB→C, C→D, D→A }</code>。求全部候选码、主属性、非主属性，并严格判断是否满足 3NF 和 BCNF。",
      rubric: ["分类指出 B 为 L 类必在码中，算出三个候选码 AB、BC、BD（6分）", "指出 A,B,C,D 全为主属性、无非主属性（3分）", "判定满足 3NF（无非主属性故无部分/传递依赖）（3分）", "判定不满足 BCNF（C→D、D→A 左边 C、D 非超码）（3分）"],
      answer: "<p>① 全部候选码：<strong>AB、BC、BD</strong>；② 主属性：A,B,C,D，非主属性：无；③ <strong>满足 3NF</strong>（无非主属性）；④ <strong>不满足 BCNF</strong>（依赖 <code>C→D</code>、<code>D→A</code> 的决定因素 C、D 不是超码）。</p>"
    },
    {
      id: "dbw8",
      title: "大题 8：冲突前驱图判环 + 检查点故障恢复（15 分）",
      question: "① 调度 <code>S: R1(A), W2(A), R2(B), W3(B), R3(C), W1(C)</code>，画出冲突前驱图并判断是否冲突可串行化；② 故障发生时：T1 检查点前提交，T2 跨检查点后提交，T3 检查点后开始未提交，T4 跨检查点未提交，分别执行什么恢复操作？",
      rubric: ["① 准确找出三条冲突边 T1→T2(A)、T2→T3(B)、T3→T1(C)（5分）", "① 指出存在环路 T1→T2→T3→T1，结论：不是冲突可串行化的（4分）", "② 准确答出 T1 无需操作、T2 REDO、T3 与 T4 均 UNDO（6分）"],
      answer: "<p>① 冲突边：<code>T1→T2</code>(A)、<code>T2→T3</code>(B)、<code>T3→T1</code>(C)，构成有向环，故<strong>不是冲突可串行化的</strong>。<br/>② 恢复：<strong>T1 无需操作</strong>（已刷盘）；<strong>T2 REDO</strong>；<strong>T3、T4 均 UNDO</strong>。</p>"
    }
  ],

  /* ==================== 22 张 3D 翻卡 ==================== */
  flashcards: [
    { id: "dbf1", tag: "数据库·绪论", q: "数据模型的三要素是什么？", a: "<strong>数据结构、数据操作、数据的完整性约束条件</strong>。" },
    { id: "dbf2", tag: "数据库·三级模式", q: "哪层映像保证「逻辑独立性」？哪层保证「物理独立性」？", a: "<strong>外模式 / 模式映像 → 逻辑独立性</strong>（总表改，程序不改）；<br/><strong>模式 / 内模式映像 → 物理独立性</strong>（存储/索引改，表和程序不改）。" },
    { id: "dbf3", tag: "数据库·关系模型", q: "主属性的定义是什么？最容易踩的坑是？", a: "包含在<strong>任意一个候选码</strong>中的属性都是主属性！<strong>坑点</strong>：没被选为主码的候选码里的属性，依然是主属性！" },
    { id: "dbf4", tag: "数据库·完整性", q: "实体完整性 vs 参照完整性，外码能填 NULL 吗？", a: "实体完整性：<strong>主码（及联合主码每一列）绝不能为 NULL</strong>；<br/>参照完整性：普通外码<strong>可以取 NULL</strong>，或必须等于对方主码值。" },
    { id: "dbf5", tag: "数据库·关系代数", q: "关系代数的 5 种基本运算是哪 5 个？", a: "<strong>并（∪）、差（-）、笛卡尔积（×）、投影（π）、选择（σ）</strong>。" },
    { id: "dbf6", tag: "数据库·关系代数", q: "关系代数里，看到「没有/未选」用啥？看到「全部/所有」用啥？", a: "没有/未选 → <strong>差（-）</strong>；<br/>全部/所有 → <strong>除法（÷）</strong>：<code>π<sub>主体,目标</sub>(关联表) ÷ π<sub>目标</sub>(目标全集)</code>。" },
    { id: "dbf7", tag: "数据库·SQL", q: "SQL 查询语句的 6 步真实执行顺序是什么？", a: "<strong>① FROM/JOIN → ② WHERE → ③ GROUP BY → ④ HAVING → ⑤ SELECT/DISTINCT → ⑥ ORDER BY</strong>。" },
    { id: "dbf8", tag: "数据库·SQL", q: "WHERE 和 HAVING 最核心的区别？", a: "<code>WHERE</code> 在分组前过滤行，<strong>不能用聚合函数</strong>；<br/><code>HAVING</code> 在分组后过滤组，<strong>可以使用 COUNT / AVG / SUM</strong>。" },
    { id: "dbf9", tag: "数据库·SQL坑", q: "SQL 里 NULL 的四大雷区是哪四个？", a: "① 判空必须写 <code>IS NULL</code> 不能写 <code>= NULL</code>；② NULL 参与加减变 NULL；③ <code>COUNT(*)</code> 数 NULL，<code>COUNT(列)/AVG</code> 跳过 NULL；④ <code>NOT IN</code> 遇 NULL 返回 0 行（改用 <code>NOT EXISTS</code>）。" },
    { id: "dbf10", tag: "数据库·SQL", q: "怎么用 SQL 表达「选修了全部课程」（无 ∀ 关键字）？", a: "用<strong>双重 NOT EXISTS</strong>：直译为“不存在这样一门课 C，该学生 S 在选课表里没有选过它”！" },
    { id: "dbf11", tag: "数据库·视图", q: "视图存数据吗？哪类视图一般不可直接更新？", a: "视图是虚表，硬盘里<strong>只存 SELECT 定义不存实际数据</strong>。含 <code>GROUP BY</code>、聚合函数、<code>DISTINCT</code> 或多表连接的视图一般不可直接更新。" },
    { id: "dbf12", tag: "数据库·索引", q: "举出 4 种常见的 B+ 树索引失效场景！", a: "① 模糊查询左通配 <code>LIKE '%张'</code>；② 对索引列做运算或套函数；③ 联合索引违背最左前缀；④ 字符串列不加引号发生隐式类型转换。" },
    { id: "dbf13", tag: "数据库·设计", q: "数据库设计 6 个阶段的先后顺序？", a: "<strong>需求分析 → 概念设计(E-R图) → 逻辑设计(转表+范式) → 物理设计(索引) → 实施 → 运行维护</strong>。" },
    { id: "dbf14", tag: "数据库·E-R转换", q: "E-R 图里的 1:n 和 m:n 联系怎么转成关系表？", a: "<strong>1:n</strong>：把 1 端主码 + 联系属性并入 <strong>n 端表</strong>作外码；<br/><strong>m:n</strong>：<strong>必须单独建新表</strong>，主码为两端主码组合 + 带入联系属性。" },
    { id: "dbf15", tag: "数据库·规范化", q: "烂大表（未规范化）会引发哪 4 种异常？", a: "<strong>数据冗余、更新异常、插入异常、删除异常</strong>。" },
    { id: "dbf16", tag: "数据库·求候选码", q: "四类属性分类法（L / N / R / LR）秒求候选码口诀？", a: "<strong>L(仅左) + N(都没出现) 必进每个候选码</strong>；<strong>R(仅右) 绝不进候选码</strong>；先求 (L+N)+，推不齐再逐个加 LR 类试闭包！" },
    { id: "dbf17", tag: "数据库·范式", q: "1NF → 2NF → 3NF → BCNF 每一级各自消除了什么？", a: "2NF 消<strong>非主属性部分依赖</strong>；3NF 消<strong>非主属性传递依赖</strong>；BCNF 要求<strong>每条非平凡依赖 X→Y 的左边 X 都是超码</strong>！" },
    { id: "dbf18", tag: "数据库·无损连接", q: "一分为二拆成 R1 和 R2，怎么一秒检验是不是无损连接？", a: "只要两表公共列 <code>R1 ∩ R2</code> 是 <code>R1</code> 或 <code>R2</code> 至少其中一张表的超码（能推出整张表），就 <strong>100% 无损连接</strong>！" },
    { id: "dbf19", tag: "数据库·事务", q: "事务的 ACID 四个字母分别代表什么含义？", a: "<strong>A 原子性</strong>(全做或全不做)、<strong>C 一致性</strong>(总账合法守恒)、<strong>I 隔离性</strong>(并发互不干扰)、<strong>D 持久性</strong>(提交后断电不丢)。" },
    { id: "dbf20", tag: "数据库·并发", q: "一级、二级、三级封锁协议各自解决哪几类并发异常？", a: "<strong>一级(X到尾)</strong>：防丢失修改；<br/><strong>二级(+S即放)</strong>：+防读脏数据；<br/><strong>三级(+S到尾)</strong>：+防不可重复读（三类全防）！" },
    { id: "dbf21", tag: "数据库·隔离级别", q: "MySQL 默认隔离级别是什么？不可重复读 vs 幻读的区别？", a: "MySQL 默认<strong>可重复读（Repeatable Read）</strong>。<br/>不可重复读 = 同一行值被 UPDATE 改了；幻读 = 别人 INSERT/DELETE 导致查出的<strong>总行数</strong>变了！" },
    { id: "dbf22", tag: "数据库·恢复", q: "断电重启时，检查点（Checkpoint）恢复三句口诀？", a: "<strong>检查点前已提交不管；检查点后已提交全部 REDO；断电那一刻还没提交的全部 UNDO！</strong>" }
  ]
};
