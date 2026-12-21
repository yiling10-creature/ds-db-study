window.COURSE_DS = {
  name: "数据结构",
  chapters: [
    {
      shortTitle: "第1章 绪论与复杂度",
      title: "第一章：先别背概念，5 分钟搞懂数据结构到底在学啥",
      weight: "期末约占 8–10 分 · 408 基础送分章",
      intro: "打开教材第一章满眼都是“逻辑结构、物理结构、抽象数据类型、渐近时间复杂度”，看着犯困？其实整章只解决两个接地气的问题：数据在脑子里怎么连、在内存里怎么摆，以及怎么一眼看出谁写的代码更快。",
      sections: [
        {
          id: "ds-1-1",
          title: "1.1 人脑里的「逻辑关系」vs 内存里的「物理摆法」",
          body: `
            <p>平时写 Python 项目（比如你的 YOLO 工位考勤或者 VisAudit），数据从来不是孤零零一个数，而是一群彼此有关联的数据。数据结构这门课就操心两件事：</p>
            <ol>
              <li><strong>这群数据在人脑眼里是什么关系？</strong>——课本起名叫<strong>逻辑结构</strong>（纯概念，跟你用 C、Python 还是用固态硬盘毫无关系）：
                <ul>
                  <li><strong>线性结构（一对一）</strong>：像排队买奶茶，除了排头和排尾，每个人前面只有 1 个人、后面也只有 1 个人。数组、链表、栈、队列、字符串全都是。</li>
                  <li><strong>树形结构（一对多）</strong>：像电脑的文件夹目录，一个父文件夹能拆出好多子文件夹，但每个子文件夹上面只有一个直属上级。</li>
                  <li><strong>图状结构（多对多）</strong>：像微信好友圈或全国高铁网，谁都可以连着好几个人，而且能兜兜转转绕成圈。</li>
                  <li><strong>集合结构</strong>：最松散，只知道大家同在一个圈子里，没有先后也没有上下级。</li>
                </ul>
              </li>
              <li><strong>它们塞进电脑内存条里，物理上怎么摆放？</strong>——课本起名叫<strong>存储结构（物理结构）</strong>：
                <ul>
                  <li><strong>顺序存储</strong>：电影院连号座位，内存地址紧挨着（数组）。优点：报个号一秒找到人；缺点：中间插人，后面整排都得往右挪一格。</li>
                  <li><strong>链式存储</strong>：座位散落各处，每个人手里捏张纸条写着“下一个人坐哪儿”（指针）。优点：插删只要改两张纸条；缺点：找第 50 个人得从第 1 个一路问过去。</li>
                  <li><strong>索引存储</strong>：像给厚书配个目录，多花一点空间存目录表，换来查询提速。</li>
                  <li><strong>散列（哈希）存储</strong>：拿编号套个数学公式直接算出座位号，理想情况一步到位。</li>
                </ul>
              </li>
            </ol>
            <div class="callout tip">
              <span class="callout-title">好算法的 5 个硬标准（选择/填空爱挖坑）</span>
              <strong>有穷性</strong>（有限步内必须停，绝不能死循环）、<strong>确定性</strong>（每一步意思唯一）、<strong>可行性</strong>（电脑真能算出来）、<strong>输入（0 个或多个）</strong>、<strong>输出（至少 1 个）</strong>。<br/>
              <strong>老师最爱挖的坑</strong>：算法可以没有输入（比如固定打印九九乘法表），但<strong>绝对不能没有输出</strong>（跑半天啥都不产出算什么算法！）。
            </div>
          `,
          figures: [
            { src: "images/ds_01_logic_vs_storage.png", caption: "图1：人脑里的逻辑结构（4大类） vs 内存里的存储结构（4大类）" }
          ],
          examples: [
            {
              title: "一眼揪出纯「逻辑结构」",
              question: "<p>下面四个概念中，<strong>只属于逻辑结构</strong>、不涉及底层内存怎么存的是哪一个？（ ）<br/>A. 顺序表　　B. 单链表　　C. 二叉树　　D. 哈希表</p>",
              hint: "看看谁的名字里还没剧透“是用数组存还是用指针存”？",
              solution: "<p><strong>选 C（二叉树）。</strong> 顺序表（连续存）、单链表（指针存）、哈希表（散列存）都绑定了具体的存储实现；而<strong>二叉树</strong>只描述了“一分为二”的逻辑关系，在内存里你既可以用数组存它，也可以用指针存它。</p>"
            },
            {
              title: "程序和算法是一回事吗？",
              question: "<p>判断题：“操作系统（Windows / Linux）只要不关机就一直运行，所以操作系统是一个算法。” 这句话对吗？</p>",
              hint: "想想好算法的第一个特性是什么？",
              solution: "<p><strong>错！</strong> 算法必须满足<strong>有穷性</strong>（有限步之后必须停止），而操作系统是个死循环守候进程，它是“程序”，不是严格意义上的“算法”。</p>"
            }
          ]
        },
        {
          id: "ds-1-2",
          title: "1.2 时间复杂度与空间复杂度（不用怕大 O，就是数循环）",
          body: `
            <p>为了抛开“顶配电脑 vs 老爷机”的干扰客观比较算法快慢，我们只数一件事：<strong>当数据规模 n 趋近于极大时，代码里最核心那句语句大概要执行多少次？</strong></p>
            <p>写出准确次数后，变成<strong>大 O 记号</strong>只需两招：<strong>① 扔掉所有低次项，只留增长最猛的最高次项；② 把最高次项前面的数字系数全抹成 1</strong>（如 <code>4n² + 100n + 88</code> 直接写成 <code>O(n²)</code>）。</p>
            <div class="callout key">
              <span class="callout-title">必须倒背如流的快慢排行榜</span>
              <strong>O(1) &lt; O(log₂n) &lt; O(n) &lt; O(n log₂n) &lt; O(n²) &lt; O(n³) &lt; O(2ⁿ) &lt; O(n!)</strong><br/>
              感受一下差距：n = 100 万时，<code>O(log₂n)</code> 只要 20 步，眨眼算完；<code>O(n²)</code> 要跑 1 万亿步，电脑直接风扇起飞！
            </div>
            <p><strong>空间复杂度</strong>问的是：除了题目本来传进来的输入数据之外，你<strong>额外新开辟的辅助内存</strong>占多少？只用了几个 <code>int</code> 变量就是 <strong>O(1)（原地工作）</strong>；开了长度为 n 的辅助数组就是 <strong>O(n)</strong>；<strong>别忘递归陷阱</strong>——递归函数哪怕没开数组，系统压栈也会占空间，空间复杂度等于<strong>最大递归深度</strong>！</p>
          `,
          figures: [
            { src: "images/ds_02_complexity_curves.png", caption: "图2：常见时间复杂度增长曲线对比 与 期末 4 大循环套路速算" }
          ],
          examples: [
            {
              title: "期末最高频的三段循环算复杂度",
              question: `<p>分别写出下面三段代码的时间复杂度：</p>
<pre><code>// (1) 每次乘 3
int i = 1;
while (i &lt; n) { i = i * 3; }

// (2) 三角双层循环
for (int i = 1; i &lt;= n; i++)
    for (int j = 1; j &lt;= i; j++)
        x++;

// (3) 累加停下（最爱考的陷阱！）
int k = 0, s = 0;
while (s &lt; n) { k++; s = s + k; }</code></pre>`,
              hint: "假设循环跑了 t 轮，把停下来的边界写成方程，反解 t 关于 n 的表达式就行！",
              solution: `<ol>
                <li><strong>(1) O(log₃n)（或统一写 O(log n)）</strong>：跑 t 轮后 <code>3^t &gt;= n</code>，取对数得 <code>t = log₃n</code>。</li>
                <li><strong>(2) O(n²)</strong>：总执行次数 = <code>1+2+...+n = n(n+1)/2 ≈ 0.5n²</code>，去系数得 <code>O(n²)</code>。</li>
                <li><strong>(3) O(√n)</strong>：跑 t 轮后 <code>s = 1+2+...+t = t(t+1)/2 ≈ t²/2</code>，令 <code>t²/2 = n</code> 得 <code>t ≈ √(2n)</code>，即 <code>O(√n)</code>！</li>
              </ol>`
            }
          ]
        }
      ]
    },

    {
      shortTitle: "第2章 线性表与链表",
      title: "第二章：线性表——数组和链表的爱恨情仇",
      weight: "期末约占 15 分 · 链表代码大题核心",
      intro: "顺序表（数组）和链表就像“连号电影票”和“寻宝纸条”。吃透两者的优缺点对比、插删移动次数计算，以及单链表防断链两步口诀，这一章稳拿满分。",
      sections: [
        {
          id: "ds-2-1",
          title: "2.1 顺序表：为什么查得飞快，但中间插删很折腾？",
          body: `
            <p>顺序表就是把所有元素肩并肩排在连续内存里。只要知道第 1 个元素地址 <code>Loc(a₁)</code> 和每个元素大小 <code>d</code>，第 <code>i</code> 个元素地址一步算死：<code>Loc(aᵢ) = Loc(a₁) + (i - 1) × d</code>。这种“报号秒达”的特长叫<strong>随机存取（O(1)）</strong>。</p>
            <p>但一旦要在中间插入或删除，整排人就得集体搬家：</p>
            <ul>
              <li>在含 <code>n</code> 个元素的顺序表第 <code>i</code> 位插入新元素（<code>1 ≤ i ≤ n+1</code>）：第 i 到第 n 个共 <strong><code>n - i + 1</code></strong> 个元素全右移，平均移动 <strong><code>n / 2</code></strong> 次，时间 <strong>O(n)</strong>。</li>
              <li>删除第 <code>i</code> 个元素（<code>1 ≤ i ≤ n</code>）：后面 <strong><code>n - i</code></strong> 个元素全左移，平均移动 <strong><code>(n - 1) / 2</code></strong> 次，时间 <strong>O(n)</strong>。</li>
            </ul>
            <p><strong>存储密度考点</strong>：顺序表里 100% 存的都是纯数据，存储密度 = 1；链表每个结点还得拿出字节存指针，存储密度必然 &lt; 1。</p>
          `,
          figures: [
            { src: "images/ds_03_array_vs_linkedlist.png", caption: "图3：顺序表连续搬家 vs 单链表插入新结点 s 的两步防断链顺序" }
          ],
          examples: [
            {
              title: "顺序表地址计算与插入搬家次数",
              question: "<p>已知顺序表每个元素占 4 字节，第 1 个元素地址为 2000，表长 60：<br/>（1）第 15 个元素的首地址是多少？<br/>（2）在第 15 个位置插入一个新元素，要移动多少个元素？</p>",
              hint: "注意第 15 个元素前面隔了 14 个元素；插入时原来的第 15 个自己也要往后挪！",
              solution: "<p>（1）首地址 = <code>2000 + (15 - 1) × 4 = 2056</code>。<br/>（2）第 15 到第 60 个元素全要右移，共移动 <code>60 - 15 + 1 = 46</code> 个元素。</p>"
            }
          ]
        },
        {
          id: "ds-2-2",
          title: "2.2 单链表、头结点、双链表与循环链表",
          body: `
            <p>为了摆脱“插一个人全员搬家”的苦日子，单链表让元素分散住在内存任意角落，每个结点多带一个 <code>next</code> 指针指向下一家。</p>
            <p><strong>头结点有啥用？</strong>（简答常考！）在第一个真正的数据结点前面多放一个“空壳头结点”，有两个巨大好处：① <strong>统一空表与非空表</strong>（空表时就是 <code>L-&gt;next == NULL</code>）；② <strong>统一首元位置与中间位置的插删代码</strong>，不用专门写 <code>if</code> 去改头指针 <code>L</code>！</p>
            <div class="callout danger">
              <span class="callout-title">期末/408 必考：单链表插删防断链口诀</span>
              在 <code>p</code> 后面插 <code>s</code>：<strong>先连后面，再连前面！</strong><br/>
              <code>s-&gt;next = p-&gt;next;</code>（先让 s 抓住后半截） → <code>p-&gt;next = s;</code>（再把 p 连向 s）。<br/>
              <strong>双链表</strong>（带前驱 <code>prior</code> 和后继 <code>next</code>）在 <code>p</code> 后插 <code>s</code> 的 4 步安全写法：<br/>
              <code>s-&gt;next = p-&gt;next; if (p-&gt;next) p-&gt;next-&gt;prior = s; s-&gt;prior = p; p-&gt;next = s;</code>
            </div>
            <p><strong>循环单链表的隐藏考题</strong>：如果经常要在链表<strong>表头和表尾</strong>同时插入/删除，给单向循环链表配一个<strong>只指着表尾的指针 <code>rear</code></strong> 最爽——因为 <code>rear</code> 本身就是尾（O(1)），而 <code>rear-&gt;next</code> 直接就是头（也是 O(1)）！</p>
          `,
          examples: [
            {
              title: "双链表删除结点 p 的安全写法",
              question: "<p>在带头结点的非空双向链表中，指针 <code>p</code> 指向一个中间结点（非尾结点），请写出删除 <code>p</code> 结点的三行核心代码。</p>",
              hint: "让 p 的前驱直接牵手 p 的后继，再让 p 的后继的 prior 指回 p 的前驱，最后释放 p！",
              solution: `<pre><code>p-&gt;prior-&gt;next = p-&gt;next;   // 前驱跳过 p 连向后继
p-&gt;next-&gt;prior = p-&gt;prior;  // 后继跳过 p 指回前驱
free(p);                    // 释放内存</code></pre>`
            }
          ]
        }
      ]
    },

    {
      shortTitle: "第3章 栈、队列、广义表与KMP",
      title: "第三章：栈、循环队列、表达式求值、广义表与 KMP",
      weight: "期末约占 15–18 分 · 选择与填空高频区",
      intro: "这一章趣味性拉满：羽毛球筒一样的栈是怎么帮计算机算复杂括号公式的？食堂排队的循环队列为啥非要浪费一格？神秘的 KMP 算法凭什么让主串一步都不回头？",
      sections: [
        {
          id: "ds-3-1",
          title: "3.1 栈的玩法：合法出栈秒判、括号匹配与后缀表达式求值",
          body: `
            <p><strong>栈（Stack）</strong>像羽毛球筒，只能从顶口（栈顶 <code>top</code>）放和拿，铁规矩是<strong>后进先出（LIFO）</strong>。如果按 <code>1, 2, ..., n</code> 顺序进栈，合法出栈序列总数是<strong>卡特兰数</strong> <code>C(2n, n) / (n + 1)</code>（记住 3 个常用数：n=3 有 <strong>5</strong> 种，n=4 有 <strong>14</strong> 种，n=5 有 <strong>42</strong> 种）。</p>
            <div class="callout key">
              <span class="callout-title">3 秒看穿非法出栈序列的绝招</span>
              只要元素按 <code>1, 2, ..., n</code> 顺序入栈：<strong>出栈序列里随便挑一个数 x，它后面出现的所有比 x 小的数，必须严格从大到小（降序）排！</strong> 一旦发现有两个比 x 小的数升序出现，立刻判非法！
            </div>
            <p><strong>栈的两大经典实战</strong>（见下面图 12）：</p>
            <ul>
              <li><strong>括号匹配</strong>：从左到右扫代码，遇左括号 <code>( [ {</code> 就压栈；遇右括号就弹出栈顶比对是不是一对。凡是遇到“右括号来时栈已空”、“弹出类型不匹配”、“全扫完了栈还不空”三种情况之一，就报错！</li>
              <li><strong>后缀表达式（逆波兰式）求值</strong>：把运算符写在两个数字后面（比如 <code>5 + 3 * 2 - 4</code> 写成 <code>5 3 2 * + 4 -</code>），彻底摆脱括号困扰！求值时遇数字压栈，遇符号弹两个数算完压回。<strong>头号陷阱</strong>：做减法/除法时，<strong>先弹出来的是右操作数，后弹出来的是左操作数！</strong></li>
            </ul>
          `,
          figures: [
            { src: "images/ds_04_stack_queue.png", caption: "图4：栈（羽毛球筒 LIFO）与 循环队列（牺牲 1 格区分空满）" },
            { src: "images/ds_12_expr_stack.png", caption: "图12：栈计算后缀表达式逐步图解 与 括号匹配三种报错情况" }
          ],
          examples: [
            {
              title: "手算中缀转后缀 + 后缀求值",
              question: "<p>（1）把中缀表达式 <code>a + b * (c - d) - e / f</code> 转成后缀表达式。<br/>（2）用栈计算后缀表达式 <code>8 2 / 3 1 - *</code> 的值。</p>",
              hint: "中缀转后缀偷懒法：按运算顺序自己疯狂加括号，再把每个运算符挪到它对应的右括号外面，最后把所有括号擦掉！",
              solution: `<p>（1）加满括号：<code>((a + (b * (c - d))) - (e / f))</code> → 把符号移出对应右括号并删括号：<strong><code>a b c d - * + e f / -</code></strong>！<br/>
              （2）逐个扫描：<code>8, 2</code> 入栈 → 遇 <code>/</code> 算 <code>8/2 = 4</code> 入栈（注意 2 是右、8 是左！）→ <code>3, 1</code> 入栈 → 遇 <code>-</code> 算 <code>3-1 = 2</code> 入栈 → 遇 <code>*</code> 算 <code>4*2 = 8</code>！最终结果为 <strong>8</strong>。</p>`
            }
          ]
        },
        {
          id: "ds-3-2",
          title: "3.2 循环队列、特殊矩阵压缩与广义表（填空送分三件套）",
          body: `
            <p><strong>循环队列</strong>把数组首尾弯成环，解决“前面空着后面满了”的<strong>假溢出</strong>。约定<strong>牺牲 1 个格子</strong>后（数组大小 <code>M</code>，最多存 <code>M - 1</code> 个元素）：</p>
            <ul>
              <li><strong>队空</strong>：<code>front == rear</code>；<strong>队满</strong>：<code>(rear + 1) % M == front</code>；<strong>元素个数</strong>：<code>(rear - front + M) % M</code>。</li>
            </ul>
            <p><strong>对称矩阵与稀疏矩阵</strong>：n 阶对称矩阵只存下三角（<code>i ≥ j</code>，下标从 1 起）到 <code>B[0..]</code> 时，下标公式为 <strong><code>k = i(i-1)/2 + j - 1</code></strong>（上三角 <code>i &lt; j</code> 互换 i, j 套同式）。如果矩阵里 95% 以上都是 0（稀疏矩阵），只把非零元存成<strong>三元组表 <code>(行, 列, 值)</code></strong>！</p>
            <p><strong>广义表（期末超爱出 1 道 2 分填空！）</strong>：就是允许元素本身又是一个小列表的嵌套列表（像 Python 的嵌套 list！）。记住三个概念：</p>
            <ul>
              <li><strong>长度</strong>：数<strong>最外层括号里</strong>被逗号隔开的有几个元素！例 <code>L = (a, (b, c, d), e)</code> 长度是 <strong>3</strong>（不是 5！）。</li>
              <li><strong>深度</strong>：最多套了几层括号！上面 <code>L</code> 套了两层，深度是 <strong>2</strong>；空表 <code>()</code> 长度 0、深度 1。</li>
              <li><strong>表头 Head vs 表尾 Tail（天坑！）</strong>：<code>GetHead(L)</code> 取出<strong>第 1 个元素</strong>（脱去外层括号，如 <code>a</code>）；<code>GetTail(L)</code> 取出<strong>除第 1 个之外剩下所有元素组成的新表</strong>——<strong>表尾永远带着外层括号，一定是个表！</strong> 例：<code>GetTail((a)) = ()</code>！</li>
            </ul>
          `,
          examples: [
            {
              title: "广义表长度、深度与 Head/Tail 组合提取",
              question: "<p>已知广义表 <code>LS = (a, (b, c), ((d), e))</code>：<br/>（1）求 <code>LS</code> 的长度和深度；<br/>（2）用 <code>Head</code> 和 <code>Tail</code> 运算把原子 <code>c</code> 提取出来。</p>",
              hint: "记住 Tail 永远留着括号！要先扒掉前面的元素就用 Tail，要剥开一层括号拿第一个就用 Head。",
              solution: "<p>（1）最外层逗号分出 <code>a</code>、<code>(b,c)</code>、<code>((d),e)</code> 三个元素 → <strong>长度 = 3</strong>；最深处 <code>d</code> 被套了 3 层括号 → <strong>深度 = 3</strong>。<br/>（2）提取 <code>c</code>：① <code>Tail(LS) = ((b, c), ((d), e))</code> → ② <code>Head(...) = (b, c)</code> → ③ <code>Tail(...) = (c)</code> → ④ <code>Head(...) = c</code>。合成：<strong><code>Head(Tail(Head(Tail(LS))))</code></strong>！</p>"
            }
          ]
        },
        {
          id: "ds-3-3",
          title: "3.3 KMP 字符串匹配与 next 数组（主串不回头的奥秘）",
          body: `
            <p>朴素暴力匹配一旦翻车，主串指针 <code>i</code> 得退回起点下一位重新比，最坏 <code>O(mn)</code>。KMP 算法提前算出模式串自己的跳转表 <strong><code>next</code> 数组</strong>：翻车时主串指针 <code>i</code> 纹丝不动，模式串向右一滑对齐到最长相等真前后缀上接着比，直接做到线性 <strong>O(m + n)</strong>！</p>
            <p><strong>手算 <code>next[j]</code>（下标从 1 起）铁三步</strong>：① 先写死 <code>next[1]=0, next[2]=1</code>；② 算第 <code>j</code> 位时用手遮住第 j 位及后面，只看前 <code>j-1</code> 位子串；③ 找它的最长相等真前后缀长度 <code>L</code>，则 <strong><code>next[j] = L + 1</code></strong>！<br/>强烈建议去顶部<strong>「6大动画实验室 → 工具 3」</strong>亲自步进看一次滑窗动画，看一遍彻底终生难忘！</p>
          `,
          figures: [
            { src: "images/ds_05_kmp_next.png", caption: "图5：KMP next[j] 逐格手算拆解（遮住第 j 位，前 j-1 位最长相等真前后缀 + 1）" }
          ],
          examples: [
            {
              title: "408 风格进阶：算 next 和 nextval 数组",
              question: "<p>求模式串 <code>P = \"aaab\"</code>（下标 1~4）的 <code>next[1..4]</code> 数组。如果进一步改进为 <code>nextval</code>，应该变成什么？</p>",
              hint: "nextval 的想法极朴素：如果按 next[j] 滑过去的新字符 P[next[j]] 跟刚刚翻车的 P[j] 长得一模一样，滑过去肯定还会继续翻车！所以干脆直接抄 nextval[next[j]] 再往前跳一步！",
              solution: `<p>先算 <code>next</code>：<code>j=1: 0</code>；<code>j=2: 1</code>；<code>j=3</code>（看 <code>aa</code>，L=1）→ <code>2</code>；<code>j=4</code>（看 <code>aaa</code>，L=2）→ <code>3</code>。所以 <strong><code>next = [0, 1, 2, 3]</code></strong>。<br/>
              再算 <code>nextval</code>：<code>nextval[1]=0</code>；<code>j=2</code> 时 <code>P[2]='a' == P[1]='a'</code>，照抄 <code>nextval[1]=0</code>；<code>j=3</code> 时 <code>P[3]='a' == P[2]='a'</code>，照抄 <code>nextval[2]=0</code>；<code>j=4</code> 时 <code>P[4]='b' ≠ P[3]='a'</code>，保留 <code>3</code>。得 <strong><code>nextval = [0, 0, 0, 3]</code></strong>！</p>`
            }
          ]
        }
      ]
    },

    {
      shortTitle: "第4章 树、二叉树与哈夫曼",
      title: "第四章：树、二叉树、线索化与哈夫曼树（第一大分值王！）",
      weight: "期末约占 25–30 分 · 必考 2 道以上大题",
      intro: "这一章是整门数据结构最值钱的宝库！从 n₀ = n₂ + 1 推导、完全二叉树编号、森林左孩子右兄弟转换，到遍历还原、线索二叉树找后继、哈夫曼编码，每一块都是纯纯的送分套路。",
      sections: [
        {
          id: "ds-4-1",
          title: "4.1 二叉树必背定律、完全二叉树与森林转换",
          body: `
            <p><strong>定律 1：<code>n₀ = n₂ + 1</code></strong>（叶子数永远比度为 2 的结点多 1 个，跟度为 1 的结点数毫无关系！）。推导一行搞定：树的总边数一方面等于 <code>n - 1</code>，另一方面等于 <code>n₁ + 2n₂</code>，一相等消掉 n₁ 立刻得出！</p>
            <p><strong>定律 2：n 个结点的二叉链表必有 <code>n + 1</code> 个空指针</strong>（总指针域 <code>2n</code> 减去连边用掉的 <code>n - 1</code>）。</p>
            <p><strong>定律 3：完全二叉树（按 1..n 编号）</strong>：结点 <code>i</code> 的爸是 <code>⌊i/2⌋</code>、左娃 <code>2i</code>、右娃 <code>2i+1</code>；高度 <code>⌊log₂n⌋ + 1</code>；叶子数 <code>⌈n/2⌉</code>；度为 1 的结点数 <code>n₁</code> 只可能是 <code>0</code>（n 为奇数）或 <code>1</code>（n 为偶数）。</p>
            <p><strong>普通树 / 森林转二叉树（左孩子右兄弟）</strong>：每个结点左指针连着它的长子，右指针连着它的亲右兄弟！记住黄金对应关系：<strong>树没有右孩子 = 原森林里没有右兄弟；树的先根遍历 = 二叉树先序；树的后根遍历 = 二叉树中序！</strong></p>
          `,
          figures: [
            { src: "images/ds_06_tree_basics.png", caption: "图6：完全二叉树编号规律 与 普通树转二叉树「左孩子右兄弟」示意" }
          ],
          examples: [
            {
              title: "森林转二叉树后有多少右指针为空？",
              question: "<p>一棵完全二叉树共有 768 个结点，请问它有几个叶子结点？树有多高？有几个度为 1 的结点？</p>",
              hint: "768 是偶数！叶子直接除以 2 向上取整；2^9=512，2^10=1024。",
              solution: "<p>叶子数 = <code>⌈768/2⌉ = 384</code> 个；因为 <code>512 ≤ 768 &lt; 1024</code>，树高 = <code>9 + 1 = 10</code> 层；768 是偶数，最后一个结点落单，所以度为 1 的结点数 <code>n₁ = 1</code> 个（顺便验算：n₂ = n₀ - 1 = 383，384 + 1 + 383 = 768，严丝合缝！）。</p>"
            }
          ]
        },
        {
          id: "ds-4-2",
          title: "4.2 遍历还原、线索二叉树与哈夫曼树（WPL 双重验算）",
          body: `
            <p><strong>四种遍历</strong>：先序（<strong>根</strong>左右）、中序（左<strong>根</strong>右）、后序（左右<strong>根</strong>）、层序（队列逐层）。想由两种遍历唯一还原一棵树，<strong>必须包含中序遍历</strong>！（先序+后序不唯一！）</p>
            <p><strong>线索二叉树</strong>利用那 <code>n+1</code> 个空指针存遍历前驱和后继（<code>ltag=1</code> 指向前驱，<code>rtag=1</code> 指向后继）。<strong>必考问法</strong>：中序线索二叉树中，若 <code>p</code> 有右子树（<code>rtag=0</code>），它的中序后继是<strong>右子树中最左下的结点</strong>；若 <code>p</code> 有左子树（<code>ltag=0</code>），它的中序前驱是<strong>左子树中最右下的结点</strong>！</p>
            <p><strong>哈夫曼树（最优二叉树）</strong>是文件无损压缩的核心：把出现频率高（权值大）的字符放离根近给短编码，频率低的放远给长编码。画法就是每步挑<strong>最小的两个数合并相加</strong>放回去，重复至只剩总根！<strong>考试防错神公式</strong>：<code>WPL = Σ(叶权×路径长) = Σ(所有非叶子结点的权值)</code>，两个公式都算一遍，相等必拿满分！</p>
          `,
          figures: [
            { src: "images/ds_07_traversal_huffman.png", caption: "图7：二叉树四种遍历顺序对照 与 哈夫曼树构造和 WPL 双重验算" }
          ],
          examples: [
            {
              title: "为什么哈夫曼编码不会解码混乱？（前缀编码）",
              question: "<p>判断下面哪一组编码可能是某棵哈夫曼树的合法编码？（ ）<br/>A. {0, 10, 110, 111}　　B. {0, 01, 10, 11}　　C. {00, 01, 10, 101}</p>",
              hint: "哈夫曼编码全是叶子结点，所以任何两个字符的编码之间，绝不允许一个是另一个的开头（前缀）！",
              solution: "<p><strong>选 A！</strong> B 组里 <code>0</code> 是 <code>01</code> 的前缀（收到 010 你分不清是 0+10 还是 01+0）；C 组里 <code>10</code> 是 <code>101</code> 的前缀。只有 A 组任意两个编码互不为前缀！</p>"
            }
          ]
        }
      ]
    },

    {
      shortTitle: "第5章 图、并查集与四大算法",
      title: "第五章：图——存储、DFS/BFS、并查集与四大手算算法",
      weight: "期末约占 18–22 分 · 应用画图大题核心",
      intro: "图的考点极其聚焦：存储复杂度、DFS vs BFS、最小生成树（Prim/Kruskal + 并查集判环）、Dijkstra 最短路、拓扑排序与 AOE 关键路径。跟着图一步步算，这 20 分稳稳装进口袋。",
      sections: [
        {
          id: "ds-5-1",
          title: "5.1 图的存储、DFS vs BFS 同图对比与无权图最短路",
          body: `
            <p>无向图所有顶点度数之和 = <code>2e</code>；有向图入度之和 = 出度之和 = <code>e</code>。稠密图用<strong>邻接矩阵</strong>（空间/遍历均 <code>O(n²)</code>，无向图矩阵对称），稀疏图用<strong>邻接表</strong>（空间/遍历均 <code>O(n+e)</code>，无向图共 <code>2e</code> 个边表结点）。</p>
            <p>很多同学搞不清 <strong>DFS</strong> 和 <strong>BFS</strong> 到底差在哪，直接看下面图 13——同一张图从 <code>A</code> 出发，两种走法一目了然：<strong>DFS（借栈/递归）</strong>认准一条路一口气钻到死胡同再回头，适合判环和求连通分量；<strong>BFS（借队列）</strong>像往水里丢石子激起一圈圈水波，天然按步数由近到远扫出<strong>无权图的最短路径</strong>！</p>
          `,
          figures: [
            { src: "images/ds_13_dfs_bfs_compare.png", caption: "图13：同图直击 DFS（一条路撞南墙再回头）vs BFS（水波纹逐层扩散）" }
          ],
          examples: [
            {
              title: "连通图最少与最多有几条边？",
              question: "<p>一个含 <code>n</code> 个顶点的无向图：<br/>（1）要保证它连通，至少需要几条边？<br/>（2）如果它是不连通的，最多能有多少条边？</p>",
              hint: "（1）生成树就是最少边的连通图；（2）要边最多还不连通，那就把 n-1 个点连成完全图，留 1 个孤寡老点！",
              solution: "<p>（1）至少 <strong><code>n - 1</code></strong> 条边（恰好构成一棵生成树）。<br/>（2）把 <code>n - 1</code> 个顶点两两全连满（<code>(n-1)(n-2)/2</code> 条边），再孤立最后 1 个顶点不连任何边，此时边最多却不连通！所以任意无向图只要边数 ≥ <code>(n-1)(n-2)/2 + 1</code>，就<strong>必定连通</strong>！</p>"
            }
          ]
        },
        {
          id: "ds-5-2",
          title: "5.2 最小生成树（Prim / Kruskal + 并查集）与 Dijkstra / AOE 关键路径",
          body: `
            <p><strong>最小生成树（MST）</strong>用最少的钱修 <code>n - 1</code> 条边把 n 个城市连成一片：<strong>Prim（加点法，O(n²) 适合稠密图）</strong>每次从已连通点集往外挑最便宜的边拉新人；<strong>Kruskal（加边法，O(e log e) 适合稀疏图）</strong>把边从小到大排序，不成环就收。</p>
            <div class="callout tip">
              <span class="callout-title">408 近年高频彩蛋：Kruskal 怎么一秒判断“加这条边会不会成环”？——并查集！</span>
              <strong>并查集（Union-Find）</strong>像武林门派认掌门：一开始每个人自己当掌门（<code>parent[i] = -1</code>）。每次看一条边 <code>(u, v)</code>，分别 <code>Find(u)</code> 和 <code>Find(v)</code> 找两人的总掌门：<strong>如果掌门是同一个人，说明早就同门连通了，再连必成环！</strong> 如果掌门不同，就用 <code>Union</code> 合并两个门派并收下这条边！
            </div>
            <p><strong>Dijkstra 单源最短路</strong>（仅限非负权边）：每轮从没敲定的点里选 <code>dist</code> 最小的 <code>u</code> 敲定，再用 <code>u</code> 去松弛所有邻居 <code>v</code>（若 <code>dist[u] + w(u,v) &lt; dist[v]</code> 就改小）。允许负权边（无负环）求全源最短路则用 <code>O(n³)</code> 的 <strong>Floyd 算法</strong>。</p>
            <p><strong>拓扑排序（AOV）</strong>每轮删一个入度为 0 的点，删不完就有环；<strong>关键路径（AOE）</strong>记住“正推 <code>ve</code> 取最大、倒推 <code>vl</code> 取最小”，凡是 <code>ve[起] == vl[终] - 耗时</code> 的就是关键活动，连出最长路定总工期！</p>
          `,
          figures: [
            { src: "images/ds_08_graph_mst.png", caption: "图8：无向带权图最小生成树（红边 MST）与 邻接矩阵/邻接表对比" },
            { src: "images/ds_09_dijkstra_aoe.png", caption: "图9：Dijkstra 绕路松弛演示 与 AOE 关键路径（ve 正推取大、vl 倒推取小）" }
          ],
          examples: [
            {
              title: "拓扑排序判环 + 最短路松弛实战",
              question: "<p>已知有向图边集：<code>&lt;1,2&gt;, &lt;2,3&gt;, &lt;3,4&gt;, &lt;4,2&gt;</code>，能得到拓扑排序序列吗？如果删掉哪一条边就能得到唯一拓扑序？</p>",
              hint: "先把每个顶点的入度写出来，看看删掉入度为 0 的点之后还剩什么？",
              solution: "<p>入度：<code>in[1]=0, in[2]=2, in[3]=1, in[4]=1</code>。输出 1 并擦掉 <code>&lt;1,2&gt;</code> 后，剩下 <code>2, 3, 4</code> 入度全是 1（构成环 <code>2→3→4→2</code>），找不到入度为 0 的点，<strong>不存在拓扑排序</strong>！只需删掉 <strong><code>&lt;4,2&gt;</code></strong> 破环，即可得唯一拓扑序 <code>1, 2, 3, 4</code>。</p>"
            }
          ]
        }
      ]
    },

    {
      shortTitle: "第6章 查找、AVL、B+树与哈希",
      title: "第六章：查找——二分、AVL 旋转、B+ 树与哈希表",
      weight: "期末约占 18–22 分 · AVL 与哈希必考大题",
      intro: "查得快不快，全靠数据结构怎么组织！这一章串起了折半查找、BST、AVL 平衡树、数据库底层亲儿子 B+ 树，以及 O(1) 王者哈希表——你可以边看图边去「6大动画实验室」亲自插数字玩！",
      sections: [
        {
          id: "ds-6-1",
          title: "6.1 折半查找、BST、AVL 四种旋转 与 B 树 / B+ 树深度对比",
          body: `
            <p><strong>折半查找（二分）</strong>要求顺序存储+有序，n 个数最多比 <code>⌊log₂n⌋ + 1</code> 次。<strong>二叉排序树（BST）</strong>左小右大、中序严格递增，但遇到有序插入会退化成一条单链表。</p>
            <p><strong>AVL 平衡二叉树</strong>规定每个结点的平衡因子 <code>BF = 左高 - 右高</code> 只能是 <code>-1, 0, 1</code>。一旦失衡（±2）立刻旋转！万能绝招：<strong>把惹祸的 3 个数排成「小 &lt; 中 &lt; 大」，永远把「中间数」提上去当新根！</strong> 记住递推公式：高度 h 的 AVL 树最少结点数 <code>N(h) = N(h-1) + N(h-2) + 1</code>（<code>N1=1, N2=2, N3=4, N4=7, N5=12</code>）。</p>
            <p><strong>B 树 vs B+ 树（和《数据库原理》直接梦幻联动！）</strong>：内存里用 AVL/红黑树，可数据存在慢吞吞的机械/固态硬盘里时，树越高读盘次数越多！于是科学家造出“矮胖多叉”的 B 树和 B+ 树。对照下面图 14，<strong>MySQL 数据库索引死心塌地只用 B+ 树</strong>有三大硬原因：① 内部结点不存真实数据，一页能塞几千个路标，3 层高就能管 2000 万行数据；② 所有数据全在叶子层且串成<strong>有序链表</strong>，查范围极快；③ 每次查找必到叶子，速度极稳！</p>
          `,
          figures: [
            { src: "images/ds_10_bst_avl_btree.png", caption: "图10：AVL 平衡二叉树 LL / RR / LR / RL 四种旋转对照" },
            { src: "images/ds_14_btree_vs_bplustree.png", caption: "图14：B 树 vs B+ 树结构对比（为什么 MySQL 索引只用 B+ 树？）" }
          ],
          examples: [
            {
              title: "折半查找判定树与 ASL 计算",
              question: "<p>对 7 个有序元素 <code>{10, 20, 30, 40, 50, 60, 70}</code> 做折半查找，画出判定树并求等概率下查找成功的 <code>ASL</code> 和查找失败的 <code>ASL</code>。</p>",
              hint: "7 个点正好构成一棵 3 层满二叉树：第 1 层 1 个(40)、第 2 层 2 个(20,60)、第 3 层 4 个(10,30,50,70)；失败结点共有 n+1 = 8 个全在第 4 层（每个只需比较 3 次！）。",
              solution: "<p>• <strong>查找成功 ASL</strong> = <code>(1×1 + 2×2 + 4×3) / 7 = 17 / 7 ≈ 2.43</code>。<br/>• <strong>查找失败 ASL</strong>：7 个数把数轴切成 8 个失败区间（&lt;10, 10~20, ..., &gt;70），每个区间走到最底层叶子比完 3 次就发现没找到，所以 <code>ASL(失败) = (8 × 3) / 8 = 3.0</code>！</p>"
            }
          ]
        },
        {
          id: "ds-6-2",
          title: "6.2 哈希表（线性探测 vs 链地址法）与 ASL 避坑",
          body: `
            <p>哈希表拿公式 <code>H(k) = k % p</code> 一步定位，撞车（冲突）了要么用<strong>线性探测法</strong>往后找空位（缺点：容易扎堆出现“聚集/堆积”现象），要么用<strong>链地址法（拉链法）</strong>在原地拖一条链表（完全不聚集、删除极方便）。</p>
            <p><strong>装填因子 α = 表中已存元素个数 n / 哈希表总长度 m</strong>：α 越大表越挤，冲突越多，平均查找长度越长！</p>
            <p><strong>ASL 避坑口诀</strong>：成功 ASL 分母是<strong>已存个数 n</strong>；线性探测失败 ASL 分母是<strong>哈希取模数 p</strong>（每个起点 <code>0..p-1</code> 一直摸到首个空位，空位算 1 次比较！）。快去<strong>「6大动画实验室 → 工具 4」</strong>亲自对比线性探测和拉链法！</p>
          `,
          figures: [
            { src: "images/ds_11_hash_sort.png", caption: "图11：哈希表线性探测寻址演示 与 快速排序挖坑法第一趟" }
          ],
          examples: [
            {
              title: "线性探测法删除元素的隐藏坑点",
              question: "<p>在采用<strong>线性探测法</strong>的哈希表中，如果要删除某个关键字 <code>k</code>，能直接把该格子清空成 <code>NULL</code> 吗？为什么？</p>",
              hint: "想想如果后面还有个元素原本是撞了 k 的位置才被挤到后面去的，你把 k 直接变空了会发生什么？",
              solution: "<p><strong>绝对不能直接清空！</strong> 因为一旦清空，后续查找那些因为冲突被挤在 <code>k</code> 后面的元素时，探测到这个空位就会误以为“表里没这个数”而提前报错失败！正确做法是给该格子打一个<strong>“已删除标记（墓碑）”</strong>——查找时跳过它继续往后找，插入时可以覆盖它。</p>"
            }
          ]
        }
      ]
    },

    {
      shortTitle: "第7章 八大内部排序",
      title: "第七章：内部排序——八种武器对比、堆操作与归并",
      weight: "期末约占 15–18 分 · 选择填空大户 + 手算大题",
      intro: "别干背表格了！先去顶部「6大动画实验室 → 工具 1」看一遍柱状图排序动画，再回来背这句「快些选一堆」口诀，排序这章直接通杀！",
      sections: [
        {
          id: "ds-7-1",
          title: "7.1 稳定性、时间空间复杂度全景表 与 堆/归并/快排细节",
          body: `
            <p><strong>不稳定排序口诀</strong>：<strong>「快些选一堆」</strong>（快速排序、希尔排序、简单选择排序、堆排序）不稳定，其余全稳定！</p>
            <p><strong>几个期末最爱出的细节杀手</strong>：</p>
            <ul>
              <li><strong>哪些排序的比较次数跟原序列长啥样完全无关？</strong> <strong>简单选择排序</strong>、<strong>二路归并排序</strong>、<strong>基数排序</strong>！</li>
              <li><strong>哪些排序每跑完一趟，必有至少 1 个元素落到最终永久位置？</strong> <strong>冒泡、简单选择、快速排序（枢轴）、堆排序</strong>！（注意：直接插入、希尔、归并都不保证！）</li>
              <li><strong>堆的插入与删除</strong>：往大根堆末尾插一个新数后，让它一路跟爸爸比大小<strong>向上浮（上滤）</strong>；删除堆顶时，把最后一个数补到堆顶，再一路跟更大孩子比大小<strong>向下沉（下滤）</strong>，时间都是 <code>O(log₂n)</code>；而从头把 n 个数建成初始堆只需线性 <strong><code>O(n)</code></strong>！</li>
              <li><strong>快排最怕什么？</strong> 原本已经正序或逆序排好、还傻傻选第一个数当枢轴——每次只能分出 <code>0</code> 和 <code>n-1</code>，时间直接恶化成 <strong><code>O(n²)</code></strong>、递归栈空间恶化成 <strong><code>O(n)</code></strong>！</li>
            </ul>
            <div class="table-wrap">
              <table class="nice-table">
                <thead><tr><th>算法</th><th>平均时间</th><th>最好时间</th><th>最坏时间</th><th>空间</th><th>稳定性</th></tr></thead>
                <tbody>
                  <tr><td>直接插入</td><td>O(n²)</td><td><strong>O(n)</strong></td><td>O(n²)</td><td>O(1)</td><td>稳定</td></tr>
                  <tr><td>折半插入</td><td>O(n²)</td><td>O(n log n)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td></tr>
                  <tr><td>希尔排序</td><td>—</td><td>—</td><td>O(n²)</td><td>O(1)</td><td><strong>不稳定</strong></td></tr>
                  <tr><td>冒泡排序</td><td>O(n²)</td><td><strong>O(n)</strong></td><td>O(n²)</td><td>O(1)</td><td>稳定</td></tr>
                  <tr><td>快速排序</td><td>O(n log n)</td><td>O(n log n)</td><td><strong>O(n²)</strong></td><td>O(log n)~O(n)</td><td><strong>不稳定</strong></td></tr>
                  <tr><td>简单选择</td><td>O(n²)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td><strong>不稳定</strong></td></tr>
                  <tr><td>堆排序</td><td>O(n log n)</td><td>O(n log n)</td><td><strong>O(n log n)</strong></td><td>O(1)</td><td><strong>不稳定</strong></td></tr>
                  <tr><td>二路归并</td><td>O(n log n)</td><td>O(n log n)</td><td><strong>O(n log n)</strong></td><td><strong>O(n)</strong></td><td>稳定</td></tr>
                  <tr><td>基数排序</td><td>O(d(n+r))</td><td>O(d(n+r))</td><td>O(d(n+r))</td><td>O(r)</td><td>稳定</td></tr>
                </tbody>
              </table>
            </div>
          `,
          examples: [
            {
              title: "408 经典题：一眼认出这是哪种排序跑完两趟的结果！",
              question: "<p>原序列 <code>{50, 26, 38, 80, 70, 90, 8, 30, 40, 20}</code>，经某种排序算法跑完<strong>两趟</strong>后变成 <code>{20, 26, 38, 40, 50, 70, 8, 30, 80, 90}</code>? 不，若变成 <code>{26, 50, 38, 80, 70, 90, 8, 30, 40, 20}</code>（前 3 个有序），或者变成 <code>{8, 20, 38, 80, 70, 90, 50, 30, 40, 26}</code>，分别对应什么排序？</p>",
              hint: "看“最终归位元素”在哪儿：前两个成了全局最小的 8 和 20 → 简单选择；前三个局部有序但不是全局最小 → 直接插入！",
              solution: "<p>• <code>{26, 38, 50, 80, ...}</code>（仅前 3 个局部排好序，最小的 8 还没动）：必是<strong>直接插入排序</strong>！<br/>• <code>{8, 20, ...}</code>（全局最小的 8 和次小的 20 直接站到了最前面）：必是<strong>简单选择排序</strong>！<br/>• 如果全局最大的 80、90 沉到了最后两位：就是<strong>冒泡或堆排序</strong>！</p>"
            }
          ]
        }
      ]
    },

    {
      shortTitle: "第8章 必背6大代码模板",
      title: "第八章：期末手写代码题保命 6 大模板（看懂逻辑，考场直接默写）",
      weight: "期末约占 20–25 分 · 手写算法稳拿 80%+ 秘籍",
      intro: "期末笔试写代码不用像 ACM 那样拼奇技淫巧，80% 的代码题都在考「单链表操作」和「二叉树递归」。把下面这 6 个极简模板理解透，考试直接套！",
      sections: [
        {
          id: "ds-8-1",
          title: "8.1 单链表三大保命模板 + 二叉树三大递归模板",
          body: `
            <p><strong>模板 1：单链表就地逆置（头插法，O(n) 时间 O(1) 空间）</strong></p>
<pre><code>void Reverse(LinkList L) {
    LNode *p = L-&gt;next, *q;
    L-&gt;next = NULL;
    while (p != NULL) {
        q = p-&gt;next;        // 先抓住后面，防断链
        p-&gt;next = L-&gt;next;  // 头插到最前面
        L-&gt;next = p;
        p = q;
    }
}</code></pre>
            <p><strong>模板 2：删除单链表所有值为 x 的结点</strong></p>
<pre><code>void DelAllX(LinkList L, int x) {
    LNode *pre = L, *p = L-&gt;next;
    while (p != NULL) {
        if (p-&gt;data == x) { pre-&gt;next = p-&gt;next; free(p); p = pre-&gt;next; }
        else              { pre = p; p = p-&gt;next; }
    }
}</code></pre>
            <p><strong>模板 3：双指针一次遍历找倒数第 k 个结点（408 真题原型）</strong></p>
<pre><code>int FindLastK(LinkList L, int k) {
    if (k &lt;= 0) return 0;
    LNode *fast = L-&gt;next, *slow = L-&gt;next;
    int cnt = 0;
    while (fast != NULL) {
        if (cnt &lt; k) cnt++; else slow = slow-&gt;next;
        fast = fast-&gt;next;
    }
    if (cnt &lt; k) return 0;
    printf("%d\\n", slow-&gt;data);
    return 1;
}</code></pre>
            <p><strong>模板 4 &amp; 5 &amp; 6：二叉树求高 / 数叶子 / 中序判 BST</strong></p>
<pre><code>int TreeHeight(BiTree T) {
    if (!T) return 0;
    int l = TreeHeight(T-&gt;lchild), r = TreeHeight(T-&gt;rchild);
    return (l &gt; r ? l : r) + 1;
}

int CountLeaf(BiTree T) {
    if (!T) return 0;
    if (!T-&gt;lchild &amp;&amp; !T-&gt;rchild) return 1;
    return CountLeaf(T-&gt;lchild) + CountLeaf(T-&gt;rchild);
}

int pre = -2147483648;
int IsBST(BiTree T) {
    if (!T) return 1;
    if (!IsBST(T-&gt;lchild)) return 0;
    if (T-&gt;data &lt;= pre) return 0;
    pre = T-&gt;data;
    return IsBST(T-&gt;rchild);
}</code></pre>
          `,
          examples: [
            {
              title: "小变形练手：交换二叉树中所有结点的左右子树",
              question: "<p>写一个递归函数 <code>void SwapTree(BiTree T)</code>，把二叉树 <code>T</code> 变成它的左右镜像。</p>",
              hint: "空树直接返回；非空树先把自己的 lchild 和 rchild 互换，再递归对左子树、右子树调用 SwapTree！",
              solution: `<pre><code>void SwapTree(BiTree T) {
    if (T == NULL) return;
    BiTree tmp = T-&gt;lchild;
    T-&gt;lchild = T-&gt;rchild;
    T-&gt;rchild = tmp;
    SwapTree(T-&gt;lchild);
    SwapTree(T-&gt;rchild);
}</code></pre>`
            }
          ]
        }
      ]
    }
  ],

  /* ==================== 30 道模拟自测选择题 ==================== */
  quiz: [
    { id: "dsq1", q: "代码 while (i < n) { i = i * 2; }（初始 i=1）的时间复杂度是？", options: ["O(1)", "O(log₂n)", "O(n)", "O(n log₂n)"], ans: 1, exp: "i 每次乘 2，跑 k 轮后 2^k >= n，解得 k = log₂n。" },
    { id: "dsq2", q: "代码 while (s < n) { k++; s += k; }（初始 k=0, s=0）的时间复杂度是？", options: ["O(log₂n)", "O(√n)", "O(n)", "O(n²)"], ans: 1, exp: "跑 t 轮后 s = t(t+1)/2 ≈ t²/2 = n，解得 t = O(√n)。" },
    { id: "dsq3", q: "下面哪项只属于数据的逻辑结构、不涉及物理存储？", options: ["顺序表", "单链表", "二叉树", "散列表"], ans: 2, exp: "二叉树只定义了一对二的逻辑关系，可用数组存也可用链表存。" },
    { id: "dsq4", q: "在带头结点单链表中，将新结点 s 插在 p 结点之后的正确顺序是？", options: ["p->next=s; s->next=p->next;", "s->next=p->next; p->next=s;", "s->next=p; p->next=s;", "p->next=s->next; s->next=p;"], ans: 1, exp: "必须先让 s 抓住 p 原后继，再改 p->next，否则断链！" },
    { id: "dsq5", q: "在长度 100 的顺序表中删除第 30 个元素（位序从 1 起），需向前移动几个元素？", options: ["69", "70", "71", "30"], ans: 1, exp: "删除第 i 个元素移动 n - i = 100 - 30 = 70 个元素。" },
    { id: "dsq6", q: "若要以 O(1) 时间同时对循环单链表做表头和表尾插入，只需维护一个？", options: ["头指针", "尾指针", "中间指针", "长度变量"], ans: 1, exp: "尾指针 rear 直接指向表尾，而 rear->next 直接就是表头，两端皆 O(1)！" },
    { id: "dsq7", q: "元素 1, 2, 3, 4 依次入栈，下列哪个出栈序列不可能出现？", options: ["1, 2, 3, 4", "4, 3, 2, 1", "2, 4, 3, 1", "3, 1, 4, 2"], ans: 3, exp: "3 后面比 3 小的 1、2 必须降序，但 3,1,4,2 中 1 先于 2，非法！" },
    { id: "dsq8", q: "容量为 M 的循环队列（牺牲 1 格判空满），队列中元素个数的通用公式是？", options: ["rear - front", "(rear - front) % M", "(rear - front + M) % M", "(front - rear + M) % M"], ans: 2, exp: "加 M 再取模防止 rear < front 时算出负数。" },
    { id: "dsq9", q: "后缀表达式 5 3 2 * + 4 - 的计算结果是？", options: ["12", "7", "15", "6"], ans: 1, exp: "先算 3*2=6，再 5+6=11，最后 11-4=7（注意 4 是右操作数）。" },
    { id: "dsq10", q: "广义表 L = (a, (b, c), ((d), e)) 的长度和深度分别是？", options: ["5 和 3", "3 和 2", "3 和 3", "4 和 3"], ans: 2, exp: "最外层有 3 个元素（长度3），d 被套了 3 层括号（深度3）。" },
    { id: "dsq11", q: "广义表 L = ((a)) 的表尾 GetTail(L) 等于？", options: ["a", "(a)", "()", "NULL"], ans: 2, exp: "表尾是去掉第一个元素后剩下所有元素组成的新表，必带括号！去掉 (a) 剩空表 ()。" },
    { id: "dsq12", q: "10 阶对称矩阵下三角按行存进 B[0..54]（下标从 1 起），a[2][5] 存在 B 的哪个下标？", options: ["6", "10", "11", "12"], ans: 2, exp: "对称矩阵 a[2][5]=a[5][2]，代入 5×4/2 + 2 - 1 = 11。" },
    { id: "dsq13", q: "模式串 P = \"ababaab\"（下标从 1 起）的 next[6] 等于？", options: ["2", "3", "4", "5"], ans: 2, exp: "看前 5 位 ababa，最长相等真前后缀是 aba（长度 3），故 next[6]=3+1=4。" },
    { id: "dsq14", q: "100 个结点的完全二叉树，其叶子结点个数是？", options: ["49", "50", "51", "无法确定"], ans: 1, exp: "完全二叉树叶子数 = ⌈n/2⌉ = 50。" },
    { id: "dsq15", q: "一棵二叉树有 12 个度为 2 的结点和 5 个度为 1 的结点，叶子结点有多少个？", options: ["11", "12", "13", "18"], ans: 2, exp: "n₀ = n₂ + 1 = 13，与 n₁ 无关！" },
    { id: "dsq16", q: "含 n 个结点的二叉链表中，空指针域（NULL）的个数永远是？", options: ["n - 1", "n", "n + 1", "2n"], ans: 2, exp: "2n - (n - 1) = n + 1。" },
    { id: "dsq17", q: "下面哪种遍历组合不能唯一确定一棵二叉树？", options: ["先序 + 中序", "后序 + 中序", "层序 + 中序", "先序 + 后序"], ans: 3, exp: "必须有中序遍历划分左右子树！" },
    { id: "dsq18", q: "中序线索二叉树中，若结点 p 有右子树（rtag == 0），其直接后继是？", options: ["p->rchild", "p 右子树中最左下的结点", "p 右子树中最右下的结点", "p 的双亲"], ans: 1, exp: "中序“左根右”，访问完 p 进入右子树，第一个必是最左下结点。" },
    { id: "dsq19", q: "一棵森林转换成二叉树后，某结点没有右孩子，说明该结点在原森林中？", options: ["是叶子", "是根结点", "没有右兄弟", "没有左孩子"], ans: 2, exp: "左孩子右兄弟法中，右指针存的是右兄弟。" },
    { id: "dsq20", q: "用邻接表存有 n 个顶点、e 条边的无向图，边表结点总数是？", options: ["n", "e", "2e", "n + e"], ans: 2, exp: "无向图每条边在两个端点各存一次，共 2e 个。" },
    { id: "dsq21", q: "用邻接矩阵存储的图进行 BFS 遍历，其时间复杂度是？", options: ["O(n)", "O(e)", "O(n + e)", "O(n²)"], ans: 3, exp: "邻接矩阵查每个顶点的邻居都要扫整行 n 列，总计 O(n²)。" },
    { id: "dsq22", q: "求无权连通图中从源点 s 到其余各顶点的最短路径，最适合用？", options: ["DFS", "BFS", "Prim", "拓扑排序"], ans: 1, exp: "BFS 像水波纹逐层扩散，天然给出无权图最短路径！" },
    { id: "dsq23", q: "带负权边（无负环）的有向图求单源最短路径，下列说法正确的是？", options: ["Dijkstra 一定正确", "Dijkstra 可能出错", "Kruskal 可求解", "BFS 可求解"], ans: 1, exp: "Dijkstra 贪心前提要求非负权边。" },
    { id: "dsq24", q: "Kruskal 算法判断加入某条边会不会构成环，最常用的数据结构是？", options: ["栈", "队列", "并查集", "散列表"], ans: 2, exp: "并查集通过 Find(u)==Find(v) 极快判断是否已连通（成环）。" },
    { id: "dsq25", q: "对含 15 个元素的有序表折半查找，查找成功时最多比较几次？", options: ["3", "4", "5", "8"], ans: 1, exp: "⌊log₂15⌋ + 1 = 4 次。" },
    { id: "dsq26", q: "高度为 4 的平衡二叉树（AVL 树）最少包含几个结点？", options: ["5", "6", "7", "8"], ans: 2, exp: "N1=1, N2=2, N3=4, N4=N3+N2+1=7。" },
    { id: "dsq27", q: "关于 B 树与 B+ 树，正确的说法是？", options: ["B 树所有关键字只在叶子层", "B+ 树所有关键字都在叶子层且叶子串成有序链表", "B 树更适合范围查询", "B+ 树查找可能停在根节点"], ans: 1, exp: "B+ 树数据全在叶子且有有序链表，极适合数据库范围查询！" },
    { id: "dsq28", q: "下列排序算法中，稳定且最坏时间复杂度仍为 O(n log₂n) 的是？", options: ["快速排序", "堆排序", "二路归并排序", "希尔排序"], ans: 2, exp: "快些选一堆不稳定，归并既稳定最坏也是 O(n log₂n)。" },
    { id: "dsq29", q: "对 n 个无序元素自下而上建初始大根堆的时间复杂度是？", options: ["O(log₂n)", "O(n)", "O(n log₂n)", "O(n²)"], ans: 1, exp: "错位相减证明自下而上筛选建堆严格为 O(n)。" },
    { id: "dsq30", q: "初始序列已经基本有序时，下面哪种排序反而会退化到最慢 O(n²)？", options: ["直接插入排序", "冒泡排序", "首元素为枢轴的快速排序", "归并排序"], ans: 2, exp: "首元素作枢轴遇有序输入每次只能划出 0 和 n-1，退化成 O(n²)。" }
  ],

  /* ==================== 8 道期末大题手写实战（带草稿区与踩分点自评） ==================== */
  written: [
    {
      id: "dsw1",
      title: "大题 1：二叉树遍历还原（8 分）",
      question: "已知一棵二叉树的先序遍历为 <code>A B D E C F G</code>，中序遍历为 <code>D B E A F C G</code>。请写出还原过程，并给出它的后序遍历和层序遍历序列。",
      rubric: ["正确识别根结点 A，并按中序划分左子树 {D,B,E} 和右子树 {F,C,G}（3分）", "正确还原左子树（根 B，左 D 右 E）和右子树（根 C，左 F 右 G）（2分）", "后序遍历正确：D E B F G C A（2分）", "层序遍历正确：A B C D E F G（1分）"],
      answer: "<p>① 先序首位 <code>A</code> 为根，中序切分左 <code>[D B E]</code>、右 <code>[F C G]</code>；② 对应先序左 <code>[B D E]</code> → 根 B 左 D 右 E；右 <code>[C F G]</code> → 根 C 左 F 右 G。<br/>③ <strong>后序</strong>：<code>D E B F G C A</code>；<strong>层序</strong>：<code>A B C D E F G</code>。</p>"
    },
    {
      id: "dsw2",
      title: "大题 2：哈夫曼树构造、WPL 与编码（10 分）",
      question: "字符集 <code>{a, b, c, d, e}</code> 对应权值 <code>{2, 3, 5, 7, 11}</code>，约定左分支权值 ≤ 右分支、左 0 右 1。请写出合并过程、计算 WPL 并给出各字符编码。",
      rubric: ["每次选最小两个合并：2+3=5, 5+5=10, 7+10=17, 11+17=28（4分）", "WPL 计算准确为 60（叶算或非叶和算皆可）（3分）", "给出无前缀冲突的合法 0/1 哈夫曼编码（3分）"],
      answer: "<p>① 合并序列：<code>(2,3)→5</code>、<code>(5,5)→10</code>、<code>(7,10)→17</code>、<code>(11,17)→28</code>。<br/>② <strong>WPL</strong> = <code>11×1 + 7×2 + 5×3 + 2×4 + 3×4 = 60</code>（非叶和 <code>5+10+17+28 = 60</code>）。<br/>③ 编码：<code>e:0</code>、<code>d:10</code>、<code>c:110</code>、<code>a:1110</code>、<code>b:1111</code>。</p>"
    },
    {
      id: "dsw3",
      title: "大题 3：最小生成树 Prim 与 Kruskal（10 分）",
      question: "无向连通带权图 6 顶点 <code>{A,B,C,D,E,F}</code>，边：<code>(A,B):6, (A,C):1, (A,D):5, (B,C):5, (B,E):3, (C,D):5, (C,E):6, (C,F):4, (D,F):2, (E,F):6</code>。分别写出从 A 出发的 Prim 选边顺序、Kruskal 选边顺序，并求 MST 总权值。",
      rubric: ["Prim 选边顺序正确：(A,C)1 → (C,F)4 → (F,D)2 → (C,B)5 → (B,E)3（4分）", "Kruskal 选边顺序正确：(A,C)1 → (D,F)2 → (B,E)3 → (C,F)4 → (B,C)5（4分）", "总权值计算正确：15（2分）"],
      answer: "<p>• <strong>Prim(从A)</strong>：<code>(A,C):1 → (C,F):4 → (F,D):2 → (C,B):5 → (B,E):3</code>。<br/>• <strong>Kruskal</strong>：<code>(A,C):1 → (D,F):2 → (B,E):3 → (C,F):4 → (B,C):5</code>（跳过成环的 (A,D) 和 (C,D)）。<br/>• <strong>总权值</strong> = <code>1+2+3+4+5 = 15</code>。</p>"
    },
    {
      id: "dsw4",
      title: "大题 4：Dijkstra 单源最短路径（10 分）",
      question: "有向图顶点 <code>{v0,v1,v2,v3,v4}</code>，边：<code>&lt;v0,v1&gt;:10, &lt;v0,v3&gt;:30, &lt;v0,v4&gt;:100, &lt;v1,v2&gt;:50, &lt;v2,v4&gt;:10, &lt;v3,v2&gt;:20, &lt;v3,v4&gt;:60</code>。写出 Dijkstra 从 v0 到各点的最短距离和路径。",
      rubric: ["第1轮选 v1(10)，更新 dist[v2]=60（2分）", "第2轮选 v3(30)，松弛 dist[v2]=50、dist[v4]=90（3分）", "第3轮选 v2(50)，松弛 dist[v4]=60（3分）", "完整写出 4 条最短路径及长度（2分）"],
      answer: "<p>• <code>v0→v1</code>：10<br/>• <code>v0→v3</code>：30<br/>• <code>v0→v3→v2</code>：50（绕过 v3 比经 v1 的 60 更短）<br/>• <code>v0→v3→v2→v4</code>：60（绕过 v2 比经 v3 的 90 更短）</p>"
    },
    {
      id: "dsw5",
      title: "大题 5：AVL 树构造（全 4 种旋转大满贯，10 分）",
      question: "依次向空 AVL 树插入 <code>{30, 20, 10, 25, 28, 40, 35}</code>，指出每次失衡的旋转类型（LL/RR/LR/RL），写出最终树的层次结构。",
      rubric: ["插 10 触发 LL 右单旋，根变 20（2分）", "插 28 触发 LR 双旋，提 28 为 20 的右子根（3分）", "插 40 触发 RR 左单旋，新总根变 28（2分）", "插 35 触发 RL 双旋，最终成满二叉树：根28，二层20/35，三层10/25/30/40（3分）"],
      answer: "<p>① 插 10：30 失衡 <strong>LL</strong> → 根 20(10, 30)；② 插 25, 28：30 失衡 <strong>LR</strong> → 20 右子树变 28(25, 30)；③ 插 40：20 失衡 <strong>RR</strong> → 总根变 28，左 20(10,25)，右 30(右40)；④ 插 35：30 失衡 <strong>RL</strong> → 右子树变 35(30,40)。<br/>最终完美满二叉树：第1层 <code>28</code>，第2层 <code>20, 35</code>，第3层 <code>10, 25, 30, 40</code>！</p>"
    },
    {
      id: "dsw6",
      title: "大题 6：哈希表线性探测与 ASL（12 分）",
      question: "表长 <code>m=11</code>，<code>H(k)=k%11</code>，线性探测依次插入 <code>{22, 41, 53, 46, 30, 13, 12}</code>，写出哈希表 0..10 内容，并求 ASL(成功) 和 ASL(失败)。",
      rubric: ["正确填入 0..10：22, 12, 46, 13, 空, 空, 空, 空, 41, 53, 30（5分）", "ASL(成功) = (1+1+1+1+3+2+1)/7 = 10/7（3分）", "ASL(失败) = (5+4+3+2+1+1+1+1+8+7+6)/11 = 39/11（4分）"],
      answer: "<p>表内容 0..10：<code>[22, 12, 46, 13, 空, 空, 空, 空, 41, 53, 30]</code>。<br/><code>ASL(成功) = 10/7 ≈ 1.43</code>；<code>ASL(失败) = 39/11 ≈ 3.55</code>。</p>"
    },
    {
      id: "dsw7",
      title: "大题 7：单链表就地逆置算法（10 分）",
      question: "编写 C/C++ 算法 <code>void ReverseList(LinkList L)</code>，将带头结点的单链表 L 就地逆置，要求空间复杂度 O(1)，并说明时间复杂度。",
      rubric: ["正确保存头后首个数据结点并将 L->next 置 NULL（2分）", "循环内先用 q=p->next 暂存防断链（3分）", "头插两句顺序正确：p->next=L->next; L->next=p;（3分）", "正确给出时间 O(n)、空间 O(1)（2分）"],
      answer: `<pre><code>void ReverseList(LinkList L) {
    LNode *p = L-&gt;next, *q;
    L-&gt;next = NULL;
    while (p != NULL) {
        q = p-&gt;next;
        p-&gt;next = L-&gt;next;
        L-&gt;next = p;
        p = q;
    }
} // 时间 O(n)，空间 O(1)</code></pre>`
    },
    {
      id: "dsw8",
      title: "大题 8：二叉树递归求高与统计度为 1 结点（10 分）",
      question: "编写两个递归函数：<code>int TreeHeight(BiTree T)</code> 求树高；<code>int CountDeg1(BiTree T)</code> 统计度为 1 的结点数。",
      rubric: ["TreeHeight 空树返回 0，递归返回 max(lh, rh) + 1（5分）", "CountDeg1 空树返回 0，准确判断仅单侧非空并累加左右子树（5分）"],
      answer: `<pre><code>int TreeHeight(BiTree T) {
    if (!T) return 0;
    int l = TreeHeight(T-&gt;lchild), r = TreeHeight(T-&gt;rchild);
    return (l &gt; r ? l : r) + 1;
}
int CountDeg1(BiTree T) {
    if (!T) return 0;
    int cur = ((T-&gt;lchild &amp;&amp; !T-&gt;rchild) || (!T-&gt;lchild &amp;&amp; T-&gt;rchild)) ? 1 : 0;
    return cur + CountDeg1(T-&gt;lchild) + CountDeg1(T-&gt;rchild);
}</code></pre>`
    }
  ],

  /* ==================== 22 张 3D 翻卡 ==================== */
  flashcards: [
    { id: "dsf1", tag: "数据结构·绪论", q: "算法的 5 个特性是什么？哪个不能为 0？", a: "<strong>有穷性、确定性、可行性、输入（≥0）、输出（≥1）</strong>。<br/>可以没有输入，但绝不能没有输出！" },
    { id: "dsf2", tag: "数据结构·复杂度", q: "常见时间复杂度从小到大排个队！", a: "<strong>O(1) &lt; O(log₂n) &lt; O(n) &lt; O(n log₂n) &lt; O(n²) &lt; O(n³) &lt; O(2ⁿ) &lt; O(n!)</strong>" },
    { id: "dsf3", tag: "数据结构·链表", q: "单链表在 p 后插 s，为什么必须先写 s->next = p->next？", a: "如果先写 <code>p-&gt;next = s</code>，p 原来指向的整条后半截链表地址瞬间丢失，彻底<strong>断链</strong>！口诀：<strong>先拉后面，再改前面</strong>。" },
    { id: "dsf4", tag: "数据结构·栈", q: "元素 1..n 依次入栈，怎么 3 秒判出栈序列合法不合法？", a: "随便挑出栈序列里一个数 x，<strong>它后面出现的所有比 x 小的数，必须严格降序排列！</strong>" },
    { id: "dsf5", tag: "数据结构·队列", q: "容量 M 的循环队列（牺牲 1 格）：队空、队满、元素个数三个公式？", a: "队空：<code>front == rear</code><br/>队满：<code>(rear + 1) % M == front</code><br/>元素数：<code>(rear - front + M) % M</code>" },
    { id: "dsf6", tag: "数据结构·矩阵", q: "对称矩阵下三角（i≥j，下标从 1 起）存进 B[0..]，下标公式？", a: "<code>k = i * (i - 1) / 2 + j - 1</code>（上三角 i &lt; j 把 i、j 互换套同一个公式！）" },
    { id: "dsf7", tag: "数据结构·广义表", q: "GetTail((a)) 是什么？表尾最大的陷阱是？", a: "<code>GetTail((a)) = ()</code>（空表）！<strong>表尾永远带着外层括号，一定是一个表</strong>，绝不可能是单个原子。" },
    { id: "dsf8", tag: "数据结构·KMP", q: "手算 KMP 的 next[j]（下标从 1 起）三步口诀？", a: "① 写死 <code>next[1]=0, next[2]=1</code>；<br/>② 遮住第 j 位及后面，只看前 <code>j-1</code> 位；<br/>③ 找最长相等真前后缀长度 L，<code>next[j] = L + 1</code>！" },
    { id: "dsf9", tag: "数据结构·二叉树", q: "二叉树叶子数 n₀ 与度为 2 的结点数 n₂ 有什么关系？空指针有几个？", a: "<strong>n₀ = n₂ + 1</strong>（与 n₁ 无关！）；<br/>n 个结点的二叉链表永远有 <strong>n + 1</strong> 个空指针域。" },
    { id: "dsf10", tag: "数据结构·二叉树", q: "完全二叉树有 n 个结点，叶子数、树高、结点 i 的双亲与左右娃？", a: "叶子数 = <code>⌈n/2⌉</code>；树高 = <code>⌊log₂n⌋ + 1</code>；<br/>双亲 <code>⌊i/2⌋</code>、左娃 <code>2i</code>、右娃 <code>2i+1</code>；n 为偶则 n₁=1，n 为奇则 n₁=0。" },
    { id: "dsf11", tag: "数据结构·遍历", q: "哪两种遍历组合可以唯一还原二叉树？哪个不行？", a: "<strong>必须有中序！</strong>（先+中、后+中、层+中都行；<strong>先+后绝对不行</strong>！）" },
    { id: "dsf12", tag: "数据结构·线索树", q: "中序线索二叉树中，若 p 有右子树，p 的中序后继是谁？", a: "<strong>p 右子树中最左下的那个结点！</strong>（中序左根右，右子树里第一个访问的必是最左下）" },
    { id: "dsf13", tag: "数据结构·哈夫曼", q: "算哈夫曼树 WPL 最防错的双重验算公式是什么？", a: "<code>WPL = Σ(叶权 × 路径长) = Σ(所有非叶子结点的权值)</code>，两法互验绝不算错！" },
    { id: "dsf14", tag: "数据结构·森林", q: "树转二叉树（左孩子右兄弟）后，树的先根、后根遍历对应二叉树什么遍历？", a: "<strong>树先根 = 二叉树先序；树后根 = 二叉树中序！</strong>" },
    { id: "dsf15", tag: "数据结构·图", q: "邻接矩阵 vs 邻接表：DFS/BFS 时间复杂度与适用图？", a: "邻接矩阵：<code>O(n²)</code>，适合<strong>稠密图</strong>；<br/>邻接表：<code>O(n+e)</code>（无向图边表 2e 个），适合<strong>稀疏图</strong>。" },
    { id: "dsf16", tag: "数据结构·图算法", q: "Prim 和 Kruskal 分别适合什么图？Kruskal 用啥判环？", a: "<strong>Prim（加点法 O(n²)）</strong>适合稠密图；<strong>Kruskal（加边法 O(e log e)）</strong>适合稀疏图，靠<strong>并查集</strong>极速判环！" },
    { id: "dsf17", tag: "数据结构·最短路", q: "无权图、非负权图、带负权边（无负环）图求最短路分别用什么？", a: "无权图 → <strong>BFS</strong>；非负权单源 → <strong>Dijkstra</strong>；带负权边全源 → <strong>Floyd（O(n³)）</strong>。" },
    { id: "dsf18", tag: "数据结构·关键路径", q: "AOE 网算事件最早 ve 和最迟 vl 分别取 max 还是 min？", a: "<strong>正推 ve 取 max</strong>（等最慢的前置全做完）；<strong>倒推 vl 取 min</strong>（不能拖延任何一条后续支路）！" },
    { id: "dsf19", tag: "数据结构·AVL", q: "AVL 树 4 种旋转（LL/RR/LR/RL）的万能防错口诀？", a: "把失衡涉及的 3 个数排成 <code>小 &lt; 中 &lt; 大</code>，<strong>永远把中间数提上去当新根，小的放左、大的放右！</strong>" },
    { id: "dsf20", tag: "数据结构·哈希", q: "线性探测法算 ASL(成功) 和 ASL(失败)，分母分别是谁？", a: "成功分母是<strong>已存入元素个数 n</strong>；失败分母是<strong>哈希函数取模数 p</strong>（从 0..p-1 摸到空槽，空槽算 1 次比较！）。" },
    { id: "dsf21", tag: "数据结构·排序", q: "八大排序里哪 4 个不稳定？一句话口诀！", a: "<strong>「快些选一堆」不稳定</strong>（快排、希尔、简单选择、堆排序）；直接插入、冒泡、归并、基数全稳定！" },
    { id: "dsf22", tag: "数据结构·排序", q: "建初始大根堆时间复杂度是多少？哪 4 种排序每趟必确定至少 1 个最终位？", a: "自下而上建堆只要 <strong>O(n)</strong>！每趟必定最终位的 4 种：<strong>冒泡、简单选择、快速排序（枢轴）、堆排序</strong>。" }
  ]
};
