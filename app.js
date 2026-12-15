const I = {
    map: 'M9 5H4v4h5zM20 3h-5v4h5zm0 14h-5v4h5zM4 15h5v4H4zM9 7h3v12h3M9 17h3M12 12V5h3',
    route: 'M8 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0m13 14a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M8 5h9a3.5 3.5 0 1 1 0 7H7a3.5 3.5 0 1 0 0 7h9',
    book: 'M4 4h16v16H4zM9 4v16M12 9h5m-5 4h5', search: 'M17 10.5a6.8 6.8 0 1 1-13.6 0 6.8 6.8 0 0 1 13.6 0M16 16l5 5',
    compare: 'M3 4h7v16H3zm11 0h7v16h-7z', help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.2q-2 1-2 2.8m0 3v.3',
    next: 'm9 6 6 6-6 6', back: 'm15 6-6 6 6 6', close: 'm6 6 12 12m0-12L6 18', fit: 'M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4M9 9h6v6H9z',
    file: 'M6 3h8l4 4v14H6zM13 3v6h5m-9 4h6m-6 4h4', external: 'M13 4h7v7m0-7L10 14m0-9H4v15h15v-6',
    plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', down: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5', check: 'm4 12 5 5L20 6',
    pointer: 'M5 3l15 11h-7l-4 6z', sort: 'M4 7h16M4 12h11M4 17h7', arrow: 'M4 12h16m-6-6 6 6-6 6', left: 'M20 12H4m6-6-6 6 6 6', expand: 'M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6',
    scan: 'M3 4h18v6H3zm0 10h18v6H3zM6 7h1m-1 10h1',
    prep: 'M5 5a10 10 0 1 1-2 10M5 2v5h5m2 0v6l4 2',
    theory: 'M2 13h4l3 7 5-16h8m-7 6 6 8m0-8-6 8',
    multi: 'M9 3h6v5H9zM2 16h6v5H2zm14 0h6v5h-6zM12 8v4m-7 4v-4h14v4',
    batch: 'M9 4 5 20M19 4l-4 16M4 9h17M3 15h17',
    verify: 'M12 2 4 5v7c0 4 4 8 8 10 4-2 8-6 8-10V5zM8 12l3 3 5-6',
    app: 'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z'
};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ic = (k, s = 17) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + I[k] + '"/></svg>';
$$('[data-i]').forEach(a => a.outerHTML = ic(a.dataset.i, 18));
const esc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const root = $('#main'), modal = $('#modal'), tip = $('#tip'), by = new Map(D.map(p => [p.id, p])), pick = id => by.get(+id);
const group = {
    scan: ['单服务器与同态加密', '扫描全库时，怎样省计算或带宽？', '#227c79', [[100, 'SealPIR', '压缩请求，服务端展开'], [13, 'Spiral', '组合多种同态加密'], [29, 'SimplePIR', '用矩阵向量乘法加速扫描'], [54, 'YPIR', '省去离线提示下载']]],
    prep: ['预处理与更新', '能否事先做一部分工作，让查询时少读数据？', '#416eb0', [[106, 'PSIR', '客户端保留跨次查询状态'], [1, 'CK20', '查询前先取一份提示'], [46, 'Piano', '用异或提示减少在线读取'], [62, 'Plinko', '数据库更新也能快速处理']]],
    theory: ['理论构造与下界', '在不同假设下，查询还能多快、通信还能多省？', '#8063a6', [[112, 'BIM', '提出服务器预处理模型'], [24, 'Optimal PIR', '兼顾低通信和次线性计算'], [202, 'LMW', '用 Ring-LWE 构造双高效 PIR'], [60, '黑盒构造下界', '哪些密码工具还不够用']]],
    multi: ['多服务器与容错', '多份数据能换来怎样的隐私与容错能力？', '#aa662c', [[105, 'FSS / DPF', '把一个选择函数拆成两份'], [45, 'More is Merrier', '放宽服务器不串通假设'], [77, 'ZELDA', '无条件安全的预处理']]],
    batch: ['关键词与批量', '不知道下标，或一次要查很多条，怎么办？', '#407f52', [[17, 'Constant-weight', '用恒重码匹配关键词'], [48, 'PIRANA', '合并多条查询的计算'], [68, 'Key-to-Index', '把关键词映射到下标']]],
    verify: ['验证与恶意安全', '如何发现服务器给了错误答案？', '#ac5267', [[27, 'Authenticated PIR', '检查取回的记录是否可信'], [53, 'VeriSimplePIR', '为 SimplePIR 增加验证'], [75, '小存储验证', '降低客户端持久存储']]],
    app: ['应用与扩展', '密码学原语如何变成现实中的查询服务？', '#417999', [[10, 'Checklist', '私密查询风险名单'], [207, 'Tiptoe', '隐藏网络搜索意图'], [65, 'Peer2PIR', '保护 IPFS 中的查询']]]
};
// Keep the same topic colors across the yearbook, mind map and paper drawer.
for (const [key, , , tint] of fields) group[key][2]=tint;
const G = Object.keys(group), C = g => '--c:' + group[g][2] + ';', papers = g => D.filter(p => p.g === g);
const stories = [
    [
        "请求与回复有多大",
        "取一条 256 B 的记录，要传多少数据？",
        "先分清上行请求和下行回复。Respire 报告的 6.1 KB 是一次查询的双向通信量，Pirouette 的 36 B 只算上行。两组实验的数据库规模也不同。",
        [103, "XPIR 把数据排成多维数组，逐维筛选。多递归一层，请求可以更短，回复却可能变长。"],
        [100, "客户端把选择向量压进密文，服务器负责展开。相比 XPIR，实验中的请求最小约为原来的 1/274。"],
        [4, "OnionPIR 处理的是递归时的回复膨胀。取 30 KB 记录，服务器约回传 128 KB。"],
        [13, "Spiral 改写两种密文间的转换和打包。在论文对比的多组配置中，基础版吞吐至少是 OnionPIR 的两倍。"],
        [34, "小记录往往填不满密文。Respire 切换多项式环的大小，从逾百万条 256 B 记录中取一条，在线通信约为 Spiral 的 1/5.9。"],
        [121, "在 2²⁵ 条记录上，Pirouette 把请求压到 36 B，服务器单核计算用时约为 Respire 的两倍。"]
    ],
    [
        "少读数据与更新",
        "每次查询只读约 √N 条，剩下的工作去了哪里？",
        "客户端先保存若干组记录的异或值，称为提示。以后有两笔维护开销。数据库改了一条，要修正受影响的提示。即使数据库不变，查询本身也可能消耗提示。",
        [1, "CK20 的双服务器方案先算好整组的异或值。查询时再取去掉目标后的异或值，两者异或就只剩目标记录。"],
        [12, "CHK22 让单服务器的一次准备支持多次查询。全同态版本要查到约 √N 次，最初的全库计算才摊到每次约 √N。"],
        [46, "Piano 让客户端先读一遍全库，用伪随机函数选组。在线只需访问一小部分记录，但备用提示用完要重建。"],
        [62, "记录变了，Plinko 可以从记录编号反查受影响的提示，把单条记录的最坏更新时间降到多对数级。"],
        [87, "ESCAPE（2027 年会议预告）处理提示耗尽的问题。每次查询后补充提示，省去定期整表重建，首次准备仍要做。"]
    ],
    [
        "双高效 PIR",
        "通信和查询计算都省，服务器要多存多少？",
        "双高效 PIR 追求短通信和低查询计算。实际能容纳多大的库，还要看预处理后的数据占多少空间，以及快速查询是否要求成批提交。",
        [112, "BIM 允许服务器额外存一份预计算结果，研究多给多少空间，查询时才能少读原库。"],
        [114, "BIPW 尝试把数据库编码后公开，让读者只访问少数位置。候选方案的隐私性依赖专门的置换困难假设。"],
        [202, "LMW 在 Ring-LWE 假设下把查询化为多项式求值。服务器预处理一次，所有客户端都能复用。此后单次通信和计算均为多对数级。"],
        [302, "早期原型实现了 LMW。即使只有约八千条记录，普通硬件上的运行时间仍以分钟计。"],
        [61, "改用代数限制较少的同态加密。论文实验中，速度超过此前实现的 4 倍，内存访问次数降至不足 1/8。"],
        [401, "在 2²³ 条记录上，批处理方案把服务器状态从 733 TB 减到 171 GB。一次取 5,461 条要等 112 秒，21 ms 是均摊到每条的时间。"]
    ],
    [
        "多副本与容错",
        "服务器互不串通，就能拿到正确答案吗？",
        "不串通约束的是谁能看出查询目标。要从错误回复中取回数据，还得看多少台会出错，客户端能否唯一确定答案。",
        [104, "CGKS 把一个问题拆给多台保存同一数据库的服务器。单台看不出查询位置，用户合并各方回复得到目标记录。"],
        [105, "两台服务器各拿一把短密钥，在本地展开各自的选择向量。DPF 省下了上传长向量的流量，但两台仍不能串通。"],
        [44, "将 DPF 和纠删码结合。即使部分节点掉线或答错，只要故障数未超出设计门限，客户端仍能恢复唯一答案。"],
        [58, "若过半回复可能有错，列表译码可以交回一小组候选值，保证正确值在其中。选出唯一答案还需要额外信息。"],
        [403, "Cohort 在至多 25% 的服务器给出恶意回复时仍能恢复正确记录。客户端还可公开证明节点作恶，同时保密查询目标。"]
    ],
    [
        "关键词与批量查询",
        "只知道关键词，不知道行号，怎么取值？",
        "有两种常见做法。可以让服务器在密文上逐键判等，也可以先整理键值表，让客户端从关键词算出要查的位置。后一种要把建表和维护映射的成本算进去。",
        [17, "恒重码给每个词分配一个编码，每个编码中 1 的个数相同。服务器只需检查指定位置，就能在密文上判断是否匹配。"],
        [48, "PIRANA 把多次判等放进同一密文的不同槽里，一次运算同时处理多个查询。"],
        [30, "ChalametPIR 走映射这条路。客户端从关键词算出几个位置，把它们合成一次请求，复用按行号查询的协议。"],
        [68, "换用稀疏键值表、哈希或紧凑索引。在论文所测配置下，在线通信约为 ChalametPIR 的 1/15 到 1/178，初始化开销另计。"],
        [78, "BKPIR 处理一词对应多个文档的情况。每个词对应一组文档，服务器对这些集合做交、并、补，支持布尔搜索。"]
    ],
    [
        "验证与恶意服务器",
        "验证通过，究竟说明了什么？",
        "若客户端事先知道可信摘要，就能检查记录是否出自指定版本。若摘要也由服务器提供，一致性证明可以约束它前后给出相符的答案，却无法替数据来源背书。",
        [27, "Authenticated PIR 的单服务器版依赖可信渠道提供摘要。多服务器版要求至少一台诚实，检测到不一致时允许中止。"],
        [37, "即使服务器在初始化时就作恶，也不能让它从客户端是否中止猜出目标。作者把验证请求混进正常查询，让服务器难以区分。"],
        [53, "VeriSimplePIR 给 SimplePIR 加上可复用的离线证明。诚实服务器的在线计算基本不变，在线通信约为 SimplePIR 的 1.1 至 1.5 倍。"],
        [75, "让服务器代算一部分验证工作。8 GiB 数据库上，客户端常驻状态减至 512 KiB，服务器吞吐约为 VeriSimplePIR 的 40%。"],
        [74, "BALANCED-PIR 同时考虑验证和次线性查询。快速查询缺少可用提示时切换到备用协议，服务器看不出何时切换。"]
    ],
    [
        "从查表到搜索",
        "用户查的是网址、网页，还是存文件的节点？",
        "PIR 直接隐藏的是读取位置。浏览器如何检查网址，搜索引擎如何排名，分布式网络如何定位文件，各自还会暴露不同的信息。",
        [10, "Checklist 让浏览器私下查风险名单，连网址哈希的前几位也不用直接交出去。名单新增记录时，客户端还要更新提示。"],
        [209, "Coeus 先在密文上按词频给文档打分，取回候选文档的元信息。等用户选中一篇，再取正文。"],
        [207, "Tiptoe 按语义相似度找网页，再用 SimplePIR 的变体读网址。论文用 45 台机器加速计算，隐私保证不依赖这些机器互不串通。"],
        [65, "在 IPFS 里，定位文件的过程也会暴露兴趣。Peer2PIR 分开保护节点路由、查找内容提供者和读取数据块三个步骤。"],
        [123, "PIR-DSN 把稀疏的文件标识映射到紧凑行号，再借助多个存储节点的副本纠正错误回复。"]
    ],
    [
        "免下载提示",
        "只查一次，值得先下载几百 MB 吗？",
        "第一次查询时，SimplePIR 要先下载一份提示，YPIR 则可以直接查。把滑块向右拖，看看多次查询后哪种方案传输的数据更少。",
        [29, "SimplePIR 先把部分矩阵乘法结果交给客户端，服务器在线扫描速度接近内存带宽。DoublePIR 多做一层递归，缩小客户端要存的提示。"],
        [38, "HintlessPIR 把提示留在服务器，让服务器对加密输入做原先由客户端完成的那部分矩阵运算。"],
        [54, "YPIR 通过打包密文取消离线通信。在上面的 32 GB 实验里，YPIR 和 SimplePIR 的单核吞吐分别为 12.1 和 12.5 GB/s。"],
        [73, "InsPIRe 改写密文打包和选列步骤。与 YPIR 相比，论文所测配置的在线查询通信最多减少一半。"],
        [81, "ZipPIR 允许客户端先上传公钥，此后由服务器维护提示。在 1 GB 库上，每个客户端占用的服务器空间不到 200 KB。"]
    ]
];
const landmarks = G.flatMap(g => group[g][3].map(a => a[0]));
let tab = 'map', branch = '', story = 0, stack = [], compare = [], filter = { q: '', v: '', y: '', g: '', scope: '', tag: '' }, newest = true, lastFocus;
const visible = () => modal.open;

