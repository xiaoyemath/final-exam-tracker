/* =========================================================================
   ΑΝΑΜΝΗΣΙΣ · 期末远征复习追踪 — app.js
   数据来源：review_plan.md（21 天复习计划）。所有数据内嵌于此文件，
   以便双击 index.html 即可在 file:// 协议下直接运行。
   ========================================================================= */
'use strict';

/* =========================================================================
   PART I · 计划数据 DATA
   ========================================================================= */

const EXAM_DATE = new Date(2027, 0, 6, 0, 0, 0);   // 1 月 6 日考试（按计划假设）
const PLAN_START = new Date(2026, 11, 16);          // 12/16 周三

/* ---- 三周宏观阶段 ---- */
const PHASES = [
  { week: 1, roman: 'I', title: '打基础', latin: 'Fundamenta', dates: '12/16 – 12/22',
    goal: '数据结构第 1–6 章前半；数电第 1–4 章前半；机考把线性结构的代码写熟' },
  { week: 2, roman: 'II', title: '攻重点', latin: 'Impetus', dates: '12/23 – 12/29',
    goal: '数据结构：树、图、查找、排序；数电：组合逻辑收尾 + 时序电路（最大的难点）+ 555' },
  { week: 3, roman: 'III', title: '练题冲刺', latin: 'Certamen Ultimum', dates: '12/30 – 1/5',
    goal: '补完剩下章节，做模拟卷，限时模拟机考，整理错题和公式' }
];

/* ---- 战略总纲 ---- */
const STRATEGY = {
  科目: '数据结构（严蔚敏 C 语言版，笔试 + 机考） · 数字电子技术（江晓安、周慧鑫，笔试）',
  alloc: { ds: 55, dd: 45 },
  points: [
    '时间分配：数据结构 ≈ 55%（两场考试），数电 ≈ 45%。',
    '机考的代码每天都要写，不能等到最后才练。',
    '页码说明：数据结构写的是书上印的页码（PDF 页码 = 书页码 + 10）；数电写的是 PDF 页码（就是 PDF 阅读器里显示的页码）。',
    '计划先按"三门考试都在 1 月 6 日左右"排。如果哪一门考得更早，请看文末的「调整规则」。'
  ]
};

/* ---- 每天的时间安排 ---- */
const SCHEDULE = [
  { time: '08:30 – 11:30', name: 'A 块', text: '数据结构理论 + 手推题（笔试）' },
  { time: '14:00 – 17:00', name: 'B 块', text: '数电（看书 + 课后练习题）' },
  { time: '19:00 – 21:30', name: 'C 块', text: '机考编程（不看资料自己敲，调到能通过为止）' },
  { time: '21:30 – 22:00', name: '复盘', text: '整理错题本，默写当天的公式和结论' }
];

/* ---- 21 天逐日计划 ----
   每项任务：字符串，或 [文本, 页码, 链接]；链接 'code:ID' 指向代码神庙，'mock:ID' 指向模拟考记录。
   A = 晨间·数据结构（书页码） B = 午后·数字电子（PDF 页码） C = 晚间·机考实训 */
const DAYS = [
  // ———————— 第 1 周：打基础 ————————
  { n: 1, m: 12, d: 16, week: 1,
    A: [['第 1 章：时间/空间复杂度怎么算', 'P13–17'], ['第 2 章：顺序表', 'P18–27']],
    B: [['第 1 章 数制转换、BCD 码、格雷码', 'P12–22'], ['2.1–2.3 基本逻辑运算和复合逻辑', 'P23–30']],
    C: ['配好开发环境', ['顺序表的增、删、查', null, 'code:sqlist'], ['单链表头插法和尾插法建表', null, 'code:lcreate']] },
  { n: 2, m: 12, d: 17, week: 1,
    A: [['2.3 链表：单链表、循环链表、双向链表', 'P27–39'], ['2.4 多项式相加', 'P39–43']],
    B: [['2.4 集成门电路：TTL 和 CMOS、OC 门和三态门、主要参数', 'P30–44']],
    C: [['单链表的删除', null, 'code:lcreate'], ['单链表逆置', null, 'code:lreverse'], ['合并两个有序链表', null, 'code:lmerge'], ['双向链表的插入和删除', null, 'code:dlist']] },
  { n: 3, m: 12, d: 18, week: 1,
    A: [['第 3 章 栈和队列：循环队列判空和判满、表达式求值、递归', 'P44–69']],
    B: [['3.1–3.2 公式和定理、反演规则、对偶规则、代数法化简', 'P45–53']],
    C: [['顺序栈和链栈', null, 'code:stack'], ['括号匹配', null, 'code:bracket'], ['中缀转后缀并求值', null, 'code:expr'], ['循环队列', null, 'code:cqueue']] },
  { n: 4, m: 12, d: 19, week: 1,
    A: [['第 4 章 串：BF 算法、KMP 的 next 和 nextval 数组手算', 'P70–89']],
    B: [['3.3 卡诺图化简：最小项、无关项、多输出函数（至少做 15 道）', 'P53–75']],
    C: [['BF 和 KMP 匹配', null, 'code:kmp']] },
  { n: 5, m: 12, d: 20, week: 1,
    A: [['第 5 章：数组地址计算、对称/三角矩阵压缩存储的下标公式、稀疏矩阵三元组、广义表 head/tail', 'P90–117']],
    B: [['4.1–4.2 组合逻辑电路的分析和设计', 'P76–81']],
    C: [['稀疏矩阵三元组的快速转置', null, 'code:sparse']] },
  { n: 6, m: 12, d: 21, week: 1,
    A: [['6.1–6.3 二叉树：5 条性质、存储结构、遍历、线索二叉树', 'P118–135']],
    B: [['4.3 半加器和全加器、补码、编码器、用 74138 译码器实现逻辑函数', 'P82–104']],
    C: [['按先序输入（空结点用 # 表示）建二叉树', null, 'code:btcreate'], ['递归遍历和非递归遍历', null, 'code:btnonrec'], ['层序遍历', null, 'code:btlevel'], ['求树高、叶子数、结点数', null, 'code:btstat']] },
  { n: 7, m: 12, d: 22, week: 1,
    A: ['周复盘：第 1–5 章课后习题，错题进错题本'],
    B: [['周复盘：第 1–3 章练习题', 'P21、P42、P73']],
    C: ['限时重写本周所有代码，不看资料，2 小时内写完'] },
  // ———————— 第 2 周：攻重点 ————————
  { n: 8, m: 12, d: 23, week: 2,
    A: [['6.4 树、森林和二叉树互相转换；6.6 哈夫曼树和哈夫曼编码、WPL', 'P135–148'], '由两种遍历序列还原二叉树'],
    B: [['4.3.3–4.4：用 74151 数据选择器实现函数、比较器、竞争冒险的判断和消除', 'P105–123']],
    C: [['用先序 + 中序重建二叉树', null, 'code:btbuild'], ['构造哈夫曼树并输出编码', null, 'code:huffman']] },
  { n: 9, m: 12, d: 24, week: 2,
    A: [['7.1–7.3 图：基本术语、邻接矩阵和邻接表、DFS 和 BFS 的访问序列', 'P156–170']],
    B: [['第 5 章 触发器全章：RS、D、T、JK 的特性方程，主从和边沿触发，画波形图', 'P124–143']],
    C: [['邻接矩阵和邻接表建图', null, 'code:gcreate'], ['DFS、BFS', null, 'code:gtraverse'], ['数连通分量', null, 'code:gtraverse']] },
  { n: 10, m: 12, d: 25, week: 2,
    A: [['7.4–7.5：Prim 和 Kruskal 手推；拓扑排序；关键路径的 ve、vl、e、l 表格', 'P170–186']],
    B: [['6.1 时序电路分析：驱动方程 → 状态方程 → 状态表/状态图 → 判断能否自启动；同步和异步都要会', 'P144–149']],
    C: [['Prim', null, 'code:prim'], ['Kruskal（配合并查集）', null, 'code:kruskal'], ['拓扑排序', null, 'code:topo']] },
  { n: 11, m: 12, d: 26, week: 2,
    A: [['7.6 Dijkstra 和 Floyd 手推表格', 'P186–192']],
    B: [['6.2 同步时序电路设计：状态化简 → 状态编码 → 用卡诺图求驱动方程，序列检测器一定要会', 'P149–157']],
    C: [['Dijkstra', null, 'code:dijkstra'], ['Floyd', null, 'code:floyd'], ['关键路径', null, 'code:critical']] },
  { n: 12, m: 12, d: 27, week: 2,
    A: [['9.1 顺序查找、折半查找的判定树和 ASL、分块查找；9.2.1 二叉排序树（BST）和平衡二叉树（AVL）的四种旋转', 'P214–238']],
    B: [['6.3 计数器：用 74161、74160、74290 接成任意进制计数器（反馈清零法和反馈置数法）', 'P157–170']],
    C: [['二分查找（注意边界）', null, 'code:bsearch'], ['BST 的插入、查找、删除', null, 'code:bst']] },
  { n: 13, m: 12, d: 28, week: 2,
    A: [['9.2.2 B 树的插入和删除、B+ 树的概念；9.3 哈希函数、处理冲突、算查找成功和失败的 ASL', 'P238–262']],
    B: [['6.4–6.5 寄存器、74194 移位寄存器、序列信号发生器', 'P170–187']],
    C: [['哈希表：线性探测法', null, 'code:hash'], ['哈希表：链地址法', null, 'code:hash']] },
  { n: 14, m: 12, d: 29, week: 2,
    A: [['第 10 章（上）：直接插入、折半插入、希尔排序、冒泡、快速排序一趟的过程', 'P263–277']],
    B: [['第 7 章 555 定时器：单稳态、多谐振荡器、施密特触发器', 'P188–199']],
    C: [['直接插入排序', null, 'code:insort'], ['希尔排序', null, 'code:insort'], ['快速排序', null, 'code:qsort']] },
  // ———————— 第 3 周：练题冲刺 ————————
  { n: 15, m: 12, d: 30, week: 3,
    A: [['第 10 章（下）：简单选择、堆排序（建堆和调整）、归并、基数排序；10.7 各种排序的比较表', 'P277–292']],
    B: [['第 8 章 DAC 和 ADC：倒 T 型 DAC 的输出公式、分辨率、ADC 的几种类型', 'P200–220']],
    C: [['堆排序', null, 'code:heapsort'], ['归并排序', null, 'code:mergesort'], ['基数排序', null, 'code:radix']] },
  { n: 16, m: 12, d: 31, week: 3,
    A: [['第 8、11、12 章快速翻一遍，知道概念就行', 'P193–213、P293–321'], '笔试大题专练：按图、树、查找、排序各练一题手推'],
    B: [['第 9 章：ROM 实现组合逻辑、存储器的字扩展和位扩展、PLD 了解即可', 'P221–245']],
    C: [['机考模拟 #1（3 道题，限时 2 小时）', null, 'mock:oj1']] },
  { n: 17, m: 1, d: 1, week: 3,
    A: [['数据结构笔试模拟卷 #1（限时 2 小时）', null, 'mock:ds1'], '订正模拟卷 #1'],
    B: ['数电大题专练：化简 → 组合设计 → 用 74138/74151 实现函数'],
    C: ['针对模拟 #1 的薄弱点补练'] },
  { n: 18, m: 1, d: 2, week: 3,
    A: ['订正错题本', '把复杂度表和公式默写一遍'],
    B: [['数电模拟卷 #1（限时 2 小时）', null, 'mock:dd1'], '订正模拟卷 #1'],
    C: [['机考模拟 #2', null, 'mock:oj2']] },
  { n: 19, m: 1, d: 3, week: 3,
    A: [['数据结构笔试模拟卷 #2', null, 'mock:ds2'], '订正模拟卷 #2'],
    B: ['时序电路专练：分析、设计、计数器各 2 道'],
    C: [['机考模拟 #3', null, 'mock:oj3']] },
  { n: 20, m: 1, d: 4, week: 3,
    A: ['回看所有画过的手推图（AVL、B 树、哈希、最短路）'],
    B: [['数电模拟卷 #2', null, 'mock:dd2'], '订正模拟卷 #2'],
    C: [['模板默写：建树、BFS、Dijkstra、快速排序', null, 'code:btcreate']] },
  { n: 21, m: 1, d: 5, week: 3,
    A: ['看公式卡和错题本', '早点睡'],
    B: ['看公式卡和错题本'],
    C: ['看一遍模板，不再学新东西'] }
];

const SLOTS = [
  { key: 'A', zh: '晨间 · 数据结构', time: '08:30–11:30 · Mane', pagePrefix: '书 ' },
  { key: 'B', zh: '午后 · 数字电子', time: '14:00–17:00 · Meridies', pagePrefix: 'PDF ' },
  { key: 'C', zh: '晚间 · 机考实训', time: '19:00–21:30 · Vesper', pagePrefix: '' }
];
const REVIEW_TEXT = '21:30–22:00 复盘：整理错题本，默写当天的公式和结论';

/* ---- 调整规则 ---- */
const RULES = [
  '<b>某一门考得比 1/6 早</b>：把这门课第 3 周的模拟卷提前到考试前 3 天；考前一天只做这门课；另一门往后排。',
  '<b>数据结构笔试和机考不在同一天</b>：笔试前一天主要看手推图和复杂度表；机考前一天只练代码模板。',
  '<b>某一章进度落后</b>：先保证 ★★★ 的内容；★ 的章节直接跳过。不要占用模拟卷的时间。',
  '<b>每周日晚上</b>花 15 分钟检查进度，把没完成的任务挪到第二周的 C 块或复盘时间里补。'
];

/* ---- 学术圣典名录：两门课分级重点 ---- */
const SUBJECTS = { ds: '数据结构', dd: '数字电子技术' };
const LEVELS = {
  must: { zh: '必考', stars: '★★★', la: 'Necessaria' },
  often: { zh: '常考', stars: '★★', la: 'Frequentia' },
  know: { zh: '了解', stars: '★', la: 'Cognoscenda' }
};
const CANON = [
  // 数据结构 · 必考
  { id: 'ds-m1', s: 'ds', l: 'must', title: '线性表', detail: '顺序表插入/删除平均要移动多少个元素；链表的各种操作', ref: '第 2 章 · 书 P18–43' },
  { id: 'ds-m2', s: 'ds', l: 'must', title: '栈和队列', detail: '出栈序列是否合法；循环队列的长度、判空、判满公式；后缀表达式', ref: '第 3 章 · 书 P44–69' },
  { id: 'ds-m3', s: 'ds', l: 'must', title: '二叉树', detail: '性质（n₀ = n₂ + 1 等）、遍历、根据遍历序列还原二叉树、线索二叉树、哈夫曼树', ref: '第 6 章 · 书 P118–155' },
  { id: 'ds-m4', s: 'ds', l: 'must', title: '图', detail: 'DFS/BFS 访问序列，Prim、Kruskal、Dijkstra、Floyd、拓扑排序、关键路径，都要能手推出完整过程', ref: '第 7 章 · 书 P156–192' },
  { id: 'ds-m5', s: 'ds', l: 'must', title: '查找', detail: '折半查找的 ASL、BST 的插入和删除、AVL 的 LL/RR/LR/RL 旋转、B 树的插入和删除、哈希表的 ASL', ref: '第 9 章 · 书 P214–262' },
  { id: 'ds-m6', s: 'ds', l: 'must', title: '排序', detail: '每种排序每一趟的结果；时间复杂度、空间复杂度、稳定性的对比表一定要背', ref: '第 10 章 · 书 P263–292' },
  // 数据结构 · 常考
  { id: 'ds-o1', s: 'ds', l: 'often', title: 'KMP 的 next / nextval 数组', detail: '会手算 next 与 nextval，理解主串指针不回溯', ref: '4.3 · 书 P79–84' },
  { id: 'ds-o2', s: 'ds', l: 'often', title: '数组地址计算', detail: '行优先 / 列优先存储下的元素地址公式', ref: '5.2 · 书 P91–95' },
  { id: 'ds-o3', s: 'ds', l: 'often', title: '特殊矩阵压缩存储的下标映射', detail: '对称矩阵、三角矩阵、对角矩阵压缩到一维数组的下标公式；稀疏矩阵三元组', ref: '5.3 · 书 P95–106' },
  { id: 'ds-o4', s: 'ds', l: 'often', title: '广义表的 head / tail', detail: '表头是第一个元素，表尾一定是表；求长度与深度', ref: '5.4–5.5 · 书 P106–110' },
  { id: 'ds-o5', s: 'ds', l: 'often', title: '树和森林的转换', detail: '树 ↔ 二叉树（左孩子右兄弟）、森林 ↔ 二叉树；树和森林的遍历对应关系', ref: '6.4 · 书 P135–139' },
  // 数据结构 · 了解
  { id: 'ds-k1', s: 'ds', l: 'know', title: '第 8 章 动态存储管理', detail: '了解即可', ref: '书 P193–213' },
  { id: 'ds-k2', s: 'ds', l: 'know', title: '第 11 章 外部排序', detail: '了解即可', ref: '书 P293–305' },
  { id: 'ds-k3', s: 'ds', l: 'know', title: '第 12 章 文件', detail: '了解即可', ref: '书 P306–321' },
  { id: 'ds-k4', s: 'ds', l: 'know', title: '目录里带 ** 号的小节', detail: '如果老师没强调，可以跳过（如 3.3 栈与递归的实现、3.5 离散事件模拟、6.5 树与等价问题、7.4.2 强连通分量等）', ref: '见教材目录' },
  // 数字电子技术 · 必考
  { id: 'dd-m1', s: 'dd', l: 'must', title: '逻辑函数化简', detail: '公式法 + 卡诺图（带无关项），会转换成"与非-与非"形式', ref: '第 3 章 · PDF P45–75' },
  { id: 'dd-m2', s: 'dd', l: 'must', title: '组合电路', detail: '分析（写表达式 → 列真值表 → 说明功能）；设计（列真值表 → 化简 → 画电路图）；用 74138 或 74151 实现指定的函数', ref: '第 4 章 · PDF P76–123' },
  { id: 'dd-m3', s: 'dd', l: 'must', title: '触发器', detail: '特性方程、画波形图（注意是上升沿还是下降沿触发，有没有异步置位/复位）', ref: '第 5 章 · PDF P124–143' },
  { id: 'dd-m4', s: 'dd', l: 'must', title: '时序电路分析', detail: '驱动方程 → 状态方程 → 状态表 → 状态图 → 判断能否自启动 → 说明电路功能', ref: '6.1 · PDF P144–149' },
  { id: 'dd-m5', s: 'dd', l: 'must', title: '时序电路设计', detail: '画原始状态图 → 状态化简 → 状态编码 → 求状态方程和驱动方程 → 检查能否自启动', ref: '6.2 · PDF P149–157' },
  { id: 'dd-m6', s: 'dd', l: 'must', title: '集成计数器接成任意进制', detail: '74161（异步清零、同步置数）、74160（十进制）、74290；要分清是异步还是同步', ref: '6.3 · PDF P157–170' },
  // 数字电子技术 · 常考
  { id: 'dd-o1', s: 'dd', l: 'often', title: '进制 / BCD 码 / 格雷码转换', detail: '二、八、十、十六进制互转；8421BCD、余 3 码、格雷码', ref: '第 1 章 · PDF P12–22' },
  { id: 'dd-o2', s: 'dd', l: 'often', title: '补码', detail: '原码、反码、补码与符号数运算', ref: '4.3.1 · PDF P86–91' },
  { id: 'dd-o3', s: 'dd', l: 'often', title: 'OC 门和三态门', detail: 'OC 门线与与上拉电阻；三态门构成总线', ref: '2.4.4 · PDF P36–38' },
  { id: 'dd-o4', s: 'dd', l: 'often', title: '555 的三种电路', detail: '单稳态、多谐振荡器、施密特触发器的组成、波形与参数计算', ref: '第 7 章 · PDF P188–199' },
  { id: 'dd-o5', s: 'dd', l: 'often', title: 'DAC / ADC 的计算', detail: '倒 T 型 DAC 输出公式、分辨率；ADC 的组成与类型', ref: '第 8 章 · PDF P200–220' },
  { id: 'dd-o6', s: 'dd', l: 'often', title: 'ROM 实现函数', detail: '地址 = 输入变量，存储内容 = 输出；按最小项编程', ref: '9.1.2 · PDF P223–225' },
  { id: 'dd-o7', s: 'dd', l: 'often', title: '存储器扩展', detail: '字扩展、位扩展、字位同时扩展；芯片数与地址线计算', ref: '9.1.5 · PDF P231–232' },
  { id: 'dd-o8', s: 'dd', l: 'often', title: '74194 移位寄存器', detail: 'S1S0 功能表；环形计数器与扭环形计数器', ref: '6.4.3 · PDF P173–180' },
  { id: 'dd-o9', s: 'dd', l: 'often', title: '竞争冒险', detail: '判别（代数法 / 卡诺图法）与消除（冗余项、滤波电容、选通脉冲）', ref: '4.4 · PDF P115–119' },
  // 数字电子技术 · 了解
  { id: 'dd-k1', s: 'dd', l: 'know', title: 'PLD 可编程逻辑器件', detail: '计划中注明"PLD 了解即可"', ref: '9.2 · PDF P232–245' }
];

/* ---- 机考说明（纯 C 机考实战规范 · 禁用 C++ STL） ---- */
const CODEX_NOTES = {
  important: '机考已确认【只能用纯 C 语言（禁用 C++ STL）】！应对铁律：① 非手写排序题一律调 <stdlib.h> 的 qsort；② 栈与队列一律开全局静态数组 q[MAXN] / stk[MAXN]（零 malloc 崩溃）；③ 读字符必写 scanf(" %c", &ch) 吞换行；④ 无穷大统一用 0x3f3f3f3f 配合 memset(dist, 0x3f, sizeof(dist))。',
  sources: [
    'PTA 上的「数据结构与算法题目集（中文）」（纯 C 提交演练）',
    'LeetCode 纯 C 刷题：206 反转链表、21 合并两个有序链表、20 有效的括号',
    '102 二叉树层序遍历、105 从前序与中序遍历构造二叉树',
    '200 岛屿数量、207 课程表、743 网络延迟时间'
  ],
  tips: [
    '7天冲刺优先切到下方「🔥 7日必背纯C」，每个模板闭卷 8 分钟内盲敲零警告通过',
    '先读完所有题，从最简单的开始做；输入输出格式严格按题目要求（注意末尾空格/换行）',
    '多测边界情况（空表、只有一个结点、n=0 进制转换、图不连通）',
    'KMP 等若考场一时卡壳，先交 10 行朴素 BF / strstr 稳拿大部分测试点部分分'
  ]
};

/* ---- 排序对比表 ---- */
const CX_RANK = { 'O(1)': 0, 'O(r)': 0.5, 'O(log n)': 1, 'O(n)': 2, 'O(d(n+r))': 2.2, 'O(n log n)': 3, '约 O(n^1.3)': 4, 'O(n²)': 5, '与增量序列有关': 4.5 };
const SORTS = [
  { name: '直接插入', cat: '插入类', avg: 'O(n²)', worst: 'O(n²)', best: 'O(n)', space: 'O(1)', stable: true, code: 'insort', note: '基本有序时最快；元素少时常用' },
  { name: '希尔', cat: '插入类', avg: '约 O(n^1.3)', worst: 'O(n²)', best: '与增量序列有关', space: 'O(1)', stable: false, code: 'insort', note: '按增量 d 分组插入；最后一趟 d = 1' },
  { name: '冒泡', cat: '交换类', avg: 'O(n²)', worst: 'O(n²)', best: 'O(n)', space: 'O(1)', stable: true, code: 'qsort', note: '一趟无交换即可提前结束' },
  { name: '快速排序', cat: '交换类', avg: 'O(n log n)', worst: 'O(n²)', best: 'O(n log n)', space: 'O(log n)', stable: false, code: 'qsort', note: '初始有序时退化为 O(n²)；平均最快' },
  { name: '简单选择', cat: '选择类', avg: 'O(n²)', worst: 'O(n²)', best: 'O(n²)', space: 'O(1)', stable: false, code: 'heapsort', note: '比较次数与初始序列无关' },
  { name: '堆排序', cat: '选择类', avg: 'O(n log n)', worst: 'O(n log n)', best: 'O(n log n)', space: 'O(1)', stable: false, code: 'heapsort', note: '建堆从 ⌊n/2⌋ 开始向前筛选' },
  { name: '归并排序', cat: '归并类', avg: 'O(n log n)', worst: 'O(n log n)', best: 'O(n log n)', space: 'O(n)', stable: true, code: 'mergesort', note: '需要 O(n) 辅助空间；稳定' },
  { name: '基数排序', cat: '分配类', avg: 'O(d(n+r))', worst: 'O(d(n+r))', best: 'O(d(n+r))', space: 'O(r)', stable: true, code: 'radix', note: 'd 趟"分配 + 收集"，不比较关键字' }
];

/* ---- 逻辑碑文：数电公式翻转卡 ---- */
const CARD_CATS = {
  algebra: '逻辑代数定律', kmap: '卡诺图规则', comb: '组合逻辑', ff: '触发器特性方程',
  seq: '时序与计数器', t555: '555 定时器', conv: '转换与存储'
};
const CARDS = [
  // 逻辑代数定律
  { id: 'c-basic', cat: 'algebra', name: '基本定律', scene: '0-1 律、互补律、重叠律、还原律：所有化简的起点',
    expr: 'A·0 = 0      A + 1 = 1\nA·1 = A      A + 0 = A\nA·A\' = 0     A + A\' = 1\nA·A = A      A + A = A\n(A\')\' = A',
    pit: '<b>易错</b>：A + A = A（不是 2A），A·A = A（不是 A²）；布尔代数没有"移项"和"约分"。' },
  { id: 'c-dist', cat: 'algebra', name: '交换律 · 结合律 · 分配律', scene: '展开与提取公因子',
    expr: 'A(B + C) = AB + AC\nA + BC = (A + B)(A + C)   ← 第二分配律',
    pit: '<b>易错</b>：第二分配律 A + BC = (A+B)(A+C) 是布尔代数特有的，普通代数不成立，求"或与式"时常用。' },
  { id: 'c-demorgan', cat: 'algebra', name: '德·摩根定律（反演律）', scene: '与非 / 或非转换、长非号拆分',
    expr: '(A·B)\' = A\' + B\'\n(A + B)\' = A\'·B\'\n推广：(A·B·C…)\' = A\' + B\' + C\' + …',
    pit: '<b>易错</b>：拆长非号时，运算符一定要同时"与 ↔ 或"互换；"断开非号、改变符号"八字口诀。' },
  { id: 'c-absorb', cat: 'algebra', name: '吸收律', scene: '代数法化简最常用的四个式子',
    expr: 'A + AB = A\nA(A + B) = A\nA + A\'B = A + B\nAB + AB\' = A        ← 合并律',
    pit: '<b>易错</b>：A + A\'B = A + B 常被遗忘；其对偶式 A(A\' + B) = AB。' },
  { id: 'c-consensus', cat: 'algebra', name: '冗余定理（包含律）', scene: '消去多余的乘积项；竞争冒险时反用它加冗余项',
    expr: 'AB + A\'C + BC = AB + A\'C\n推论：AB + A\'C + BCD = AB + A\'C',
    pit: '<b>易错</b>：冗余项必须由"一对互补变量所在两项的其余因子相乘"构成；消除冒险时反而要把它加回去。' },
  { id: 'c-inverse', cat: 'algebra', name: '反演规则', scene: '直接求反函数 F\'',
    expr: '求 F\'：\n  · ↔ +\n  0 ↔ 1\n  原变量 ↔ 反变量',
    pit: '<b>易错</b>：① 必须保持原式运算优先级，必要时加括号；② 两个以上变量上的长非号保持不变。' },
  { id: 'c-dual', cat: 'algebra', name: '对偶规则', scene: '由已知等式得到新等式；证明等式',
    expr: '求对偶式 F^D：\n  · ↔ +\n  0 ↔ 1\n  变量保持不变\n若 F = G，则 F^D = G^D',
    pit: '<b>易错</b>：对偶 ≠ 反演，对偶时变量不取反；同样要保持优先级。' },
  { id: 'c-xor', cat: 'algebra', name: '异或与同或', scene: '加法器、奇偶校验、比较器、格雷码',
    expr: 'A ⊕ B = A\'B + AB\'\nA ⊙ B = AB + A\'B\' = (A ⊕ B)\'\nA ⊕ 0 = A    A ⊕ 1 = A\'\nA ⊕ A = 0    A ⊕ A\' = 1',
    pit: '<b>易错</b>：A ⊕ B ⊕ C 的结果为 1 当且仅当奇数个变量为 1；异或满足交换律、结合律。' },
  // 卡诺图规则
  { id: 'c-minterm', cat: 'kmap', name: '最小项与标准式', scene: '把函数写成 Σm 形式，是画卡诺图的前提',
    expr: 'n 个变量有 2ⁿ 个最小项 m_i\n编号 i = 变量取值对应的二进制数\nF = Σm(…)  ⇔  F = ΠM(其余编号)\nm_i · m_j = 0 (i≠j)，Σ全部 m_i = 1',
    pit: '<b>易错</b>：编号时变量顺序（A 为最高位）必须与题目一致；补全最小项用 X = X(Y + Y\')。' },
  { id: 'c-kmap-order', cat: 'kmap', name: '卡诺图排列与相邻性', scene: '画 3 / 4 变量卡诺图',
    expr: '行、列按格雷码顺序：00 → 01 → 11 → 10\n几何相邻 = 逻辑相邻\n上下、左右、首尾（循环）均相邻\n四角四格也相邻',
    pit: '<b>易错</b>：第 3、4 行/列是 11 再 10，写成 10、11 会全盘出错；四个角可以圈在一起。' },
  { id: 'c-kmap-circle', cat: 'kmap', name: '画圈合并规则', scene: '卡诺图化简求最简与或式',
    expr: '2^k 个相邻 1 格可合并，消去 k 个变量\n① 圈必须是矩形，格数为 2 的幂\n② 圈尽量大（消去变量多）\n③ 圈的个数尽量少\n④ 每个圈至少含一个新的 1',
    pit: '<b>易错</b>：先圈"只能被一种方式圈住"的孤立 1；不要画全部 1 都已被圈过的多余圈。' },
  { id: 'c-dontcare', cat: 'kmap', name: '无关项（约束项 / 任意项）', scene: '8421BCD 等含不会出现组合的化简',
    expr: 'F = Σm(…) + Σd(…)\n无关项 × / d 可视为 1，也可视为 0\n约束条件写作：Σd(…) = 0',
    pit: '<b>易错</b>：无关项只在能让圈变大时才当 1；绝不能为了圈无关项而单独画圈。' },
  { id: 'c-kmap-pos', cat: 'kmap', name: '圈 0 求或与式 / 反函数', scene: '求最简或与式、或非-或非式',
    expr: '圈 0 → 得 F\' 的最简与或式\n对 F\' 取反（德·摩根）→ F 的最简或与式\n多输出函数：尽量共用乘积项',
    pit: '<b>易错</b>：圈 0 得到的是 F\'，别忘最后取反；与非-与非式 = 对与或式两次求反。' },
  // 组合逻辑
  { id: 'c-adder', cat: 'comb', name: '半加器与全加器', scene: '加法器设计、用 74138 / 74151 实现全加器',
    expr: '半加：S = A ⊕ B,  C = AB\n全加：S = A ⊕ B ⊕ Cᵢ\n      Cₒ = AB + (A ⊕ B)Cᵢ\n         = AB + ACᵢ + BCᵢ',
    pit: '<b>易错</b>：Cₒ 的两种写法都要会；串行进位加法器速度慢，超前进位加法器速度快。' },
  { id: 'c-138', cat: 'comb', name: '用 74138 译码器实现函数', scene: '3 线 - 8 线译码器实现任意三变量函数',
    expr: 'Yᵢ\' = mᵢ\'（输出低电平有效）\nF = Σmᵢ = (Π Yᵢ\')\'  → 接与非门\n使能：G1 = 1，G2A\' = G2B\' = 0',
    pit: '<b>易错</b>：输出是 mᵢ 的反，所以要用与非门而不是或门；A2 是最高位，变量顺序别接反。' },
  { id: 'c-151', cat: 'comb', name: '用 74151 数据选择器实现函数', scene: '8 选 1 MUX 实现三或四变量函数',
    expr: 'Y = Σ mᵢ·Dᵢ（A2A1A0 为地址）\n三变量：Dᵢ = 1 / 0\n四变量：多出的变量 D 放入 Dᵢ\n         Dᵢ ∈ {0, 1, D, D\'}\nW = Y\'',
    pit: '<b>易错</b>：使能端 S\'（G\'）要接低电平；四变量时先选好地址变量，再按每组两个最小项确定 Dᵢ。' },
  { id: 'c-hazard', cat: 'comb', name: '竞争冒险的判别与消除', scene: '组合电路的"毛刺"分析',
    expr: '代数法：其余变量取定值后\n  F = A + A\'  → 0 型冒险\n  F = A · A\'  → 1 型冒险\n卡诺图法：两圈相切（相邻不相交）\n消除：加冗余项 / 滤波电容 / 选通脉冲',
    pit: '<b>易错</b>：加冗余项就是把相切处再圈一个圈；"相交"的两个圈没有冒险。' },
  { id: 'c-code', cat: 'comb', name: '补码与常用编码', scene: '数制编码题、符号数加减运算',
    expr: '[X]补：正数同原码；负数 = 反码 + 1\nn 位补码范围：−2ⁿ⁻¹ ~ 2ⁿ⁻¹ − 1\n二进制 → 格雷：Gᵢ = Bᵢ ⊕ Bᵢ₊₁\n余 3 码 = 8421BCD + 0011',
    pit: '<b>易错</b>：反码 / 补码只对负数取反（符号位不变）；格雷码相邻两数只差 1 位。' },
  { id: 'c-ocgate', cat: 'comb', name: 'OC 门与三态门', scene: '线与、总线结构选择题',
    expr: 'OC 门：输出端可直接并联"线与"\n      Y = Y1 · Y2，须外接上拉电阻 R_L\n三态门：EN 有效 → 正常输出 0 / 1\n        EN 无效 → 高阻态 Z',
    pit: '<b>易错</b>：普通 TTL 门输出不能并联；三态总线同一时刻只能有一个门使能。' },
  // 触发器
  { id: 'c-rs', cat: 'ff', name: 'RS 触发器', scene: '基本 RS 与钟控 RS；波形题',
    expr: 'Q* = S + R\'Q\n约束条件：RS = 0\n与非门构成基本 RS：S\'、R\' 低电平有效\n  约束：S\' + R\' = 1',
    pit: '<b>易错</b>：S、R 同时有效后又同时撤销 → 状态不定；钟控 RS 在 CP = 1 期间都可能变化（空翻）。' },
  { id: 'c-jk', cat: 'ff', name: 'JK 触发器', scene: '最常用；计数器、时序设计',
    expr: 'Q* = JQ\' + K\'Q\nJK = 00 保持   01 置 0\n     10 置 1   11 翻转',
    pit: '<b>易错</b>：主从 JK 存在"一次翻转"问题；边沿 JK 只看有效沿（常为下降沿 ↓）前一瞬间的 J、K。' },
  { id: 'c-d', cat: 'ff', name: 'D 触发器', scene: '寄存器、移位寄存器、波形题',
    expr: 'Q* = D\n维持阻塞 D 触发器：CP 上升沿 ↑ 触发',
    pit: '<b>易错</b>：画波形先找有效沿，次态等于沿前一刻的 D；注意异步置位 S_D\' / 复位 R_D\' 优先。' },
  { id: 'c-t', cat: 'ff', name: 'T 与 T\' 触发器', scene: '计数器（2ⁿ 进制）',
    expr: 'T：  Q* = TQ\' + T\'Q = T ⊕ Q\nT\'： Q* = Q\'（每来一个有效沿就翻转）\nJK → T：J = K = T\nD → T\'：D = Q\'',
    pit: '<b>易错</b>：T = 0 保持、T = 1 翻转；T\' 触发器即"计数触发器"，二分频。' },
  { id: 'c-ffconv', cat: 'ff', name: '触发器转换与异步端', scene: '用已有触发器构成其他触发器',
    expr: 'JK → D：J = D，K = D\'\nD → JK：D = JQ\' + K\'Q\n异步置位 S_D\'、复位 R_D\'：\n  不受 CP 控制，优先级最高',
    pit: '<b>易错</b>：转换方法——令两者特性方程相等，解出驱动信号；波形题中异步端有效时直接改 Q。' },
  // 时序与计数器
  { id: 'c-seqana', cat: 'seq', name: '时序电路分析步骤', scene: '给电路图，问功能 / 能否自启动',
    expr: '① 时钟方程（异步电路必写）\n② 驱动方程\n③ 代入特性方程 → 状态方程\n④ 输出方程\n⑤ 状态表 → 状态图（时序图）\n⑥ 检查自启动 → ⑦ 说明功能',
    pit: '<b>易错</b>：异步电路每个触发器只有在自己的时钟有效沿到来时才更新；无效状态也要算出次态再判自启动。' },
  { id: 'c-seqdes', cat: 'seq', name: '同步时序电路设计 · 序列检测器', scene: '设计题（必考大题）',
    expr: '① 原始状态图（Mealy / Moore）\n② 状态化简：输出相同且次态等价 → 合并\n③ 状态编码：2ⁿ⁻¹ < M ≤ 2ⁿ\n④ 卡诺图求状态方程、驱动方程、输出方程\n⑤ 检查自启动 → ⑥ 画电路图',
    pit: '<b>易错</b>：序列检测器分"可重叠 / 不可重叠"；JK 驱动方程要把状态方程凑成 Q* = JQ\' + K\'Q 的形式。' },
  { id: 'c-counter', cat: 'seq', name: '集成计数器反馈法（74161 / 74160 / 74290）', scene: '接成任意 N 进制计数器',
    expr: '异步清零：在状态 S_N 产生清零信号\n同步置数：在状态 S_(N−1) 产生置数信号\n74161：4 位二进制，CR\' 异步清零，LD\' 同步置数\n74160：十进制（其余同 74161）\n74290：R0(1)·R0(2) 异步清零，S9 置 9',
    pit: '<b>易错</b>：异步清零用 S_N（S_N 只瞬间出现），同步置数用 S_(N−1)；74163 是同步清零，别和 74161 混。' },
  { id: 'c-cascade', cat: 'seq', name: '计数器级联与 2ⁿ 进制', scene: '大模数计数器、分频器',
    expr: 'n 个 T\' 触发器 → 2ⁿ 进制计数器\n级联总模 M = N1 × N2\n整体置数 / 整体清零法构成大模数\n分频：输出频率 = f_CP / M',
    pit: '<b>易错</b>：级联时低位进位输出 CO 接高位 EP/ET（同步）或 CP（异步）；N > 16 才需要两片 74161。' },
  { id: 'c-194', cat: 'seq', name: '74194 双向移位寄存器', scene: '环形 / 扭环形计数器、序列发生器',
    expr: 'S1 S0 = 00 保持\n        01 右移（D_SR 输入）\n        10 左移（D_SL 输入）\n        11 并行置数\nCR\' 异步清零\n环形计数器：模 n；扭环形：模 2n',
    pit: '<b>易错</b>：环形计数器不能自启动，需修改反馈逻辑；扭环形把 Q\' 反馈到串行输入。' },
  // 555 定时器
  { id: 'c-555-astable', cat: 't555', name: '555 多谐振荡器', scene: '产生矩形波，求频率与占空比',
    expr: 't_H ≈ 0.7(R₁ + R₂)C\nt_L ≈ 0.7 R₂C\nT ≈ 0.7(R₁ + 2R₂)C\nq = (R₁ + R₂) / (R₁ + 2R₂)',
    pit: '<b>易错</b>：充电走 R₁ + R₂，放电只走 R₂，所以占空比始终 > 50%（加二极管可调）。电容电压在 ⅓V_CC ~ ⅔V_CC 之间振荡。' },
  { id: 'c-555-mono', cat: 't555', name: '555 单稳态触发器', scene: '定时、延时、脉冲整形',
    expr: 't_w ≈ 1.1RC\n触发：TR\' 端输入低于 ⅓V_CC 的负脉冲',
    pit: '<b>易错</b>：触发脉冲宽度必须小于 t_w，否则需加微分电路；暂稳态结束后自动回到稳态。' },
  { id: 'c-555-schmitt', cat: 't555', name: '555 施密特触发器', scene: '波形变换、整形、脉冲鉴幅',
    expr: 'V_CO 不接（悬空 / 接电容）：\n  V_T+ = ⅔V_CC，V_T− = ⅓V_CC\n  ΔV = ⅓V_CC\nV_CO 外接电压 V：\n  V_T+ = V，V_T− = V/2，ΔV = V/2',
    pit: '<b>易错</b>：回差电压 ΔV = V_T+ − V_T−；施密特电路有两个稳态，没有暂稳态。' },
  // 转换与存储
  { id: 'c-dac', cat: 'conv', name: '倒 T 型电阻网络 DAC', scene: 'DAC 输出电压计算',
    expr: 'v_o = −(V_REF / 2ⁿ) · Σ Dᵢ·2ⁱ\n（假设 R_f = R）\n最小输出 LSB = V_REF / 2ⁿ\n满量程 = (2ⁿ − 1)/2ⁿ · V_REF',
    pit: '<b>易错</b>：别丢负号；倒 T 型只用 R、2R 两种电阻，各支路电流不随输入变化，速度快。' },
  { id: 'c-dacres', cat: 'conv', name: 'DAC 分辨率', scene: '选择题 / 填空题',
    expr: '分辨率 = 1 / (2ⁿ − 1)\n（最小输出电压 / 最大输出电压）\nn 越大，分辨率越高',
    pit: '<b>易错</b>：分母是 2ⁿ − 1，不是 2ⁿ；10 位 DAC 分辨率 = 1/1023 ≈ 0.1%。' },
  { id: 'c-adc', cat: 'conv', name: 'ADC 组成与类型', scene: 'ADC 原理简答 / 选择',
    expr: '采样 → 保持 → 量化 → 编码\n采样定理：f_s ≥ 2 f_max\n并联比较型：最快\n逐次逼近型：中速，n 位需 n 个 CP\n双积分型：最慢，抗干扰强',
    pit: '<b>易错</b>：量化误差——只舍不入为 1Δ，有舍有入为 ½Δ；逐次逼近型从最高位开始试。' },
  { id: 'c-memory', cat: 'conv', name: '存储器容量扩展', scene: '用小容量 RAM/ROM 组成大容量存储器',
    expr: '芯片数 = 总容量 ÷ 单片容量\n地址线数 = log₂(字数)\n位扩展：地址线、控制线并联，数据线分别引出\n字扩展：数据线并联，高位地址经译码器接 CS\'',
    pit: '<b>易错</b>：容量 = 字数 × 位数；字扩展用译码器选片，每片地址范围要写清楚。' },
  { id: 'c-rom', cat: 'conv', name: 'ROM 实现组合逻辑', scene: '用 ROM 实现多输出函数',
    expr: '地址输入 = 函数输入变量\n存储单元内容 = 函数输出\n与阵列固定（全译码，产生全部最小项）\n或阵列可编程（选择最小项相加）',
    pit: '<b>易错</b>：先把每个输出写成最小项之和；阵列图中"·"表示连接（编程为 1）。' }
];

/* ---- 模拟考安排 ---- */
const MOCKS = [
  { id: 'oj1', type: 'oj', subj: '机考', name: '机考模拟 #1', date: '12/31', day: 16, desc: '3 道题，限时 2 小时' },
  { id: 'ds1', type: 'paper', subj: '数据结构', name: '数据结构笔试模拟卷 #1', date: '1/1', day: 17, desc: '限时 2 小时 + 订正' },
  { id: 'dd1', type: 'paper', subj: '数字电子技术', name: '数电模拟卷 #1', date: '1/2', day: 18, desc: '限时 2 小时 + 订正' },
  { id: 'oj2', type: 'oj', subj: '机考', name: '机考模拟 #2', date: '1/2', day: 18, desc: '3 道题，限时 2 小时' },
  { id: 'ds2', type: 'paper', subj: '数据结构', name: '数据结构笔试模拟卷 #2', date: '1/3', day: 19, desc: '限时 2 小时 + 订正' },
  { id: 'oj3', type: 'oj', subj: '机考', name: '机考模拟 #3', date: '1/3', day: 19, desc: '3 道题，限时 2 小时' },
  { id: 'dd2', type: 'paper', subj: '数字电子技术', name: '数电模拟卷 #2', date: '1/4', day: 20, desc: '限时 2 小时 + 订正' }
];


/* ---- 算法与代码神庙：39 个可独立编译运行的纯 C (ISO C99) 核心模板 ---- */
const CODE_CATS = {
  purec: '〇 · 纯 C 机考救命工具箱',
  list: '一 · 线性表',
  stackq: '二 · 栈、队列与矩阵',
  str: '三 · 串匹配',
  tree: '四 · 树与二叉树',
  graph: '五 · 图论算法',
  searchsort: '六 · 查找与排序'
};

/* 7 天极限冲刺必背纯 C 救命模板集合（15 组核心考点 + 1 个纯 C 工具箱） */
const CORE_7D_CODES = new Set([
  'c_toolkit',
  'lcreate', 'lreverse', 'lmerge',
  'bracket', 'expr', 'cqueue',
  'btcreate', 'btstat', 'btlevel', 'btbuild',
  'gcreate', 'gtraverse', 'kruskal', 'dijkstra', 'topo',
  'bsearch', 'bst', 'kmp', 'qsort', 'mergesort'
]);