function note(msg) { let n = $('#toast'); n.hidden = false; n.textContent = msg; clearTimeout(n.t); n.t = setTimeout(() => n.hidden = true, 2450); }

function iconBtn(action, label, icon) { return '<button data-action="' + action + '" title="' + label + '" aria-label="' + label + '">' + ic(icon, 19) + '</button>'; }
const label = (p) => esc(p.v) + ' · ' + p.y + (p.y > 2026 ? ' 预告' : '');
const linkBtn = (p, full = false) => '<button data-add="' + p.id + '" class="add ' + (compare.includes(p.id) ? 'chosen' : '') + '" aria-label="' + (compare.includes(p.id) ? '移出对比' : '加入对比') + '" title="' + (compare.includes(p.id) ? '移出对比' : '加入对比') + '">' + ic(compare.includes(p.id) ? 'check' : 'plus') + (full ? (compare.includes(p.id) ? '已加入对比' : '加入对比') : '') + '</button>';
const source = p => '<div class="sources">' + (p.url ? '<a href="' + esc(p.url) + '" target="_blank" rel="noreferrer">' + ic('external') + '在线来源</a>' : '') + (p.more ? '<a href="' + esc(p.more) + '" target="_blank" rel="noreferrer">' + ic('external') + (p.id === 46 ? '作者稿' : p.id === 211 ? '后续分析' : p.id === 125 || p.id === 130 ? '作者介绍' : '会议目录') + '</a>' : '') + '</div>';
const tagbox = p => p.tags.length ? '<div class="tagbox">' + p.tags.map(k => '<span>' + esc(k) + '</span>').join('') + '</div>' : '';
const norm = s => s.normalize('NFKC').toLowerCase().replace(/[\s.\-—·’'_:：‑–/]/g, '');
for (const p of D)
    p.key = norm([p.n, p.title, p.y, p.v, p.s, p.how, p.cost, p.tags.join(' '), p.alias || '', group[p.g][0]].join(' '));

function match(p, q) { return q.toLowerCase().trim().split(/\s+/).every(k => p.key.includes(norm(k))); }

function showTab(t, b = '') {
    if(!resolvingLocation && root.firstElementChild)
        positionByPage.set(location.hash||'#home',root.scrollTop);
    hideTip();
    tab = t;
    branch = b;
    const active = ({lines:'guide', paths:'guide', subject:'atlas', primer:'atlas'})[t] || t;
    $$('nav button').forEach(a => a.setAttribute('aria-pressed', a.dataset.tab===active));
    root.className = tab;
    root.scrollTop = 0;
    if(t==='atlas') atlasHome();
    if(t==='subject') subjectPage(b);
    if(t==='guide') guidePage();
    if(t==='primer') primerPage(b);
    if(t==='lines') lineage();
    if(t==='map') b ? submap() : overview();
    if(t==='paths') paths();
    if(t==='index') indexPage();
    if(t==='net') network(focal, true);
    remember();
}
const meta = p => '<div class="meta"><span class="category">' + group[p.g][0] + '</span><span>' + label(p) + '</span></div>';
let x = 0, y = 0, z = 1, base = 1, w, h, drag;
const bez = (a, b, c, d, t, opacity = 0.55, width = 1.5) => '<path d="M' + a + ' ' + b + ' C' + (a + (c - a) * .44) + ' ' + b + ' ' + (a + (c - a) * .56) + ' ' + d + ' ' + c + ' ' + d + '" stroke="' + t + '" stroke-opacity="' + opacity + '" stroke-width="' + width + '" fill="none"/>';

function gridTop() { return '<div class="maphead"><div><b>思维导图</b><span class="vline"></span>' + G.length + ' 个方向 <span class="mut">/</span> ' + D.length + ' 篇文献</div><button data-action="help">收录说明 ' + ic('help', 15) + '</button></div>'; }

function overview() {
    root.innerHTML = gridTop() + '<div id="board" aria-label="私有信息检索思维导图"><div id="scene"></div></div><div id="under"><div class="key">' + ic('pointer', 16) + '悬停预览<span>·</span>点击论文看详情<span>·</span>点击分支看全部</div><div class="zooms">' + iconBtn('minus', '缩小', 'minus') + '<button data-action="fit" id="zoom" title="回到全景">100%</button>' + iconBtn('plus', '放大', 'plus') + '<em></em>' + iconBtn('fit', '适应窗口', 'fit') + '</div></div>';
    const b = $('#board');
    b.addEventListener('wheel', e => { if (mobile())
        return; e.preventDefault(); scale(z * (e.deltaY < 0 ? 1.12 : 1 / 1.12), e.clientX, e.clientY); }, { passive: false });
    b.onpointerdown = e => { if (e.button || mobile())
        return; drag = [e.clientX, e.clientY, x, y, false]; };
    b.onpointermove = e => { if (!drag)
        return; const dx = e.clientX - drag[0], dy = e.clientY - drag[1]; if (Math.abs(dx) + Math.abs(dy) > 5 || drag[4]) {
        if (!drag[4])
            b.setPointerCapture(e.pointerId);
        drag[4] = true;
        b.classList.add('holding');
        hideTip();
        x = drag[2] + dx;
        y = drag[3] + dy;
        move();
    } };
    b.onpointercancel = b.onpointerup = () => { b.classList.remove('holding'); drag = null; };
    draw();
}
const mobile = () => root.clientWidth < 970 || root.clientHeight < 550;

function category(g) { let a = group[g]; return '<button data-group="' + g + '" class="bname" style="' + C(g) + '">' + ic(g, 19) + '<strong>' + a[0] + '</strong><span>' + papers(g).length + '</span>' + ic('next', 14) + '</button>'; }

function leaf([id, n, s], l, pos, g) { const p = pick(id); return '<button data-paper="' + id + '" class="leaf ' + (l ? 'le' : 'ri') + '" style="' + C(g) + pos + '"><div><b>' + esc(n) + '</b><time>' + p.y + '</time></div><small>' + s + '</small></button>'; }

function draw() {
    if (!$('#scene'))
        return;
    hideTip();
    let b = $('#board'), sc = $('#scene');
    if (mobile()) {
        sc.removeAttribute('style');
        sc.innerHTML = '<div class="compact"><div class="smalltitle">PIR <span>私有信息检索</span></div>' + G.map(g => '<section style="' + C(g) + '">' + category(g) + '<div>' + group[g][3].map(p => leaf(p, false, '', g)).join('') + '</div></section>').join('') + '</div>';
        return;
    }
    w = Math.max(1180, Math.min(1650, b.clientWidth - 12));
    h = Math.max(586, Math.min(1050, b.clientHeight - 6));
    let mx = w / 2, my = h / 2;
    let items = '', curves = '', rings = '';
    const left = ['scan', 'prep', 'theory'], right = ['multi', 'batch', 'verify', 'app'];
    for (let i = 0; i < 18; i++) {
        let r = 80 + i * 1.54;
        rings += '<ellipse cx="117" cy="117" rx="' + r + '" ry="' + (r * .81) + '" transform="rotate(' + (i * 10) + ' 117 117)" fill="none" stroke="#338675" opacity=".23" stroke-width=".9"/>';
    }
    for (let [list, l] of [[left, true], [right, false]]) {
        const dir = l ? -1 : 1;
        let m = list.length, pad = 5, block = (h - 2 * pad) / m;
        list.forEach((g, i) => {
            let [, , col, show] = group[g], cy = (i + .5) * block + pad, dy = cy - my, bcy = my + dy * .83, bw = ({ scan: 222, prep: 178, theory: 187, multi: 187, batch: 178, verify: 187, app: 162 })[g], bx = mx + dir * ((w * .113 + 6) + (Math.abs(dy) < h * .2 ? 0 : -15)), ex = l ? Math.floor(w * .178) : Math.ceil(w * .822);
            let gap = block / (show.length + .31);
            curves += bez(mx + dir * 40, my + dy * .13, bx, bcy, col, .75, 2.3);
            items += '<div class="bwrap" style="top:' + bcy + 'px;width:' + bw + 'px;left:' + (l ? bx - bw : bx) + 'px">' + category(g) + '</div>';
            show.forEach((p, j) => {
                let py = cy + gap * (j - (show.length - 1) * .5), out = bx + dir * (bw - 4);
                curves += bez(out, bcy, ex, py, col, .55, 1.45) + '<circle cx="' + ex + '" cy="' + py + '" r="3.4" fill="#f9faf7" stroke="' + col + '" stroke-width="1.65"/>';
                items += leaf(p, l, 'top:' + py + 'px;' + (l ? 'right:' : 'left:') + (l ? w - ex : ex + 4) + 'px;width:' + ((l ? ex : w - ex) - 12) + 'px', g);
            });
        });
    }
    sc.innerHTML = '<svg class="lines" width="' + w + '" height="' + h + '" aria-hidden="true">' + curves + '</svg><div class="hub"><svg viewBox="0 0 234 234" aria-hidden="true">' + rings + '</svg><button data-action="help" aria-label="PIR 介绍与阅读指南"><b>PIR</b><span>私有信息检索</span></button></div>' + items;
    sc.style.cssText = 'width:' + w + 'px;height:' + h + 'px;';
    base = Math.min(b.clientWidth / w, b.clientHeight / h, b.clientWidth > 1800 ? 1.09 : 1);
    resetZoom();
}

function move() {
    let sc = $('#scene');
    if (!sc || mobile())
        return;
    let b = $('#board'), a = base * z;
    x = Math.max(-w * a * .5, Math.min(x, w * a * .5));
    y = Math.max(-h * a * .5, Math.min(y, h * a * .5));
    sc.style.transform = 'translate(' + (b.clientWidth / 2 - w * .5 + x) + 'px,' + (b.clientHeight / 2 - h * .5 + y) + 'px) scale(' + a + ')';
    $('#zoom').textContent = Math.round(z * 100) + '%';
}

function resetZoom() { z = 1; x = 0; y = 0; move(); }

function scale(to, cx, cy) { if (!$('#board'))
    return; hideTip(); let b = $('#board').getBoundingClientRect(), dx = cx ? cx - b.left - b.width / 2 : 0, dy = cy ? cy - b.top - b.height / 2 : 0; let old = z; z = Math.max(.64, Math.min(2.9, to)); x = dx + (x - dx) * z / old; y = dy + (y - dy) * z / old; move(); }
window.addEventListener('resize', () => { hideTip(); if (tab === 'map' && !branch)
    draw(); });

function submap() {
    let a = group[branch], ps = papers(branch), years = [...new Set(ps.map(p => p.y))];
    root.innerHTML = '<div class="sub" style="' + C(branch) + '"><div class="crumb"><button data-action="home">' + ic('left') + '思维导图</button><span>/</span>' + a[0] + '<div class="grow"></div><button data-lookup="' + branch + '">' + ic('book') + '索引筛选</button></div><div class="tree"><aside><div class="emblem">' + ic(branch, 25) + '</div><h1>' + a[0] + '</h1><p>' + a[1] + '</p><small>' + ps.length + ' 篇文献 · 按年份展开</small><button class="outline" data-read="' + G.indexOf(branch) + '">阅读演进脉络 ' + ic('arrow') + '</button></aside><div class="branches">' + years.map(y => '<div class="year"><time>' + y + '</time><div class="fan">' + ps.filter(p => p.y === y).map(p => '<button data-paper="' + p.id + '"><span>' + esc(p.n) + '</span><small>' + esc(p.s) + '</small><em>' + esc(p.v) + (p.y > 2026 ? ' · 预告' : '') + '</em></button>').join('') + '</div></div>').join('') + '</div></div><div class="siblings">' + G.filter(g => g !== branch).map(category).join('') + '</div></div>';
}
let focal = 104, trail = [];

function network(id, back = false) {
    if (id !== focal && !back)
        trail.push(focal);
    focal = id;
    const p = pick(id), left = [], right = [], others = [];
    for (const [j, t, m] of p.links)
        (t === '对照' ? others : left).push([pick(j), t, m]);
    for (const u of D)
        for (const [j, t, m] of u.links)
            if (j === id)
                (t === '对照' ? others : right).push([u, t, m]);
    const one = ([u, t, m]) => '<button class="relative" data-center="' + u.id + '" style="' + C(u.g) + '"><div><span class="rt rt' + t + '">' + t + '</span><strong>' + esc(u.n) + '</strong><time>' + u.y + (u.status ? ' · ' + (u.y > 2026 ? '预告' : u.v === 'ePrint' ? '预印本' : '海报') : '') + '</time></div><p>' + esc(m) + '</p></button>';
    const col = (list, desc) => '<section class="relcol">' + (list.slice().sort((a, b) => (a[1] === '改进' ? 0 : 1) - (b[1] === '改进' ? 0 : 1)).map(one).join('') || '<div class="absent">本图暂未收录' + desc + '。<br>可查看下方的同题对照或切换论文。</div>') + '</section>';
    root.innerHTML = '<div class="page net"><div class="sectionhead"><div><div class="kicker">PAPER CONNECTIONS</div><h1>论文关系</h1></div><p>箭头从前作指向借鉴或改进它的论文。点击关联论文，可切换研究起点。</p></div><div class="chooser">' + (trail.length ? '<button class="outline" data-action="prior">' + ic('left') + '返回</button>' : '') + '<select aria-label="切换中心论文" id="focuspick">' + [...D].reverse().map(v => '<option value="' + v.id + '" ' + (v.id === id ? 'selected' : '') + '>' + v.y + ' · ' + esc(v.n) + '</option>').join('') + '</select>' + [104, 29, 46, 17, 53, 202].map((j, i) => '<button data-center="' + j + '" aria-pressed="' + (j === id) + '">' + ['CGKS', 'SimplePIR', 'Piano', '恒重码 PIR', 'VeriSimplePIR', 'LMW'][i] + '</button>').join('') + '</div><div class="netlabels"><span>相关前作 · ' + left.length + '</span><span>当前论文</span><span>后续工作 · ' + right.length + '</span></div><div class="graph"><svg class="netlines" aria-hidden="true"></svg>' + col(left, '直接前作') + '<section id="focuscard" style="' + C(p.g) + '">' + meta(p) + '<h2>' + esc(p.n) + '</h2><strong>' + esc(p.s) + '</strong><p>' + esc(p.how) + '</p><button data-open="' + id + '" class="primary">论文详情 ' + ic('arrow') + '</button>' + paperFlows.button(id,'side') + '</section>' + col(right, '直接后续工作') + '</div>' + (others.length ? '<h3 class="contrast">同题对照 · ' + others.length + ' <small>按问题配对，无继承含义</small></h3><div class="related">' + others.map(one).join('') + '</div>' : '') + '</div>';
    $('#focuspick').onchange = e => network(+e.target.value);
    root.scrollTop = 0;
    drawEdges();
    remember();
}

function drawEdges() {
    let box = $('.graph');
    if (!box || innerWidth < 870)
        return;
    const svg = $('.netlines'), wrap = box.getBoundingClientRect(), c = $('#focuscard').getBoundingClientRect();
    let lines = '';
    $$('.graph .relative').forEach(a => { let r = a.getBoundingClientRect(), l = r.left < c.left, base = c.top + c.height / 2 - wrap.top, other = r.top + r.height / 2 - wrap.top, x0 = (l ? r.right : c.right) - wrap.left, x1 = (l ? c.left : r.left) - wrap.left, y0 = l ? other : base, y1 = l ? base : other, col = $('.rt改进', a) ? '#35877a' : '#8095b0'; lines += bez(x0, y0, x1 - 6, y1, col, .75, 1.5) + '<path d="M' + (x1 - 8) + ' ' + (y1 - 4) + 'l8 4-8 4z" fill="' + col + '"/>'; });
    svg.setAttribute('width', wrap.width);
    svg.setAttribute('height', wrap.height);
    svg.innerHTML = lines;
}
window.addEventListener('resize', drawEdges);

function paths() {
    const st = stories[story], g = G[story] || "scan";
    root.innerHTML = '<div class="page"><div class="sectionhead"><div><div class="kicker">READING PATHS</div><h1>演进脉络</h1></div><button class="outline" data-line="' + routes.findIndex(r => r.read === story) + '">' + ic('map') + '查看分支图</button></div><div class="storygrid" style="' + C(g) + '"><aside>' + routes.map((r, i) => '<button data-read="' + r.read + '" style="' + C(G[r.read] || "scan") + '" aria-pressed="' + (story === r.read) + '"><span>0' + (i + 1) + '</span>' + r.name + ic('next') + '</button>').join('') + '</aside><article><div class="storyhead"><div class="kicker">' + group[g][0] + '</div><h2>' + st[1] + '</h2><p>' + st[2] + '</p></div>' + (story === 7 ? traffic() : '') + '<div class="flow">' + st.slice(3).map(([id, msg], i) => {
        const p = pick(id), prior = i ? st[i + 2][0] : null, link = p.links.find(l => l[0] === prior);
        return '<section class="step"><time>' + p.y + '</time><div>' + (i ? '<div class="relation"><b>' + esc(link?.[1] || '对照') + '</b>' + esc(msg) + '</div>' : '') + '<button data-paper="' + p.id + '"><div><strong>' + esc(p.n) + '</strong><small>' + label(p) + '</small>' + ic('next') + '</div><p>' + esc(i ? p.s : msg) + '</p></button></div></section>';
    }).join('') + '</div><button data-group="' + g + '" class="outline">查看这个方向的 ' + papers(g).length + ' 篇文献 ' + ic('arrow') + '</button></article></div></div>';
    if (story === 7)
        drawCost();
}

function select(key, label, options) {
    const items = options.map(o => '<option value="' + esc(o) + '" ' + (filter[key] === String(o) ? 'selected' : '') + '>' + esc(key === 'g' ? group[o][0] : o) + '</option>');
    return '<select aria-label="' + label + '" data-filter="' + key + '"><option value="">' + label + '</option>' + items.join('') + '</select>';
}

const clear = () => filter = { q: '', y: '', v: '', g: '', scope: '', tag: '' };
const unique = k => [...new Set(D.map(p => p[k]))];
const librarySections = [
    ['', '全部文献', () => true],
    ['PIR 主题论文', 'PIR 主题', p => p.main && !p.adj],
    ['邻近研究', '邻近研究', p => p.adj],
    ['早期基础', '早期基础', p => p.y < 2018],
    ['海报、预印本与预告', '海报、预印本与预告', p => p.status],
    ['2018–2026 会议与会刊', '2018–2026 会议与会刊', p => p.main],
    ['安全四大', '安全四大', p => ['S&P','USENIX Security','CCS','NDSS'].includes(p.v) && p.main],
    ['密码三大', '密码三大', p => ['CRYPTO','EUROCRYPT','ASIACRYPT'].includes(p.v) && p.main],
    ['收藏','我的收藏',p=>savedPapers.has(p.id)],
];
const libraryScope = new Map(librarySections.map(([key, , test]) => [key, test]));
const libraryTier = p => p.status ? 3 : p.adj ? 2 : p.main ? 0 : 1;
const libraryStatus = p => p.status ? p.status.split(' · ')[0].replace(/^\d{4} /,'') : p.adj ? '邻近研究' : !p.main ? '早期基础' : '';
const venueNames = {
    'S&P': 'IEEE Symposium on Security and Privacy|IEEE S&P|IEEE SP|Oakland|SP|IEEE Security and Privacy',
    'USENIX Security': 'USENIX Security Symposium|USENIX Sec|USENIX|USENIXSEC',
    CCS: 'ACM Conference on Computer and Communications Security|ACM SIGSAC Conference on Computer and Communications Security|ACM CCS',
    NDSS: 'Network and Distributed System Security Symposium',
    ASIACRYPT: 'International Conference on the Theory and Application of Cryptology and Information Security|亚洲密码年会',
    EUROCRYPT: 'International Conference on the Theory and Applications of Cryptographic Techniques|欧洲密码年会',
    CRYPTO: 'International Cryptology Conference|美密|美国密码年会',
    TCC: 'Theory of Cryptography Conference',
    ISIT: 'IEEE International Symposium on Information Theory|IEEE ISIT',
    PETS: 'Privacy Enhancing Technologies Symposium|PoPETs|Proceedings on Privacy Enhancing Technologies',
    PVLDB: 'Proceedings of the VLDB Endowment|VLDB',
    STOC: 'ACM Symposium on Theory of Computing',
    FOCS: 'IEEE Symposium on Foundations of Computer Science',
    SOSP: 'ACM Symposium on Operating Systems Principles',
    OSDI: 'USENIX Symposium on Operating Systems Design and Implementation',
    ICLR: 'International Conference on Learning Representations',
    ITCS: 'Innovations in Theoretical Computer Science',
    ITC: 'Information Theoretic Cryptography',
    SODA: 'ACM SIAM Symposium on Discrete Algorithms',
    FC: 'Financial Cryptography and Data Security',
    HPCA: 'IEEE International Symposium on High Performance Computer Architecture',
    AsiaCCS: 'ACM Asia Conference on Computer and Communications Security',
    ICS: 'International Conference on Supercomputing',
    ACSAC: 'Annual Computer Security Applications Conference',
    INFOCOM: 'IEEE Conference on Computer Communications',
    ePrint: 'IACR Cryptology ePrint Archive',
};
const venueAliases = new Map();
for (const v of unique('v')) {
    for (const phrase of [v, ...(venueNames[v] || '').split('|').filter(Boolean)])
        venueAliases.set(norm(phrase), v);
}
// A complete venue abbreviation is exact. In particular, CRYPTO must not match EUROCRYPT.
function librarySearch(query) {
    const words = query.trim().split(/\s+/).map(norm).filter(Boolean);
    const idx = words.findIndex(w => /^\d{4}$/.test(w));
    const year = idx === -1 ? '' : words.splice(idx, 1)[0];
    let venue = '';
    for (let start = 0; start < words.length && !venue; start++) {
        for (let end = words.length; end > start; end--) {
            venue = venueAliases.get(words.slice(start,end).join('')) || '';
            if (venue) { words.splice(start,end-start); break; }
        }
    }
    const phrase = words.join('');
    const rank = p => {
        if (!phrase) return 0;
        const names = p.n.split(/\s*\/\s*/).map(norm);
        if (names.includes(phrase)) return 0;
        if (names.some(n => n.startsWith(phrase))) return 1;
        if (names.some(n => n.includes(phrase))) return 2;
        if (norm(p.title).includes(phrase) || norm(p.alias || '').includes(phrase)) return 3;
        return 4;
    };
    return {
        rank,
        matches(p) {
            if ((venue && p.v !== venue) || (year && String(p.y) !== year)) return false;
            const terms = [p.key, norm(venueNames[p.v] || ''), norm(p.status || libraryStatus(p))];
            return words.every(k => terms.some(t => t.includes(k)));
        }
    };
}
let libraryPrimary = true;
function librarySort(query, primary = true, desc = true) {
    return (a,b) => query.rank(a) - query.rank(b) ||
        (primary ? libraryTier(a) - libraryTier(b) : 0) ||
        (a.y - b.y) * (desc ? -1 : 1) || a.n.localeCompare(b.n, 'zh-CN');
}

function indexPage() {
    const tabs = [librarySections[0],librarySections[8],...librarySections.slice(1,5)].map(([key, name, test]) =>
        '<button data-scope="' + esc(key) + '"><span>' + name + '</span><small>' + D.filter(test).length + '</small></button>').join('');
    root.innerHTML = '<div class="page library"><div class="sectionhead"><h1>论文索引</h1>' +
        '<button data-action="csv" class="outline">' + ic('down') + '导出 CSV</button></div>' +
        '<div class="lib-tabs" role="group" aria-label="文献类型">' + tabs + '</div>' +
        '<div class="filters"><label>' + ic('search',19) +
        '<input type="search" id="query" autocomplete="off" aria-label="搜索论文" placeholder="搜方案、题名、会议或技术" value="' + esc(filter.q) + '"></label>' +
        select('g', '全部方向', G) + select('y', '全部年份', unique('y').sort((a,b)=>b-a)) +
        select('v', '全部会议', unique('v').sort()) + select('tag', '技术特征', [...new Set(D.flatMap(p => p.tags))]) +
        select('scope', '收录范围', [5,6,7,1,2,3,4,8].map(i=>librarySections[i][0])) +
        '<button data-action="clear">清空筛选</button></div>' +
        '<div class="lib-bar"><span aria-live="polite" id="lib-count"></span>' +
        '<label><input id="lib-core" type="checkbox" ' + (libraryPrimary ? 'checked' : '') + '>PIR 主题优先</label>' +
        '<button data-action="sort"></button></div><div id="results"></div></div>';
    $('#query').oninput = e => { filter.q = e.target.value; results(); };
    $$('.library [data-filter]').forEach(a => a.onchange = () => { filter[a.dataset.filter] = a.value; results(); });
    $$('.lib-tabs button').forEach(a => a.onclick = () => {
        filter.scope = a.dataset.scope;
        $('[data-filter="scope"]').value = filter.scope;
        results();
    });
    $('#lib-core').onchange = e => { libraryPrimary = e.target.checked; results(); };
    results();
}

function filtered() {
    const f = filter, query = librarySearch(f.q);
    return D.filter(p => (!f.tag || p.tags.includes(f.tag)) && (!f.g || p.g === f.g) &&
        (!f.v || p.v === f.v) && (!f.y || String(p.y) === f.y) && libraryScope.get(f.scope)(p) &&
        query.matches(p)).sort(librarySort(query, libraryPrimary, newest));
}

function results() {
    const r = filtered();
    $$('.lib-tabs button').forEach(a => a.setAttribute('aria-pressed', a.dataset.scope === filter.scope));
    $('#lib-count').textContent = r.length + ' 条' + (r.length < D.length ? ' / ' + D.length : '');
    $('.lib-bar [data-action="sort"]').innerHTML = ic('sort',15) + (newest ? '从新到旧' : '从旧到新');
    $('.library [data-action="csv"]').disabled = !r.length;
    const results = $('#results');
    if(filter.scope==='收藏'&&!savedPapers.size){
        results.innerHTML='<div class="lib-empty"><strong>还没有收藏论文</strong><p>打开一篇论文，点击题名下的“收藏”。清单只保存在当前浏览器，可以用 CSV 导出。</p><button data-action="clear">浏览全部文献</button></div>';
        return;
    }
    if (!r.length) {
        results.innerHTML = '<div class="lib-empty"><strong>没有符合条件的文献</strong><p>' +
            (filter.q.trim() ? '试试更短的方案名，或只输入会议和年份，如 S&P 2024。' : '可以先放宽年份或会议范围，再选技术特征。') +
            '</p><button data-action="clear">清空条件，查看全部 ' + D.length + ' 条</button></div>';
        return;
    }
    results.innerHTML = '<div class="lib-head"><span>方案与题名</span><span>年份与会议</span><span>研究方向</span><span>贡献</span><span>对比</span></div>' +
        '<div class="indexlist">' + r.map(p => {
            const status = libraryStatus(p);
            return '<div style="' + C(p.g) + '"><button class="row" data-paper="' + p.id +
                '"><div><strong>' + esc(p.n) + '</strong>' + (status ? '<em class="' + (p.status ? 'unconfirmed' : '') +
                '" title="' + esc(p.status || status) + '">' + esc(status) + '</em>' : '') +
                '<small>' + esc(p.title) + '</small></div><div><b>' + p.y + '</b><small>' + esc(p.v) +
                '</small></div><div>' + esc(group[p.g][0]) + '</div><p>' + esc(p.s) + '</p></button>' + linkBtn(p) + '</div>';
        }).join('') + '</div>';
}

function csv() {
    const r = filtered();
    if (!r.length)
        return note('没有可导出的论文');
    const rows = [['方案', '年份', '会议', '分类', '技术特征', '论文标题', '摘要', '原理', '效率与限制', '关联工作', '在线来源', '备注'], ...r.map(p => [p.n, p.y, p.v, group[p.g][0], p.tags.join(' / '), p.title, p.s, p.how, p.cost, p.links.map(([id, t, m]) => pick(id).n + '（' + t + '）' + m).join(' / '), p.url, p.status || ''])];
    let a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\uFEFF' + rows.map(row => row.map(x => '"' + String(x || '').replaceAll('"', '""') + '"').join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8;' }));
    a.download = 'PIR-Atlas-' + r.length + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}

function dialog(type, html) { hideTip(); if (!visible())
    lastFocus = document.activeElement; modal.className = type; modal.innerHTML = html; modal.setAttribute('aria-label', $('.dhead b', modal)?.textContent || '论文'); if (!visible())
    modal.showModal(); modal.scrollTop = 0; $('.dialogbody', modal)?.scrollTo(0, 0); let focus = $('input:not([type=range])', modal) || $('button', modal); focus?.focus({ preventScroll: true }); remember(); }

function topbar(title, back = false) { return '<div class="dhead">' + (back ? iconBtn('back', '返回', 'back') : '') + '<b>' + title + '</b><div class="grow"></div>' + iconBtn('close', '关闭', 'close') + '</div>'; }

function search(q = '') {
    dialog('find', topbar('搜索论文') + '<div class="qbox">' + ic('search',20) +
        '<input type="search" id="global" aria-label="搜索" autocomplete="off" placeholder="方案、关键词，或会议 + 年份" value="' +
        esc(q) + '"></div><div class="dialogbody" id="found"></div>');
    const input = $('#global');
    input.oninput = () => {
        const text = input.value.trim(), query = librarySearch(text);
        const r = text ? D.filter(query.matches).sort(librarySort(query)) : [104,111,100,1,17,27,202,46].map(pick);
        $('#found').innerHTML = '<div class="rlabel" aria-live="polite">' +
            (text ? '找到 ' + r.length + ' 条文献' : '从奠基工作到代表方案') + '</div>' +
            r.map(p => '<button data-open="' + p.id + '" style="' + C(p.g) + '"><b>' + esc(p.n) +
                '</b><small>' + label(p) + (p.status && p.y <= 2026 || p.adj ? ' · ' + esc(libraryStatus(p)) : '') +
                '</small><p>' + esc(p.s) + '</p></button>').join('') +
            (r.length ? '' : '<p class="empty">没有匹配项。可以试试“关键词检索”或“S&P 2024”。</p>');
        $('#found').scrollTop = 0;
    };
    input.oninput();
    input.onkeydown = e => {
        if (e.isComposing) return;
        if (e.key === 'Enter') $('#found button')?.click();
        if (e.key === 'ArrowDown') { e.preventDefault(); $('#found button')?.focus(); }
    };
}

function comparison() {
    const papers = compare.map(pick);
    const buttons = '<div class="cfoot"><button data-action="empty">清空对比</button>' +
        (papers.length < 4 ? '<button class="outline" data-action="pick">' + ic('plus') + '添加论文</button>' : '') + '</div>';
    let body = '';
    if (!papers.length) {
        const examples = [
            ['查询怎样从多台服务器变成一台？', [104,111]],
            ['请求和回复分别怎么压缩？', [100,4,13]],
            ['数据库更新时，提示怎么维护？', [46,62]],
            ['验证答案需要谁提供可信摘要？', [27,53]]
        ];
        body = '<div class="dialogbody lib-examples"><h2>选一个问题开始对比</h2>' +
            examples.map(([question,ids],i) => '<button data-example="' + i + '"><span>' + question + '<small>' +
                ids.map(id => esc(pick(id).n)).join('　/　') + '</small></span>' + ic('arrow',19) + '</button>').join('') +
            '<button data-action="pick" class="outline">' + ic('plus') + '自行选择论文</button></div>';
        dialog('comparison', topbar('论文对比') + body);
        $$('.lib-examples [data-example]').forEach((button,i) => button.onclick = () => {
            compare = examples[i][1].slice();
            sync();
            comparison();
        });
        return;
    }
    const n = papers.length;
    const labels = [
        ['主要贡献', p => esc(p.s)],
        ['性能与代价', p => esc(p.cost)],
        ['技术方法', p => esc(p.how)],
        ['研究方向', p => esc(group[p.g][0]) + tagbox(p)],
        ['原文', p => source(p)]
    ];
    const heads = papers.map(p => '<th scope="col"><div><button class="cmpname" data-open="' + p.id + '">' +
        esc(p.n) + ic('next',14) + '</button><button data-add="' + p.id + '" aria-label="移出对比" title="移出对比">' +
        ic('close') + '</button></div><small>' + label(p) + (p.status && p.y <= 2026 || p.adj ? ' · ' + esc(libraryStatus(p)) : '') +
        '</small></th>').join('');
    const rows = labels.map(([name, value]) => '<tr><th scope="row">' + name + '</th>' +
        papers.map(p => '<td>' + value(p) + '</td>').join('') + '</tr>').join('');
    const relations = papers.flatMap(p => p.links.filter(([id]) => compare.includes(id)).map(([id,kind,why]) =>
        '<p><b>' + esc(p.n) + ' · ' + esc(kind) + ' · ' + esc(pick(id).n) + '</b>' + esc(why) + '</p>'));
    body = '<div class="dialogbody lib-compare">' +
        '<p class="notice">' + (n === 1 ? '已选 1 篇。添加另一篇后，可以逐行对照。' : '各论文沿用原实验条件。比较数值前，请核对库大小、记录长度、硬件和安全模型。') +
        '</p><div class="lib-matrix" tabindex="0" aria-label="论文对比表，可横向滚动"><table style="--columns:' + n + '">' +
        '<thead><tr><th scope="col">方案</th>' + heads + '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
        (relations.length ? '<div class="lib-relations"><h3>论文之间的联系</h3>' + relations.join('') + '</div>' : '') +
        '</div>';
    dialog('comparison', topbar('论文对比 · ' + n + ' / 4') + body + buttons);
}

function detail(id) {
    let p = pick(id), g = p.g, incoming = p.links.map(([j, t, m]) => [pick(j), t, m]), outgoing = D.flatMap(u => u.links.filter(l => l[0] === id).map(l => [u, l[1], l[2]]));
    function rel(arr, t, pre) { if (!arr.length)
        return ''; return '<h4>' + t + ' · ' + arr.length + '</h4><div class="rels">' + arr.map(([o, k, m]) => '<button data-follow="' + o.id + '"><div><span class="' + (k === '改进' ? 'imp' : '') + '">' + (k === '对照' ? k : pre ? '本文' + k : k + '本文') + '</span><strong>' + esc(o.n) + '</strong><time>' + o.y + '</time>' + ic('next', 14) + '</div><p>' + esc(m) + '</p></button>').join('') + '</div>'; }
    dialog('drawer', topbar('论文详情', stack.length > 1).replace('<div class="grow"></div>', '<div class="grow"></div><button data-center="' + p.id + '">' + ic('multi') + '关系图</button>') + '<div class="dialogbody" style="' + C(g) + '">' + meta(p) + '<h2>' + esc(p.n) + '</h2><div class="en">' + esc(p.title) + '</div>' + readingActions(p.id) + paperFlows.button(p.id) + tagbox(p) + (p.status || p.adj ? '<div class="flag">' + esc(p.status || '相关应用或邻近问题') + '</div>' : '') + '<div class="quote">' + esc(p.s) + '</div><h4>方法</h4><p>' + esc(p.how) + '</p><h4>性能与限制</h4><p>' + esc(p.cost) + '</p>' + source(p) + ([29, 54].includes(id) ? '<details class="math"><summary>查多少次，SimplePIR 更省流量？</summary>' + traffic() + '</details>' : '') + (p.version ? '<p class="ver">' + esc(p.version) + '</p>' : '') + '<div class="division"></div>' + rel(incoming, '关联前作与对照', true) + rel(outgoing, '后续研究与对照', false) + '<button class="sectionlink" data-group="' + g + '">' + ic(g) + '浏览「' + group[g][0] + '」分支 ' + ic('arrow') + '</button></div><div class="dactions">' + linkBtn(p, true) + '<button class="primary" data-action="compare">查看对比 (' + compare.length + ') ' + ic('arrow') + '</button></div>');
    if ([29, 54].includes(id))
        drawCost();
}

function help() {
    let n = D.filter(p => p.main).length, a = D.filter(p => p.y < 2018).length, topics = [
        ['PIR 保护什么？', '客户端从数据库取走目标记录，服务器难以判断查的是哪条。它本身不保证答案正确、客户端只能看到一条，或所有访问元数据都被隐藏。'],
        ['从哪里开始读？', '首页的“演示一次查询”可以试双服务器、同态查询和分块读取。选一个数，再看服务器能看到什么。按时间找论文用研究年表，想知道某个方向进展到哪一步，点研究方向。技术路线里的箭头表示不同方案之间的关系。'],
        ['如何理解研究联系？', '“改进”表示直接扩展某个方案、证明或结果，可能只改进一项指标。“借鉴”表示复用技术或模型。“对照”由编者按问题配对，不表示引用或先后继承。同年工作不推断优先权。'],
        ['如何比较性能？', 'N 通常是记录数，按位定义时指比特数。吞吐是单位时间处理的数据库大小，码率常指有用数据与下载量的比值。成本需区分离线和在线、单次和摊销、单核和整机。倍数沿用各文实验或理论模型。'],
        ['提示、预处理和有状态', '提示（hint）是在目标确定前算好的辅助数据。它可能一直复用，也可能用后就要补。免下载提示仍可能有服务器端预处理。有状态意味着跨次查询保留信息。'],
        ['线性、次线性与双高效', '线性扫描要看全库，次线性只处理随 N 增长得更慢的一部分。双高效 PIR 关注通信和服务端查询计算同时较低，具体还要看预存空间和模型。摊销成本是把准备工作分到多次查询上。'],
        ['常见密码学缩写', 'FHE 是全同态加密，能在密文上计算。LWE 和 RLWE 是利用带噪线性问题的安全假设。PRF 是伪随机函数，DPF 把只在指定位置非零的函数拆成多份。PSI 是私有集合求交，OT 是不经意传输。'],
        ['收录口径 · 2026-12-12', '共 ' + D.length + ' 条，其中 2018–2026 年会议及会刊 ' + n + ' 条，2018 年前基础文献 ' + a + ' 条，其余为海报、预印本或预告。上述 ' + n + ' 条中有 ' + D.filter(p => p.main && p.adj).length + ' 条相关应用或邻近研究，其余 ' + D.filter(p => p.main && !p.adj).length + ' 条划为 PIR 主题论文。主查 S&P、CCS、USENIX Security、NDSS、CRYPTO、EUROCRYPT、ASIACRYPT、TCC，同时补查理论、数据库与系统会议。PETS / PoPETs、PVLDB 按会议关联出版物列入。'],
        ['边界与去重', '按工作去重，英文标题采用会议版或对应作者版本。计数包含能说明技术来源或用途的邻近研究。信息论容量、图学习、硬件及其他交叉应用为选读，未逐卷穷尽。省略同一论文的幻灯、重复稿、教材和没有具体 PIR 贡献的资料。'],
        ['使用与来源', '首页每条细线代表一篇文献，颜色表示主题。曲线的交叉不代表引用。收藏只保存在当前浏览器，清理网站数据会移除收藏。下载整个项目后可离线浏览图谱。查看论文来源需联网。论文索引可按会议、年份和技术特征筛选，也可导出筛选结果。技术特征是从代表方案摘录的辅助标签，可能只对应论文中的一个变体，未标记不代表不支持。按 / 搜索，按 Esc 关闭弹窗。']
    ];
    dialog('drawer', topbar('阅读指南与收录说明') + '<div class="dialogbody guide">' + topics.map(([t, d]) => '<h4>' + t + '</h4><p>' + d + '</p>').join('') + '</div>');
}
let hoverTimer, pendingPaper, previewPaper, lastDistance;
function cancelPreviewChange() {
    clearTimeout(hoverTimer);
    hoverTimer = pendingPaper = null;
}
function hideTip() {
    cancelPreviewChange();
    previewPaper?.removeAttribute('aria-controls');
    previewPaper?.removeAttribute('aria-expanded');
    previewPaper = lastDistance = null;
    tip.hidden = true;
    tip.replaceChildren();
}
function preview(a, pointerX) {
    if (visible() || drag || !a.isConnected) return;
    hideTip();
    const p = pick(a.dataset.paper);
    previewPaper = a;
    a.setAttribute('aria-controls','tip');
    a.setAttribute('aria-expanded','true');
    tip.style.cssText = C(p.g);
    tip.innerHTML = meta(p) + '<h3 id="previewTitle">' + esc(p.n) + '</h3><p>' + esc(p.how) +
        '</p><div class="eff">' + esc(p.cost) + '</div><div class="previewActions">' + source(p) + paperFlows.button(p.id,'mini') +
        '<button data-center="' + p.id + '">关联工作 ' + ic('arrow',15) + '</button></div>';
    tip.hidden = false;
    tip.scrollTop = 0;
    const r = a.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    const gap = 8, left = r.left, right = innerWidth-r.right;
    let tx, ty;
    if (Math.max(left,right) >= tw+gap+10) {
        tx = left > right ? r.left-tw-gap : r.right+gap;
        ty = r.top + (r.height-th)/2;
    } else {
        // Wide index rows have no room on either side. Keep the links near the pointer.
        tx = (pointerX ?? (r.left+r.right)/2) - tw/2;
        const above = r.top, below = innerHeight-r.bottom;
        const down = below >= th+gap+8 || below >= above;
        const room = Math.max(100, (down ? below : above)-gap-8);
        if (th > room) tip.style.maxHeight = room+'px';
        ty = down ? r.bottom+gap : r.top-tip.offsetHeight-gap;
    }
    tip.style.left = Math.max(10,Math.min(tx,innerWidth-tw-10))+'px';
    tip.style.top = Math.max(8,Math.min(ty,innerHeight-tip.offsetHeight-8))+'px';
}
function queuePreview(a, delay, x) {
    cancelPreviewChange();
    pendingPaper = a;
    hoverTimer = setTimeout(() => {
        cancelPreviewChange();
        if (a) preview(a,x);
        else hideTip();
    },delay);
}
function followPointer(e) {
    if (e.pointerType === 'touch' || visible() || drag || !matchMedia('(any-hover:hover)').matches) return;
    const a = e.target.closest('[data-paper]');
    if (tip.contains(e.target) || (a && a === previewPaper) ||
        (!tip.hidden && tip.contains(document.activeElement) && document.activeElement.matches(':focus-visible'))) {
        cancelPreviewChange();
        lastDistance = null;
        return;
    }
    if (!previewPaper) {
        if (a !== pendingPaper) {
            if (a) queuePreview(a,155,e.clientX);
            else cancelPreviewChange();
        }
        return;
    }
    // Keep the original card while crossing gaps or other papers on the way to its links.
    const r = tip.getBoundingClientRect();
    const origin = previewPaper.getBoundingClientRect();
    const x = e.clientX, y = e.clientY;
    const acrossX = (origin.right<=x && x<=r.left) || (r.right<=x && x<=origin.left);
    const acrossY = (origin.bottom<=y && y<=r.top) || (r.bottom<=y && y<=origin.top);
    // Pausing in the narrow gap must not start a timer or block clicks on nearby papers.
    if ((acrossX && y>=Math.max(origin.top,r.top) && y<=Math.min(origin.bottom,r.bottom)) ||
        (acrossY && x>=Math.max(origin.left,r.left) && x<=Math.min(origin.right,r.right))) {
        cancelPreviewChange();
        lastDistance = null;
        return;
    }
    const distance = Math.hypot(Math.max(r.left-e.clientX,0,e.clientX-r.right),
        Math.max(r.top-e.clientY,0,e.clientY-r.bottom));
    const approaching = lastDistance === null || distance < lastDistance;
    lastDistance = distance;
    if (!hoverTimer || pendingPaper !== a || approaching)
        queuePreview(a,approaching ? 400 : a ? 180 : 270,e.clientX);
}
document.addEventListener('pointerover',followPointer);
document.addEventListener('pointermove',followPointer);
document.addEventListener('pointerout',e=>{
    if (!e.relatedTarget && !tip.contains(document.activeElement)) hideTip();
});
document.addEventListener('focusin', e=>{
    if (tip.contains(e.target)) { cancelPreviewChange(); return; }
    const a=e.target.closest('[data-paper]');
    if (!a || a===previewPaper || !a.matches(':focus-visible')) return;
    hideTip();
    queuePreview(a,230);
});
document.addEventListener('focusout',e=>{
    if (tip.contains(e.relatedTarget) || (previewPaper && e.relatedTarget===previewPaper) ||
        (!e.relatedTarget && tip.matches(':hover'))) return;
    if (tip.contains(e.target) || e.target.closest('[data-paper]')) hideTip();
});
document.addEventListener('keydown',e=>{
    if (!previewPaper || tip.hidden) return;
    const inside = tip.contains(e.target);
    if (e.key==='Escape') {
        e.stopImmediatePropagation();
        if (inside) previewPaper.focus({preventScroll:true});
        hideTip();
        return;
    }
    if (e.key!=='Tab') return;
    const first=$('a,button',tip);
    if (e.target===previewPaper && !e.shiftKey) {
        e.preventDefault();
        first.focus();
    } else if (inside && e.shiftKey && e.target===first) {
        e.preventDefault();
        previewPaper.focus({preventScroll:true});
    } else if (inside && !e.shiftKey && e.target===$('[data-center]',tip)) {
        // Resume the page's natural tab order after the last action.
        previewPaper.focus({preventScroll:true});
        hideTip();
    }
});
document.addEventListener('scroll',e=>{ if (!tip.contains(e.target)) hideTip(); },true);
window.addEventListener('blur',hideTip);

function sync() {
    $('#ncomp').textContent = compare.length;
    $$('[data-add]').forEach(a => { if (a.closest('.comparison'))
        return; a.outerHTML = linkBtn(pick(a.dataset.add), !!a.closest('.dactions')); });
    let b = $('.dactions .primary');
    if (b)
        b.innerHTML = '查看对比 (' + compare.length + ') ' + ic('arrow');
}

function close() { modal.close(); hideTip(); if (lastFocus?.isConnected)
    lastFocus.focus({ preventScroll: true }); }
function dismiss() {
    if (location.hash.startsWith('#paper=') && paperOrigin && history.state?.origin === paperOrigin)
        history.back();
    else close();
}
modal.addEventListener('cancel', e => {
    if (paperOrigin) { e.preventDefault(); dismiss(); }
});
modal.addEventListener('click', e => { if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        dismiss();
} });
document.addEventListener('keydown', e => { if ((e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) && !e.target.matches('input,select,textarea')) {
    e.preventDefault();
    search();
} if (e.key === 'Escape') {
    hideTip();
    if (!visible() && branch && tab==='map')
        showTab('map');
} if (e.target.matches('#found button') && ['ArrowDown', 'ArrowUp'].includes(e.key)) {
    e.preventDefault();
    let el = e.key === 'ArrowDown' ? e.target.nextElementSibling : e.target.previousElementSibling;
    (el?.matches('button') ? el : $('#global')).focus();
} });
document.addEventListener('click', e => {
    const a = e.target.closest('button');
    if (!a)
        return;
    let d = a.dataset;
    if (d.flow) return paperFlows.open(+d.flow,a);
    hideTip();
    if (d.center) {
        if (visible())
            close();
        if (tab !== 'net') {
            focal = +d.center;
            trail = [];
            showTab('net');
        }
        else
            network(+d.center);
        return;
    }
    if (d.tab) {
        if (d.tab==='atlas' && a.closest('header')) atlasMode = 'timeline';
        if (d.tab==='index') clear();
        if (visible()) close();
        showTab(d.tab);
        return;
    }
    if (d.group) {
        if (visible())
            close();
        showTab('map', d.group);
        return;
    }
    if (d.lookup) {
        clear();
        filter.g = d.lookup;
        showTab('index');
        return;
    }
    if (d.read) {
        story = +d.read;
        showTab('paths');
        return;
    }
    if (d.paper || d.open || d.follow) {
        if (!d.follow)
            stack = [];
        stack.push(+(d.paper || d.open || d.follow));
        detail(stack.at(-1));
        return;
    }
    if (d.add) {
        let id = +d.add;
        if (compare.includes(id))
            compare = compare.filter(i => i !== id);
        else if (compare.length === 4) {
            if (visible()) {
                a.textContent = '已满 4 篇，先移出一篇';
                setTimeout(sync, 1800);
            }
            else
                note('已满 4 篇，请先移出一篇');
            return;
        }
        else
            compare.push(id);
        sync();
        if (visible() && modal.classList.contains('comparison'))
            comparison();
        return;
    }
    switch (d.action) {
        case 'prior':
            network(trail.pop(), true);
            break;
        case 'home':
            showTab('map');
            break;
        case 'plus':
            scale(z * 1.2);
            break;
        case 'minus':
            scale(z / 1.2);
            break;
        case 'fit':
            resetZoom();
            break;
        case 'help':
            help();
            break;
        case 'compare':
            comparison();
            break;
        case 'empty':
            compare = [];
            sync();
            comparison();
            break;
        case 'demo':
            compare = [29, 46, 54];
            sync();
            comparison();
            break;
        case 'pick':
            close();
            clear();
            showTab('index');
            $('#query').focus();
            break;
        case 'search':
            search();
            break;
        case 'close':
            dismiss();
            break;
        case 'back':
            stack.pop();
            detail(stack.at(-1));
            break;
        case 'clear':
            clear();
            indexPage();
            break;
        case 'sort':
            newest = !newest;
            results();
            break;
        case 'csv':
            csv();
            break;
    }
});
// The YPIR abstract reports rounded, same-machine numbers for retrieving
// one byte from 32 GB. The crossing is illustrative, not an exact threshold.
let queries = 300;
const experiment = "https://www.usenix.org/conference/usenixsecurity24/presentation/menon";

function traffic() {
    return '<section class="traffic" aria-label="累计通信量估算">' +
        '<div class="howmany"><label>累计通信量</label><output></output></div>' +
        '<div class="costkeys"><span>SimplePIR <b></b></span><span>YPIR <b></b></span></div>' +
        '<div class="costplot"><svg viewBox="0 0 300 94" preserveAspectRatio="none" aria-hidden="true"></svg>' +
        '<input aria-label="查询次数" type="range" min="1" max="1500" step="1" value="' + queries + '"></div>' +
        '<div class="xaxis"><span>1 次</span><span>约 700 次</span><span>1,500 次</span></div>' +
        '<div class="costnote"><p></p>同一客户端反复查 32 GB 的静态库，每次取 1 字节。SimplePIR 先下载 724 MB，每次再传 1.5 MB。YPIR 每次传 2.5 MB。<a href="' + experiment + '" target="_blank" rel="noreferrer">估算依据 ' + ic('external', 12) + '</a></div></section>';
}

function drawCost() {
    const a = 724 + queries * 1.5, b = queries * 2.5, mid = 724 / 5, pos = queries / 5;
    const y = n => 91 - n / 3750 * 88;
    const fmt = x => x.toLocaleString('en-US') + ' MB';
    for (const chart of $$('.traffic')) {
        $('input', chart).value = queries;
        $('output', chart).textContent = '查 ' + queries.toLocaleString('en-US') + ' 次';
        const [simple, ypir] = $$('b', chart);
        simple.textContent = fmt(a);
        ypir.textContent = fmt(b);
        $('.costnote p', chart).textContent = Math.abs(a - b) < 60 ? '按论文取整值估算，两者通信量接近。' : (a > b ? 'YPIR' : 'SimplePIR') + ' 少传约 ' + fmt(Math.abs(a - b)) + '。';
        $('svg', chart).innerHTML = '<g stroke="#d9deda" stroke-dasharray="2 3"><path d="M0 25H300M0 58H300M' + mid + ' 0V92"/></g>' +
            '<path fill="#4666c00b" d="M0 91L300 3V91Z"/>' +
            '<g fill="none" stroke-width="2"><path stroke="#16675c" d="M0 ' + y(724) + ' L300 ' + y(2974) + '"/>' +
            '<path stroke="#3859b7" d="M0 91L300 3"/></g>' +
            '<path stroke="#8e989f" d="M' + pos + ' 0V94"/>' +
            '<circle cx="' + pos + '" cy="' + y(a) + '" r="4" fill="#16675c" stroke="white"/>' +
            '<circle cx="' + pos + '" cy="' + y(b) + '" r="4" fill="#3859b7" stroke="white"/>';
    }
}
document.addEventListener('input', e => {
    if (e.target.closest('.costplot')) {
        queries = +e.target.value;
        drawCost();
    }
});
// Each row gives a paper, its predecessor, display name, takeaway, column, height and lane.
// Straight comparisons carry no arrow. Inheritance is looked up in the bibliography.
const routes = [
    {
        id: 'simplepir', read: 7, name: 'SimplePIR 之后', title: 'SimplePIR 的三条分支',
        lead: 'SimplePIR 扫描数据库的速度已接近内存带宽。接下来，怎样一次多查几条、少传数据，或发现错误答案？',
        labels: { 80: '批量查询', 73: '压缩通信', 75: '降低验证成本' },
        cols: ['2023', '2024', '2026'],
        rows: [
            [29, 0, 'SimplePIR', '预存提示，加速整库扫描', 0, 50, 0],
            [38, 29, 'HintlessPIR', '把提示留在服务器', 1, 17, 1],
            [80, 38, 'SPIRIT', '一批查询共用密文转换', 2, 17, 1],
            [54, 29, 'YPIR', '取消离线通信', 1, 50, 2],
            [73, 54, 'InsPIRe', '在线通信最多再省一半', 2, 50, 2],
            [53, 29, 'VeriSimplePIR', '检查服务器有没有答错', 1, 83, 3],
            [75, 53, '小存储可验证 PIR', '验证状态降至 512 KiB', 2, 83, 3]
        ]
    },
    {
        id: 'preprocessing', read: 1, name: '预处理与更新', title: 'Piano 如何少读数据',
        lead: '先把一组记录异或起来。查询时取走目标以外的部分，再做一次异或，就能恢复目标。',
        cols: ['离线准备', '单服务器查询', '提示维护'],
        rows: [
            [1, 0, 'CK20', '先保存随机集合的异或值', 0, 50, 0],
            [12, 1, 'CHK22', '多次查询分摊离线计算', 1, 17, 1],
            [24, 12, 'ZLTS23', '将摊销通信降至多对数级', 2, 17, 1],
            [46, 1, 'Piano', '查询只需读约 √N 条记录', 1, 50, 2],
            [62, 46, 'Plinko', '反查哪些提示需要更新', 2, 50, 2],
            [35, 1, 'MIR', '加入伪装集合，隐藏目标', 1, 83, 3],
            [87, 35, 'ESCAPE', '每次用完就补一条提示', 2, 83, 3]
        ]
    },
    {
        id: 'bandwidth', read: 0, name: '通信与打包', title: '请求和回复，分别怎么压缩',
        lead: '请求是客户端发出的数据，回复是服务器送回的密文。缩短某一端的消息，可能会让另一端多做计算。',
        cols: ['压缩请求', '同态计算', '减小传输量'],
        rows: [
            [100, 0, 'SealPIR', '把选择向量压进密文', 0, 50, 0],
            [9, 100, 'MulPIR', '用密文乘法减少回复膨胀', 1, 17, 1],
            [17, 9, 'Constant-weight', '用少量乘法判断相等', 2, 17, 1],
            [4, 100, 'OnionPIR', '两种格加密交替选取数据', 1, 50, 2],
            [13, 4, 'Spiral', '优化密文转换与打包', 2, 50, 2],
            [25, 100, 'Vectorized BatchPIR', '用不同槽位同时取多条', 1, 83, 3],
            [48, 25, 'PIRANA', '一批关键词并行判等', 2, 83, 3]
        ]
    },
    {
        id: 'verify', read: 5, name: '结果验证', title: '服务器答错了，客户端怎么知道',
        lead: '验证结论取决于谁提供数据库摘要。某些方案能检测前后矛盾，数据来源是否可信仍需单独判断。',
        cols: ['基础方案', '引入验证', '降低验证代价'],
        rows: [
            [27, 0, 'Authenticated PIR', '单服务器版依赖可信摘要', 0, 24, 1],
            [37, 27, '完全恶意安全 APIR', '摘要也可能由恶意方生成', 1, 24, 1],
            [29, 0, 'SimplePIR', '原版只保护查询隐私', 0, 69, 0],
            [53, 29, 'VeriSimplePIR', '复用一次离线证明', 1, 69, 2],
            [75, 53, '小存储可验证 PIR', '减少客户端常驻状态', 2, 18, 2],
            [74, 53, 'BALANCED-PIR', '状态不足时切换备用协议', 2, 50, 3],
            [128, 53, '精确范围证明', '在线通信追平 SimplePIR', 2, 82, 2]
        ]
    },
    {
        id: 'keyword', read: 4, name: '关键词与批量', title: '只知道关键词，如何查到对应行',
        lead: '一种办法是在密文上判断关键词是否相等。另一种先对数据库编码，让用户从词算出要查的位置。',
        cols: ['编码方法', '不同的取值方式', '扩展能力'],
        rows: [
            [17, 0, 'Constant-weight', '把关键词编码成恒重码', 0, 26, 1],
            [48, 17, 'PIRANA', '并行比较多个编码', 1, 17, 1],
            [78, 17, 'BKPIR', '多个关键词做与、或、非', 1, 50, 1],
            [200, 0, 'FrodoPIR', '按下标查询，复用预处理', 0, 79, 0],
            [30, 200, 'ChalametPIR', '把键值对编入过滤器', 1, 83, 2],
            [68, 30, 'Key-to-Index', '精简映射，缩小在线通信', 2, 83, 2],
            [28, 0, 'SparsePIR', '稀疏键映射为线性组合', 2, 28, 3]
        ],
        extra: [[28, 68], [28, 78]]
    },
    {
        id: 'depir', read: 2, name: '双高效 PIR', title: '少传数据，也让服务器少算',
        lead: '服务器先把原库编码，所有用户共用。理论上每次查询都很快，落到实现上还要解决预存数据占用的空间。',
        cols: ['模型与假设', '标准假设下的构造', '实现与边界'],
        rows: [
            [112, 0, 'BIM', '让服务器额外存一份编码', 0, 27, 0],
            [114, 112, 'BIPW', '用秘密置换实现局部读取', 0, 75, 1],
            [202, 112, 'LMW', '将查询转化为多项式求值', 1, 50, 0],
            [302, 202, '双高效 PIR 原型', '测量实际运行时间与存储', 2, 17, 1],
            [61, 202, '代数同态加密', '减少计算和内存访问', 2, 50, 2],
            [60, 202, '黑盒构造下界', '界定哪些黑盒方法行不通', 2, 83, 3]
        ], extra: [[114, 202]]
    },
    {
        id: 'multi', read: 3, name: '多服务器与容错', title: '隐私、串通和错误回复',
        lead: '不串通保证单台服务器看不出查询目标。即使满足这一点，服务器仍可能返回错误数据。',
        cols: ['数据库副本', '选择与编码', '下一步问题'],
        rows: [
            [104, 0, 'CGKS', '把问题拆给多个副本', 0, 50, 0],
            [113, 104, 'Dvir–Gopi', '双服务器通信降至次多项式', 1, 17, 1],
            [300, 113, '匹配向量与导数', '推广到更多台服务器', 2, 17, 1],
            [105, 104, 'FSS / DPF', '用两把短密钥选择记录', 1, 50, 2],
            [44, 105, '纠删码容错 PIR', '部分节点掉线仍可读取', 2, 50, 2],
            [45, 104, 'More is Merrier', '用经济激励降低串通风险', 1, 83, 3],
            [611, 45, '任意串通下的消息长度', '研究最小消息长度', 2, 83, 3]
        ]
    },
    {
        id: 'uses', read: 6, name: '实际应用', title: '私密读取用在哪里',
        lead: '浏览器查风险名单，搜索引擎取回网页，IPFS 定位文件。每个系统都要先把实际需求变成一条私密查询。',
        cols: ['底层协议', '应用系统', '后续与对照'],
        rows: [
            [1, 0, 'CK20', '预先计算随机集合摘要', 0, 17, 1],
            [10, 1, 'Checklist', '浏览器私查风险网址', 1, 17, 1],
            [52, 10, 'SinglePass', '一遍扫描就能准备好提示', 2, 17, 1],
            [29, 0, 'SimplePIR', '高速扫描数据库', 0, 50, 2],
            [207, 29, 'Tiptoe', '按语义私密搜索网页', 1, 50, 2],
            [209, 0, 'Coeus', '按词频给文档打分', 2, 50, 2],
            [102, 0, 'FastPIR / Addra', '读取语音信箱', 0, 83, 3],
            [65, 102, 'Peer2PIR', '隐藏 IPFS 中的请求', 1, 83, 3],
            [123, 65, 'PIR-DSN', '隐私检索与副本容错', 2, 83, 3]
        ], extra: [[209, 207]]
    }
];
// Keep the route selector and the problem directory in the same order.
routes.sort((a,b)=>guideEntries.findIndex(x=>x[0]===a.id)-guideEntries.findIndex(x=>x[0]===b.id));
let currentLine = 0, chosen = routes[0].rows[0][0];
const lineColors = ['#222a37', '#16675c', '#3859b7', '#a6452c'];
const marks = {
    29: ['10 GB/s', '单核吞吐 · 1 GB 数据库'], 38: ['6.37 GB/s', '吞吐 · 8 GB 数据库'], 54: ['12.1 GB/s', '单核吞吐 · 32 GB 数据库'],
    80: ['4.5 MB', '压缩后的在线通信 · 批取 256 条'], 73: ['50%', '相对 YPIR 的最大在线通信降幅'], 53: ['1.1–1.5 倍', '在线通信 · 相对 SimplePIR'], 75: ['512 KiB', '客户端常驻存储 · 8 GiB 数据库'],
    1: ['≈ √N', '双服务器版在线工作量'], 46: ['73 ms', '作者稿 · 100 GB 库 · 网络往返 60 ms'], 62: ['多对数级', '修改一条记录的最坏更新时间'], 35: ['4.5 ms', '单服务器版 · 8 GB 库的摊销时间'],
    100: ['1/274', '最短请求相对 XPIR 的比例'], 4: ['128 KB', '读取 30 KB 记录时的回复大小'], 13: ['1.9 GB/s', '流式打包版 · 百万级记录'], 17: ['10 倍', '相等判断算子的最高加速比'],
    27: ['< 1.2 核秒', '双服务器版 · 3 GiB 公钥库'], 30: ['约 4 kB', '回复大小 · 100 万条 256 B 记录'],
    28: ['21 KB', '回复大小 · 2²⁰ 条 256 B 记录'], 202: ['多对数级', '预处理后每次查询的通信与计算'], 104: ['O(N¹ᐟ³)', '经典双服务器方案的通信量'],
    10: ['1/6.7', 'Firefox 实验中服务器相对成本'], 207: ['2.7 秒', '45 台机器 · 3.6 亿个网页'], 209: ['3.9 秒', '143 台云主机 · 500 万篇文档']
};

function edges(r) {
    const refs = r.rows.filter(x => x[1]).map(([id, from]) => [from, id]).concat(r.extra || []);
    return refs.map(([a, b]) => {
        const l = pick(b).links.find(x => x[0] === a);
        if (!l)
            throw Error('Unverified edge ' + a + ' to ' + b);
        return [a, b, l[1], l[2]];
    });
}

function lineage() {
    const r = routes[currentLine];
    if (!r.rows.some(row => row[0] === chosen))
        chosen = r.rows[0][0];
    const menu = '<label class="route-picker">全部路线 <svg viewBox="0 0 14 14" width="13" height="13" aria-hidden="true"><path d="m2 5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><select aria-label="全部技术路线">' + routes.map((u, i) => '<option value="' + i + '" ' + (i === currentLine ? 'selected' : '') + '>' + u.name + '</option>').join('') + '</select></label>';
    const list = routes.map((u, i) => '<button data-line="' + i + '" aria-pressed="' + (i === currentLine) + '"><small>0' + (i + 1) + '</small>' + u.name + '</button>').join('');
    const points = r.rows.map(([id, from, n, hint, col, y, lane]) => {
        const p = pick(id);
        const parents = edges(r).filter(e => e[1] === id).map(([a, b, t]) => '<span class="mobile-parent">' + (t === '改进' ? '改进自' : t === '借鉴' ? '借鉴' : '对照') + ' ' + esc(r.rows.find(x => x[0] === a)[2]) + '</span>').join('');
        return '<button data-point="' + id + '" aria-label="' + esc(n + ' ' + hint) + '" class="point" style="--lane:' + lineColors[lane] + ';--col:' + col + ';--at:' + y + '%;grid-column:' + (col + 1) + ' / span 1"><span class="pdate">' + p.y + (p.y > 2026 ? ' 预告' : '') + ' <i></i> ' + esc(p.v.replace('USENIX Security', 'USENIX Sec.')) + '</span><strong>' + esc(n) + '</strong><span class="pcap">' + esc(hint) + '</span>' + parents + '</button>';
    }).join('');
    root.innerHTML = '<div class="linewrap"><div class="line-tools"><div class="line-nav" aria-label="技术路线">' + list + '</div>' + menu + '</div><div class="spread"><div class="diagram"><div class="lead"><div><h1>' + esc(r.title) + '</h1><p>' + esc(r.lead) + '</p></div><button class="essay" data-read="' + r.read + '">' + ic('book', 16) + '按时间读</button></div><div class="field"><div class="colheads">' + r.cols.map(c => '<span>' + c + '</span>').join('') + '</div><div class="plot"><svg class="traces" aria-hidden="true"></svg>' + points + '</div></div><div class="legend"><span><i></i>直接改进</span><span><i></i>技术借鉴</span><span><i></i>同题对照</span><em>悬停预览，点击看论文详情</em></div></div><aside class="reader"></aside></div></div>';
    const field = $('.plot');
    let hover;
    field.addEventListener('pointerover', e => {
        const a = e.target.closest('[data-point]');
        if (!a || e.pointerType === 'touch' || a.contains(e.relatedTarget))
            return;
        clearTimeout(hover);
        hover = setTimeout(() => { if (a.isConnected && !visible() && a.matches(':hover'))
            spotlight(+a.dataset.point); }, 130);
    });
    field.addEventListener('pointerout', e => {
        const a = e.target.closest('[data-point]');
        if (a && !a.contains(e.relatedTarget))
            clearTimeout(hover);
    });
    field.addEventListener('focusin', e => { let a = e.target.closest('[data-point]'); if (a)
        spotlight(+a.dataset.point); });
    $('.route-picker select').onchange = e => $('[data-line="' + e.target.value + '"]').click();
    const active = $('.line-nav [aria-pressed=true]');
    $('.line-nav').scrollLeft = Math.max(0, active.offsetLeft - $('.line-nav').offsetLeft - 12);
    spotlight(chosen);
}

function spotlight(id) {
    const r = routes[currentLine], p = pick(id), node = r.rows.find(u => u[0] === id);
    chosen = id;
    $$('[data-point]').forEach(a => a.setAttribute('aria-pressed', +a.dataset.point === id));
    const direct = edges(r).filter(e => e[1] === id), metric = marks[id];
    const extra = metric ? '<div class="stat"><b>' + metric[0] + '</b><span>' + metric[1] + '</span></div>' : '';
    const demo = r.id === 'simplepir' && (id === 29 || id === 54);
    const method = id === 29 ? '客户端先下载一份“提示”。查询时，服务器用矩阵乘向量，快速扫过整个数据库。' : id === 54 ? 'YPIR 把生成提示的工作留给服务器。首次查询省去了大文件下载，单次通信量却有所增加。' : '';
    const relation = direct.map(([from, to, kind, why]) => '<div class="delta"><small>' + kind + ' · ' + esc(pick(from).n) + '</small><p>' + esc(why) + '</p></div>').join('');
    $('.reader').style.setProperty('--lane', lineColors[node[6]]);
    $('.reader').innerHTML = '<div class="rim"><span>' + label(p) + '</span>' + linkBtn(p) + '</div><h2>' + esc(p.n) + '</h2><div class="readtitle">' + esc(p.title) + '</div>' + paperFlows.button(p.id,'side') + (demo ? '<div class="readbody"><p>' + method + '</p></div>' + traffic() : extra + '<div class="readbody"><p>' + esc(p.how) + '</p><p>' + esc(p.cost) + '</p></div>' + relation) + '<div class="rfoot"><button data-open="' + id + '">论文详情 ' + ic('arrow', 16) + '</button><button data-center="' + id + '">' + ic('multi', 16) + '关联论文</button></div>';
    if (demo)
        drawCost();
    $('.reader').scrollTop = 0;
    traces();
}

function traces() {
    const field = $('.plot');
    if (!field)
        return;
    const svg = $('.traces'), rect = field.getBoundingClientRect();
    if (innerWidth <= 760) {
        svg.innerHTML = '';
        return;
    }
    svg.setAttribute('viewBox', '0 0 ' + rect.width + ' ' + rect.height);
    const coords = id => { const b = $('[data-point="' + id + '"]').getBoundingClientRect(); return [b.left - rect.left, b.top - rect.top, b.width, b.height]; };
    const desc = edges(routes[currentLine]);
    let out = '';
    for (const [a, b, t] of desc) {
        let m = coords(a), n = coords(b), color = lineColors[routes[currentLine].rows.find(i => i[0] === b)[6]];
        const same = Math.abs(m[0] - n[0]) < 2, bwd = m[0] > n[0], dir = bwd ? -1 : 1;
        let x = m[0] + (bwd ? 0 : m[2]), y = m[1] + m[3] / 2, x2 = n[0] + (bwd ? n[2] : 0), y2 = n[1] + n[3] / 2;
        const arrow = t !== '对照', active = a === chosen || b === chosen;
        let d, path, head;
        if (same) {
            let v = y2 > y ? 1 : -1;
            x = x2 = m[0] + m[2] / 2;
            y += v * m[3] / 2;
            y2 -= v * n[3] / 2;
            path = 'M' + x + ' ' + y + ' V' + (y2 - (arrow ? v * 6 : 0));
            head = 'M' + (x2 - 4) + ' ' + (y2 - v * 8) + 'l4 ' + (8 * v) + ' 4 ' + (-8 * v) + 'Z';
        }
        else {
            d = (x2 - x) * .53;
            path = 'M' + x + ' ' + y + ' C' + (x + d) + ' ' + y + ' ' + (x2 - d) + ' ' + y2 + ' ' + (x2 - (arrow ? dir * 6 : 0)) + ' ' + y2;
            head = 'M' + (x2 - dir * 8) + ' ' + (y2 - 4) + 'l' + (8 * dir) + ' 4 ' + (-8 * dir) + ' 4Z';
        }
        out += '<g opacity="' + (active ? '1' : '.63') + '"><path d="' + path + '" fill="none" stroke="' + color + '" stroke-width="' + (active ? 2 : 1.6) + '" stroke-dasharray="' + (t === '改进' ? 'none' : t === '借鉴' ? '6 4' : '2 5') + '"/>' + (arrow ? '<path fill="' + color + '" d="' + head + '"/>' : '') + '</g>';
        const tag = routes[currentLine].labels?.[b];
        if (tag && Math.abs(x2 - x) > tag.length * 13 + 15)
            out += '<text text-anchor="middle" x="' + ((x + x2) / 2) + '" y="' + (y - 11) + '" font-size="12" fill="' + color + '">' + tag + '</text>';
        ;
    }
    svg.innerHTML = out;
}
document.addEventListener('click', e => {
    let a = e.target.closest('button');
    if (!a)
        return;
    if (a.dataset.line !== undefined) {
        currentLine = Number(a.dataset.line);
        chosen = routes[currentLine].rows[0][0];
        showTab('lines');
    }
    if (a.dataset.point) {
        let id = +a.dataset.point;
        spotlight(id);
        stack = [id];
        detail(id);
    }
});
window.addEventListener('resize', traces);
// Keep URLs portable across offline copies, subdirectories and GitHub Pages.
// Only stable public identifiers go into the fragment. Search text stays private.

let resolvingLocation=false, paperOrigin='';
const positionByPage=new Map();
function remember() {
    if(resolvingLocation || paperFlows.active())return;
    const parts = {
        atlas:atlasMode==='timeline'?'home':atlasMode,
        guide:'guide',
        subject:'topic='+branch,
        primer:lessonHash(),
        lines: 'route=' + routes[currentLine].id,
        paths: 'read=' + routes.find(r => r.read === story).id,
        map: branch ? 'map=' + branch : 'map',
        index: 'index',
        net: 'net=' + focal
    };
    const part = visible() && modal.classList.contains('drawer') && $('.dialogbody .quote', modal)
        ? 'paper=' + stack.at(-1) : parts[tab];
    if (part === 'home' && !location.hash) return;
    if (!part || location.hash === '#' + part)
        return;
    try {
        // Opening a paper takes one history entry. Following references reuses it.
        const inPaper = location.hash.startsWith('#paper=');
        if (part.startsWith('paper=') && !inPaper) {
            paperOrigin = location.hash || '#home';
            positionByPage.set(paperOrigin,root.scrollTop);
        } else if (!part.startsWith('paper=')) paperOrigin='';
        history[inPaper?'replaceState':'pushState'](paperOrigin?{origin:paperOrigin}:null,'','#'+part);
    }
    catch { }
}

function restore() {
    if (paperFlows.route()) return;
    resolvingLocation=true;
    try {
        // The original page is still in the DOM. Keep table filters, zoom and scroll.
        if (paperOrigin && (location.hash || '#home')===paperOrigin) {
            paperOrigin='';
            if (visible()) close();
            return;
        }
        paperOrigin='';
        loadPage();
        root.scrollTop=positionByPage.get(location.hash||'#home')||0;
    } finally { resolvingLocation=false; }
}

function loadPage() {
    const [kind, v] = location.hash.slice(1).split('=');
    if (visible())
        close();
    const i = routes.findIndex(r => r.id === v);
    if(kind==='topic' && G.includes(v)) return showTab('subject',v);
    if(kind==='primer') return showTab('primer',v);
    if(kind==='guide') return showTab('guide');
    if(['progress','counts','home',''].includes(kind)){
        atlasMode=kind==='progress'||kind==='counts'?kind:'timeline';
        return showTab('atlas');
    }
    if (kind === 'map')
        return showTab('map', G.includes(v) ? v : '');
    if (kind === 'index')
        return showTab('index');
    if (kind === 'net' && (!v||by.has(+v))) {
        focal = +v||104;
        trail = [];
        return showTab('net');
    }
    if (kind === 'read' && i >= 0) {
        currentLine = i;
        story = routes[i].read;
        return showTab('paths');
    }
    if (kind === 'paper' && by.has(+v)) {
        const index = routes.findIndex(r => r.rows.some(row => row[0] === +v));
        if (index >= 0) {
            currentLine = index;
            chosen = +v;
            showTab('lines');
        }
        else {
            focal = +v;
            trail = [];
            showTab('net');
        }
        stack = [+v];
        return detail(+v);
    }
    if(kind!=='route'||i<0) return showTab('atlas');
    currentLine = i;
    chosen = routes[currentLine].rows[0][0];
    showTab('lines');
}
window.addEventListener('hashchange', restore);
modal.addEventListener('close', remember);
restore();