const CODES = [
  /* ==================== 〇 · 纯 C 机考救命工具箱 ==================== */
  {
    id: 'c_toolkit',
    cat: 'purec',
    title: '纯 C 机考救命工具箱（qsort 比较器 / 静态栈队 / 读入防坑）',
    ref: '纯 C 机考（无 STL）必背第一课 · 今晚 12/27 & Day V',
    desc: '专为「只能用纯 C 语言」准备的 STL 替代方案：涵盖 qsort 整数/结构体/字符串三种比较器、0x3f 无穷大初始化、静态数组栈与队列、scanf 吞空白与 fgets 去换行。',
    points: [
      'qsort 整数比较切勿直接 return x - y（遇到 INT_MIN 会溢出！），用 (x > y) - (x < y) 永不溢出',
      '读入字符（如先序 # 建树、迷宫字符图）必写 scanf(" %c", &ch)，%c 前加空格自动跳过换行 \\n 和 \\r',
      'memset(dist, 0x3f, sizeof(dist)) 将每个 int 设为 0x3f3f3f3f（约 1.06×10⁹），两个 INF 相加也不会爆 int'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXN 1005
#define INF  0x3f3f3f3f

/* 1. qsort 万能比较器（替代 C++ std::sort） */
int CmpIntAsc(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y); /* 升序，防减法溢出；降序改为 (y > x) - (y < x) */
}

typedef struct { int u, v, w; } Item;
int CmpItem(const void *a, const void *b) {
    const Item *p = (const Item *)a, *q = (const Item *)b;
    if (p->w != q->w) return (p->w > q->w) - (p->w < q->w); /* 按 w 升序 */
    return (p->u > q->u) - (p->u < q->u);                   /* 次关键字按 u 升序 */
}

int CmpStr(const void *a, const void *b) {
    return strcmp((const char *)a, (const char *)b); /* 排二维字符数组 char s[N][LEN] */
}

/* 2. fgets 安全读整行并剥离末尾 \\r\\n（替代 gets） */
int ReadLine(char buf[], int cap) {
    if (!fgets(buf, cap, stdin)) return 0;
    buf[strcspn(buf, "\\r\\n")] = '\\0';
    return 1;
}

int main(void) {
    /* A. 演示 qsort 排整数、结构体、二维字符串 */
    int arr[] = {42, -7, 19, 0, 42, 5};
    qsort(arr, 6, sizeof(arr[0]), CmpIntAsc);

    Item edges[] = {{2, 3, 5}, {1, 2, 5}, {0, 1, 2}};
    qsort(edges, 3, sizeof(edges[0]), CmpItem);

    char words[3][16] = {"delta", "alpha", "beta"};
    qsort(words, 3, sizeof(words[0]), CmpStr);

    /* B. 演示 30 秒静态数组模拟队列 & 栈（替代 std::queue / std::stack） */
    int q[MAXN], front = 0, rear = 0;
    q[rear++] = arr[0]; q[rear++] = arr[5];
    int first = q[front++];

    int stk[MAXN], top = -1;
    stk[++top] = edges[0].w;
    int popped = stk[top--];

    /* C. 演示 0x3f3f3f3f 无穷大初始化 */
    int dist[8];
    memset(dist, 0x3f, sizeof(dist));

    printf("Min=%d, TopEdge=(%d,%d,w=%d), Word0=%s, INF_ok=%d\\n",
           first, edges[0].u, edges[0].v, popped, words[0], dist[0] == INF);
    return 0;
}`
  },

  /* ==================== 一 · 线性表 ==================== */
  {
    id: 'sqlist',
    cat: 'list',
    title: '顺序表的增、删、查',
    ref: '第 2 章 2.2 · 书 P21–27 · Day I',
    desc: '严蔚敏教材动态顺序表标准结构：按位插入（后移元素）、按位删除（前移元素）、按值查找。',
    points: [
      '位序 i 从 1 开始，对应数组下标 i - 1；插入合法范围 1 ≤ i ≤ L.length + 1',
      '插入平均移动 n / 2 次，删除平均移动 (n - 1) / 2 次，时间复杂度均为 O(n)'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

#define MAXSIZE 100
typedef int ElemType;

typedef struct {
    ElemType data[MAXSIZE];
    int length;
} SqList;

void InitList(SqList *L) { L->length = 0; }

/* 在第 i (1 <= i <= L->length + 1) 个位置插入 e */
int ListInsert(SqList *L, int i, ElemType e) {
    if (i < 1 || i > L->length + 1 || L->length >= MAXSIZE) return 0;
    for (int j = L->length - 1; j >= i - 1; j--)
        L->data[j + 1] = L->data[j];
    L->data[i - 1] = e;
    L->length++;
    return 1;
}

/* 删除第 i (1 <= i <= L->length) 个元素，用 *e 返回 */
int ListDelete(SqList *L, int i, ElemType *e) {
    if (i < 1 || i > L->length) return 0;
    *e = L->data[i - 1];
    for (int j = i; j < L->length; j++)
        L->data[j - 1] = L->data[j];
    L->length--;
    return 1;
}

/* 按值查找，返回位序（1-based），未找到返回 0 */
int LocateElem(const SqList *L, ElemType e) {
    for (int i = 0; i < L->length; i++)
        if (L->data[i] == e) return i + 1;
    return 0;
}

int main(void) {
    SqList L;
    InitList(&L);
    for (int i = 1; i <= 5; i++) ListInsert(&L, i, i * 10);
    ListInsert(&L, 3, 25);
    ElemType del = 0;
    ListDelete(&L, 2, &del);
    printf("Deleted=%d, Locate(25)=%d\\n", del, LocateElem(&L, 25));
    for (int i = 0; i < L.length; i++) printf("%d ", L.data[i]);
    printf("\\n");
    return 0;
}`
  },
  {
    id: 'lcreate',
    cat: 'list',
    title: '单链表建立（头插/尾插）与删除',
    ref: '第 2 章 2.3.1 · 书 P27–34 · Day I–II',
    desc: '带头结点单链表的头插法（逆序）、尾插法（保序）、按位序删除与按值删除全部匹配结点。',
    points: [
      '带头结点统一了首元结点与中间结点的插入/删除逻辑，机考强烈推荐带头结点',
      '删除 p->next 时先令 q = p->next，改指针后再 free(q)，谨防断链与野指针'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

typedef struct LNode {
    int data;
    struct LNode *next;
} LNode, *LinkList;

/* 头插法建表：读入顺序与链表顺序相反 */
LinkList CreateHead(const int a[], int n) {
    LinkList L = (LinkList)malloc(sizeof(LNode));
    L->next = NULL;
    for (int i = 0; i < n; i++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = a[i];
        s->next = L->next;
        L->next = s;
    }
    return L;
}

/* 尾插法建表：使用尾指针 r，保持原顺序 O(n) */
LinkList CreateTail(const int a[], int n) {
    LinkList L = (LinkList)malloc(sizeof(LNode));
    LNode *r = L;
    for (int i = 0; i < n; i++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = a[i];
        r->next = s;
        r = s;
    }
    r->next = NULL;
    return L;
}

/* 按位删除第 i (i >= 1) 个结点 */
int DeleteAt(LinkList L, int i, int *e) {
    LNode *p = L;
    int j = 0;
    while (p->next && j < i - 1) { p = p->next; j++; }
    if (!p->next || j > i - 1) return 0;
    LNode *q = p->next;
    *e = q->data;
    p->next = q->next;
    free(q);
    return 1;
}

/* 按值删除所有值为 x 的结点 */
void DeleteValue(LinkList L, int x) {
    LNode *p = L;
    while (p->next) {
        if (p->next->data == x) {
            LNode *q = p->next;
            p->next = q->next;
            free(q);
        } else {
            p = p->next;
        }
    }
}

void PrintList(LinkList L) {
    for (LNode *p = L->next; p; p = p->next) printf("%d ", p->data);
    printf("\\n");
}

void FreeList(LinkList L) {
    while (L) { LNode *t = L; L = L->next; free(t); }
}

int main(void) {
    int a[] = {1, 2, 3, 2, 5};
    LinkList L = CreateTail(a, 5);
    int del = 0;
    DeleteAt(L, 3, &del);
    DeleteValue(L, 2);
    PrintList(L);
    FreeList(L);
    LinkList H = CreateHead(a, 5);
    PrintList(H);
    FreeList(H);
    return 0;
}`
  },
  {
    id: 'lreverse',
    cat: 'list',
    title: '单链表原地逆置（LeetCode 206）',
    ref: '第 2 章 2.3 · 书 P30 · Day II',
    desc: '不额外申请结点，采用头结点摘链头插法（严蔚敏风格）或三指针原地翻转法，空间复杂度 O(1)。',
    points: [
      '带头结点逆置：先将 L->next 置空，再将原链表结点逐个用头插法挂回 L',
      '面试/OJ 无头结点时，用 prev = NULL, cur = head, next 暂存后继'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

typedef struct LNode {
    int data;
    struct LNode *next;
} LNode, *LinkList;

/* 方法 1：带头结点单链表原地头插逆置（机考最稳） */
void ReverseWithHead(LinkList L) {
    LNode *p = L->next;
    L->next = NULL;
    while (p) {
        LNode *q = p->next;   /* 先保存后继 */
        p->next = L->next;    /* 头插到 L 之后 */
        L->next = p;
        p = q;
    }
}

/* 方法 2：不带头结点的三指针翻转（LeetCode 206 标准写法） */
LNode *ReverseNoHead(LNode *head) {
    LNode *prev = NULL, *cur = head;
    while (cur) {
        LNode *nxt = cur->next;
        cur->next = prev;
        prev = cur;
        cur = nxt;
    }
    return prev;
}

int main(void) {
    LinkList L = (LinkList)malloc(sizeof(LNode));
    LNode *r = L;
    for (int i = 1; i <= 5; i++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = i; s->next = NULL;
        r->next = s; r = s;
    }
    ReverseWithHead(L);
    for (LNode *p = L->next; p; p = p->next) printf("%d ", p->data);
    printf("\\n");
    L->next = ReverseNoHead(L->next);
    for (LNode *p = L->next; p; p = p->next) printf("%d ", p->data);
    printf("\\n");
    while (L) { LNode *t = L; L = L->next; free(t); }
    return 0;
}`
  },
  {
    id: 'lmerge',
    cat: 'list',
    title: '合并两个有序单链表（LeetCode 21）',
    ref: '第 2 章 算法 2.12 · 书 P31 · Day II',
    desc: '利用原有结点空间将两个递增有序单链表 La、Lb 归并为一个递增有序链表，并含一元多项式相加核心思想。',
    points: [
      '尾指针 pc 始终指向结果链表的当前尾结点；任一表耗尽后直接把另一表剩余部分接上',
      '释放多余头结点 Lb，时间 O(m + n)，额外空间 O(1)'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

typedef struct LNode {
    int data;
    struct LNode *next;
} LNode, *LinkList;

LinkList Build(const int a[], int n) {
    LinkList L = (LinkList)malloc(sizeof(LNode));
    LNode *r = L;
    for (int i = 0; i < n; i++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = a[i]; s->next = NULL;
        r->next = s; r = s;
    }
    r->next = NULL;
    return L;
}

/* 原地归并 La 和 Lb，复用 La 头结点，释放 Lb 头结点 */
LinkList MergeList(LinkList La, LinkList Lb) {
    LNode *pa = La->next, *pb = Lb->next, *pc = La;
    while (pa && pb) {
        if (pa->data <= pb->data) {
            pc->next = pa; pc = pa; pa = pa->next;
        } else {
            pc->next = pb; pc = pb; pb = pb->next;
        }
    }
    pc->next = pa ? pa : pb;
    free(Lb);
    return La;
}

int main(void) {
    int a[] = {1, 3, 5, 9}, b[] = {2, 3, 6, 8, 10};
    LinkList L = MergeList(Build(a, 4), Build(b, 5));
    for (LNode *p = L->next; p; p = p->next) printf("%d ", p->data);
    printf("\\n");
    while (L) { LNode *t = L; L = L->next; free(t); }
    return 0;
}`
  },
  {
    id: 'ldedup',
    cat: 'list',
    title: '单链表去重（有序 & 无序）',
    ref: '第 2 章 2.3 · 书 P30 · 机考必会清单',
    desc: '有序链表相邻比较 O(n) 去重；无序链表保留首次出现元素（双重循环 O(n²) 或标记数组 O(n)）。',
    points: [
      '有序去重：p 指向当前保留结点，若 p->data == p->next->data 则删去 p->next，p 不后移',
      '无序去重：若值域较小（如 |data| ≤ 10000），可用 visited 数组将复杂度降至 O(n)'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

typedef struct LNode {
    int data;
    struct LNode *next;
} LNode, *LinkList;

/* 有序单链表去重 O(n) */
void DedupSorted(LinkList L) {
    LNode *p = L->next;
    while (p && p->next) {
        if (p->data == p->next->data) {
            LNode *q = p->next;
            p->next = q->next;
            free(q);
        } else {
            p = p->next;
        }
    }
}

/* 无序单链表去重 O(n^2)，不依赖值域范围 */
void DedupUnsorted(LinkList L) {
    for (LNode *p = L->next; p; p = p->next) {
        LNode *prev = p;
        while (prev->next) {
            if (prev->next->data == p->data) {
                LNode *q = prev->next;
                prev->next = q->next;
                free(q);
            } else {
                prev = prev->next;
            }
        }
    }
}

int main(void) {
    int a[] = {4, 2, 4, 3, 2, 1};
    LinkList L = (LinkList)malloc(sizeof(LNode));
    LNode *r = L;
    for (int i = 0; i < 6; i++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = a[i]; s->next = NULL; r->next = s; r = s;
    }
    DedupUnsorted(L);
    for (LNode *p = L->next; p; p = p->next) printf("%d ", p->data);
    printf("\\n");
    while (L) { LNode *t = L; L = L->next; free(t); }
    return 0;
}`
  },
  {
    id: 'josephus',
    cat: 'list',
    title: '循环链表：约瑟夫环（Josephus）',
    ref: '第 2 章 2.3.2 · 书 P35 · 机考必会清单',
    desc: 'n 个人围成一圈，从 1 开始报数，数到 m 的人出列，利用不带头结点的单向循环链表模拟完整出列次序。',
    points: [
      '初始化时令尾结点 rear->next = head，使前驱指针 prev 初始指向尾结点，兼容 m = 1 的边界情况',
      '若只求最后幸存者编号（0-based），可用递推公式 f(n) = (f(n-1) + m) % n'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int id;
    struct Node *next;
} Node;

void Josephus(int n, int m) {
    if (n <= 0 || m <= 0) return;
    Node *head = NULL, *rear = NULL;
    for (int i = 1; i <= n; i++) {
        Node *s = (Node *)malloc(sizeof(Node));
        s->id = i;
        if (!head) head = s;
        else rear->next = s;
        rear = s;
    }
    rear->next = head; /* 首尾相连构成循环链表 */

    Node *prev = rear, *cur = head;
    printf("Order: ");
    for (int cnt = 0; cnt < n; cnt++) {
        for (int step = 1; step < m; step++) {
            prev = cur;
            cur = cur->next;
        }
        printf("%d ", cur->id);
        prev->next = cur->next;
        Node *del = cur;
        cur = cur->next;
        free(del);
    }
    printf("\\n");
}

int main(void) {
    Josephus(7, 3); /* 输出: 3 6 2 7 5 1 4 */
    return 0;
}`
  },
  {
    id: 'dlist',
    cat: 'list',
    title: '双向循环链表的插入与删除',
    ref: '第 2 章 2.3.3 · 书 P35–38 · Day II',
    desc: '严蔚敏教材带头结点双向循环链表：在结点 p 之前插入 s，以及删除结点 p 的四步/两步指针修改口诀。',
    points: [
      '插入顺序口诀（先连新结点两臂，再改原前驱/当前结点）：s->prior = p->prior; s->next = p; p->prior->next = s; p->prior = s;',
      '删除结点 p：p->prior->next = p->next; p->next->prior = p->prior; free(p);'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

typedef struct DuLNode {
    int data;
    struct DuLNode *prior, *next;
} DuLNode, *DuLinkList;

DuLinkList InitDuList(void) {
    DuLinkList L = (DuLinkList)malloc(sizeof(DuLNode));
    L->prior = L->next = L;
    return L;
}

/* 在结点 p 之前插入值为 e 的新结点 */
void InsertBefore(DuLNode *p, int e) {
    DuLNode *s = (DuLNode *)malloc(sizeof(DuLNode));
    s->data = e;
    s->prior = p->prior;
    s->next = p;
    p->prior->next = s;
    p->prior = s;
}

/* 删除结点 p（p 不能是头结点） */
int DeleteNode(DuLinkList L, DuLNode *p) {
    if (p == L) return 0;
    p->prior->next = p->next;
    p->next->prior = p->prior;
    int val = p->data;
    free(p);
    return val;
}

int main(void) {
    DuLinkList L = InitDuList();
    InsertBefore(L, 10); /* 插在头结点之前即表尾 */
    InsertBefore(L, 20);
    InsertBefore(L, 30);
    InsertBefore(L->next->next, 15); /* 在 20 之前插入 15 */
    DeleteNode(L, L->prior);         /* 删除表尾 30 */
    for (DuLNode *p = L->next; p != L; p = p->next) printf("%d ", p->data);
    printf("\\n");
    while (L->next != L) DeleteNode(L, L->next);
    free(L);
    return 0;
}`
  },

  /* ==================== 二 · 栈、队列与矩阵 ==================== */
  {
    id: 'stack',
    cat: 'stackq',
    title: '顺序栈与链栈基本操作',
    ref: '第 3 章 3.1 · 书 P44–48 · Day III',
    desc: 'top = -1 习惯的顺序栈（机考最简写法）以及不带头结点的链栈 Push / Pop / GetTop。',
    points: [
      '必须区分题干约定：top = -1 时入栈为 data[++top] = x；若 top = 0 指向栈顶下一位置则为 data[top++] = x',
      '共享栈：top0 = -1，top1 = MAXSIZE，栈满条件为 top0 + 1 == top1'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

#define MAXSIZE 100

/* 1. 顺序栈（top 初始为 -1，指向栈顶元素） */
typedef struct {
    int data[MAXSIZE];
    int top;
} SqStack;

void InitStack(SqStack *S) { S->top = -1; }
int StackEmpty(const SqStack *S) { return S->top == -1; }
int Push(SqStack *S, int x) {
    if (S->top == MAXSIZE - 1) return 0;
    S->data[++S->top] = x;
    return 1;
}
int Pop(SqStack *S, int *x) {
    if (S->top == -1) return 0;
    *x = S->data[S->top--];
    return 1;
}

/* 2. 链栈（栈顶在链头，不带头结点） */
typedef struct SNode {
    int data;
    struct SNode *next;
} SNode, *LinkStack;

void LPush(LinkStack *S, int x) {
    SNode *p = (SNode *)malloc(sizeof(SNode));
    p->data = x; p->next = *S; *S = p;
}
int LPop(LinkStack *S, int *x) {
    if (!*S) return 0;
    SNode *p = *S;
    *x = p->data; *S = p->next; free(p);
    return 1;
}

int main(void) {
    SqStack S; InitStack(&S);
    Push(&S, 10); Push(&S, 20);
    int v = 0; Pop(&S, &v);
    printf("SqStack pop=%d\\n", v);

    LinkStack LS = NULL;
    LPush(&LS, 42); LPop(&LS, &v);
    printf("LinkStack pop=%d\\n", v);
    return 0;
}`
  },
  {
    id: 'bracket',
    cat: 'stackq',
    title: '括号匹配的检验（LeetCode 20）',
    ref: '第 3 章 3.2.2 · 书 P49 · Day III',
    desc: '检验表达式中 ()、[]、{} 是否正确配对嵌套，覆盖右括号多余、类型不匹配、左括号剩余三种失败情形。',
    points: [
      '遇到左括号入栈；遇到右括号若栈空或栈顶不匹配立即返回失败',
      '扫描结束后必须检查栈是否为空（防止 "(((" 误判通过）'
    ],
    code: `#include <stdio.h>
#include <string.h>

int IsValidBrackets(const char *s) {
    int n = (int)strlen(s);
    char stk[1024];
    int top = -1;
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') {
            stk[++top] = c;
        } else if (c == ')' || c == ']' || c == '}') {
            if (top < 0) return 0; /* 右括号多余 */
            char open = stk[top--];
            if ((c == ')' && open != '(') ||
                (c == ']' && open != '[') ||
                (c == '}' && open != '{')) return 0;
        }
    }
    return top == -1; /* 左括号是否全部匹配完毕 */
}

int main(void) {
    printf("{[()]} -> %d\\n", IsValidBrackets("{[()]}"));
    printf("([)]   -> %d\\n", IsValidBrackets("([)]"));
    printf("((()   -> %d\\n", IsValidBrackets("((()"));
    return 0;
}`
  },
  {
    id: 'expr',
    cat: 'stackq',
    title: '中缀转后缀表达式并求值',
    ref: '第 3 章 3.2.5 · 书 P52–54 · Day III',
    desc: '支持多位数与括号的四则运算：先将中缀表达式转为逆波兰（后缀）表达式，再用操作数栈求值。',
    points: [
      '转后缀：遇到运算符时，弹出栈顶所有优先级 >= 当前运算符的符号（左结合），直到栈空或遇到左括号',
      '后缀求值：弹出两个数时，先弹出的是右操作数 b，后弹出的是左操作数 a，计算 a op b（减法和除法顺序不能反！）'
    ],
    code: `#include <stdio.h>
#include <ctype.h>
#include <stdlib.h>

int Prec(char op) {
    if (op == '+' || op == '-') return 1;
    if (op == '*' || op == '/') return 2;
    return 0;
}

/* 中缀转后缀（token 之间以空格分隔），同时可直接求值 */
void InfixToPostfix(const char *in, char *out) {
    char ops[256];
    int top = -1, k = 0;
    for (int i = 0; in[i]; ) {
        if (isspace((unsigned char)in[i])) { i++; continue; }
        if (isdigit((unsigned char)in[i])) {
            while (isdigit((unsigned char)in[i])) out[k++] = in[i++];
            out[k++] = ' ';
        } else if (in[i] == '(') {
            ops[++top] = in[i++];
        } else if (in[i] == ')') {
            while (top >= 0 && ops[top] != '(') { out[k++] = ops[top--]; out[k++] = ' '; }
            if (top >= 0) top--; /* 弹出 '(' */
            i++;
        } else {
            char c = in[i++];
            while (top >= 0 && Prec(ops[top]) >= Prec(c)) {
                out[k++] = ops[top--]; out[k++] = ' ';
            }
            ops[++top] = c;
        }
    }
    while (top >= 0) { out[k++] = ops[top--]; out[k++] = ' '; }
    out[k] = '\\0';
}

/* 后缀表达式求值 */
long long EvalPostfix(const char *post) {
    long long stk[256];
    int top = -1;
    for (int i = 0; post[i]; ) {
        if (isspace((unsigned char)post[i])) { i++; continue; }
        if (isdigit((unsigned char)post[i])) {
            long long num = 0;
            while (isdigit((unsigned char)post[i])) num = num * 10 + (post[i++] - '0');
            stk[++top] = num;
        } else {
            long long b = stk[top--], a = stk[top--];
            switch (post[i++]) {
                case '+': stk[++top] = a + b; break;
                case '-': stk[++top] = a - b; break;
                case '*': stk[++top] = a * b; break;
                case '/': stk[++top] = a / b; break;
            }
        }
    }
    return stk[top];
}

int main(void) {
    const char *expr = "12 + (3 * 4 - 2) / 5";
    char post[512];
    InfixToPostfix(expr, post);
    printf("Postfix: %s\\nResult : %lld\\n", post, EvalPostfix(post));
    return 0;
}`
  },
  {
    id: 'baseconv',
    cat: 'stackq',
    title: '栈的应用：进制转换（十进制 → 任意进制）',
    ref: '第 3 章 3.2.1 · 书 P48 · 机考必会清单',
    desc: '除基取余、逆序输出：支持十进制非负整数转换为 2 ~ 16 任意进制（特别处理 n = 0 边界）。',
    points: [
      'n == 0 时循环不执行，必须单独处理输出 0（机考高频边界坑）',
      '余数 10~15 用字符表 "0123456789ABCDEF" 映射'
    ],
    code: `#include <stdio.h>

void ConvertBase(unsigned int n, unsigned int base) {
    const char digits[] = "0123456789ABCDEF";
    char stk[64];
    int top = -1;
    if (n == 0) {
        printf("0\\n");
        return;
    }
    while (n > 0) {
        stk[++top] = digits[n % base];
        n /= base;
    }
    while (top >= 0) putchar(stk[top--]);
    putchar('\\n');
}

int main(void) {
    ConvertBase(0, 2);
    ConvertBase(1348, 8);   /* 严蔚敏书例：2504 */
    ConvertBase(255, 16);   /* FF */
    return 0;
}`
  },
  {
    id: 'cqueue',
    cat: 'stackq',
    title: '循环队列（判空、判满、求长度）',
    ref: '第 3 章 3.4.3 · 书 P63–65 · Day III',
    desc: '少用一个存储单元区分队空与队满的循环队列标准实现（笔试与机考双必考公式）。',
    points: [
      '判空：Q.front == Q.rear；判满：(Q.rear + 1) % MAXQSIZE == Q.front',
      '队列长度公式：(Q.rear - Q.front + MAXQSIZE) % MAXQSIZE'
    ],
    code: `#include <stdio.h>

#define MAXQSIZE 6 /* 最多存放 MAXQSIZE - 1 = 5 个元素 */

typedef struct {
    int base[MAXQSIZE];
    int front, rear;
} SqQueue;

void InitQueue(SqQueue *Q) { Q->front = Q->rear = 0; }
int QueueEmpty(const SqQueue *Q) { return Q->front == Q->rear; }
int QueueLength(const SqQueue *Q) {
    return (Q->rear - Q->front + MAXQSIZE) % MAXQSIZE;
}

int EnQueue(SqQueue *Q, int e) {
    if ((Q->rear + 1) % MAXQSIZE == Q->front) return 0; /* 队满 */
    Q->base[Q->rear] = e;
    Q->rear = (Q->rear + 1) % MAXQSIZE;
    return 1;
}

int DeQueue(SqQueue *Q, int *e) {
    if (Q->front == Q->rear) return 0; /* 队空 */
    *e = Q->base[Q->front];
    Q->front = (Q->front + 1) % MAXQSIZE;
    return 1;
}

int main(void) {
    SqQueue Q; InitQueue(&Q);
    for (int i = 1; i <= 5; i++) EnQueue(&Q, i * 10);
    int x = 0; DeQueue(&Q, &x); EnQueue(&Q, 60);
    printf("Len=%d, FirstDeq=%d\\nRest: ", QueueLength(&Q), x);
    while (!QueueEmpty(&Q)) { DeQueue(&Q, &x); printf("%d ", x); }
    printf("\\n");
    return 0;
}`
  },
  {
    id: 'two_stack_q',
    cat: 'stackq',
    title: '用两个栈实现队列（LeetCode 232）',
    ref: '第 3 章 习题 · 机考必会清单',
    desc: '输入栈 inStk 负责入队，输出栈 outStk 负责出队；仅当 outStk 为空时才将 inStk 全部倒入 outStk。',
    points: [
      '每个元素最多进出 inStk 一次、进出 outStk 一次，单次操作均摊时间复杂度 O(1)',
      '切记只有 outStk 完全为空时才能倾倒 inStk，否则会破坏先进先出顺序'
    ],
    code: `#include <stdio.h>

#define CAP 128

typedef struct {
    int inStk[CAP], outStk[CAP];
    int inTop, outTop;
} MyQueue;

void QInit(MyQueue *q) { q->inTop = q->outTop = -1; }

static void Transfer(MyQueue *q) {
    if (q->outTop == -1) {
        while (q->inTop >= 0)
            q->outStk[++q->outTop] = q->inStk[q->inTop--];
    }
}

void QPush(MyQueue *q, int x) { q->inStk[++q->inTop] = x; }

int QPop(MyQueue *q, int *x) {
    Transfer(q);
    if (q->outTop == -1) return 0;
    *x = q->outStk[q->outTop--];
    return 1;
}

int QEmpty(const MyQueue *q) { return q->inTop == -1 && q->outTop == -1; }

int main(void) {
    MyQueue q; QInit(&q);
    QPush(&q, 1); QPush(&q, 2);
    int v = 0; QPop(&q, &v); printf("%d ", v);
    QPush(&q, 3);
    while (!QEmpty(&q)) { QPop(&q, &v); printf("%d ", v); }
    printf("\\n");
    return 0;
}`
  },
  {
    id: 'sparse',
    cat: 'stackq',
    title: '稀疏矩阵三元组快速转置',
    ref: '第 5 章 算法 5.2 · 书 P98–100 · Day V',
    desc: '统计原矩阵每列非零元个数 num[col] 及转置后每行起始位置 cpot[col]，一趟扫描直接定位 O(nu + tu)。',
    points: [
      '递推公式：cpot[1] = 1；cpot[col] = cpot[col - 1] + num[col - 1] (2 <= col <= M.nu)',
      '每放置一个元素后令 cpot[col]++，即可指向该列下一个非零元在转置表中的位置'
    ],
    code: `#include <stdio.h>

#define MAXSIZE 100
#define MAXCOL  50

typedef struct {
    int i, j, e; /* 行下标、列下标（1-based）、值 */
} Triple;

typedef struct {
    Triple data[MAXSIZE + 1]; /* data[1..tu] 存放三元组 */
    int mu, nu, tu;           /* 行数、列数、非零元个数 */
} TSMatrix;

void FastTransposeSMatrix(const TSMatrix *M, TSMatrix *T) {
    int num[MAXCOL + 1] = {0}, cpot[MAXCOL + 1] = {0};
    T->mu = M->nu; T->nu = M->mu; T->tu = M->tu;
    if (T->tu == 0) return;

    for (int t = 1; t <= M->tu; t++) num[M->data[t].j]++;
    cpot[1] = 1;
    for (int col = 2; col <= M->nu; col++)
        cpot[col] = cpot[col - 1] + num[col - 1];

    for (int p = 1; p <= M->tu; p++) {
        int col = M->data[p].j;
        int q = cpot[col]++;
        T->data[q].i = M->data[p].j;
        T->data[q].j = M->data[p].i;
        T->data[q].e = M->data[p].e;
    }
}

int main(void) {
    TSMatrix M = { .mu = 3, .nu = 4, .tu = 4 };
    M.data[1] = (Triple){1, 2, 12};
    M.data[2] = (Triple){1, 3, 9};
    M.data[3] = (Triple){3, 1, -3};
    M.data[4] = (Triple){3, 4, 14};
    TSMatrix T;
    FastTransposeSMatrix(&M, &T);
    for (int k = 1; k <= T.tu; k++)
        printf("(%d,%d)=%d\\n", T.data[k].i, T.data[k].j, T.data[k].e);
    return 0;
}`
  },

  /* ==================== 三 · 串匹配 ==================== */
  {
    id: 'kmp',
    cat: 'str',
    title: 'BF 算法与 KMP 算法（含 next 与 nextval）',
    ref: '第 4 章 4.3 · 书 P79–84 · Day IV',
    desc: '完整实现 0-based C 字符串下的朴素 BF、KMP 的 next 数组、改进 nextval 数组及主匹配过程，并打印表格方便核对手算。',
    points: [
      '0-based 下 next[0] = -1；严蔚敏教材 1-based 下 next[1] = 0，两者满足 next_书[j] = next_0[j-1] + 1',
      '求 nextval：若 pat[i] == pat[j]，则 nextval[i] = nextval[j]，否则 nextval[i] = j'
    ],
    code: `#include <stdio.h>
#include <string.h>

/* 1. 朴素 BF 模式匹配 O(n*m) */
int IndexBF(const char *s, const char *p) {
    int n = (int)strlen(s), m = (int)strlen(p);
    int i = 0, j = 0;
    while (i < n && j < m) {
        if (s[i] == p[j]) { i++; j++; }
        else { i = i - j + 1; j = 0; }
    }
    return j == m ? i - m : -1;
}

/* 2. 求 0-based next 数组 */
void GetNext(const char *p, int next[]) {
    int m = (int)strlen(p), i = 0, j = -1;
    next[0] = -1;
    while (i < m - 1) {
        if (j == -1 || p[i] == p[j]) {
            i++; j++;
            next[i] = j;
        } else {
            j = next[j];
        }
    }
}

/* 3. 求改进的 0-based nextval 数组 */
void GetNextVal(const char *p, int nextval[]) {
    int m = (int)strlen(p), i = 0, j = -1;
    nextval[0] = -1;
    while (i < m - 1) {
        if (j == -1 || p[i] == p[j]) {
            i++; j++;
            nextval[i] = (p[i] != p[j]) ? j : nextval[j];
        } else {
            j = nextval[j];
        }
    }
}

/* 4. KMP 匹配：主串指针 i 永不回溯 O(n + m) */
int IndexKMP(const char *s, const char *p, const int next[]) {
    int n = (int)strlen(s), m = (int)strlen(p);
    int i = 0, j = 0;
    while (i < n && j < m) {
        if (j == -1 || s[i] == p[j]) { i++; j++; }
        else j = next[j];
    }
    return j == m ? i - m : -1;
}

int main(void) {
    const char *s = "ababcabcacbab", *p = "abcac";
    int next[32], nextval[32];
    GetNext(p, next);
    GetNextVal(p, nextval);
    printf("BF=%d, KMP=%d\\n1-based next   : ", IndexBF(s, p), IndexKMP(s, p, nextval));
    for (int i = 0; p[i]; i++) printf("%d ", next[i] + 1);
    printf("\\n1-based nextval: ");
    for (int i = 0; p[i]; i++) printf("%d ", nextval[i] + 1);
    printf("\\n");
    return 0;
}`
  },

  /* ==================== 四 · 树与二叉树 ==================== */
  {
    id: 'btcreate',
    cat: 'tree',
    title: '先序带 # 建二叉树 & 三种递归遍历',
    ref: '第 6 章 算法 6.4 · 书 P131 · Day VI & Day XX',
    desc: '按扩展先序序列（如 "ABD##E##CF###"）递归建立二叉链表，并输出先序、中序、后序遍历序列。',
    points: [
      '空子树用 # 占位后，仅凭扩展先序序列即可唯一确定一棵二叉树',
      '读入字符若含空格或换行，可用 scanf(" %c", &ch) 自动跳过空白字符'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

typedef struct BiTNode {
    char data;
    struct BiTNode *lchild, *rchild;
} BiTNode, *BiTree;

/* 从字符串流 *s 按扩展先序建树（机考读 stdin 可改为 scanf(" %c", &ch)） */
BiTree CreateBiTree(const char **s) {
    char ch = *(*s)++;
    if (ch == '\\0' || ch == '#') return NULL;
    BiTree T = (BiTree)malloc(sizeof(BiTNode));
    T->data = ch;
    T->lchild = CreateBiTree(s);
    T->rchild = CreateBiTree(s);
    return T;
}

void PreOrder(BiTree T) {
    if (!T) return;
    putchar(T->data); PreOrder(T->lchild); PreOrder(T->rchild);
}
void InOrder(BiTree T) {
    if (!T) return;
    InOrder(T->lchild); putchar(T->data); InOrder(T->rchild);
}
void PostOrder(BiTree T) {
    if (!T) return;
    PostOrder(T->lchild); PostOrder(T->rchild); putchar(T->data);
}
void FreeTree(BiTree T) {
    if (!T) return;
    FreeTree(T->lchild); FreeTree(T->rchild); free(T);
}

int main(void) {
    const char *seq = "ABD##E##CF###";
    BiTree T = CreateBiTree(&seq);
    printf("Pre : "); PreOrder(T);
    printf("\\nIn  : "); InOrder(T);
    printf("\\nPost: "); PostOrder(T);
    printf("\\n");
    FreeTree(T);
    return 0;
}`
  },
  {
    id: 'btnonrec',
    cat: 'tree',
    title: '二叉树先序、中序、后序非递归遍历',
    ref: '第 6 章 6.3.1 · 书 P130–131 · Day VI',
    desc: '显式栈实现三种非递归遍历，其中后序遍历采用 prev 指针记录刚访问过的右子树，无需标记数组。',
    points: [
      '先序与中序框架完全一致：一路向左压栈，先序在压栈时访问，中序在弹栈时访问后转向右子树',
      '后序弹栈条件：栈顶无右孩子，或右孩子刚被访问过（top->rchild == prev）'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

typedef struct BiTNode {
    char data;
    struct BiTNode *lchild, *rchild;
} BiTNode, *BiTree;

BiTree Build(const char **s) {
    char c = *(*s)++;
    if (!c || c == '#') return NULL;
    BiTree t = (BiTree)malloc(sizeof(BiTNode));
    t->data = c; t->lchild = Build(s); t->rchild = Build(s);
    return t;
}

void PreOrderIter(BiTree T) {
    BiTree stk[128]; int top = -1;
    BiTree p = T;
    while (p || top >= 0) {
        while (p) { putchar(p->data); stk[++top] = p; p = p->lchild; }
        p = stk[top--]->rchild;
    }
}

void InOrderIter(BiTree T) {
    BiTree stk[128]; int top = -1;
    BiTree p = T;
    while (p || top >= 0) {
        while (p) { stk[++top] = p; p = p->lchild; }
        p = stk[top--];
        putchar(p->data);
        p = p->rchild;
    }
}

void PostOrderIter(BiTree T) {
    BiTree stk[128], p = T, prev = NULL;
    int top = -1;
    while (p || top >= 0) {
        while (p) { stk[++top] = p; p = p->lchild; }
        p = stk[top];
        if (!p->rchild || p->rchild == prev) {
            putchar(p->data);
            prev = p;
            top--;
            p = NULL; /* 下一轮继续取栈顶 */
        } else {
            p = p->rchild;
        }
    }
}

void FreeTree(BiTree T) {
    if (!T) return;
    FreeTree(T->lchild); FreeTree(T->rchild); free(T);
}

int main(void) {
    const char *s = "ABD##E##CF###";
    BiTree T = Build(&s);
    printf("Pre : "); PreOrderIter(T);
    printf("\\nIn  : "); InOrderIter(T);
    printf("\\nPost: "); PostOrderIter(T);
    printf("\\n");
    FreeTree(T);
    return 0;
}`
  },
  {
    id: 'btlevel',
    cat: 'tree',
    title: '二叉树层序遍历与求最大宽度（LeetCode 102）',
    ref: '第 6 章 6.3 · 书 P129 · Day VI',
    desc: '使用数组队列按层推进：每次在循环开始前记录当前层结点数 sz = rear - front，顺带求出树的最大层宽。',
    points: [
      '分层技巧：外层 while 判队非空，内层 for (i = 0; i < sz; i++) 恰好处理完当前一整层',
      '该模板同样适用于求二叉树最小深度、每层最大值、完全二叉树判定'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

typedef struct BiTNode {
    char data;
    struct BiTNode *lchild, *rchild;
} BiTNode, *BiTree;

BiTree Build(const char **s) {
    char c = *(*s)++;
    if (!c || c == '#') return NULL;
    BiTree t = (BiTree)malloc(sizeof(BiTNode));
    t->data = c; t->lchild = Build(s); t->rchild = Build(s);
    return t;
}

int LevelOrderAndWidth(BiTree T) {
    if (!T) return 0;
    BiTree q[256];
    int front = 0, rear = 0, maxWidth = 0;
    q[rear++] = T;
    while (front < rear) {
        int sz = rear - front; /* 当前层结点个数 */
        if (sz > maxWidth) maxWidth = sz;
        for (int i = 0; i < sz; i++) {
            BiTree u = q[front++];
            putchar(u->data);
            if (u->lchild) q[rear++] = u->lchild;
            if (u->rchild) q[rear++] = u->rchild;
        }
        putchar(' ');
    }
    return maxWidth;
}

void FreeTree(BiTree T) {
    if (!T) return;
    FreeTree(T->lchild); FreeTree(T->rchild); free(T);
}

int main(void) {
    const char *s = "ABD##E##CF##G##";
    BiTree T = Build(&s);
    int w = LevelOrderAndWidth(T);
    printf("\\nMaxWidth=%d\\n", w);
    FreeTree(T);
    return 0;
}`
  },
  {
    id: 'btstat',
    cat: 'tree',
    title: '求二叉树树高、结点总数、叶子数',
    ref: '第 6 章 6.2–6.3 · 书 P123–131 · Day VI',
    desc: '分治递归三件套：高度 = max(左高, 右高) + 1；总结点数；度为 0（叶子）与度为 2 结点统计（验证 n₀ = n₂ + 1）。',
    points: [
      '空树高度为 0，单结点高度为 1；叶子判定条件：!T->lchild && !T->rchild',
      '非空二叉树必满足性质 3：叶子数 n₀ = 度为 2 的结点数 n₂ + 1'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

typedef struct BiTNode {
    char data;
    struct BiTNode *lchild, *rchild;
} BiTNode, *BiTree;

BiTree Build(const char **s) {
    char c = *(*s)++;
    if (!c || c == '#') return NULL;
    BiTree t = (BiTree)malloc(sizeof(BiTNode));
    t->data = c; t->lchild = Build(s); t->rchild = Build(s);
    return t;
}

int TreeHeight(BiTree T) {
    if (!T) return 0;
    int hl = TreeHeight(T->lchild), hr = TreeHeight(T->rchild);
    return (hl > hr ? hl : hr) + 1;
}

int NodeCount(BiTree T) {
    return T ? 1 + NodeCount(T->lchild) + NodeCount(T->rchild) : 0;
}

int LeafCount(BiTree T) {
    if (!T) return 0;
    if (!T->lchild && !T->rchild) return 1;
    return LeafCount(T->lchild) + LeafCount(T->rchild);
}

void FreeTree(BiTree T) {
    if (!T) return;
    FreeTree(T->lchild); FreeTree(T->rchild); free(T);
}

int main(void) {
    const char *s = "ABD##E##CF###";
    BiTree T = Build(&s);
    printf("Height=%d, Nodes=%d, Leaves=%d\\n",
           TreeHeight(T), NodeCount(T), LeafCount(T));
    FreeTree(T);
    return 0;
}`
  },
  {
    id: 'btbuild',
    cat: 'tree',
    title: '由先序 + 中序序列重建二叉树（LeetCode 105）',
    ref: '第 6 章 6.3 · 书 P131 · Day VIII',
    desc: '先序首元素确定根，在中序中定位根的位置 k，得到左子树长度 leftLen，递归划分左右区间并输出后序。',
    points: [
      '只有"先序 + 中序"或"后序 + 中序"能唯一还原普通二叉树；"先序 + 后序"无法区分单孩子左右',
      '区间下标记忆：先序左子树 [preL+1 .. preL+leftLen]，先序右子树 [preL+leftLen+1 .. preR]'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct BiTNode {
    char data;
    struct BiTNode *lchild, *rchild;
} BiTNode, *BiTree;

BiTree BuildPreIn(const char *pre, int preL, int preR,
                  const char *in,  int inL,  int inR) {
    if (preL > preR) return NULL;
    char rootVal = pre[preL];
    int k = inL;
    while (k <= inR && in[k] != rootVal) k++;
    int leftLen = k - inL;

    BiTree T = (BiTree)malloc(sizeof(BiTNode));
    T->data = rootVal;
    T->lchild = BuildPreIn(pre, preL + 1, preL + leftLen, in, inL, k - 1);
    T->rchild = BuildPreIn(pre, preL + leftLen + 1, preR, in, k + 1, inR);
    return T;
}

void PostOrder(BiTree T) {
    if (!T) return;
    PostOrder(T->lchild); PostOrder(T->rchild); putchar(T->data);
}
void FreeTree(BiTree T) {
    if (!T) return;
    FreeTree(T->lchild); FreeTree(T->rchild); free(T);
}

int main(void) {
    const char *pre = "ABDECF", *in = "DBEAFC";
    int n = (int)strlen(pre);
    BiTree T = BuildPreIn(pre, 0, n - 1, in, 0, n - 1);
    printf("PostOrder: "); PostOrder(T); printf("\\n");
    FreeTree(T);
    return 0;
}`
  },
  {
    id: 'huffman',
    cat: 'tree',
    title: '哈夫曼树构造、WPL 与哈夫曼编码',
    ref: '第 6 章 算法 6.12 · 书 P144–148 · Day VIII',
    desc: '严蔚敏教材静态三叉链表 HT[1..2n-1]：每次选两个 parent == 0 且权值最小的结点合并，自叶子向根逆向求前缀编码。',
    points: [
      'n 个叶子构造的哈夫曼树共有 2n - 1 个结点，没有度为 1 的结点',
      '带权路径长度 WPL = 所有叶子权值 × 路径长度之和 = 所有非叶（分支）结点的权值之和'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <limits.h>

typedef struct {
    int weight, parent, lchild, rchild;
} HTNode;

/* 在 HT[1..k] 中选两个 parent == 0 且权值最小的下标 s1, s2 */
static void SelectTwoMin(const HTNode HT[], int k, int *s1, int *s2) {
    int m1 = INT_MAX, m2 = INT_MAX;
    *s1 = *s2 = 0;
    for (int i = 1; i <= k; i++) {
        if (HT[i].parent != 0) continue;
        if (HT[i].weight < m1) {
            m2 = m1; *s2 = *s1;
            m1 = HT[i].weight; *s1 = i;
        } else if (HT[i].weight < m2) {
            m2 = HT[i].weight; *s2 = i;
        }
    }
}

void HuffmanCoding(const int w[], int n) {
    int m = 2 * n - 1;
    HTNode *HT = (HTNode *)calloc((size_t)(m + 1), sizeof(HTNode));
    for (int i = 1; i <= n; i++) HT[i].weight = w[i - 1];

    int wpl = 0;
    for (int i = n + 1; i <= m; i++) {
        int s1, s2;
        SelectTwoMin(HT, i - 1, &s1, &s2);
        HT[s1].parent = HT[s2].parent = i;
        HT[i].lchild = s1; HT[i].rchild = s2;
        HT[i].weight = HT[s1].weight + HT[s2].weight;
        wpl += HT[i].weight;
    }
    printf("WPL = %d\\n", wpl);

    char *cd = (char *)malloc((size_t)(n + 1));
    cd[n] = '\\0';
    for (int i = 1; i <= n; i++) {
        int start = n, c = i, f = HT[i].parent;
        while (f != 0) {
            cd[--start] = (HT[f].lchild == c) ? '0' : '1';
            c = f; f = HT[f].parent;
        }
        printf("w=%2d : %s\\n", HT[i].weight, &cd[start]);
    }
    free(cd);
    free(HT);
}

int main(void) {
    int w[] = {5, 29, 7, 8, 14, 23, 3, 11}; /* 严蔚敏书例 6-2 */
    HuffmanCoding(w, 8);
    return 0;
}`
  },
  {
    id: 'bst',
    cat: 'tree',
    title: '二叉排序树（BST）的查找、插入与删除',
    ref: '第 9 章 9.2.1 · 书 P227–232 · Day XII',
    desc: 'BST 完整增删查：重点掌握删除左右子树均非空结点时，用直接前驱（左子树最大值）或直接后继替换的写法。',
    points: [
      'BST 的中序遍历序列严格递增有序',
      '删除度为 2 的结点 p：找左子树最右结点 s（直接前驱），令 p->key = s->key，转化为删除至多只有一个孩子的 s'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

typedef struct BSTNode {
    int key;
    struct BSTNode *lchild, *rchild;
} BSTNode, *BSTree;

BSTNode *BSTSearch(BSTree T, int key) {
    while (T && T->key != key)
        T = (key < T->key) ? T->lchild : T->rchild;
    return T;
}

BSTree BSTInsert(BSTree T, int key) {
    if (!T) {
        T = (BSTree)malloc(sizeof(BSTNode));
        T->key = key; T->lchild = T->rchild = NULL;
    } else if (key < T->key) {
        T->lchild = BSTInsert(T->lchild, key);
    } else if (key > T->key) {
        T->rchild = BSTInsert(T->rchild, key);
    }
    return T;
}

BSTree BSTDelete(BSTree T, int key) {
    if (!T) return NULL;
    if (key < T->key) {
        T->lchild = BSTDelete(T->lchild, key);
    } else if (key > T->key) {
        T->rchild = BSTDelete(T->rchild, key);
    } else {
        if (!T->lchild) {
            BSTNode *r = T->rchild; free(T); return r;
        } else if (!T->rchild) {
            BSTNode *l = T->lchild; free(T); return l;
        } else {
            /* 左右均非空：找左子树最大结点（直接前驱） */
            BSTNode *s = T->lchild;
            while (s->rchild) s = s->rchild;
            T->key = s->key;
            T->lchild = BSTDelete(T->lchild, s->key);
        }
    }
    return T;
}

void InOrder(BSTree T) {
    if (!T) return;
    InOrder(T->lchild); printf("%d ", T->key); InOrder(T->rchild);
}
void FreeBST(BSTree T) {
    if (!T) return;
    FreeBST(T->lchild); FreeBST(T->rchild); free(T);
}

int main(void) {
    int a[] = {45, 24, 53, 45, 12, 28, 90};
    BSTree T = NULL;
    for (int i = 0; i < 7; i++) T = BSTInsert(T, a[i]);
    T = BSTDelete(T, 24);
    printf("Find(28)=%d\\nInOrder: ", BSTSearch(T, 28) != NULL);
    InOrder(T); printf("\\n");
    FreeBST(T);
    return 0;
}`
  },
  {
    id: 'avl',
    cat: 'tree',
    title: '平衡二叉树（AVL）插入与 LL/RR/LR/RL 四种旋转',
    ref: '第 9 章 9.2.1 · 书 P233–238 · Day XII',
    desc: '维护结点高度并实时检测平衡因子 BF = hl - hr，封装右旋（LL）、左旋（RR）、先左后右（LR）、先右后左（RL）四种失衡调整。',
    points: [
      'LL 型（左孩子的左子树过高）：单向右旋；RR 型（右孩子的右子树过高）：单向左旋',
      'LR 型：先对左孩子左旋化为 LL，再对根右旋；RL 型：先对右孩子右旋化为 RR，再对根左旋'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode {
    int key, height;
    struct AVLNode *l, *r;
} AVLNode;

static int H(AVLNode *t) { return t ? t->height : 0; }
static int Max(int a, int b) { return a > b ? a : b; }
static void Upd(AVLNode *t) { t->height = Max(H(t->l), H(t->r)) + 1; }

/* LL 失衡：单向右旋 */
static AVLNode *RotateRight(AVLNode *y) {
    AVLNode *x = y->l;
    y->l = x->r;
    x->r = y;
    Upd(y); Upd(x);
    return x;
}

/* RR 失衡：单向左旋 */
static AVLNode *RotateLeft(AVLNode *x) {
    AVLNode *y = x->r;
    x->r = y->l;
    y->l = x;
    Upd(x); Upd(y);
    return y;
}

AVLNode *AVLInsert(AVLNode *t, int key) {
    if (!t) {
        t = (AVLNode *)malloc(sizeof(AVLNode));
        t->key = key; t->height = 1; t->l = t->r = NULL;
        return t;
    }
    if (key < t->key) t->l = AVLInsert(t->l, key);
    else if (key > t->key) t->r = AVLInsert(t->r, key);
    else return t;

    Upd(t);
    int bf = H(t->l) - H(t->r);
    if (bf > 1 && key < t->l->key)  return RotateRight(t);                    /* LL */
    if (bf < -1 && key > t->r->key) return RotateLeft(t);                     /* RR */
    if (bf > 1 && key > t->l->key)  { t->l = RotateLeft(t->l); return RotateRight(t); } /* LR */
    if (bf < -1 && key < t->r->key) { t->r = RotateRight(t->r); return RotateLeft(t); } /* RL */
    return t;
}

void PreOrder(AVLNode *t) {
    if (!t) return;
    printf("%d(h=%d) ", t->key, t->height);
    PreOrder(t->l); PreOrder(t->r);
}
void FreeAVL(AVLNode *t) {
    if (!t) return;
    FreeAVL(t->l); FreeAVL(t->r); free(t);
}

int main(void) {
    int a[] = {16, 3, 7, 11, 9, 26, 18, 14, 15}; /* 覆盖 LR / RL / LL / RR */
    AVLNode *root = NULL;
    for (int i = 0; i < 9; i++) root = AVLInsert(root, a[i]);
    PreOrder(root); printf("\\n");
    FreeAVL(root);
    return 0;
}`
  },

  /* ==================== 五 · 图论算法 ==================== */
  {
    id: 'gcreate',
    cat: 'graph',
    title: '图的邻接矩阵与邻接表建立',
    ref: '第 7 章 7.2 · 书 P161–164 · Day IX',
    desc: '同时给出稠密图常用的邻接矩阵 MGraph 与稀疏图/OJ 常用的链式邻接表 ALGraph（支持带权有向/无向图）。',
    points: [
      '无向图每读入一条边 (u, v, w)，需同时添加 u->v 和 v->u 两条弧',
      '邻接表头插法加边时间 O(1)，空间复杂度 O(V + E)'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

#define MAXV 50
#define INF  0x3f3f3f3f

/* 1. 邻接矩阵 */
typedef struct {
    int vexnum, arcnum;
    int edge[MAXV][MAXV];
} MGraph;

void InitMGraph(MGraph *G, int n) {
    G->vexnum = n; G->arcnum = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            G->edge[i][j] = (i == j) ? 0 : INF;
}

/* 2. 邻接表 */
typedef struct ArcNode {
    int adjvex, weight;
    struct ArcNode *nextarc;
} ArcNode;

typedef struct {
    ArcNode *firstarc;
    int vexnum, arcnum;
    ArcNode *adj[MAXV];
} ALGraph;

void InitALGraph(ALGraph *G, int n) {
    G->vexnum = n; G->arcnum = 0;
    for (int i = 0; i < n; i++) G->adj[i] = NULL;
}

void AddEdge(ALGraph *G, int u, int v, int w, int directed) {
    ArcNode *p = (ArcNode *)malloc(sizeof(ArcNode));
    p->adjvex = v; p->weight = w; p->nextarc = G->adj[u];
    G->adj[u] = p;
    if (!directed) {
        ArcNode *q = (ArcNode *)malloc(sizeof(ArcNode));
        q->adjvex = u; q->weight = w; q->nextarc = G->adj[v];
        G->adj[v] = q;
    }
    G->arcnum++;
}

void FreeALGraph(ALGraph *G) {
    for (int i = 0; i < G->vexnum; i++) {
        ArcNode *p = G->adj[i];
        while (p) { ArcNode *t = p; p = p->nextarc; free(t); }
    }
}

int main(void) {
    MGraph MG; InitMGraph(&MG, 4);
    MG.edge[0][1] = MG.edge[1][0] = 5;

    ALGraph AG; InitALGraph(&AG, 4);
    AddEdge(&AG, 0, 1, 5, 0);
    AddEdge(&AG, 0, 2, 3, 0);
    for (int u = 0; u < AG.vexnum; u++) {
        printf("%d:", u);
        for (ArcNode *p = AG.adj[u]; p; p = p->nextarc)
            printf(" ->%d(w=%d)", p->adjvex, p->weight);
        printf("\\n");
    }
    FreeALGraph(&AG);
    return 0;
}`
  },
  {
    id: 'gtraverse',
    cat: 'graph',
    title: '图的 DFS、BFS 与连通分量计数（LeetCode 200）',
    ref: '第 7 章 7.3 · 书 P167–170 · Day IX & Day XX',
    desc: '基于邻接表的深度优先搜索、广度优先搜索，并对全顶点循环统计无向图连通分量个数。',
    points: [
      'BFS 必须在顶点入队时立即置 vis[v] = 1（若出队时才标记会导致同一顶点重复入队！）',
      '图可能不连通：外层对 0..V-1 循环，调用 DFS/BFS 的总次数即为无向图的连通分量数'
    ],
    code: `#include <stdio.h>
#include <string.h>

#define MAXV 50

/* 数组模拟邻接表（链式前向星，机考零 malloc 极速写法） */
typedef struct {
    int head[MAXV], to[MAXV * 4], nxt[MAXV * 4], tot, n;
} Graph;

void GInit(Graph *g, int n) {
    g->n = n; g->tot = 0;
    memset(g->head, -1, sizeof(g->head));
}
void GAdd(Graph *g, int u, int v) {
    g->to[g->tot] = v; g->nxt[g->tot] = g->head[u]; g->head[u] = g->tot++;
}

void DFS(const Graph *g, int u, int vis[]) {
    vis[u] = 1;
    printf("%d ", u);
    for (int e = g->head[u]; e != -1; e = g->nxt[e]) {
        int v = g->to[e];
        if (!vis[v]) DFS(g, v, vis);
    }
}

void BFS(const Graph *g, int start, int vis[]) {
    int q[MAXV], front = 0, rear = 0;
    vis[start] = 1;
    q[rear++] = start;
    while (front < rear) {
        int u = q[front++];
        printf("%d ", u);
        for (int e = g->head[u]; e != -1; e = g->nxt[e]) {
            int v = g->to[e];
            if (!vis[v]) { vis[v] = 1; q[rear++] = v; }
        }
    }
}

int main(void) {
    Graph g; GInit(&g, 6);
    int edges[][2] = {{0,1},{0,2},{1,3},{4,5}}; /* 2 个连通分量 */
    for (int i = 0; i < 4; i++) {
        GAdd(&g, edges[i][0], edges[i][1]);
        GAdd(&g, edges[i][1], edges[i][0]);
    }
    int vis[MAXV] = {0}, comp = 0;
    printf("DFS: ");
    for (int i = 0; i < g.n; i++) if (!vis[i]) { comp++; DFS(&g, i, vis); }
    printf("\\nConnected Components = %d\\nBFS from 0: ", comp);
    memset(vis, 0, sizeof(vis));
    BFS(&g, 0, vis);
    printf("\\n");
    return 0;
}`
  },
  {
    id: 'prim',
    cat: 'graph',
    title: '最小生成树：Prim 算法',
    ref: '第 7 章 7.4.3 · 书 P173–175 · Day X',
    desc: '从源点加点扩张生成树：维护各顶点到已选集合 U 的最短边权 lowcost[] 与邻接点 adjvex[]，适合稠密图 O(V²)。',
    points: [
      'lowcost[v] == 0 表示顶点 v 已并入生成树集合 U',
      '每次选出最小非零 lowcost[k] 后，仅用 k 去松弛尚未加入 U 的邻接点'
    ],
    code: `#include <stdio.h>

#define MAXV 50
#define INF  0x3f3f3f3f

int Prim(int n, int cost[MAXV][MAXV], int start) {
    int lowcost[MAXV], adjvex[MAXV], total = 0;
    for (int i = 0; i < n; i++) {
        lowcost[i] = cost[start][i];
        adjvex[i] = start;
    }
    lowcost[start] = 0; /* 并入集合 U */

    for (int step = 1; step < n; step++) {
        int minW = INF, k = -1;
        for (int j = 0; j < n; j++) {
            if (lowcost[j] != 0 && lowcost[j] < minW) {
                minW = lowcost[j]; k = j;
            }
        }
        if (k == -1) return -1; /* 图不连通 */
        printf("Edge (%d, %d) w=%d\\n", adjvex[k], k, minW);
        total += minW;
        lowcost[k] = 0;
        for (int j = 0; j < n; j++) {
            if (lowcost[j] != 0 && cost[k][j] < lowcost[j]) {
                lowcost[j] = cost[k][j];
                adjvex[j] = k;
            }
        }
    }
    return total;
}

int main(void) {
    int n = 4, g[MAXV][MAXV];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) g[i][j] = (i == j) ? 0 : INF;
    g[0][1] = g[1][0] = 6; g[0][2] = g[2][0] = 1; g[0][3] = g[3][0] = 5;
    g[1][2] = g[2][1] = 5; g[2][3] = g[3][2] = 4;
    printf("MST Weight = %d\\n", Prim(n, g, 0));
    return 0;
}`
  },
  {
    id: 'kruskal',
    cat: 'graph',
    title: '最小生成树：Kruskal 算法（含并查集）',
    ref: '第 7 章 7.4.3 · 书 P175–176 · Day X',
    desc: '按边权升序排序，借助路径压缩并查集判环，选够 V - 1 条边即构成最小生成树，适合稀疏图 O(E log E)。',
    points: [
      '路径压缩并查集 Find(x)：return fa[x] == x ? x : (fa[x] = Find(fa[x])); 仅一行必须滚瓜烂熟',
      '最终若已选边数 cnt < n - 1，说明原无向图不连通，不存在生成树'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

typedef struct { int u, v, w; } Edge;

static int fa[105];
static int Find(int x) { return fa[x] == x ? x : (fa[x] = Find(fa[x])); }

static int CmpEdge(const void *a, const void *b) {
    return ((const Edge *)a)->w - ((const Edge *)b)->w;
}

int Kruskal(int n, Edge edges[], int m) {
    for (int i = 0; i < n; i++) fa[i] = i;
    qsort(edges, (size_t)m, sizeof(Edge), CmpEdge);
    int total = 0, cnt = 0;
    for (int i = 0; i < m && cnt < n - 1; i++) {
        int ru = Find(edges[i].u), rv = Find(edges[i].v);
        if (ru != rv) {
            fa[ru] = rv;
            total += edges[i].w;
            cnt++;
            printf("Edge (%d, %d) w=%d\\n", edges[i].u, edges[i].v, edges[i].w);
        }
    }
    return (cnt == n - 1) ? total : -1;
}

int main(void) {
    Edge e[] = {{0,1,6},{0,2,1},{0,3,5},{1,2,5},{2,3,4}};
    printf("MST Weight = %d\\n", Kruskal(4, e, 5));
    return 0;
}`
  },
  {
    id: 'dijkstra',
    cat: 'graph',
    title: '单源最短路径：Dijkstra 算法（LeetCode 743）',
    ref: '第 7 章 7.6.1 · 书 P187–189 · Day XI & Day XX',
    desc: '适用于非负权图的单源最短路径算法，同步记录前驱数组 pre[] 以递归还原完整最短路径。',
    points: [
      '边权非负是 Dijkstra 正确性的前提；存在负权边时不可使用',
      '手推表格同代码循环：每轮固定一个当前 dist 最小的未确定顶点 u，再用 u 松弛其余顶点'
    ],
    code: `#include <stdio.h>

#define MAXV 50
#define INF  0x3f3f3f3f

void PrintPath(const int pre[], int v) {
    if (pre[v] != -1) { PrintPath(pre, pre[v]); printf("->"); }
    printf("%d", v);
}

void Dijkstra(int n, int g[MAXV][MAXV], int src, int dist[], int pre[]) {
    int used[MAXV] = {0};
    for (int i = 0; i < n; i++) {
        dist[i] = g[src][i];
        pre[i] = (g[src][i] < INF && i != src) ? src : -1;
    }
    dist[src] = 0; used[src] = 1;

    for (int step = 1; step < n; step++) {
        int u = -1, best = INF;
        for (int i = 0; i < n; i++)
            if (!used[i] && dist[i] < best) { best = dist[i]; u = i; }
        if (u == -1) break;
        used[u] = 1;
        for (int v = 0; v < n; v++) {
            if (!used[v] && g[u][v] < INF && dist[u] + g[u][v] < dist[v]) {
                dist[v] = dist[u] + g[u][v];
                pre[v] = u;
            }
        }
    }
}

int main(void) {
    int n = 5, g[MAXV][MAXV], dist[MAXV], pre[MAXV];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) g[i][j] = (i == j) ? 0 : INF;
    g[0][1] = 10; g[0][3] = 30; g[0][4] = 100;
    g[1][2] = 50; g[2][4] = 10; g[3][2] = 20; g[3][4] = 60;
    Dijkstra(n, g, 0, dist, pre);
    for (int i = 0; i < n; i++) {
        printf("0 to %d (dist=%d): ", i, dist[i]);
        PrintPath(pre, i); printf("\\n");
    }
    return 0;
}`
  },
  {
    id: 'floyd',
    cat: 'graph',
    title: '多源最短路径：Floyd 算法',
    ref: '第 7 章 7.6.2 · 书 P190–192 · Day XI',
    desc: '三重循环动态规划求解任意两点间最短距离矩阵 D[][] 与中转顶点矩阵 path[][]，时间复杂度 O(V³)。',
    points: [
      '中转点 k 必须在最外层循环（for k -> for i -> for j），顺序写反即错！',
      '允许含负权边，但不能含负权回路'
    ],
    code: `#include <stdio.h>

#define MAXV 30
#define INF  0x3f3f3f3f

void Floyd(int n, int D[MAXV][MAXV], int path[MAXV][MAXV]) {
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) path[i][j] = -1;

    for (int k = 0; k < n; k++) {          /* k 为中转顶点，必须在最外层 */
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (D[i][k] < INF && D[k][j] < INF && D[i][k] + D[k][j] < D[i][j]) {
                    D[i][j] = D[i][k] + D[k][j];
                    path[i][j] = k;
                }
            }
        }
    }
}

void PrintMid(int path[MAXV][MAXV], int u, int v) {
    int k = path[u][v];
    if (k == -1) return;
    PrintMid(path, u, k);
    printf("->%d", k);
    PrintMid(path, k, v);
}

int main(void) {
    int n = 3, D[MAXV][MAXV] = {{0, 4, 11}, {6, 0, 2}, {3, INF, 0}}, path[MAXV][MAXV];
    Floyd(n, D, path);
    printf("D[0][2]=%d, Path: 0", D[0][2]);
    PrintMid(path, 0, 2); printf("->2\\n");
    return 0;
}`
  },
  {
    id: 'topo',
    cat: 'graph',
    title: '拓扑排序（LeetCode 207 课程表）',
    ref: '第 7 章 7.5.1 · 书 P180–182 · Day X',
    desc: '统计各顶点入度 indeg[]，将入度为 0 的顶点入队/入栈，依次删边减入度；输出顶点数 < V 即判定有向图存在环。',
    points: [
      '若题目要求字典序最小的拓扑序列，将队列换为小根优先队列即可',
      '时间复杂度 O(V + E)'
    ],
    code: `#include <stdio.h>
#include <string.h>

#define MAXV 50

typedef struct {
    int head[MAXV], to[MAXV * 4], nxt[MAXV * 4], indeg[MAXV], tot, n;
} DAG;

void DAGInit(DAG *g, int n) {
    g->n = n; g->tot = 0;
    memset(g->head, -1, sizeof(g->head));
    memset(g->indeg, 0, sizeof(g->indeg));
}
void DAGAdd(DAG *g, int u, int v) {
    g->to[g->tot] = v; g->nxt[g->tot] = g->head[u]; g->head[u] = g->tot++;
    g->indeg[v]++;
}

int TopoSort(const DAG *g, int order[]) {
    int indeg[MAXV], q[MAXV], front = 0, rear = 0, cnt = 0;
    memcpy(indeg, g->indeg, sizeof(indeg));
    for (int i = 0; i < g->n; i++)
        if (indeg[i] == 0) q[rear++] = i;

    while (front < rear) {
        int u = q[front++];
        order[cnt++] = u;
        for (int e = g->head[u]; e != -1; e = g->nxt[e]) {
            int v = g->to[e];
            if (--indeg[v] == 0) q[rear++] = v;
        }
    }
    return cnt == g->n; /* 返回 1 表示无环，0 表示有环 */
}

int main(void) {
    DAG g; DAGInit(&g, 6);
    DAGAdd(&g, 0, 1); DAGAdd(&g, 0, 2); DAGAdd(&g, 1, 3);
    DAGAdd(&g, 2, 3); DAGAdd(&g, 3, 4); DAGAdd(&g, 5, 4);
    int ord[MAXV];
    if (TopoSort(&g, ord)) {
        for (int i = 0; i < g.n; i++) printf("%d ", ord[i]);
        printf("\\n");
    }
    return 0;
}`
  },
  {
    id: 'critical',
    cat: 'graph',
    title: 'AOE 网关键路径（ve、vl、e、l 全表）',
    ref: '第 7 章 7.5.2 · 书 P183–186 · Day X–XI',
    desc: '正向拓扑序递推事件最早发生时间 ve[]，逆拓扑序回推事件最迟发生时间 vl[]，计算每条活动 e、l，输出 l - e == 0 的关键活动。',
    points: [
      've[v] = max{ ve[u] + w(u,v) }；vl[u] = min{ vl[v] - w(u,v) }（汇点 vl = ve）',
      '活动 <u, v> 的最早开始时间 e = ve[u]，最迟开始时间 l = vl[v] - w(u,v)；缩短工期必须同时缩短所有关键路径上的活动'
    ],
    code: `#include <stdio.h>
#include <string.h>

#define MAXV 50
#define INF  0x3f3f3f3f

typedef struct {
    int head[MAXV], to[200], w[200], nxt[200], indeg[MAXV], tot, n;
} AOE;

void AOEInit(AOE *g, int n) {
    g->n = n; g->tot = 0;
    memset(g->head, -1, sizeof(g->head));
    memset(g->indeg, 0, sizeof(g->indeg));
}
void AOEAdd(AOE *g, int u, int v, int w) {
    g->to[g->tot] = v; g->w[g->tot] = w;
    g->nxt[g->tot] = g->head[u]; g->head[u] = g->tot++;
    g->indeg[v]++;
}

int CriticalPath(const AOE *g) {
    int indeg[MAXV], topo[MAXV], ve[MAXV] = {0}, vl[MAXV];
    int q[MAXV], front = 0, rear = 0, cnt = 0;
    memcpy(indeg, g->indeg, sizeof(indeg));
    for (int i = 0; i < g->n; i++) if (indeg[i] == 0) q[rear++] = i;

    /* 1. 拓扑排序同时求 ve[] */
    while (front < rear) {
        int u = q[front++];
        topo[cnt++] = u;
        for (int idx = g->head[u]; idx != -1; idx = g->nxt[idx]) {
            int v = g->to[idx], weight = g->w[idx];
            if (ve[u] + weight > ve[v]) ve[v] = ve[u] + weight;
            if (--indeg[v] == 0) q[rear++] = v;
        }
    }
    if (cnt < g->n) return 0; /* 有环 */

    /* 2. 初始化 vl 为最大工期，按逆拓扑序回推 vl[] */
    int maxLen = 0;
    for (int i = 0; i < g->n; i++) if (ve[i] > maxLen) maxLen = ve[i];
    for (int i = 0; i < g->n; i++) vl[i] = maxLen;
    for (int i = cnt - 1; i >= 0; i--) {
        int u = topo[i];
        for (int idx = g->head[u]; idx != -1; idx = g->nxt[idx]) {
            int v = g->to[idx], weight = g->w[idx];
            if (vl[v] - weight < vl[u]) vl[u] = vl[v] - weight;
        }
    }

    /* 3. 求各活动 e, l 并输出关键活动 */
    printf("Project Duration = %d\\nCritical Activities:\\n", maxLen);
    for (int u = 0; u < g->n; u++) {
        for (int idx = g->head[u]; idx != -1; idx = g->nxt[idx]) {
            int v = g->to[idx], e = ve[u], l = vl[v] - g->w[idx];
            if (e == l) printf("  <%d -> %d> w=%d (e=l=%d)\\n", u, v, g->w[idx], e);
        }
    }
    return 1;
}

int main(void) {
    AOE g; AOEInit(&g, 6);
    AOEAdd(&g,0,1,3); AOEAdd(&g,0,2,2); AOEAdd(&g,1,3,2);
    AOEAdd(&g,1,4,3); AOEAdd(&g,2,3,4); AOEAdd(&g,2,5,3);
    AOEAdd(&g,3,5,2); AOEAdd(&g,4,5,1);
    CriticalPath(&g);
    return 0;
}`
  },

  /* ==================== 六 · 查找与排序 ==================== */
  {
    id: 'bsearch',
    cat: 'searchsort',
    title: '二分查找（精确查找与左边界 LowerBound）',
    ref: '第 9 章 9.1.2 · 书 P219–220 · Day XII',
    desc: '左闭右闭 [low, high] 标准折半查找，以及有重复元素时寻找第一个 >= key 位置的 LowerBound 模板。',
    points: [
      '防溢出写 mid = low + (high - low) / 2；左闭右闭循环条件为 low <= high',
      '折半查找判定树是一棵平衡二叉树，查找成功与失败最多比较 ⌊log₂n⌋ + 1 次'
    ],
    code: `#include <stdio.h>

/* 精确折半查找：找到返回下标，否则返回 -1 */
int BinarySearch(const int a[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key) return mid;
        else if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

/* 第一个 >= key 的下标（若所有元素 < key，返回 n） */
int LowerBound(const int a[], int n, int key) {
    int low = 0, high = n; /* 左闭右开 [0, n) */
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (a[mid] < key) low = mid + 1;
        else high = mid;
    }
    return low;
}

int main(void) {
    int a[] = {5, 13, 19, 21, 37, 56, 64, 75, 80, 88, 92};
    printf("Find(21)=%d, LowerBound(20)=%d\\n",
           BinarySearch(a, 11, 21), LowerBound(a, 11, 20));
    return 0;
}`
  },
  {
    id: 'hash',
    cat: 'searchsort',
    title: '哈希表：线性探测法与链地址法（含 ASL 计算）',
    ref: '第 9 章 9.3 · 书 P251–261 · Day XIII',
    desc: '同时实现除留余数法 H(k) = k % p 下的①开放定址线性探测表与②链地址法（拉链法），并演示查找成功/失败比较次数。',
    points: [
      '笔试必考：查找失败的 ASL 分母是哈希函数值域 p（即 mod p 的 p），而不是表长 m！',
      '开放定址法删除元素只能做逻辑删除标记（TOMBSTONE），不能直接置 EMPTY，否则会截断后续同义词的探测链'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

#define M     13  /* 表长 */
#define P     11  /* 除留余数质数 H(k) = k % P */
#define EMPTY (-1)

/* ============ 1. 开放定址：线性探测法 ============ */
typedef struct { int slot[M]; } OpenHash;

void OpenInit(OpenHash *H) { for (int i = 0; i < M; i++) H->slot[i] = EMPTY; }

int OpenInsert(OpenHash *H, int key) {
    int addr = key % P;
    for (int d = 0; d < M; d++) {
        int pos = (addr + d) % M;
        if (H->slot[pos] == EMPTY || H->slot[pos] == key) {
            H->slot[pos] = key;
            return d + 1; /* 返回探测次数 */
        }
    }
    return -1;
}

int OpenSearch(const OpenHash *H, int key, int *probes) {
    int addr = key % P;
    for (int d = 0; d < M; d++) {
        int pos = (addr + d) % M;
        (*probes) = d + 1;
        if (H->slot[pos] == EMPTY) return -1;
        if (H->slot[pos] == key)   return pos;
    }
    return -1;
}

/* ============ 2. 链地址法（拉链法） ============ */
typedef struct HNode { int key; struct HNode *next; } HNode;

void ChainInsert(HNode *bucket[], int key) {
    int h = key % P;
    HNode *s = (HNode *)malloc(sizeof(HNode));
    s->key = key; s->next = bucket[h]; bucket[h] = s;
}

int main(void) {
    int keys[] = {19, 14, 23, 1, 68, 20, 84, 27, 55, 11, 10, 79};
    int n = 12, sumSucc = 0;
    OpenHash H; OpenInit(&H);
    HNode *bucket[P] = {NULL};

    for (int i = 0; i < n; i++) {
        sumSucc += OpenInsert(&H, keys[i]);
        ChainInsert(bucket, keys[i]);
    }
    int sumFail = 0;
    for (int r = 0; r < P; r++) {
        int probes = 0;
        OpenSearch(&H, r + P * 100, &probes); /* 构造必不存在的同余键测失败长度 */
        sumFail += probes;
    }
    printf("Linear Probing: ASL_succ = %d/%d, ASL_fail = %d/%d\\n",
           sumSucc, n, sumFail, P);

    for (int i = 0; i < P; i++) {
        HNode *p = bucket[i];
        while (p) { HNode *t = p; p = p->next; free(t); }
    }
    return 0;
}`
  },
  {
    id: 'insort',
    cat: 'searchsort',
    title: '插入类排序：直接插入、折半插入、希尔排序',
    ref: '第 10 章 10.2 · 书 P265–272 · Day XIV',
    desc: '直接插入排序（稳定 O(n²)）、折半插入排序（减少比较次数但移动次数不变）及希尔缩小增量排序（不稳定）。',
    points: [
      '直接插入在序列基本有序时接近 O(n)，元素后移时从后往前扫描',
      '希尔排序各组内部交替进行直接插入，跨步交换导致不稳定；最后一趟增量必须 d = 1'
    ],
    code: `#include <stdio.h>

/* 1. 直接插入排序（稳定） */
void InsertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        if (a[i] < a[i - 1]) {
            int tmp = a[i], j = i - 1;
            for (; j >= 0 && a[j] > tmp; j--) a[j + 1] = a[j];
            a[j + 1] = tmp;
        }
    }
}

/* 2. 折半插入排序（稳定） */
void BInsertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int tmp = a[i], low = 0, high = i - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (a[mid] > tmp) high = mid - 1;
            else low = mid + 1; /* 相等时插在右边以保持稳定性 */
        }
        for (int j = i - 1; j >= high + 1; j--) a[j + 1] = a[j];
        a[high + 1] = tmp;
    }
}

/* 3. 希尔排序（不稳定） */
void ShellSort(int a[], int n) {
    for (int d = n / 2; d >= 1; d /= 2) {
        for (int i = d; i < n; i++) {
            int tmp = a[i], j = i - d;
            for (; j >= 0 && a[j] > tmp; j -= d) a[j + d] = a[j];
            a[j + d] = tmp;
        }
    }
}

int main(void) {
    int a[] = {49, 38, 65, 97, 76, 13, 27, 49};
    ShellSort(a, 8);
    int b[] = {49, 38, 65, 97, 76, 13, 27};
    InsertionSort(b, 7);
    int c[] = {9, 5, 2, 7, 1};
    BInsertionSort(c, 5);
    for (int i = 0; i < 8; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`
  },
  {
    id: 'qsort',
    cat: 'searchsort',
    title: '交换类排序：冒泡排序与快速排序',
    ref: '第 10 章 10.3 · 书 P272–276 · Day XIV & Day XX',
    desc: '带 swapped 提前退出标志的冒泡排序，以及严蔚敏教材经典的挖坑填数 Partition 快速排序（笔试一趟手推同款逻辑）。',
    points: [
      '严蔚敏 Partition：取 pivot = a[low]，必须先从右端 high 向左找 < pivot，再从左端 low 向右找 > pivot',
      '每趟 Partition 结束后，枢轴 pivot 必然落到其最终排好序的位置上；平均空间复杂度 O(log n) 来自递归栈'
    ],
    code: `#include <stdio.h>

/* 1. 冒泡排序（稳定，一趟无交换提前结束） */
void BubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}

/* 2. 快速排序：严蔚敏标准挖坑划分（与笔试手推每一趟结果完全一致） */
int Partition(int a[], int low, int high) {
    int pivot = a[low];
    while (low < high) {
        while (low < high && a[high] >= pivot) high--;
        a[low] = a[high];
        while (low < high && a[low] <= pivot) low++;
        a[high] = a[low];
    }
    a[low] = pivot;
    return low;
}

void QuickSort(int a[], int low, int high) {
    if (low < high) {
        int p = Partition(a, low, high);
        QuickSort(a, low, p - 1);
        QuickSort(a, p + 1, high);
    }
}

int main(void) {
    int a[] = {49, 38, 65, 97, 76, 13, 27, 49};
    QuickSort(a, 0, 7);
    int b[] = {5, 1, 4, 2, 8};
    BubbleSort(b, 5);
    for (int i = 0; i < 8; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`
  },
  {
    id: 'heapsort',
    cat: 'searchsort',
    title: '选择类排序：简单选择排序与堆排序',
    ref: '第 10 章 10.4 · 书 P277–282 · Day XV',
    desc: '简单选择排序及 0-based 大根堆排序（SiftDown 筛选建堆 O(n) + 逐个交换堆顶调整 O(n log n)，原地 O(1) 空间）。',
    points: [
      '0-based 下标 i 的左孩子为 2*i + 1，右孩子为 2*i + 2，最后一个非终端结点为 n/2 - 1（1-based 下为 ⌊n/2⌋）',
      '升序排序建大根堆，降序排序建小根堆；堆排序在最坏情况下仍保证 O(n log n)'
    ],
    code: `#include <stdio.h>

/* 1. 简单选择排序（不稳定，比较次数恒为 n(n-1)/2） */
void SelectSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[minIdx]) minIdx = j;
        if (minIdx != i) { int t = a[i]; a[i] = a[minIdx]; a[minIdx] = t; }
    }
}

/* 2. 大根堆向下筛选：调整 a[s..end] 为大根堆 */
void HeapAdjust(int a[], int s, int end) {
    int rc = a[s];
    for (int j = 2 * s + 1; j <= end; j = 2 * j + 1) {
        if (j < end && a[j] < a[j + 1]) j++; /* 指向较大的孩子 */
        if (rc >= a[j]) break;
        a[s] = a[j];
        s = j;
    }
    a[s] = rc;
}

void HeapSort(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) HeapAdjust(a, i, n - 1); /* 初始建堆 */
    for (int i = n - 1; i > 0; i--) {
        int t = a[0]; a[0] = a[i]; a[i] = t; /* 堆顶最大值换到末尾 */
        HeapAdjust(a, 0, i - 1);
    }
}

int main(void) {
    int a[] = {49, 38, 65, 97, 76, 13, 27, 49};
    HeapSort(a, 8);
    int b[] = {3, 1, 2}; SelectSort(b, 3);
    for (int i = 0; i < 8; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`
  },
  {
    id: 'mergesort',
    cat: 'searchsort',
    title: '二路归并排序（及求逆序对扩展）',
    ref: '第 10 章 10.5 · 书 P283–284 · Day XV',
    desc: '一次性分配辅助数组 tmp[] 的二路归并排序：稳定、时间恒为 O(n log n)，顺带统计序列逆序对个数。',
    points: [
      '合并时条件写 a[i] <= a[j]（带等号！）才能保证归并排序的稳定性',
      '当 a[i] > a[j] 时，左半区间 [i..mid] 共 mid - i + 1 个元素均与 a[j] 构成逆序对'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

static long long MergeSortRec(int a[], int tmp[], int l, int r) {
    if (l >= r) return 0;
    int mid = l + (r - l) / 2;
    long long inv = MergeSortRec(a, tmp, l, mid) + MergeSortRec(a, tmp, mid + 1, r);

    int i = l, j = mid + 1, k = l;
    while (i <= mid && j <= r) {
        if (a[i] <= a[j]) tmp[k++] = a[i++];
        else { tmp[k++] = a[j++]; inv += (mid - i + 1); }
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= r)   tmp[k++] = a[j++];
    for (int p = l; p <= r; p++) a[p] = tmp[p];
    return inv;
}

long long MergeSort(int a[], int n) {
    int *tmp = (int *)malloc((size_t)n * sizeof(int));
    long long inv = MergeSortRec(a, tmp, 0, n - 1);
    free(tmp);
    return inv;
}

int main(void) {
    int a[] = {49, 38, 65, 97, 76, 13, 27};
    long long inv = MergeSort(a, 7);
    for (int i = 0; i < 7; i++) printf("%d ", a[i]);
    printf("(Inversions=%lld)\\n", inv);
    return 0;
}`
  },
  {
    id: 'radix',
    cat: 'searchsort',
    title: '基数排序（LSD 最低位优先：分配与收集）',
    ref: '第 10 章 10.6 · 书 P284–288 · Day XV',
    desc: '从个位到最高位共进行 d 趟稳定的按位"分配 + 收集"，不通过关键字比较实现排序，时间 O(d(n + r))。',
    points: [
      '收集时按桶 0..9 先进先出（前缀和计数从后往前填 buf[] 可严格保持每一趟的稳定性）',
      '空间复杂度：数组桶实现为 O(n + r)，静态链表实现队列头尾指针为 O(r)'
    ],
    code: `#include <stdio.h>
#include <stdlib.h>

void RadixSort(int a[], int n) {
    if (n <= 1) return;
    int maxVal = a[0];
    for (int i = 1; i < n; i++) if (a[i] > maxVal) maxVal = a[i];

    int *buf = (int *)malloc((size_t)n * sizeof(int));
    for (long long exp = 1; maxVal / exp > 0; exp *= 10) {
        int cnt[10] = {0};
        for (int i = 0; i < n; i++) cnt[(a[i] / exp) % 10]++;
        for (int r = 1; r < 10; r++) cnt[r] += cnt[r - 1];
        /* 逆序扫描保持同桶元素的相对先后顺序（稳定性关键！） */
        for (int i = n - 1; i >= 0; i--) {
            int digit = (a[i] / exp) % 10;
            buf[--cnt[digit]] = a[i];
        }
        for (int i = 0; i < n; i++) a[i] = buf[i];
    }
    free(buf);
}

int main(void) {
    int a[] = {278, 109, 63, 930, 589, 184, 505, 269, 8, 83};
    RadixSort(a, 10);
    for (int i = 0; i < 10; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`
  }
];



/* =========================================================================
   PART I-B · 7 天极限冲刺计划（12/27 战前夜 + 12/28 – 1/3 · 纯 C 机考版）
   ========================================================================= */

const PHASES_7D = [
  { week: 1, roman: 'I', label: '阶段 I · 前2日', title: '速通基底', latin: 'Celeritas', dates: '12/27夜 – 12/29',
    goal: '今晚纯C环境就绪；数据结构速通线性结构 + 树与哈夫曼；数电锁死卡诺图化简 + 74138/74151 组合大题；盲敲前 6 组纯C救命模板' },
  { week: 2, roman: 'II', label: '阶段 II · 中3日', title: '重装攻坚', latin: 'Impetus Maximus', dates: '12/30 – 1/1',
    goal: '数据结构手推图论6大算法 + 查找全章 + 8种排序；数电突破触发器波形 + 时序分析/设计 + 74161计数器 + 555/DAC/存储；盲敲后 9 组纯C模板 + 机考#1' },
  { week: 3, roman: 'III', label: '阶段 III · 后2日', title: '全真决战', latin: 'Victoria', dates: '1/2 – 1/3',
    goal: '双科限时全真模拟 × 2 轮查漏 + 纯C限时机考 #2 + 考前两张保命纸与 6 大核心纯 C 骨架闭卷默写定型' }
];

const STRATEGY_7D = {
  科目: '数据结构（严蔚敏 C 语言版，笔试 + 纯 C 机考） · 数字电子技术（江晓安、周慧鑫，笔试）',
  alloc: { ds: 55, dd: 45 },
  points: [
    '7天决战铁律：严禁从第 1 页按顺序看书抄笔记！直接按「必考大题题型倒推 + 战略放弃低频小节 + 纯 C 机考只背 15+1 个核心救命模板」推进。',
    '纯 C 机考（禁用 C++ STL）：非排序专项题一律调 <stdlib.h> 的 qsort；栈与队列一律用全局静态数组 q[MAXN]/stk[MAXN]；读单字符必写 scanf(" %c", &ch)。',
    '页码说明：数据结构为书印页码（PDF 页码 = 书页码 + 10）；数电为 PDF 阅读器页码。',
    '右上角倒计时「开考日」默认按 1 月 4 日 08:30 设置，可按实际首场考试日期随时调整。'
  ]
};

const SCHEDULE_7D = [
  { time: '08:30 – 12:00', name: 'A · 3.5h', text: '数据结构笔试攻坚：直接看结论 + 亲手画手推过程图 + 做对应真题/课后典型大题' },
  { time: '14:00 – 17:30', name: 'B · 3.5h', text: '数电必考大题突破：按“6 道必考大题题型”逐类刷题，每类独立做完 3–5 道' },
  { time: '19:00 – 21:30', name: 'C · 2.5h', text: '纯 C 救命模板盲敲：对照代码神庙看懂后关掉网页闭卷敲，编译跑通样例才算过' },
  { time: '21:30 – 22:30', name: 'D · 1.0h', text: '闭卷默写与错题过筛：默写当日公式与复杂度表；错题只记“错因一句话”，不抄题干' }
];

const TRIAGE_7D = [
  {
    subj: '数据结构（笔试）',
    keep: '循环队列公式、KMP 的 next/nextval、特殊矩阵下标、二叉树性质与还原、<b>哈夫曼树</b>、<b>图 6 大手推算法</b>（DFS/BFS、Prim/Kruskal、拓扑/关键路径、Dijkstra/Floyd）、<b>折半/BST/AVL旋转/B树分裂/哈希 ASL</b>、<b>8 种排序每趟结果与对比表</b>',
    drop: '第 8 章动态存储管理、第 11 章外部排序、第 12 章文件、广义表递归代码、串块链存储、十字链表/邻接多重表代码、B 树复杂删除细节、目录带 ** 小节'
  },
  {
    subj: '数字电子技术（笔试）',
    keep: '进制/BCD/格雷码/补码、OC 门与三态门、<b>卡诺图化简（含无关项）</b>、<b>组合设计 + 74138/74151 实现函数</b>、<b>触发器波形图</b>、<b>时序电路分析（含自启动）</b>、<b>同步时序设计（序列检测器）</b>、<b>74161/74160/74290 任意进制计数器</b>、<b>555 三种电路</b>、DAC 公式与存储器扩展',
    drop: 'TTL/CMOS 内部晶体管级电路推导（只记外特性结论）、异步时序设计、ADC 复杂电路推导（只记快慢对比）、9.2 PLD 内部电路'
  },
  {
    subj: '数据结构（纯 C 机考）',
    keep: '<b>只能用纯 C（无 STL）</b>！死磕 <b>15 组纯 C 救命模板 + 纯 C 工具箱</b>（静态数组模拟栈/队列/邻接表 + &lt;stdlib.h&gt; 的 qsort + scanf(" %c") 防换行坑 + 0x3f3f3f3f 初始化）',
    drop: '双向循环链表复杂变形、稀疏矩阵转置代码、B 树代码、关键路径长代码、基数排序代码'
  }
];

const SLOTS_7D = [
  { key: 'A', zh: '上午 · 数据结构笔试攻坚', time: '08:30–12:00 · 3.5h · Mane', pagePrefix: '书 ' },
  { key: 'B', zh: '下午 · 数电必考大题突破', time: '14:00–17:30 · 3.5h · Meridies', pagePrefix: 'PDF ' },
  { key: 'C', zh: '晚间 · 纯 C 机考盲敲 / 模考', time: '19:00–21:30 · 2.5h · Vesper', pagePrefix: '' }
];
const REVIEW_TEXT_7D = '21:30–22:30 闭卷默写与错题过筛：默写当日公式与复杂度表，错题只记“错因一句话”';

const DAYS_7D = [
  { n: 0, m: 12, d: 27, week: 1, badge: '前夜', titleTag: '今晚战前整备 · 20:40–22:30',
    A: ['找齐往年卷 / 老师划重点 PPT；确认三场考试精确日期与顺序'],
    B: ['在数电教材目录上勾出 5 大必考核心章（第 3、4、5、6、7 章）'],
    C: [
      ['纯 C 环境就绪：配好 C 编译器，背熟 qsort 万能比较器与输入防坑', null, 'code:c_toolkit'],
      ['热手盲敲模板 1：单链表尾插建表 + 头插原地逆置', null, 'code:lreverse']
    ] },
  { n: 1, m: 12, d: 28, week: 1,
    A: [
      ['复杂度速算；顺序表/单链表移动次数与指针操作', 'P13–34'],
      ['出栈序列合法性、循环队列判空/判满/长度公式、后缀表达式', 'P44–65'],
      ['KMP 手算 next 与 nextval 数组', 'P79–84'],
      ['对称/三角矩阵压缩下标公式 & 广义表 head/tail', 'P91–110']
    ],
    B: [
      ['进制 / 8421BCD / 余3码 / 格雷码 / 补码速算', 'P12–20, P86–91'],
      ['OC 门线与 & 三态门外特性结论；反演/对偶规则', 'P36–38, P45–53'],
      ['第 1 道必考大题：卡诺图化简（含无关项、转“与非-与非”式，连做 8–10 题锁死满分）', 'P53–66']
    ],
    C: [
      ['纯 C 盲敲：单链表四合一（尾插建表 / 删除 / 逆置 / 有序链表合并）', null, 'code:lmerge'],
      ['纯 C 盲敲：括号匹配 + 中缀转后缀并求值', null, 'code:expr'],
      ['纯 C 盲敲：循环队列基本操作', null, 'code:cqueue']
    ] },
  { n: 2, m: 12, d: 29, week: 1,
    A: [
      ['二叉树 5 条性质（n₀ = n₂ + 1、完全二叉树结点计算）', 'P121–126'],
      ['遍历与由先序/后序 + 中序还原二叉树、中序线索二叉树找前驱后继', 'P128–135'],
      ['树、森林与二叉树互相转换', 'P135–139'],
      ['哈夫曼树构造、WPL 计算与哈夫曼编码', 'P144–148']
    ],
    B: [
      ['组合逻辑电路分析与设计标准步骤；半加器与全加器', 'P76–85'],
      ['第 2 道必考大题①：用 74138 译码器 + 与非门实现逻辑函数', 'P91–104'],
      ['第 2 道必考大题②：用 74151 数据选择器（降维法）实现 3/4 变量函数', 'P105–111'],
      ['竞争冒险判别与加冗余项消除', 'P115–118']
    ],
    C: [
      ['纯 C 盲敲：先序带 # 递归建树（注意 scanf(" %c")）+ 求树高/叶子数/结点数', null, 'code:btcreate'],
      ['纯 C 盲敲：二叉树层序遍历（静态数组队列 q[rear++]）', null, 'code:btlevel'],
      ['纯 C 盲敲：由先序 + 中序序列重建二叉树并输出后序', null, 'code:btbuild']
    ] },
  { n: 3, m: 12, d: 30, week: 2,
    A: [
      ['图的邻接矩阵与邻接表、DFS 与 BFS 访问序列', 'P156–170'],
      ['手推大题①：Prim 与 Kruskal 最小生成树完整过程', 'P173–176'],
      ['手推大题②：拓扑排序 + 关键路径 ve / vl / e / l 全表', 'P180–186'],
      ['手推大题③：Dijkstra 与 Floyd 最短路手推表格', 'P187–192']
    ],
    B: [
      ['第 3 道必考大题：RS、JK、D、T/T\' 特性方程与画波形图（触发沿 ↑/↓ 与异步置位复位优先）', 'P128–139'],
      ['第 4 道必考大题：同步/异步时序电路分析（驱动方程 → 状态方程 → 状态表/图 → 判自启动）', 'P144–149']
    ],
    C: [
      ['纯 C 盲敲：数组邻接表建图 + DFS / BFS + 统计连通分量', null, 'code:gtraverse'],
      ['纯 C 盲敲：Kruskal 最小生成树（qsort 排边 + 1 行路径压缩并查集）', null, 'code:kruskal'],
      ['纯 C 盲敲：Dijkstra 单源最短路（0x3f 邻接矩阵版）', null, 'code:dijkstra'],
      ['纯 C 盲敲：拓扑排序（入度数组 + 静态队列判环）', null, 'code:topo']
    ] },
  { n: 4, m: 12, d: 31, week: 2,
    A: [
      ['折半查找判定树画法与成功/失败 ASL 计算', 'P218–221'],
      ['二叉排序树（BST）插入与三种删除情况手推', 'P227–232'],
      ['平衡二叉树（AVL）LL / RR / LR / RL 四种旋转手画', 'P233–238'],
      ['B 树阶数性质与插入分裂；哈希表（线性探测/拉链法）成功与失败 ASL（失败分母为 p！）', 'P238–261']
    ],
    B: [
      ['第 5 道必考大题：同步时序电路设计 & 序列检测器（状态化简 → 编码 → 卡诺图求驱动方程）', 'P149–157'],
      ['第 6 道必考大题：74161 / 74160 / 74290 接任意 N 进制（异步清零译 N，同步置数译 N−1）及级联', 'P157–170'],
      ['74194 双向移位寄存器功能表与环形/扭环形计数器', 'P171–179']
    ],
    C: [
      ['纯 C 盲敲：二分查找（精确查找 + LowerBound 左边界）', null, 'code:bsearch'],
      ['纯 C 盲敲：二叉排序树 BST 插入与查找', null, 'code:bst'],
      ['纯 C 盲敲：KMP 模式匹配（及 BF / strstr 考场保底写法）', null, 'code:kmp']
    ] },
  { n: 5, m: 1, d: 1, week: 2,
    A: [
      ['直接插入、希尔、冒泡、快速排序（挖坑法每趟结果）手推', 'P263–276'],
      ['简单选择、堆排序（初始建堆与筛选调整）、二路归并、基数排序', 'P277–288'],
      ['闭卷背死 8 种排序时间/空间/稳定性对比表（“快希选堆”不稳定）', 'P288–291']
    ],
    B: [
      ['555 定时器三种电路识别与计算（单稳态 1.1RC、多谐 0.7(R₁+2R₂)C、施密特回差 ⅓V_CC）', 'P188–198'],
      ['倒 T 型 DAC 输出电压与分辨率 1/(2ⁿ−1)、ADC 三种类型速度与抗干扰对比', 'P200–218'],
      ['ROM 实现组合逻辑 & 存储器字扩展/位扩展芯片数计算', 'P222–232']
    ],
    C: [
      ['纯 C 盲敲：快速排序（严蔚敏 Partition）+ 二路归并排序 + qsort 库调用', null, 'code:qsort'],
      ['纯 C 限时机考模拟 #1（1.5–2 小时，3 道真题闭卷实战）', null, 'mock:s7_oj1']
    ] },
  { n: 6, m: 1, d: 2, week: 3,
    A: [
      ['数据结构笔试全真模拟卷 #1（严格限时 2 小时，优先用往年真题）', null, 'mock:s7_ds1'],
      '1.5 小时逐题订正，重推所有卡壳的大题过程图'
    ],
    B: [
      ['数电笔试全真模拟卷 #1（严格限时 2 小时）', null, 'mock:s7_dd1'],
      '1.5 小时对照标准步骤订正（检查卡诺图圈法、有效触发沿、自启动结论）'
    ],
    C: [
      ['纯 C 限时机考模拟 #2（限时 2 小时，3 题）', null, 'mock:s7_oj2'],
      '专攻纯 C 读入输出边界（空树、单结点、n=0、不连通图、末尾空格）'
    ] },
  { n: 7, m: 1, d: 3, week: 3,
    A: [
      ['数据结构真题查漏卷 #2（或 6 类必考手推大题各重做 1 道）', null, 'mock:s7_ds2'],
      '闭卷默写下方「保命纸一：数据结构笔试必背速查」'
    ],
    B: [
      ['数电真题查漏卷 #2（重点计时重做时序分析、序列检测器、74161 改接、555）', null, 'mock:s7_dd2'],
      '闭卷默写下方「保命纸二：数电笔试 11 条核心公式」'
    ],
    C: [
      ['考前纯 C 定型（21:30 收工早睡）：一口气闭卷盲敲 6 大核心骨架（链表逆置、先序建树、BFS、Kruskal、Dijkstra、快排）', null, 'mock:s7_oj3']
    ] }
];

const SURVIVAL_7D = {
  ds: [
    { id: 'sv-ds1', text: '循环队列（容量 M，少用一个单元）：空 front == rear；满 (rear + 1) % M == front；长 (rear − front + M) % M' },
    { id: 'sv-ds2', text: '二叉树与哈夫曼：n₀ = n₂ + 1；完全二叉树 n 偶则 n₁ = 1、n 奇则 n₁ = 0；n 叶子哈夫曼树共 2n − 1 个结点且 n₁ = 0' },
    { id: 'sv-ds3', text: '哈希查找失败 ASL：H(k) = k mod p 时，查找失败分母是 p（0..p−1 共 p 个散列位置），绝不是表长 m！' },
    { id: 'sv-ds4', text: '8 种排序口诀：“快希选堆”不稳定，其余全稳定；空间仅快排 O(log n)、归并 O(n)、基数 O(r)，其余全 O(1)' }
  ],
  dd: [
    { id: 'sv-dd1', text: '触发器次态方程：JK 为 Q* = JQ\' + K\'Q；D 为 Q* = D；T 为 Q* = T ⊕ Q；RS 为 Q* = S + R\'Q（约束 RS = 0）' },
    { id: 'sv-dd2', text: '中规模组合：74138 输出 Yᵢ\' = mᵢ\' 低有效，求 F = Σmᵢ 接与非门；74151 四变量降维把第 4 变量填入 D₀..D₇ ∈ {0, 1, D, D\'}' },
    { id: 'sv-dd3', text: '计数器改接 N 进制（从 0 计起）：异步清零（74161 CR\'、74290 R0(1)R0(2)）译状态 N；同步置数（74161 LD\'）译状态 N − 1' },
    { id: 'sv-dd4', text: '555 定时器：单稳态 t_w ≈ 1.1RC；多谐 T ≈ 0.7(R₁+2R₂)C，占空比 (R₁+R₂)/(R₁+2R₂)；施密特（V_CO 悬空）V_T+ = ⅔V_CC，V_T− = ⅓V_CC，ΔV = ⅓V_CC' },
    { id: 'sv-dd5', text: 'DAC 与存储器扩展：倒 T 型 v_o = −(V_REF / 2ⁿ)·Σ Dᵢ·2ⁱ，分辨率 1/(2ⁿ − 1)；芯片数 = 总容量 ÷ 单片容量，字扩展用译码器片选' }
  ]
};

const RULES_7D = [
  '<b>若某一场考试在 1/4 之后</b>（例如先考数电、两天后再考数据结构）：<b>考前 36 小时全天只攻即将开考的那一门</b>；第一门考完当天下午立刻把全部时间切给下一门。',
  '<b>若数据结构笔试与纯 C 机考分开考</b>：笔试前一天停掉敲代码，全力画手推图（图论表格、AVL/B 树、哈希 ASL、排序每趟结果）；机考前一天只盲敲「🔥 7日必背纯C」模板。',
  '<b>40 分钟卡点熔断机制</b>：上午或下午某一个小专题超时 40 分钟仍未啃动，立刻做记号跳过，绝不挤占当天后面的必考大题与晚间纯 C 盲敲时间。'
];

const MOCKS_7D = [
  { id: 's7_oj1', type: 'oj', subj: '机考', name: '纯C机考模拟 #1', date: '1/1', day: 5, desc: '3 道题，限时 1.5–2 小时' },
  { id: 's7_ds1', type: 'paper', subj: '数据结构', name: '数据结构笔试全真模拟 #1', date: '1/2', day: 6, desc: '限时 2 小时 + 1.5h 订正' },
  { id: 's7_dd1', type: 'paper', subj: '数字电子技术', name: '数电笔试全真模拟 #1', date: '1/2', day: 6, desc: '限时 2 小时 + 1.5h 订正' },
  { id: 's7_oj2', type: 'oj', subj: '机考', name: '纯C机考模拟 #2', date: '1/2', day: 6, desc: '3 道题，限时 2 小时 + 边界测试' },
  { id: 's7_ds2', type: 'paper', subj: '数据结构', name: '数据结构真题查漏 #2', date: '1/3', day: 7, desc: '二轮真题 / 6 类大题重推' },
  { id: 's7_dd2', type: 'paper', subj: '数字电子技术', name: '数电真题查漏 #2', date: '1/3', day: 7, desc: '时序设计 / 74161 / 555 计时练' },
  { id: 's7_oj3', type: 'oj', subj: '机考', name: '考前6大纯C骨架盲敲过关', date: '1/3', day: 7, desc: '逆置/建树/BFS/Kruskal/Dijkstra/快排' }
];


/* =========================================================================
   PART II · 状态持久化、双模式（7日决战 / 21日全编）与四大视图交互引擎
   ========================================================================= */

const STORAGE_KEY = 'anamnesis_final_exam_tracker_v1';
const ALL_MOCK_DEFS = [...MOCKS, ...MOCKS_7D];

const WEEKDAYS_ZH = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
const WEEKDAYS_LA = ['Dies Solis', 'Dies Lunae', 'Dies Martis', 'Dies Mercurii', 'Dies Iovis', 'Dies Veneris', 'Dies Saturni'];
const MONTHS_LA = { 12: 'Decembris', 1: 'Ianuarii' };

function toRoman(n) {
  let num = Number(n);
  if (num === 0) return '前夜';
  if (!Number.isInteger(num) || num < 0) return String(n);
  const pairs = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
  ];
  let res = '';
  for (const [val, sym] of pairs) {
    while (num >= val) { res += sym; num -= val; }
  }
  return res;
}

function dayDateObj(day) {
  const yr = day.m === 12 ? 2026 : 2027;
  return new Date(yr, day.m - 1, day.d);
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function is7D() {
  return STATE.planMode !== '21d';
}

function getPlanConfig() {
  if (is7D()) {
    return {
      mode: '7d',
      prefix: 's7-',
      phases: PHASES_7D,
      strategy: STRATEGY_7D,
      schedule: SCHEDULE_7D,
      slots: SLOTS_7D,
      reviewText: REVIEW_TEXT_7D,
      days: DAYS_7D,
      rules: RULES_7D,
      mocks: MOCKS_7D,
      defaultExamDate: '2027-01-04',
      allChipLabel: '全部 · VII+I 日'
    };
  }
  return {
    mode: '21d',
    prefix: '',
    phases: PHASES,
    strategy: STRATEGY,
    schedule: SCHEDULE,
    slots: SLOTS,
    reviewText: REVIEW_TEXT,
    days: DAYS,
    rules: RULES,
    mocks: MOCKS,
    defaultExamDate: '2027-01-06',
    allChipLabel: '全部 · XXI 日'
  };
}

/* ---- 默认状态构造 ---- */
function createDefaultState() {
  const mocks = {};
  ALL_MOCK_DEFS.forEach(m => {
    mocks[m.id] = {
      done: false,
      score: '',
      max: m.type === 'oj' ? 300 : 100,
      note: ''
    };
  });
  return {
    planMode: '7d',
    examDate7d: '2027-01-04',
    examDate21d: '2027-01-06',
    view: 'chronicle',
    tasks: {},
    weekFilter: 0,
    hideDoneDays: false,
    canonMastered: {},
    canonFilter: { subj: 'all', lvl: 'all', status: 'all', q: '' },
    codeId: CODES[0].id,
    codeFilter: 'core',
    codeMastered: {},
    codeQuery: '',
    sortState: { key: 'default', dir: 1, filter: 'all', recite: false, revealed: {} },
    cardCat: 'all',
    onlyUnmastered: false,
    cardFlipped: {},
    cardMastered: {},
    mocks,
    errors: []
  };
}

let STATE = loadState();

function loadState() {
  const base = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return base;
    const merged = {
      ...base,
      ...parsed,
      planMode: parsed.planMode === '21d' ? '21d' : '7d',
      codeFilter: parsed.codeFilter === 'all' ? 'all' : 'core',
      tasks: { ...(parsed.tasks || {}) },
      canonMastered: { ...(parsed.canonMastered || {}) },
      canonFilter: { ...base.canonFilter, ...(parsed.canonFilter || {}) },
      codeMastered: { ...(parsed.codeMastered || {}) },
      sortState: { ...base.sortState, ...(parsed.sortState || {}), revealed: { ...((parsed.sortState && parsed.sortState.revealed) || {}) } },
      cardFlipped: { ...(parsed.cardFlipped || {}) },
      cardMastered: { ...(parsed.cardMastered || {}) },
      mocks: { ...base.mocks },
      errors: Array.isArray(parsed.errors) ? parsed.errors : []
    };
    if (parsed.mocks && typeof parsed.mocks === 'object') {
      ALL_MOCK_DEFS.forEach(m => {
        if (parsed.mocks[m.id]) {
          merged.mocks[m.id] = { ...base.mocks[m.id], ...parsed.mocks[m.id] };
        }
      });
    }
    if (!CODES.some(c => c.id === merged.codeId)) merged.codeId = CODES[0].id;
    return merged;
  } catch (_) {
    return base;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
  } catch (_) {
    /* ignore storage quota / private mode error */
  }
}

/* ---- Toast 提示 ---- */
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ---- 月桂冠 SVG 生成器 ---- */
function buildLaurelSVG(pct, isBrand) {
  const leaves = [];
  const count = 9;
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const angDeg = 108 + t * 138;
    const rad = (angDeg * Math.PI) / 180;
    const r = 68;
    const lx = 90 + r * Math.cos(rad);
    const ly = 90 + r * Math.sin(rad);
    const rotL = angDeg - 90 - 22;
    const scale = 1 - t * 0.24;
    leaves.push(
      `<g transform="translate(${lx.toFixed(1)},${ly.toFixed(1)}) rotate(${rotL.toFixed(1)}) scale(${scale.toFixed(2)})">` +
      `<path d="M0,0 C-5,-7 -4,-16 0,-22 C4,-16 5,-7 0,0 Z" fill="url(#bronze-grad)" opacity="0.92"/>` +
      `</g>`
    );
    const rx = 180 - lx;
    const rotR = -rotL;
    leaves.push(
      `<g transform="translate(${rx.toFixed(1)},${ly.toFixed(1)}) rotate(${rotR.toFixed(1)}) scale(${scale.toFixed(2)})">` +
      `<path d="M0,0 C-5,-7 -4,-16 0,-22 C4,-16 5,-7 0,0 Z" fill="url(#bronze-grad)" opacity="0.92"/>` +
      `</g>`
    );
  }

  if (isBrand) {
    const sub = is7D() ? 'VII DIES' : 'XXI DIES';
    return `<svg viewBox="0 0 180 180" width="100%" height="100%" aria-hidden="true">
      <circle cx="90" cy="90" r="52" fill="none" stroke="rgba(217,192,138,.35)" stroke-width="1.5"/>
      <path d="M62,150 A68,68 0 1,1 118,150" fill="none" stroke="#B8924A" stroke-width="2"/>
      ${leaves.join('')}
      <path d="M90,152 L74,168 L83,166 L90,156 L97,166 L106,168 Z" fill="#A83F24"/>
      <circle cx="90" cy="152" r="4" fill="#D9C08A"/>
      <text x="90" y="88" text-anchor="middle" fill="#F3E3B8" font-family="Cinzel, serif" font-size="24" font-weight="700" letter-spacing="3">ΑΩ</text>
      <text x="90" y="110" text-anchor="middle" fill="#D9C08A" font-family="Cormorant Garamond, serif" font-size="13" letter-spacing="2">${sub}</text>
    </svg>`;
  }

  const rRing = 48;
  const circ = 2 * Math.PI * rRing;
  const clamped = Math.max(0, Math.min(100, pct));
  const offset = circ * (1 - clamped / 100);
  const rank =
    clamped >= 100 ? 'VICTORIA' :
    clamped >= 75  ? 'LAUREATUS' :
    clamped >= 40  ? 'STRENUUS' :
    clamped > 0    ? 'INITIUM' : 'PARATUS';

  return `<svg viewBox="0 0 180 180" width="100%" height="100%" aria-hidden="true">
    <path d="M62,150 A68,68 0 1,1 118,150" fill="none" stroke="#B8924A" stroke-width="1.8" opacity="0.7"/>
    ${leaves.join('')}
    <circle cx="90" cy="90" r="${rRing}" fill="rgba(24,43,73,.04)" stroke="#DED4BE" stroke-width="6"/>
    <circle cx="90" cy="90" r="${rRing}" fill="none" stroke="#A83F24" stroke-width="6"
      stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"
      transform="rotate(-90 90 90)" stroke-linecap="butt"/>
    <path d="M90,152 L74,168 L83,166 L90,156 L97,166 L106,168 Z" fill="#A83F24"/>
    <circle cx="90" cy="152" r="4" fill="#B8924A"/>
    <text x="90" y="88" text-anchor="middle" fill="#182B49" font-family="Cinzel, serif" font-size="21" font-weight="700">${Math.round(clamped)}%</text>
    <text x="90" y="108" text-anchor="middle" fill="#8E6B2E" font-family="Cinzel, serif" font-size="9.5" letter-spacing="1.6">${rank}</text>
  </svg>`;
}

/* ---- 任务规范化与统计 ---- */
function normalizeTask(raw, dayNum, slotKey, idx, prefix) {
  const id = `${prefix}d${dayNum}-${slotKey}-${idx}`;
  if (Array.isArray(raw)) {
    return { id, text: raw[0], page: raw[1] || null, link: raw[2] || null };
  }
  return { id, text: String(raw), page: null, link: null };
}

function getDayTasks(day, cfg) {
  const c = cfg || getPlanConfig();
  const list = [];
  c.slots.forEach(s => {
    (day[s.key] || []).forEach((raw, idx) => {
      list.push({ ...normalizeTask(raw, day.n, s.key, idx, c.prefix), slot: s.key });
    });
  });
  if (day.n !== 0) {
    list.push({ id: `${c.prefix}d${day.n}-R`, text: c.reviewText, page: null, link: null, slot: 'R' });
  }
  return list;
}

function computeStats() {
  const cfg = getPlanConfig();
  let total = 0, done = 0;
  const bySlot = {
    A: { label: '数据结构笔试', cls: 'aegean', total: 0, done: 0 },
    B: { label: '数字电子技术', cls: 'terra', total: 0, done: 0 },
    C: { label: '纯 C 机考实训', cls: '', total: 0, done: 0 },
    R: { label: '闭卷默写复盘', cls: 'aegean', total: 0, done: 0 }
  };
  const byWeek = {
    1: { total: 0, done: 0 },
    2: { total: 0, done: 0 },
    3: { total: 0, done: 0 }
  };
  const byDay = {};

  cfg.days.forEach(day => {
    const tasks = getDayTasks(day, cfg);
    let dDone = 0;
    tasks.forEach(t => {
      const ok = !!STATE.tasks[t.id];
      total++;
      bySlot[t.slot].total++;
      byWeek[day.week].total++;
      if (ok) {
        done++;
        dDone++;
        bySlot[t.slot].done++;
        byWeek[day.week].done++;
      }
    });
    byDay[day.n] = { total: tasks.length, done: dDone, complete: tasks.length > 0 && dDone === tasks.length };
  });

  if (cfg.mode === '7d') {
    [...SURVIVAL_7D.ds, ...SURVIVAL_7D.dd].forEach(sv => {
      total++;
      bySlot.R.total++;
      if (STATE.tasks[sv.id]) {
        done++;
        bySlot.R.done++;
      }
    });
  }

  const pct = total ? (done / total) * 100 : 0;
  return { total, done, pct, bySlot, byWeek, byDay };
}

/* ---- 今日判定 ---- */
function detectTodayDayNum() {
  const cfg = getPlanConfig();
  const days = cfg.days;
  const now = new Date();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  for (const d of days) {
    const dt = dayDateObj(d).getTime();
    if (dt === todayMid) return { exact: d.n, target: d.n, status: 'in' };
  }
  const firstMid = dayDateObj(days[0]).getTime();
  const lastMid = dayDateObj(days[days.length - 1]).getTime();
  if (todayMid < firstMid) {
    const diff = Math.round((firstMid - todayMid) / 86400000);
    return { exact: null, target: days[0].n, status: 'before', diff };
  }
  if (todayMid > lastMid) {
    return { exact: null, target: days[days.length - 1].n, status: 'after' };
  }
  return { exact: null, target: days[0].n, status: 'in' };
}

function getExamTargetDate() {
  const dateStr = is7D() ? (STATE.examDate7d || '2027-01-04') : (STATE.examDate21d || '2027-01-06');
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return new Date(2027, 0, 4, 8, 30, 0);
  return new Date(y, m - 1, d, 8, 30, 0);
}

/* ---- 视图切换与模式切换 ---- */
function switchView(viewName, skipScroll) {
  if (!['chronicle', 'canon', 'codex', 'tablets'].includes(viewName)) viewName = 'chronicle';
  STATE.view = viewName;
  saveState();

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  document.querySelectorAll('.view').forEach(sec => {
    sec.classList.toggle('active', sec.dataset.view === viewName);
  });
  if (!skipScroll) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function switchPlanMode(mode) {
  STATE.planMode = mode === '21d' ? '21d' : '7d';
  STATE.weekFilter = 0;
  if (STATE.planMode === '7d') STATE.codeFilter = 'core';
  saveState();
  renderStaticChronicleBlocks();
  renderCountdown();
  renderAll();
  showToast(is7D() ? '已切换至：⚡ 七日极限决战计划（12/28 – 1/3）' : '已切换至：📜 二十一日完整编年计划（12/16 – 1/5）');
}

/* =========================================================================
   VIEW I · 远征编年史 (7-Day Sprint / 21-Day Chronicle)
   ========================================================================= */

function renderStaticChronicleBlocks() {
  const cfg = getPlanConfig();
  const sprint = is7D();

  /* 页首模式按钮与副标题 */
  document.querySelectorAll('#modeSwitch .mode-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.mode === cfg.mode);
  });
  document.getElementById('brandLaurel').innerHTML = buildLaurelSVG(100, true);
  document.getElementById('brandKicker').innerHTML = sprint
    ? 'MMXXVI · MMXXVII &nbsp;·&nbsp; Decursus Septem Dierum'
    : 'MMXXVI · MMXXVII &nbsp;·&nbsp; Expeditio Hiemalis';
  document.getElementById('brandSub').textContent = sprint
    ? '七日极限决战 · 数据结构（纯C机考）& 数字电子技术'
    : '期末远征 · 数据结构（纯C机考）& 数字电子技术 复习编年';
  document.getElementById('metaCycle').textContent = sprint ? '12/28 – 1/3' : '12/16 – 1/5';
  document.getElementById('metaDS').textContent = '笔试 + 纯C机考';

  /* 区块主标题与开考日选择器 */
  const vHeadTitle = document.querySelector('#view-chronicle .section-title');
  const vHeadLatin = document.querySelector('#view-chronicle .section-latin');
  if (vHeadTitle) vHeadTitle.textContent = sprint ? '七日极限决战表' : '远征编年史';
  if (vHeadLatin) vHeadLatin.textContent = sprint
    ? 'The 7-Day Sprint · Decursus Septem Dierum'
    : 'The 21-Day Chronicle · Annales Expeditionis';

  const dateInput = document.getElementById('examDateInput');
  if (dateInput) {
    dateInput.value = sprint ? (STATE.examDate7d || '2027-01-04') : (STATE.examDate21d || '2027-01-06');
  }

  /* 战略总纲 */
  const sBox = document.getElementById('strategyBox');
  sBox.innerHTML = `
    <p style="margin:0 0 8px;font-size:14px;"><b>考试科目</b>：${escapeHTML(cfg.strategy.科目)}</p>
    <div class="alloc-bar" aria-label="时间分配比例">
      <div class="alloc-ds" style="width:${cfg.strategy.alloc.ds}%">数据结构 ≈ ${cfg.strategy.alloc.ds}%（笔试 + 纯C机考）</div>
      <div class="alloc-dd" style="width:${cfg.strategy.alloc.dd}%">数电 ≈ ${cfg.strategy.alloc.dd}%（笔试）</div>
    </div>
    <ul class="strategy-list">
      ${cfg.strategy.points.slice(0, 2).map(p => `<li><span>${escapeHTML(p)}</span></li>`).join('')}
    </ul>
    <div class="notice ${sprint ? 'important' : ''}">
      <b>页码与排期说明</b>：${escapeHTML(cfg.strategy.points[2])}<br>${escapeHTML(cfg.strategy.points[3])}
    </div>
  `;

  /* 每日时刻表 */
  document.getElementById('scheduleTitle').innerHTML = sprint
    ? '每日四段决战 <span class="la">Horologion · 每天 10 小时</span>'
    : '每日时刻 <span class="la">Horologion · 约 8.5 小时</span>';
  document.getElementById('scheduleBox').innerHTML = `<div class="schedule">${cfg.schedule.map(r => `
    <div class="sched-row">
      <div class="sched-time">${escapeHTML(r.time)}</div>
      <div class="sched-body"><b>${escapeHTML(r.name)}</b>${escapeHTML(r.text)}</div>
    </div>
  `).join('')}</div>`;

  /* 7 日战略取舍面板 */
  const triageEl = document.getElementById('triageSlab');
  if (sprint) {
    triageEl.classList.remove('hidden');
    triageEl.innerHTML = `
      <h3 class="slab-title">战略取舍总表 · 抓大放小 <span class="la">Delectus belli · 先砍掉低性价比内容</span></h3>
      <div class="table-wrap">
        <table class="classic-table triage-table">
          <thead>
            <tr><th style="width:170px">科目</th><th>🔥 全力锁死（占卷面 80%–85% 分值）</th><th style="width:32%">✂️ 果断战略放弃（老师未点名则 0 分钟投入）</th></tr>
          </thead>
          <tbody>
            ${TRIAGE_7D.map(row => `
              <tr>
                <td><b>${escapeHTML(row.subj)}</b></td>
                <td class="triage-keep">${row.keep}</td>
                <td class="triage-drop">${row.drop}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  } else {
    triageEl.classList.add('hidden');
    triageEl.innerHTML = '';
  }

  /* 调整规则 */
  document.getElementById('rulesBox').innerHTML =
    `<ol class="rules-list">${cfg.rules.map(r => `<li><span>${r}</span></li>`).join('')}</ol>`;
}

function renderCountdown() {
  const now = new Date();
  const targetDate = getExamTargetDate();
  const diff = targetDate.getTime() - now.getTime();
  const pad = n => String(Math.max(0, n)).padStart(2, '0');
  if (diff <= 0) {
    document.getElementById('cdDays').textContent = '00';
    document.getElementById('cdHours').textContent = '00';
    document.getElementById('cdMins').textContent = '00';
    document.getElementById('cdSecs').textContent = '00';
  } else {
    const sec = Math.floor(diff / 1000);
    document.getElementById('cdDays').textContent = pad(Math.floor(sec / 86400));
    document.getElementById('cdHours').textContent = pad(Math.floor((sec % 86400) / 3600));
    document.getElementById('cdMins').textContent = pad(Math.floor((sec % 3600) / 60));
    document.getElementById('cdSecs').textContent = pad(sec % 60);
  }

  const cfg = getPlanConfig();
  const info = detectTodayDayNum();
  const line = document.getElementById('todayLine');
  const m = now.getMonth() + 1, d = now.getDate(), wd = WEEKDAYS_ZH[now.getDay()];
  if (info.status === 'in' && info.exact !== null) {
    const dayObj = cfg.days.find(x => x.n === info.exact);
    const ph = cfg.phases[dayObj.week - 1];
    const dayTitle = dayObj.n === 0 ? '战前整备夜（20:40–22:30）' : `第 ${toRoman(dayObj.n)} 日`;
    line.innerHTML = `今日 <b>${m}/${d} ${wd}</b> · 正处 <b>${dayTitle}</b>（${escapeHTML(ph.title)}）`;
  } else if (info.status === 'before') {
    const first = cfg.days[0];
    line.innerHTML = `今日 <b>${m}/${d} ${wd}</b>（距启程 ${info.diff} 日）· 首日 <b>${first.m}/${first.d}</b> 即将开始`;
  } else {
    line.innerHTML = `今日 <b>${m}/${d} ${wd}</b> · 冲刺计划已全部收官，沉着应战！`;
  }
}

function renderSurvivalSlab() {
  const el = document.getElementById('survivalSlab');
  if (!is7D()) {
    el.classList.add('hidden');
    el.innerHTML = '';
    return;
  }
  el.classList.remove('hidden');
  const buildList = arr => `<ul class="task-list">${arr.map(it => {
    const ok = !!STATE.tasks[it.id];
    return `<li class="task ${ok ? 'done' : ''}">
      <input type="checkbox" id="${it.id}" data-task="${it.id}" ${ok ? 'checked' : ''}>
      <label for="${it.id}"><span class="t">${escapeHTML(it.text)}</span></label>
    </li>`;
  }).join('')}</ul>`;

  const dsDone = SURVIVAL_7D.ds.filter(x => STATE.tasks[x.id]).length;
  const ddDone = SURVIVAL_7D.dd.filter(x => STATE.tasks[x.id]).length;

  el.innerHTML = `
    <h3 class="slab-title">考前一天必默写的两张“保命纸” <span class="la">Tabulae Salutis · 闭卷默写打钩</span></h3>
    <div class="survival-grid">
      <div class="survival-col ds">
        <h4><span>保命纸一 · 数据结构笔试必背速查</span><span class="la">${dsDone}/${SURVIVAL_7D.ds.length}</span></h4>
        ${buildList(SURVIVAL_7D.ds)}
      </div>
      <div class="survival-col dd">
        <h4><span>保命纸二 · 数电笔试 11 条核心公式速查</span><span class="la">${ddDone}/${SURVIVAL_7D.dd.length}</span></h4>
        ${buildList(SURVIVAL_7D.dd)}
      </div>
    </div>
  `;
}

function renderChronicle() {
  const cfg = getPlanConfig();
  const sprint = is7D();
  const stats = computeStats();
  const todayInfo = detectTodayDayNum();

  /* 顶部导航进度与大进度卡 */
  document.getElementById('navProgress').textContent = `${stats.pct.toFixed(0)}%`;
  document.getElementById('totalPercent').textContent = stats.pct.toFixed(1);
  document.getElementById('totalBar').style.width = `${stats.pct.toFixed(2)}%`;
  document.getElementById('totalDone').textContent = stats.done;
  document.getElementById('totalCount').textContent = stats.total;
  document.getElementById('laurelBadge').innerHTML = buildLaurelSVG(stats.pct, false);

  /* 分项进度条 */
  const subEl = document.getElementById('subProgress');
  subEl.innerHTML = ['A', 'B', 'C', 'R'].map(k => {
    const s = stats.bySlot[k];
    const p = s.total ? (s.done / s.total) * 100 : 0;
    return `<div class="sub-row">
      <span>${s.label}</span>
      <div class="bar"><div class="bar-fill ${s.cls}" style="width:${p.toFixed(1)}%"></div></div>
      <span class="val">${s.done}/${s.total}</span>
    </div>`;
  }).join('');

  /* 三阶段宏观卡片 */
  const pg = document.getElementById('phaseGrid');
  pg.innerHTML = cfg.phases.map(ph => {
    const ws = stats.byWeek[ph.week];
    const wp = ws.total ? (ws.done / ws.total) * 100 : 0;
    const isActive = STATE.weekFilter === ph.week;
    const isBronze = ws.total > 0 && ws.done === ws.total;
    const kicker = ph.label || `PHASE ${ph.roman} · 第 ${ph.week} 周`;
    return `<article class="slab phase-card ${isActive ? 'active' : ''}" data-week="${ph.week}" title="点击筛选${escapeHTML(ph.title)}">
      <div class="doric ${isBronze ? 'bronze' : ''}" aria-hidden="true"><div class="shaft"></div></div>
      <div class="phase-body">
        <div class="phase-roman">${escapeHTML(kicker)}</div>
        <h3 class="phase-title">${escapeHTML(ph.title)} <span class="la">${escapeHTML(ph.latin)}</span></h3>
        <div class="phase-dates">${escapeHTML(ph.dates)}</div>
        <p class="phase-goal">${escapeHTML(ph.goal)}</p>
        <div class="bar"><div class="bar-fill" style="width:${wp.toFixed(1)}%"></div></div>
        <div class="phase-meta"><span>${ws.done} / ${ws.total} 项</span><span>${wp.toFixed(0)}%</span></div>
      </div>
    </article>`;
  }).join('');

  /* 阶段筛选芯片 */
  const wf = document.getElementById('weekFilter');
  const weeks = [
    { w: 0, label: cfg.allChipLabel, cnt: `${stats.done}/${stats.total}` },
    ...cfg.phases.map(ph => ({
      w: ph.week,
      label: sprint ? `${ph.label} · ${ph.title}` : `第 ${ph.week} 周 · ${ph.title}`,
      cnt: `${stats.byWeek[ph.week].done}/${stats.byWeek[ph.week].total}`
    }))
  ];
  wf.innerHTML = weeks.map(it => `
    <button type="button" class="chip ${STATE.weekFilter === it.w ? 'active' : ''}" data-week="${it.w}">
      <span>${escapeHTML(it.label)}</span><span class="chip-count">${it.cnt}</span>
    </button>
  `).join('');
  document.getElementById('hideDoneDays').checked = !!STATE.hideDoneDays;

  /* 罗马数字跳转矩阵 */
  const dj = document.getElementById('dayJump');
  dj.classList.toggle('compact', sprint);
  dj.innerHTML = cfg.days.map(day => {
    const ds = stats.byDay[day.n];
    const dp = ds.total ? (ds.done / ds.total) * 100 : 0;
    const isToday = todayInfo.exact === day.n;
    const dim = STATE.weekFilter !== 0 && STATE.weekFilter !== day.week;
    const disp = day.badge || toRoman(day.n);
    return `<button type="button" class="jump-chip ${ds.complete ? 'done' : ''} ${isToday ? 'today' : ''} ${dim ? 'dim' : ''}"
      data-day="${day.n}" title="${disp}（${day.m}/${day.d}）：${ds.done}/${ds.total}">
      <span>${escapeHTML(disp)}</span>
      <small>${day.m}/${day.d}</small>
      <span class="jfill" style="width:${dp.toFixed(0)}%"></span>
    </button>`;
  }).join('');

  /* 每日石板卡片列表 */
  const dl = document.getElementById('dayList');
  dl.innerHTML = cfg.days.map(day => {
    const ds = stats.byDay[day.n];
    const dp = ds.total ? (ds.done / ds.total) * 100 : 0;
    const dt = dayDateObj(day);
    const wdZh = WEEKDAYS_ZH[dt.getDay()];
    const wdLa = WEEKDAYS_LA[dt.getDay()];
    const ph = cfg.phases[day.week - 1];
    const isToday = todayInfo.exact === day.n;
    const hidden =
      (STATE.weekFilter !== 0 && STATE.weekFilter !== day.week) ||
      (STATE.hideDoneDays && ds.complete);

    const colsHtml = cfg.slots.map(slot => {
      const items = (day[slot.key] || []).map((raw, idx) => normalizeTask(raw, day.n, slot.key, idx, cfg.prefix));
      const liHtml = items.map(t => {
        const checked = !!STATE.tasks[t.id];
        const pageBadge = t.page ? `<span class="page-tag">${escapeHTML(slot.pagePrefix + t.page)}</span>` : '';
        let linkBtn = '';
        if (t.link) {
          const [kind, target] = t.link.split(':');
          if (kind === 'code') {
            linkBtn = `<button type="button" class="link-tag" data-goto-code="${escapeHTML(target)}" title="前往代码神庙查看纯 C 模板">⇢ 纯C代码</button>`;
          } else if (kind === 'mock') {
            linkBtn = `<button type="button" class="link-tag mock" data-goto-mock="${escapeHTML(target)}" title="前往试炼场登记模拟考成绩">⇢ 模考</button>`;
          }
        }
        return `<li class="task ${checked ? 'done' : ''}">
          <input type="checkbox" id="${t.id}" data-task="${t.id}" ${checked ? 'checked' : ''}>
          <label for="${t.id}"><span class="t">${escapeHTML(t.text)}</span>${pageBadge}${linkBtn}</label>
        </li>`;
      }).join('');
      return `<div class="day-col ${slot.key}">
        <div class="col-head">
          <span class="zh">${slot.zh}</span>
          <span class="time">${day.n === 0 ? '20:40–22:30 · Pridie' : slot.time}</span>
        </div>
        <ul class="task-list">${liHtml}</ul>
      </div>`;
    }).join('');

    const revId = `${cfg.prefix}d${day.n}-R`;
    const revDone = !!STATE.tasks[revId];
    const romanDisp = day.badge || toRoman(day.n);
    const titleStrong = day.n === 0
      ? `${day.m}/${day.d} ${wdZh} · ${day.titleTag}`
      : `${day.m}/${day.d} ${wdZh} · 第 ${day.n} 天${sprint ? '（共 7 天）' : ''}`;
    const phaseBadge = sprint ? `${ph.label} · ${ph.title}` : `第 ${day.week} 周 · ${ph.title}`;

    return `<article class="slab day-card ${isToday ? 'today' : ''} ${ds.complete ? 'complete' : ''} ${hidden ? 'hidden' : ''}" id="day-${day.n}">
      <div class="doric ${ds.complete ? 'bronze' : ''}" aria-hidden="true"><div class="shaft"></div></div>
      <div class="day-inner">
        <div class="day-head">
          <div class="day-roman">${escapeHTML(romanDisp)}</div>
          <div class="day-date">
            <strong>${escapeHTML(titleStrong)}</strong>
            <span>${wdLa} · ${toRoman(day.d)} ${MONTHS_LA[day.m]}</span>
          </div>
          <span class="week-tag">${escapeHTML(phaseBadge)}</span>
          ${isToday ? '<span class="today-ribbon">今日 · HODIE</span>' : ''}
          <div class="day-progress">
            <div class="bar"><div class="bar-fill" style="width:${dp.toFixed(1)}%"></div></div>
            <span class="val">${ds.done}/${ds.total}</span>
            <button type="button" class="btn btn-ghost small" data-toggle-day="${day.n}">${ds.complete ? '重置本日' : '本日全勾'}</button>
          </div>
        </div>
        <div class="day-cols">${colsHtml}</div>
        ${day.n === 0 ? '' : `<div class="day-foot">
          <div class="task ${revDone ? 'done' : ''}">
            <input type="checkbox" id="${revId}" data-task="${revId}" ${revDone ? 'checked' : ''}>
            <label for="${revId}"><span class="t">${escapeHTML(cfg.reviewText)}</span></label>
          </div>
        </div>`}
      </div>
    </article>`;
  }).join('');

  renderSurvivalSlab();
}

function jumpToDay(dayNum) {
  const cfg = getPlanConfig();
  const day = cfg.days.find(d => d.n === dayNum);
  if (!day) return;
  let needRender = false;
  if (STATE.weekFilter !== 0 && STATE.weekFilter !== day.week) {
    STATE.weekFilter = 0;
    needRender = true;
  }
  if (STATE.hideDoneDays) {
    STATE.hideDoneDays = false;
    needRender = true;
  }
  if (needRender) {
    saveState();
    renderChronicle();
  }
  const card = document.getElementById(`day-${dayNum}`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    card.classList.remove('flash');
    void card.offsetWidth;
    card.classList.add('flash');
  }
}

/* =========================================================================
   VIEW II · 学术圣典名录 (The Canon · 重点清单)
   ========================================================================= */

function renderCanon() {
  const f = STATE.canonFilter;
  const sprint = is7D();

  const statsEl = document.getElementById('canonStats');
  statsEl.innerHTML = ['ds', 'dd'].map(sk => {
    const items = CANON.filter(c => c.s === sk);
    const doneAll = items.filter(c => STATE.canonMastered[c.id]).length;
    const allDone = items.length > 0 && doneAll === items.length;
    const rows = ['must', 'often', 'know'].map(lk => {
      const sub = items.filter(c => c.l === lk);
      const sd = sub.filter(c => STATE.canonMastered[c.id]).length;
      const pct = sub.length ? (sd / sub.length) * 100 : 0;
      const barCls = lk === 'must' ? 'terra' : lk === 'know' ? 'aegean' : '';
      return `<div class="lv">
        <span>${LEVELS[lk].zh}</span>
        <div class="bar"><div class="bar-fill ${barCls}" style="width:${pct.toFixed(1)}%"></div></div>
        <span class="val">${sd}/${sub.length}</span>
      </div>`;
    }).join('');
    return `<article class="slab canon-stat">
      <div class="doric ${allDone ? 'bronze' : ''}" aria-hidden="true"><div class="shaft"></div></div>
      <div class="body">
        <h3>${SUBJECTS[sk]} <span class="la">已掌握 ${doneAll}/${items.length}</span></h3>
        ${rows}
      </div>
    </article>`;
  }).join('');

  document.getElementById('canonSubj').innerHTML = [
    { k: 'all', label: '全部科目', cnt: CANON.length },
    { k: 'ds', label: '数据结构', cnt: CANON.filter(c => c.s === 'ds').length },
    { k: 'dd', label: '数字电子技术', cnt: CANON.filter(c => c.s === 'dd').length }
  ].map(o => `<button type="button" class="chip ${f.subj === o.k ? 'active' : ''}" data-canon-subj="${o.k}">${o.label} <span class="chip-count">${o.cnt}</span></button>`).join('');

  document.getElementById('canonLvl').innerHTML = [
    { k: 'all', label: '全部等级', cls: '' },
    { k: 'must', label: '★★★ 必考（死磕满分）', cls: 'terra' },
    { k: 'often', label: '★★ 常考（抓准公式）', cls: 'bronze' },
    { k: 'know', label: sprint ? '★ 了解（7日建议放弃）' : '★ 了解', cls: 'muted' }
  ].map(o => `<button type="button" class="chip ${o.cls} ${f.lvl === o.k ? 'active' : ''}" data-canon-lvl="${o.k}">${o.label}</button>`).join('');

  document.getElementById('canonStatus').innerHTML = [
    { k: 'all', label: '全部状态' },
    { k: 'todo', label: '未掌握' },
    { k: 'done', label: '已掌握' }
  ].map(o => `<button type="button" class="chip ${f.status === o.k ? 'active' : ''}" data-canon-status="${o.k}">${o.label}</button>`).join('');

  const qInput = document.getElementById('canonQuery');
  if (qInput.value !== f.q) qInput.value = f.q;

  const kw = f.q.trim().toLowerCase();
  const filtered = CANON.filter(item => {
    if (f.subj !== 'all' && item.s !== f.subj) return false;
    if (f.lvl !== 'all' && item.l !== f.lvl) return false;
    const mastered = !!STATE.canonMastered[item.id];
    if (f.status === 'todo' && mastered) return false;
    if (f.status === 'done' && !mastered) return false;
    if (kw && !(`${item.title} ${item.detail} ${item.ref}`).toLowerCase().includes(kw)) return false;
    return true;
  });

  const listEl = document.getElementById('canonList');
  if (!filtered.length) {
    listEl.innerHTML = `<div class="slab empty">未检索到匹配的考点条目，请调整筛选条件。</div>`;
    return;
  }

  const groups = ['ds', 'dd']
    .map(sk => ({ sk, items: filtered.filter(c => c.s === sk) }))
    .filter(g => g.items.length > 0);

  listEl.innerHTML = groups.map(g => `
    <div class="canon-group">
      <div class="canon-group-head">
        <h3>${SUBJECTS[g.sk]} · ${g.sk === 'ds' ? 'Structurae Datorum' : 'Ars Electronica Digitalis'}</h3>
      </div>
      <div class="canon-items">
        ${g.items.map(it => {
          const m = !!STATE.canonMastered[it.id];
          const lv = LEVELS[it.l];
          const skipBadge = (sprint && it.l === 'know')
            ? `<span class="skip-7d-badge">✂️ 7日冲刺建议跳过</span>`
            : '';
          return `<article class="slab canon-item ${it.l} ${m ? 'mastered' : ''}">
            <div class="ci-check">
              <input type="checkbox" id="ci-${it.id}" data-canon-check="${it.id}" ${m ? 'checked' : ''}>
              <span>${m ? '已掌握' : '待攻克'}</span>
            </div>
            <div>
              <div class="ci-top">
                <span class="lvl-tag ${it.l}">${lv.stars} ${lv.zh}</span>
                <span class="subj-tag ${it.s}">${SUBJECTS[it.s]}</span>
                ${skipBadge}
                <span class="ci-title">${escapeHTML(it.title)}</span>
              </div>
              <p class="ci-detail">${escapeHTML(it.detail)}</p>
              <div class="ci-ref">${escapeHTML(it.ref)}</div>
            </div>
          </article>`;
        }).join('')}
      </div>
    </div>
  `).join('');
}

/* =========================================================================
   VIEW III · 算法与代码神庙 (Codex of Pure C & Sorting)
   ========================================================================= */

const C_KEYWORDS = new Set([
  'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default',
  'break', 'continue', 'return', 'typedef', 'struct', 'enum', 'union',
  'static', 'const', 'sizeof', 'goto'
]);
const C_TYPES = new Set([
  'void', 'int', 'char', 'long', 'short', 'unsigned', 'signed', 'float', 'double',
  'size_t', 'NULL', 'INT_MAX', 'INT_MIN',
  'ElemType', 'SqList', 'LNode', 'LinkList', 'DuLNode', 'DuLinkList',
  'SqStack', 'SNode', 'LinkStack', 'SqQueue', 'MyQueue', 'Node', 'Item',
  'Triple', 'TSMatrix', 'BiTNode', 'BiTree', 'HTNode', 'BSTNode', 'BSTree', 'AVLNode',
  'MGraph', 'ArcNode', 'ALGraph', 'Graph', 'Edge', 'DAG', 'AOE', 'OpenHash', 'HNode'
]);

function highlightC(src) {
  const tokenRe = /\/\*[\s\S]*?\*\/|\/\/[^\n]*|^[ \t]*#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b0x[0-9a-fA-F]+\b|\b\d+\b|\b[A-Za-z_]\w*\b/gm;
  let out = '';
  let last = 0;
  let match;
  while ((match = tokenRe.exec(src)) !== null) {
    if (match.index > last) {
      out += escapeHTML(src.slice(last, match.index));
    }
    const tok = match[0];
    const trimmed = tok.trimStart();
    if (tok.startsWith('/*') || tok.startsWith('//')) {
      out += `<span class="tk-com">${escapeHTML(tok)}</span>`;
    } else if (trimmed.startsWith('#')) {
      out += `<span class="tk-pre">${escapeHTML(tok)}</span>`;
    } else if (tok.startsWith('"') || tok.startsWith("'")) {
      out += `<span class="tk-str">${escapeHTML(tok)}</span>`;
    } else if (/^(0x|\d)/.test(tok)) {
      out += `<span class="tk-num">${escapeHTML(tok)}</span>`;
    } else if (C_KEYWORDS.has(tok)) {
      out += `<span class="tk-kw">${escapeHTML(tok)}</span>`;
    } else if (C_TYPES.has(tok)) {
      out += `<span class="tk-type">${escapeHTML(tok)}</span>`;
    } else {
      const after = src.slice(tokenRe.lastIndex);
      if (/^[ \t]*\(/.test(after)) {
        out += `<span class="tk-fn">${escapeHTML(tok)}</span>`;
      } else {
        out += escapeHTML(tok);
      }
    }
    last = tokenRe.lastIndex;
  }
  if (last < src.length) out += escapeHTML(src.slice(last));
  return out;
}

function renderCodexNotes() {
  const el = document.getElementById('codexNotes');
  el.innerHTML = `
    <article class="slab">
      <h3 class="slab-title">纯 C 铁律 <span class="la">Sine C++ STL</span></h3>
      <div class="notice important" style="margin-top:0">${escapeHTML(CODEX_NOTES.important)}</div>
    </article>
    <article class="slab">
      <h3 class="slab-title">题源圣典 <span class="la">Fontes</span></h3>
      <ul>${CODEX_NOTES.sources.map(s => `<li>${escapeHTML(s)}</li>`).join('')}</ul>
    </article>
    <article class="slab">
      <h3 class="slab-title">实战律令 <span class="la">Praecepta</span></h3>
      <ul>${CODEX_NOTES.tips.map(s => `<li>${escapeHTML(s)}</li>`).join('')}</ul>
    </article>
  `;
}

function renderCodex() {
  const coreTotal = CODES.filter(c => CORE_7D_CODES.has(c.id)).length;
  const coreDone = CODES.filter(c => CORE_7D_CODES.has(c.id) && STATE.codeMastered[c.id]).length;
  const allDone = CODES.filter(c => STATE.codeMastered[c.id]).length;

  document.getElementById('codeCount').textContent = STATE.codeFilter === 'core'
    ? `7日必背纯C已掌握 ${coreDone} / ${coreTotal}（总库 ${allDone}/${CODES.length}）`
    : `全部纯C模板已掌握 ${allDone} / ${CODES.length}`;

  document.getElementById('codeFilter').innerHTML = [
    { k: 'core', label: `🔥 7日必背纯C (${coreTotal})`, cls: 'terra' },
    { k: 'all', label: `全部模板 (${CODES.length})`, cls: '' }
  ].map(o => `<button type="button" class="chip ${o.cls} ${STATE.codeFilter === o.k ? 'active' : ''}" data-code-filter="${o.k}">${o.label}</button>`).join('');

  const qEl = document.getElementById('codeQuery');
  if (qEl.value !== STATE.codeQuery) qEl.value = STATE.codeQuery;

  const kw = STATE.codeQuery.trim().toLowerCase();
  const idxEl = document.getElementById('codeIndex');
  let html = '';
  let globalNum = 0;

  Object.keys(CODE_CATS).forEach(catKey => {
    const group = CODES.filter(c => c.cat === catKey);
    const visible = group.filter(c => {
      if (STATE.codeFilter === 'core' && !CORE_7D_CODES.has(c.id)) return false;
      if (!kw) return true;
      return (`${c.id} ${c.title} ${c.desc} ${c.ref}`).toLowerCase().includes(kw);
    });
    if (!visible.length) {
      globalNum += group.length;
      return;
    }
    const pool = STATE.codeFilter === 'core' ? group.filter(c => CORE_7D_CODES.has(c.id)) : group;
    const doneInCat = pool.filter(c => STATE.codeMastered[c.id]).length;
    html += `<div class="code-cat"><span>${CODE_CATS[catKey]}</span><span>${doneInCat}/${pool.length}</span></div>`;
    group.forEach(c => {
      globalNum++;
      if (!visible.includes(c)) return;
      const isAct = c.id === STATE.codeId;
      const isOk = !!STATE.codeMastered[c.id];
      const isCore = CORE_7D_CODES.has(c.id);
      const badge = (STATE.codeFilter === 'all' && isCore) ? `<span class="core-badge">必背</span>` : '';
      html += `<button type="button" class="code-link ${isAct ? 'active' : ''}" data-code-id="${c.id}">
        <span class="cid">#${String(globalNum).padStart(2, '0')}</span>
        <span>${escapeHTML(c.title)}${badge}</span>
        <span class="ok">${isOk ? '✦' : ''}</span>
      </button>`;
    });
  });

  idxEl.innerHTML = html || `<div class="empty">无匹配纯 C 模板</div>`;
  renderActiveCode();
}

function renderActiveCode() {
  const navPool = STATE.codeFilter === 'core'
    ? CODES.filter(c => CORE_7D_CODES.has(c.id))
    : CODES;
  const fullIdx = CODES.findIndex(c => c.id === STATE.codeId);
  const item = CODES[fullIdx >= 0 ? fullIdx : 0];
  const curFullIdx = fullIdx >= 0 ? fullIdx : 0;

  const poolIdx = navPool.findIndex(c => c.id === item.id);
  const prev = poolIdx >= 0
    ? navPool[(poolIdx - 1 + navPool.length) % navPool.length]
    : CODES[(curFullIdx - 1 + CODES.length) % CODES.length];
  const next = poolIdx >= 0
    ? navPool[(poolIdx + 1) % navPool.length]
    : CODES[(curFullIdx + 1) % CODES.length];

  const lines = item.code.split('\n');
  const gutter = lines.map((_, i) => i + 1).join('\n');
  const mastered = !!STATE.codeMastered[item.id];
  const isCore = CORE_7D_CODES.has(item.id);

  document.getElementById('codexMain').innerHTML = `
    <article class="slab code-header">
      <div class="crumbs">${CODE_CATS[item.cat]} &nbsp;·&nbsp; ${escapeHTML(item.ref)} &nbsp;·&nbsp; 模板 #${String(curFullIdx + 1).padStart(2, '0')} / ${CODES.length}</div>
      <h3>${escapeHTML(item.title)} ${isCore ? '<span class="core-badge" style="font-size:12px;padding:2px 8px">🔥 7日必背纯C</span>' : ''}</h3>
      <p>${escapeHTML(item.desc)}</p>
      <ul class="code-points">
        ${item.points.map(p => `<li>${escapeHTML(p)}</li>`).join('')}
      </ul>
      <div class="code-actions">
        <label class="toggle">
          <input type="checkbox" data-code-master="${item.id}" ${mastered ? 'checked' : ''}>
          <span><b>已能纯 C 闭卷盲敲通过</b></span>
        </label>
        <div style="margin-left:auto;display:flex;gap:8px;">
          <button type="button" class="btn btn-ghost small" data-code-id="${prev.id}">← 上一模板</button>
          <button type="button" class="btn btn-ghost small" data-code-id="${next.id}">下一模板 →</button>
        </div>
      </div>
    </article>
    <div class="code-frame">
      <div class="code-bar">
        <div class="dots" aria-hidden="true"><i></i><i></i><i></i></div>
        <span>${escapeHTML(item.id)}.c &nbsp;·&nbsp; Pure ISO C99 (No STL) &nbsp;·&nbsp; ${lines.length} lines</span>
        <button type="button" class="copy-btn" id="btnCopyCode" data-copy-id="${item.id}">复制纯 C 代码 · COPIA</button>
      </div>
      <div class="code-scroll">
        <pre class="code-gutter" aria-hidden="true">${gutter}</pre>
        <pre class="code-pre"><code>${highlightC(item.code)}</code></pre>
      </div>
    </div>
  `;
}

function copyText(text, btn) {
  const finish = () => {
    if (btn) {
      btn.classList.add('copied');
      btn.textContent = '已复制 ✓';
      setTimeout(() => {
        btn.classList.remove('copied');
        btn.textContent = '复制纯 C 代码 · COPIA';
      }, 1600);
    }
    showToast('纯 C 语言模板已复制到剪贴板');
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(finish).catch(() => fallbackCopy(text, finish));
  } else {
    fallbackCopy(text, finish);
  }
}

function fallbackCopy(text, cb) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try { document.execCommand('copy'); } catch (_) {}
  document.body.removeChild(ta);
  cb();
}

/* ---- 排序算法性能对比表 ---- */
function renderSortTable() {
  const st = STATE.sortState;

  document.getElementById('sortFilter').innerHTML = [
    { k: 'all', label: '全部 8 种' },
    { k: 'stable', label: '稳定 ✅' },
    { k: 'unstable', label: '不稳定 ❌（快希选堆）' },
    { k: 'fast', label: '平均 O(n log n)' }
  ].map(o => `<button type="button" class="chip ${st.filter === o.k ? 'active' : ''}" data-sort-filter="${o.k}">${o.label}</button>`).join('');

  document.getElementById('reciteMode').checked = !!st.recite;

  let rows = SORTS.map((r, i) => ({ ...r, _idx: i }));
  if (st.filter === 'stable') rows = rows.filter(r => r.stable);
  else if (st.filter === 'unstable') rows = rows.filter(r => !r.stable);
  else if (st.filter === 'fast') rows = rows.filter(r => r.avg === 'O(n log n)');

  if (st.key !== 'default') {
    rows.sort((a, b) => {
      let va, vb;
      if (st.key === 'stable') { va = a.stable ? 0 : 1; vb = b.stable ? 0 : 1; }
      else if (['avg', 'worst', 'best', 'space'].includes(st.key)) {
        va = CX_RANK[a[st.key]] ?? 9;
        vb = CX_RANK[b[st.key]] ?? 9;
      } else {
        va = a[st.key]; vb = b[st.key];
      }
      if (va < vb) return -1 * st.dir;
      if (va > vb) return 1 * st.dir;
      return a._idx - b._idx;
    });
  }

  const cols = [
    { k: 'name', label: '排序方法' },
    { k: 'cat', label: '类别' },
    { k: 'avg', label: '平均时间' },
    { k: 'worst', label: '最坏时间' },
    { k: 'best', label: '最好时间' },
    { k: 'space', label: '空间' },
    { k: 'stable', label: '是否稳定' },
    { k: 'note', label: '关键性质（点击行查看纯 C 代码）', nosort: true }
  ];

  const thead = `<thead><tr>${cols.map(c => {
    if (c.nosort) return `<th>${c.label}</th>`;
    const arrow = st.key === c.k ? (st.dir === 1 ? '▲' : '▼') : '⇅';
    return `<th class="sortable" data-sort-col="${c.k}">${c.label}<span class="arrow">${arrow}</span></th>`;
  }).join('')}</tr></thead>`;

  const cxClass = val => (val === 'O(n²)' ? 'cx-bad' : (val === 'O(n log n)' || val === 'O(1)' || val === 'O(n)') ? 'cx-good' : '');
  const maskAttr = (rowName, colKey) => {
    if (!st.recite) return '';
    const cellKey = `${rowName}:${colKey}`;
    return st.revealed[cellKey] ? '' : ` masked" data-reveal="${escapeHTML(cellKey)}`;
  };

  const tbody = `<tbody>${rows.map(r => `
    <tr data-jump-code="${r.code}">
      <td class="name">${escapeHTML(r.name)}</td>
      <td class="cat">${escapeHTML(r.cat)}</td>
      <td class="mono ${cxClass(r.avg)}${maskAttr(r.name, 'avg')}">${escapeHTML(r.avg)}</td>
      <td class="mono ${cxClass(r.worst)}${maskAttr(r.name, 'worst')}">${escapeHTML(r.worst)}</td>
      <td class="mono ${cxClass(r.best)}${maskAttr(r.name, 'best')}">${escapeHTML(r.best)}</td>
      <td class="mono ${cxClass(r.space)}${maskAttr(r.name, 'space')}">${escapeHTML(r.space)}</td>
      <td class="${r.stable ? 'stable-yes' : 'stable-no'}${maskAttr(r.name, 'stable')}">${r.stable ? '✅ 稳定' : '❌ 不稳定'}</td>
      <td class="note">${escapeHTML(r.note)}</td>
    </tr>
  `).join('')}</tbody>`;

  document.getElementById('sortTable').innerHTML = thead + tbody;
}

/* =========================================================================
   VIEW IV · 逻辑碑文与试炼 (Tablets of Logic & Mocks)
   ========================================================================= */

function renderStelae() {
  const cats = [{ k: 'all', label: '全部碑文', cnt: CARDS.length }].concat(
    Object.keys(CARD_CATS).map(k => ({
      k, label: CARD_CATS[k], cnt: CARDS.filter(c => c.cat === k).length
    }))
  );
  document.getElementById('cardCat').innerHTML = cats.map(c => `
    <button type="button" class="chip ${STATE.cardCat === c.k ? 'active' : ''}" data-card-cat="${c.k}">
      <span>${c.label}</span><span class="chip-count">${c.cnt}</span>
    </button>
  `).join('');

  document.getElementById('onlyUnmastered').checked = !!STATE.onlyUnmastered;
  const masteredCnt = CARDS.filter(c => STATE.cardMastered[c.id]).length;
  document.getElementById('cardStat').innerHTML = `已铭记 <b>${masteredCnt}</b> / <b>${CARDS.length}</b> 块逻辑石碑`;

  const visible = CARDS.filter(c => {
    if (STATE.cardCat !== 'all' && c.cat !== STATE.cardCat) return false;
    if (STATE.onlyUnmastered && STATE.cardMastered[c.id]) return false;
    return true;
  });

  const grid = document.getElementById('steleGrid');
  if (!visible.length) {
    grid.innerHTML = `<div class="slab empty" style="grid-column:1/-1">当前分类下的石碑已全部铭记于心！</div>`;
    return;
  }

  grid.innerHTML = visible.map(c => {
    const flipped = !!STATE.cardFlipped[c.id];
    const mastered = !!STATE.cardMastered[c.id];
    return `<div class="stele ${flipped ? 'flipped' : ''} ${mastered ? 'mastered' : ''}" data-stele="${c.id}" tabindex="0" role="button" aria-label="${escapeHTML(c.name)}，点击翻转">
      <div class="stele-inner">
        <div class="stele-face stele-front">
          <div class="pediment" aria-hidden="true"></div>
          <span class="seal" title="已铭记">✦</span>
          <div class="stele-cat">${escapeHTML(CARD_CATS[c.cat])}</div>
          <h4 class="stele-name">${escapeHTML(c.name)}</h4>
          <p class="stele-scene">${escapeHTML(c.scene)}</p>
          <span class="stele-hint">点击翻转石碑 · VERSA</span>
        </div>
        <div class="stele-face stele-back">
          <h4><span>${escapeHTML(c.name)}</span><span>↺</span></h4>
          <div class="stele-expr">${escapeHTML(c.expr)}</div>
          <div class="stele-pit">${c.pit}</div>
          <label class="master" data-stop-flip="1">
            <input type="checkbox" data-card-master="${c.id}" ${mastered ? 'checked' : ''}>
            <span>已铭记此碑文</span>
          </label>
        </div>
      </div>
    </div>`;
  }).join('');
}

function renderMocks() {
  const cfg = getPlanConfig();
  const activeMocks = cfg.mocks;
  const calDays = is7D() ? DAYS_7D.filter(d => d.n >= 1) : DAYS.filter(d => d.week === 3);

  const daySummary7d = {
    1: '线性结构 + 卡诺图',
    2: '树/哈夫曼 + 74138/151',
    3: '图论全家桶 + 时序分析',
    4: '查找全章 + 时序设计/74161'
  };

  document.getElementById('mockSchedule').innerHTML = calDays.map(d => {
    const evs = activeMocks.filter(m => m.day === d.n);
    let evHtml = '';
    if (evs.length) {
      evHtml = evs.map(m => {
        const cls = m.subj === '数据结构' ? 'ds' : m.subj === '数字电子技术' ? 'dd' : 'oj';
        const done = STATE.mocks[m.id] && STATE.mocks[m.id].done ? 'done' : '';
        return `<span class="${cls} ${done}">${escapeHTML(m.name)}</span>`;
      }).join('');
    } else if (is7D()) {
      evHtml = `<span>${escapeHTML(daySummary7d[d.n] || '核心突破')}</span>`;
    } else if (d.n === 15) {
      evHtml = `<span>排序 &amp; DAC/ADC 收尾</span>`;
    } else {
      evHtml = `<span>错题 &amp; 公式总复盘</span>`;
    }
    return `<div class="ms-cell">
      <div class="r">DIES ${toRoman(d.n)}</div>
      <div class="d">${d.m}/${d.d}</div>
      <div class="ev">${evHtml}</div>
    </div>`;
  }).join('');

  const buildTable = (list, scoreHeader) => `
    <thead>
      <tr><th>完卷</th><th>场次与日期</th><th>${scoreHeader}</th><th>得分率</th><th>薄弱点与复盘记录</th></tr>
    </thead>
    <tbody>
      ${list.map(m => {
        const rec = STATE.mocks[m.id] || { done: false, score: '', max: 100, note: '' };
        const sNum = parseFloat(rec.score);
        const mNum = parseFloat(rec.max) || 100;
        const pct = !Number.isNaN(sNum) && mNum > 0 ? `${Math.round((sNum / mNum) * 100)}%` : '—';
        return `<tr id="mock-row-${m.id}">
          <td><input type="checkbox" data-mock-done="${m.id}" ${rec.done ? 'checked' : ''}></td>
          <td>
            <span class="mock-name">${escapeHTML(m.name)}</span>
            <span class="mock-date">Day ${toRoman(m.day)} · ${m.date} · ${escapeHTML(m.desc)}</span>
          </td>
          <td style="white-space:nowrap">
            <input type="number" min="0" step="0.5" placeholder="得分" value="${escapeHTML(rec.score)}" data-mock-score="${m.id}">
            <span> / </span>
            <input type="number" min="1" step="1" value="${escapeHTML(rec.max)}" data-mock-max="${m.id}">
          </td>
          <td class="mock-pct" id="mock-pct-${m.id}">${pct}</td>
          <td><textarea placeholder="记录失分章节、超时原因与补练计划…" data-mock-note="${m.id}">${escapeHTML(rec.note)}</textarea></td>
        </tr>`;
      }).join('')}
    </tbody>
  `;

  document.getElementById('mockPaper').innerHTML = buildTable(activeMocks.filter(m => m.type === 'paper'), '成绩 / 满分');
  document.getElementById('mockOJ').innerHTML = buildTable(activeMocks.filter(m => m.type === 'oj'), '总分 / 满分');
  renderMockChart();
}

function renderMockChart() {
  const activeMocks = getPlanConfig().mocks;
  const W = 820, H = 224, padL = 64, padR = 66, padT = 24, padB = 48;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const stepX = plotW / Math.max(1, activeMocks.length - 1);

  const grids = [0, 25, 50, 75, 100].map(g => {
    const y = padT + plotH * (1 - g / 100);
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#D5CBB8" stroke-dasharray="3 3"/>
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#8A7F70" font-family="Cinzel, serif" font-size="11">${g}%</text>`;
  }).join('');

  const pts = [];
  const bars = activeMocks.map((m, idx) => {
    const x = padL + idx * stepX;
    const rec = STATE.mocks[m.id] || {};
    const sNum = parseFloat(rec.score);
    const mNum = parseFloat(rec.max) || 100;
    const has = !Number.isNaN(sNum) && rec.score !== '' && mNum > 0;
    const pct = has ? Math.max(0, Math.min(100, (sNum / mNum) * 100)) : null;
    const shortName = m.name
      .replace('数据结构笔试全真模拟', 'DS模考')
      .replace('数据结构真题查漏', 'DS查漏')
      .replace('数据结构笔试模拟卷', 'DS模拟')
      .replace('数电笔试全真模拟', '数电模考')
      .replace('数电真题查漏', '数电查漏')
      .replace('数电模拟卷', '数电模拟')
      .replace('纯C机考模拟', '纯C机考')
      .replace('考前6大纯C骨架盲敲过关', '6骨架定型')
      .replace('机考模拟', '机考');
    const color = m.subj === '数据结构' ? '#182B49' : m.subj === '数字电子技术' ? '#A83F24' : '#B8924A';

    let pointSvg = `<circle cx="${x.toFixed(1)}" cy="${(padT + plotH).toFixed(1)}" r="3.5" fill="#D5CBB8"/>`;
    if (pct !== null) {
      const y = padT + plotH * (1 - pct / 100);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      pointSvg = `
        <line x1="${x.toFixed(1)}" y1="${(padT + plotH).toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${color}" stroke-width="10" opacity="0.2"/>
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="${color}" stroke="#FAF7EE" stroke-width="2"/>
        <text x="${x.toFixed(1)}" y="${(y - 10).toFixed(1)}" text-anchor="middle" fill="${color}" font-family="Cinzel, serif" font-size="11.5" font-weight="700">${Math.round(pct)}%</text>
      `;
    }
    return `${pointSvg}
      <text x="${x.toFixed(1)}" y="${H - 22}" text-anchor="middle" fill="#221F1D" font-size="11.2">${escapeHTML(shortName)}</text>
      <text x="${x.toFixed(1)}" y="${H - 7}" text-anchor="middle" fill="#8A7F70" font-family="Cinzel, serif" font-size="10">${m.date}</text>`;
  }).join('');

  const poly = pts.length >= 2
    ? `<polyline points="${pts.join(' ')}" fill="none" stroke="#B8924A" stroke-width="2.2"/>`
    : '';

  document.getElementById('mockChart').innerHTML = `
    <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="模拟考得分率走势图">
      ${grids}
      <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#182B49" stroke-width="1.5"/>
      ${poly}
      ${bars}
    </svg>
  `;
}

/* ---- 错题本 ---- */
function renderErrors() {
  const form = document.getElementById('errorForm');
  if (form && !form.elements.date.value) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    form.elements.date.value = `${yyyy}-${mm}-${dd}`;
  }

  const tbl = document.getElementById('errorTable');
  if (!STATE.errors.length) {
    tbl.innerHTML = `<thead><tr><th>日期</th><th>科目与章节</th><th>题目</th><th>错误原因</th><th>正确做法</th><th>三轮复习</th><th></th></tr></thead>
      <tbody><tr><td colspan="7" class="empty">尚无错题铭刻。每日 21:30 复盘时只记“错因一句话”，省时高效。</td></tr></tbody>`;
    return;
  }

  tbl.innerHTML = `
    <thead><tr><th>日期</th><th>科目与章节</th><th>题目</th><th>错误原因</th><th>正确做法</th><th>三轮复习 ☐☐☐</th><th></th></tr></thead>
    <tbody>
      ${STATE.errors.map(e => {
        const rev = Array.isArray(e.rev) ? e.rev : [false, false, false];
        return `<tr>
          <td style="white-space:nowrap;font-family:var(--f-mono);font-size:12.5px">${escapeHTML(e.date)}</td>
          <td><b>${escapeHTML(e.subj)}</b>${e.chapter ? `<br><span style="color:var(--muted);font-size:12.5px">${escapeHTML(e.chapter)}</span>` : ''}</td>
          <td class="q">${escapeHTML(e.question)}</td>
          <td><span class="reason-tag">${escapeHTML(e.reason)}</span></td>
          <td class="q">${escapeHTML(e.fix || '—')}</td>
          <td>
            <div class="rev">
              ${[0, 1, 2].map(i => `<input type="checkbox" title="第 ${i + 1} 轮复盘" data-err-rev="${e.id}:${i}" ${rev[i] ? 'checked' : ''}>`).join('')}
            </div>
          </td>
          <td><button type="button" class="del-btn" title="删除此条" data-err-del="${e.id}">✕</button></td>
        </tr>`;
      }).join('')}
    </tbody>
  `;
}

/* =========================================================================
   全局事件绑定与初始化
   ========================================================================= */

function renderAll() {
  renderChronicle();
  renderCanon();
  renderCodex();
  renderSortTable();
  renderStelae();
  renderMocks();
  renderErrors();
}

function bindEvents() {
  /* 页首模式切换（7日决战 / 21日全编） */
  document.getElementById('modeSwitch').addEventListener('click', e => {
    const btn = e.target.closest('.mode-btn');
    if (!btn || btn.dataset.mode === STATE.planMode) return;
    switchPlanMode(btn.dataset.mode);
  });

  /* 开考日期自定义 */
  document.getElementById('examDateInput').addEventListener('change', e => {
    if (!e.target.value) return;
    if (is7D()) STATE.examDate7d = e.target.value;
    else STATE.examDate21d = e.target.value;
    saveState();
    renderCountdown();
    showToast(`开考日期已更新为 ${e.target.value}`);
  });

  /* 顶部导航切换 */
  document.querySelector('.site-nav').addEventListener('click', e => {
    const btn = e.target.closest('.nav-btn');
    if (!btn) return;
    switchView(btn.dataset.view);
  });

  /* 定位今日按钮 */
  document.getElementById('btnToday').addEventListener('click', () => {
    const info = detectTodayDayNum();
    switchView('chronicle', true);
    jumpToDay(info.target);
  });

  /* View I: Chronicle 事件委托 */
  const vChron = document.getElementById('view-chronicle');
  vChron.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.task) {
      if (t.checked) STATE.tasks[t.dataset.task] = true;
      else delete STATE.tasks[t.dataset.task];
      saveState();
      renderChronicle();
    } else if (t.id === 'hideDoneDays') {
      STATE.hideDoneDays = t.checked;
      saveState();
      renderChronicle();
    }
  });

  vChron.addEventListener('click', e => {
    const phaseCard = e.target.closest('.phase-card');
    if (phaseCard) {
      const w = Number(phaseCard.dataset.week);
      STATE.weekFilter = STATE.weekFilter === w ? 0 : w;
      saveState();
      renderChronicle();
      document.getElementById('chronicleToolbar').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const wfChip = e.target.closest('#weekFilter .chip');
    if (wfChip) {
      STATE.weekFilter = Number(wfChip.dataset.week);
      saveState();
      renderChronicle();
      return;
    }
    const jumpBtn = e.target.closest('.jump-chip');
    if (jumpBtn) {
      jumpToDay(Number(jumpBtn.dataset.day));
      return;
    }
    const dayToggle = e.target.closest('[data-toggle-day]');
    if (dayToggle) {
      const cfg = getPlanConfig();
      const dn = Number(dayToggle.dataset.toggleDay);
      const day = cfg.days.find(d => d.n === dn);
      if (!day) return;
      const tasks = getDayTasks(day, cfg);
      const allDone = tasks.every(t => STATE.tasks[t.id]);
      tasks.forEach(t => {
        if (allDone) delete STATE.tasks[t.id];
        else STATE.tasks[t.id] = true;
      });
      saveState();
      renderChronicle();
      const label = dn === 0 ? '战前夜' : `第 ${toRoman(dn)} 日`;
      showToast(allDone ? `已重置${label}任务` : `${label}任务已全部完成 ✦`);
      return;
    }
    const codeLink = e.target.closest('[data-goto-code]');
    if (codeLink) {
      e.preventDefault();
      const cid = codeLink.dataset.gotoCode;
      if (CODES.some(c => c.id === cid)) {
        STATE.codeId = cid;
        STATE.codeQuery = '';
        if (STATE.codeFilter === 'core' && !CORE_7D_CODES.has(cid)) {
          STATE.codeFilter = 'all';
        }
        saveState();
        renderCodex();
        switchView('codex', true);
        document.getElementById('codexMain').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    const mockLink = e.target.closest('[data-goto-mock]');
    if (mockLink) {
      e.preventDefault();
      const mid = mockLink.dataset.gotoMock;
      switchView('tablets', true);
      const row = document.getElementById(`mock-row-${mid}`);
      if (row) row.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  /* View II: Canon 事件委托 */
  const vCanon = document.getElementById('view-canon');
  vCanon.addEventListener('click', e => {
    const sBtn = e.target.closest('[data-canon-subj]');
    if (sBtn) { STATE.canonFilter.subj = sBtn.dataset.canonSubj; saveState(); renderCanon(); return; }
    const lBtn = e.target.closest('[data-canon-lvl]');
    if (lBtn) { STATE.canonFilter.lvl = lBtn.dataset.canonLvl; saveState(); renderCanon(); return; }
    const stBtn = e.target.closest('[data-canon-status]');
    if (stBtn) { STATE.canonFilter.status = stBtn.dataset.canonStatus; saveState(); renderCanon(); }
  });
  vCanon.addEventListener('change', e => {
    const cid = e.target.dataset.canonCheck;
    if (cid) {
      if (e.target.checked) STATE.canonMastered[cid] = true;
      else delete STATE.canonMastered[cid];
      saveState();
      renderCanon();
    }
  });
  document.getElementById('canonQuery').addEventListener('input', e => {
    STATE.canonFilter.q = e.target.value;
    saveState();
    renderCanon();
  });

  /* View III: Codex & Sorting 事件委托 */
  const vCodex = document.getElementById('view-codex');
  vCodex.addEventListener('click', e => {
    const cfBtn = e.target.closest('[data-code-filter]');
    if (cfBtn) {
      STATE.codeFilter = cfBtn.dataset.codeFilter;
      if (STATE.codeFilter === 'core' && !CORE_7D_CODES.has(STATE.codeId)) {
        STATE.codeId = CODES[0].id;
      }
      saveState();
      renderCodex();
      return;
    }
    const codeBtn = e.target.closest('[data-code-id]');
    if (codeBtn) {
      STATE.codeId = codeBtn.dataset.codeId;
      saveState();
      renderCodex();
      return;
    }
    const copyBtn = e.target.closest('#btnCopyCode');
    if (copyBtn) {
      const item = CODES.find(c => c.id === copyBtn.dataset.copyId);
      if (item) copyText(item.code, copyBtn);
      return;
    }
    const sfBtn = e.target.closest('[data-sort-filter]');
    if (sfBtn) {
      STATE.sortState.filter = sfBtn.dataset.sortFilter;
      saveState();
      renderSortTable();
      return;
    }
    const sortTh = e.target.closest('[data-sort-col]');
    if (sortTh) {
      const col = sortTh.dataset.sortCol;
      if (STATE.sortState.key === col) STATE.sortState.dir *= -1;
      else { STATE.sortState.key = col; STATE.sortState.dir = 1; }
      saveState();
      renderSortTable();
      return;
    }
    const maskedTd = e.target.closest('[data-reveal]');
    if (maskedTd) {
      STATE.sortState.revealed[maskedTd.dataset.reveal] = true;
      saveState();
      renderSortTable();
      return;
    }
    const sortRow = e.target.closest('[data-jump-code]');
    if (sortRow) {
      const cid = sortRow.dataset.jumpCode;
      if (CODES.some(c => c.id === cid)) {
        STATE.codeId = cid;
        if (STATE.codeFilter === 'core' && !CORE_7D_CODES.has(cid)) {
          STATE.codeFilter = 'all';
        }
        saveState();
        renderCodex();
        document.getElementById('codexMain').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
  vCodex.addEventListener('change', e => {
    if (e.target.dataset.codeMaster) {
      const cid = e.target.dataset.codeMaster;
      if (e.target.checked) STATE.codeMastered[cid] = true;
      else delete STATE.codeMastered[cid];
      saveState();
      renderCodex();
    } else if (e.target.id === 'reciteMode') {
      STATE.sortState.recite = e.target.checked;
      if (e.target.checked) STATE.sortState.revealed = {};
      saveState();
      renderSortTable();
    }
  });
  document.getElementById('resetReveal').addEventListener('click', () => {
    STATE.sortState.recite = true;
    STATE.sortState.revealed = {};
    saveState();
    renderSortTable();
    showToast('已重新遮盖复杂度与稳定性');
  });
  document.getElementById('codeQuery').addEventListener('input', e => {
    STATE.codeQuery = e.target.value;
    saveState();
    renderCodex();
  });

  /* View IV: Tablets, Mocks & Error Book 事件委托 */
  const vTab = document.getElementById('view-tablets');
  vTab.addEventListener('click', e => {
    const catBtn = e.target.closest('[data-card-cat]');
    if (catBtn) {
      STATE.cardCat = catBtn.dataset.cardCat;
      saveState();
      renderStelae();
      return;
    }
    if (e.target.closest('[data-stop-flip]')) return;
    const stele = e.target.closest('[data-stele]');
    if (stele) {
      const id = stele.dataset.stele;
      if (STATE.cardFlipped[id]) delete STATE.cardFlipped[id];
      else STATE.cardFlipped[id] = true;
      saveState();
      stele.classList.toggle('flipped', !!STATE.cardFlipped[id]);
      return;
    }
    const delBtn = e.target.closest('[data-err-del]');
    if (delBtn) {
      const id = delBtn.dataset.errDel;
      STATE.errors = STATE.errors.filter(x => String(x.id) !== String(id));
      saveState();
      renderErrors();
      showToast('已移除该条错题记录');
    }
  });

  vTab.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const stele = e.target.closest('[data-stele]');
      if (stele && !e.target.closest('[data-stop-flip]')) {
        e.preventDefault();
        stele.click();
      }
    }
  });

  document.getElementById('flipAll').addEventListener('click', () => {
    CARDS.forEach(c => {
      if (STATE.cardCat === 'all' || c.cat === STATE.cardCat) STATE.cardFlipped[c.id] = true;
    });
    saveState();
    renderStelae();
  });
  document.getElementById('unflipAll').addEventListener('click', () => {
    CARDS.forEach(c => {
      if (STATE.cardCat === 'all' || c.cat === STATE.cardCat) delete STATE.cardFlipped[c.id];
    });
    saveState();
    renderStelae();
  });

  vTab.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'onlyUnmastered') {
      STATE.onlyUnmastered = t.checked;
      saveState();
      renderStelae();
    } else if (t.dataset.cardMaster) {
      const id = t.dataset.cardMaster;
      if (t.checked) STATE.cardMastered[id] = true;
      else delete STATE.cardMastered[id];
      saveState();
      renderStelae();
    } else if (t.dataset.mockDone) {
      const id = t.dataset.mockDone;
      STATE.mocks[id].done = t.checked;
      saveState();
      renderMocks();
    } else if (t.dataset.errRev) {
      const [eid, idxStr] = t.dataset.errRev.split(':');
      const item = STATE.errors.find(x => String(x.id) === String(eid));
      if (item) {
        if (!Array.isArray(item.rev)) item.rev = [false, false, false];
        item.rev[Number(idxStr)] = t.checked;
        saveState();
      }
    }
  });

  vTab.addEventListener('input', e => {
    const t = e.target;
    const mid = t.dataset.mockScore || t.dataset.mockMax || t.dataset.mockNote;
    if (!mid) return;
    if (t.dataset.mockScore) STATE.mocks[mid].score = t.value;
    if (t.dataset.mockMax) STATE.mocks[mid].max = t.value;
    if (t.dataset.mockNote) STATE.mocks[mid].note = t.value;
    saveState();
    const rec = STATE.mocks[mid];
    const sNum = parseFloat(rec.score);
    const mNum = parseFloat(rec.max) || 100;
    const pctEl = document.getElementById(`mock-pct-${mid}`);
    if (pctEl) {
      pctEl.textContent = (!Number.isNaN(sNum) && rec.score !== '' && mNum > 0)
        ? `${Math.round((sNum / mNum) * 100)}%`
        : '—';
    }
    renderMockChart();
  });

  document.getElementById('errorForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const entry = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      date: fd.get('date') || '',
      subj: fd.get('subj') || '数据结构',
      chapter: (fd.get('chapter') || '').trim(),
      question: (fd.get('question') || '').trim(),
      reason: fd.get('reason') || '概念不清',
      fix: (fd.get('fix') || '').trim(),
      rev: [false, false, false]
    };
    if (!entry.question) return;
    STATE.errors.unshift(entry);
    saveState();
    e.target.elements.question.value = '';
    e.target.elements.fix.value = '';
    renderErrors();
    showToast('错题已铭刻入册');
  });

  /* 页脚：导出 / 导入 / 重置 */
  document.getElementById('btnExport').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(STATE, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const now = new Date();
    const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    a.href = url;
    a.download = `anamnesis-review-progress-${stamp}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('复习进度 JSON 已导出');
  });

  document.getElementById('fileImport').addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        STATE = loadState();
        renderStaticChronicleBlocks();
        renderCountdown();
        switchView(STATE.view, true);
        renderAll();
        showToast('进度记录已成功导入 ✦');
      } catch (_) {
        showToast('导入失败：JSON 文件格式无效');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  document.getElementById('btnReset').addEventListener('click', () => {
    if (!window.confirm('确定要清空所有打卡进度、掌握状态、模拟考成绩与错题本吗？此操作不可撤销。')) return;
    const keepMode = STATE.planMode;
    localStorage.removeItem(STORAGE_KEY);
    STATE = createDefaultState();
    STATE.planMode = keepMode;
    saveState();
    renderStaticChronicleBlocks();
    renderCountdown();
    switchView('chronicle', true);
    renderAll();
    showToast('全部记录已重置');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderStaticChronicleBlocks();
  renderCodexNotes();
  renderCountdown();
  setInterval(renderCountdown, 1000);
  switchView(STATE.view, true);
  renderAll();
  bindEvents();
});
