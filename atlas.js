// PIR Atlas · field overview, reading routes and two-replica demonstration.
let atlasMode = 'timeline';
const fields = [
  ['multi', '多服务器与容错', '副本如何协作', '#356698', 'multi',
   [[104,'CGKS'],[109,'Hafiz–Henry'],[2,'HPIR'],[18,'CIP-PIR'],[44,'纠删码容错'],[58,'列表译码'],[77,'ZELDA']]],
  ['scan', '单服务器与同态加密', '怎样减少通信', '#107462', 'bandwidth',
   [[111,'KO97'],[100,'SealPIR'],[4,'OnionPIR'],[13,'Spiral'],[29,'SimplePIR'],[54,'YPIR'],[55,'ShiftPIR'],[73,'InsPIRe']]],
  ['prep', '预处理与更新', '怎样少读数据', '#ac6124', 'preprocessing',
   [[106,'PSIR'],[1,'CK20'],[6,'PPS'],[12,'CHK22'],[22,'TreePIR'],[46,'Piano'],[62,'Plinko'],[400,'PRIMUS']]],
  ['theory', '理论构造与下界', '效率的极限在哪', '#72559b', 'depir',
   [[112,'BIM'],[3,'结构化库'],[203,'PY22'],[202,'LMW'],[302,'双高效原型'],[60,'黑盒限制'],[401,'双高效批处理']]],
  ['batch', '关键词与批量', '怎么按词或批量查', '#567836', 'keyword',
   [[17,'恒重码'],[25,'向量化批查'],[48,'PIRANA'],[68,'键到索引'],[80,'SPIRIT']]],
  ['verify', '验证与恶意安全', '如何发现错误答案', '#b54b45', 'verify',
   [[15,'属性验证'],[27,'认证 PIR'],[53,'可验证扫描'],[59,'安全编译器'],[75,'小存储验证']]],
  ['app', '应用与扩展', '能用在哪些系统', '#197989', 'uses',
   [[212,'LV-PIR'],[10,'Checklist'],[32,'DPIR'],[65,'Peer2PIR'],[123,'PIR-DSN']]]
];
const fieldOf = key => fields.find(([g])=>key===g);
const lineIndex = key => routes.findIndex(r=>r.id===key);
const timelineYears = [0,2018,2019,2020,2021,2022,2023,2024,2025,2026];
const modeNames = {timeline:'代表论文', progress:'研究进展', counts:'收录分布'};
const arrowUp = '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35"><path d="M3 13 13 3M4 3h9v9"/></svg>';
const play = '<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.25"><circle cx="9" cy="9" r="7.6"/><path d="m7.5 5.6 5 3.4-5 3.4Z" fill="currentColor" stroke="none"/></svg>';
function backToAtlas(){
  return `<button class="up" data-tab="atlas">${ic('left',15)} 研究全景</button>`
}
function atlasFoot(){
  return `<footer class="folio"><span>PIR Atlas &nbsp; / &nbsp; 文献整理至 2026 年 12 月 12 日</span>
    <button data-action="help">收录口径与术语</button><a href="https://github.com/1jt/pir-atlas/issues" target="_blank" rel="noreferrer">补充或纠错 ${arrowUp}</a>
  </footer>`
}

// One filament per item. Curvature is illustrative, with no implied citations.
function weave(){

  const groups=fields.map(([g,name,_,color],i)=>{
    const records=papers(g), end=30+i*50;
    const paths=records.map((p,j)=>{
      const t=(j+.5)/records.length-.5;
      const phase=(i-3)/3, sway=Math.sin(phase*2.1);
      const start=178+sway*107+t*74;
      const meet=171-phase*26+53*t;
      const cross=172-sway*85+t*65;
      const spread=end-phase*7+42*t;
      const d=[
        'M',0,start,
        'C',115,start+t*138, 118,meet+sway*78, 186,meet,
        'C',279,meet-sway*110, 284,cross-42*t, 355,cross,
        'C',461,cross+60*t, 468,spread+51*t,550,spread,
        'C',592,spread-25*t, 614,end,650,end
      ].map(v=>typeof v==='number'?+v.toFixed(2):v).join(' ');
      return `<path d="${d}" opacity="${(.42+.35*(1-2*Math.abs(t))).toFixed(2)}"/>`
    }).join('');
    return `<g data-bundle="${g}" stroke="${color}">${paths}<path d="M650 ${end}h19" stroke-width="1.2"/><circle cx="670" cy="${end}" r="4.6" stroke-width="1.35" fill="#faf9f6"/><circle cx="670" cy="${end}" r="1.9" fill="${color}" stroke="none"/></g>`
  }).join('');
  return `<svg class="weave" viewBox="0 0 680 360" preserveAspectRatio="none" fill="none" stroke-width="0.79" aria-hidden="true">
    <defs><linearGradient id="dissolve"><stop stop-color="white" stop-opacity="0"/><stop offset=".25" stop-color="white" stop-opacity="1"/></linearGradient>
    <mask id="paper-edges"><rect width="680" height="360" fill="url(#dissolve)"/></mask></defs>
    <g mask="url(#paper-edges)">${groups}</g></svg>`
}
function atlasHome(){
  root.innerHTML=`<div class="volume">
   <section class="cover">
    <div class="imprint"><div class="initial">
     <div class="running">Private Information Retrieval</div>
     <h1>私有信息检索</h1>
     <p>PIR 让你取回数据，同时向服务器隐藏查询位置。<br>例如，浏览器能核对风险名单，却不必透露网址。</p>
     <div class="start"><button class="inkBtn" data-tab="primer">${play} 演示一次查询</button><button data-tab="guide">按问题找方案 ${ic('arrow',16)}</button></div>
    </div><div class="glance" aria-hidden="true"></div></div>
    <div class="threads" role="group" aria-label="按研究方向浏览全部文献，数字表示本站收录条数">
     ${weave()}
     <div class="ends">${fields.map(([g,name,_,color])=>`<button style="--tint:${color}" data-topic="${g}"><span>${name}</span><small>${papers(g).length}<em> 篇</em></small>${ic('next',14)}</button>`).join('')}</div>
    </div>
   </section>
   <section class="survey">
    <div class="chronHead">
     <div><h2>研究年表</h2><span class="period">1995 — 2026</span></div>
     <div class="mode" role="group" aria-label="年表视图">${Object.entries(modeNames).map(([m,n])=>`<button data-mode="${m}">${n}</button>`).join('')}</div>
    </div>
    <div id="plate"></div>
   </section>
   <div class="credits"><button data-tab="index">全部 ${D.length} 条文献 ${ic('arrow',15)}</button><button data-tab="net">查看 ${D.reduce((v,p)=>v+p.links.length,0)} 条研究关联 ${ic('arrow',15)}</button></div>
   ${turningPoints()}${atlasFoot()}</div>`;
  const art=$('.threads');
  let delay;
  function accent(key){
    clearTimeout(delay);
    const intro=$('.imprint'), panel=$('.glance');
    if(!key)intro.classList.remove('showing');
    $$('[data-bundle]',art).forEach(b=>b.style.opacity=!key||key===b.dataset.bundle?'1':'.13');
    if(!key || !matchMedia('(min-width:996px) and (hover:hover)').matches)return;
    delay=setTimeout(()=>{
      if(!art.isConnected)return;
      const [,name,,color]=fieldOf(key), info=frontier.find(t=>t.g===key);
      panel.style.setProperty('--tint',color);
      panel.innerHTML='<div class="running">'+name+'</div><h2>'+esc(info.title)+'</h2><p>'+esc(info.summary)+
        '</p><div class="peekMore">查看代表论文与局限 '+arrowUp+'</div>';
      intro.classList.add('showing');
    },intro.classList.contains('showing')?0:145);
  }
  $$('.ends button').forEach(b=>{
    b.addEventListener('pointerenter',ev=>{if(ev.pointerType!=='touch')accent(b.dataset.topic)});
    b.addEventListener('focus',()=>accent(b.dataset.topic));
  });
  art.addEventListener('focusout',e=>{if(!art.contains(e.relatedTarget))accent('')});
  $('.ends').addEventListener('pointerleave',()=>accent(''));
  drawPlate();
}
function drawPlate(){
  const chart=$('#plate'),distrib=atlasMode==='counts';
  $$('.mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===atlasMode));
  $('.chronHead h2').textContent=distrib?'文献分布':atlasMode==='progress'?'研究进展':'研究年表';
  $('.period').textContent=distrib?'2018 — 2026':'1995 — 2026';
  if(atlasMode==='progress'){
    chart.innerHTML=`<div class="digest">${fields.map(([g,n,_,color])=>{
      const f=frontier.find(s=>s.g===g);
      return `<button data-topic="${g}" style="--tint:${color}"><div>${n}</div><strong>${esc(f.title)}</strong><p>${esc(f.summary)}</p>${arrowUp}</button>`
    }).join('')}</div>`;
    return;
  }
  const stats = D.filter(p=>p.main&&!p.adj);
  const years=distrib?timelineYears.slice(1):timelineYears;
  const period=y=>y||'1995–2017';
  const lines=fields.map(([g,name,problem,color,key,milestones])=>{
    const cells=years.map(y=>{
      if(distrib){
        const n=stats.filter(p=>p.g===g&&p.y===y).length;
        return n?`<button class="tally" data-year="${y}" data-area="${g}" style="--shade:${Math.min(87,9+8*n)}%" aria-label="${name} ${y} 年 ${n} 篇">${n}</button>`:'<span class="tally none">·</span>'
      }
      const m=milestones.find(([id])=>y?pick(id).y===y:pick(id).y<2018);
      if(!m)return '<span class="quiet"></span>';
      const [id,label]=m,p=pick(id);
      return `<button class="station" data-paper="${id}" aria-label="${p.y} ${esc(p.n)}，${esc(p.s)}"><i></i><span>${esc(label)}${y?'':' <em>'+p.y+'</em>'}</span></button>`
    }).join('');
    const first=years.indexOf(pick(milestones[0][0]).y);
    const last=years.indexOf(pick(milestones.at(-1)[0]).y);
    return `<div class="rail" style="--tint:${color};--offset:${Math.max(first,0)};--end:${years.length-last-1}">
     <button class="trackName" data-topic="${g}">${distrib?name:problem}${ic('next',13)}</button>
     <div class="stops">${cells}</div></div>`
  }).join('');
  const yearbar=years.map(y=>`<button data-year="${y}" aria-label="查看${period(y)}年文献">${period(y)}</button>`).join('');
  chart.innerHTML=`<div class="axisHint">${distrib?'仅统计本站收录的 '+stats.length+' 篇 2018–2026 年 PIR 主题会议与会刊论文。点数字查看列表。':'横向按时间排列，同一行讨论相近问题。悬停预览，点击查看论文和关联。'}<span class="panNote">左右滑动查看年份</span></div>
   <div class="ledger ${distrib?'density':''}" tabindex="0" aria-label="按年份浏览论文">
    <div class="rails" style="--ticks:${years.length}">
     <div class="scaleHead"><span>${distrib?'研究方向':'研究问题'}</span><div class="stops">${yearbar}</div></div>${lines}
    </div></div>`;
  if(!distrib)chart.insertAdjacentHTML('beforeend',phoneTimeline());
  if(distrib){
    $('.rails',chart).insertAdjacentHTML('beforeend',`<div class="scaleHead sums"><span>小计</span><div class="stops">${years.map(y=>`<button data-year="${y}">${stats.filter(p=>p.y===y).length}</button>`).join('')}</div></div>`);
  }
}

const frontier = [
  {
    "g": "scan",
    "title": "只有一台服务器，要传多少数据？",
    "summary": "客户端把要读的位置藏在密文里，服务器直接对密文做计算。即使服务器仍要扫描全库，用户也可以只上传很短的请求，取回目标记录。",
    "limit": "请求短，回复仍可能很大。算总流量还要加上首次传输的密钥或辅助数据。",
    "steps": [
      {"id": 111, "note": "在二次剩余难题的假设下，单台服务器就能提供私密检索，用户无需下载整个数据库。"},
      {"id": 100, "note": "把展开查询的工作移到服务器。与 XPIR 相比，实验中的请求最小约为原来的 1/274。"},
      {"id": 121, "note": "在 2²⁵ 条记录中查一条，上行请求仅 36 字节。代价是服务器单核用时约为 Respire 的两倍。"}
    ]
  },
  {
    "g": "prep",
    "title": "每次都要扫描全库吗？",
    "summary": "客户端先为若干组记录各存一份短摘要，称为“提示”。查询时，服务器只读一小部分记录，客户端再结合提示还原目标。",
    "limit": "首次准备要花时间。查询会消耗某些方案的提示，数据库更新也可能让提示失效。",
    "steps": [
      {"id": 1, "note": "在决定查哪条记录之前，先向服务器取一份提示。服务器无需额外存储，在线查询就能少读数据。"},
      {"id": 46, "note": "用伪随机函数分组，保存每组记录的异或值。对 N 条记录，单服务器每次查询的摊销计算量约为 √N 级。"},
      {"id": 62, "note": "改动一条记录后，能反查哪些提示包含它。无需逐个扫描全部提示，最坏更新时间降至多对数级。"}
    ]
  },
  {
    "g": "theory",
    "title": "客户端不存提示，也能少算少传吗？",
    "summary": "服务器提前把数据库编码，所有用户共享这份准备工作。双高效 PIR 要让每次查询的计算量和通信量都比库大小增长得慢。",
    "limit": "理论上查询快，预存的索引却可能很大。批量实验的平均耗时也不能当作单次查询的等待时间。",
    "steps": [
      {"id": 112, "note": "证明在只存原库的标准模型中，服务器总计算量至少与库大小成正比。额外保存预计算结果可以突破这个限制。"},
      {"id": 202, "note": "在 Ring-LWE 假设下，服务器独立完成预处理，之后每次查询的计算量和通信量都降到多对数级。"},
      {"id": 401, "note": "库规模为 2²³ 时，服务器仍需存 171 GB。一次批取 5,461 项共用 112 秒，平均每项约 21 毫秒。"}
    ]
  },
  {
    "g": "multi",
    "title": "有服务器答错，还能取回数据吗？",
    "summary": "把请求拆给几台互不串通的服务器，可以让每一台都看不出目标。要应对掉线或错误回复，还得把数据分片编码，或允许返回多个候选答案。",
    "limit": "能容忍几台服务器串通、几台答错，以及能否唯一确定答案，是三个要分别核对的条件。",
    "steps": [
      {"id": 104, "note": "两台服务器各存一份数据库，用户分别提问再合并回答。单看任意一台收到的问题，无法判断用户查了哪一位。"},
      {"id": 44, "note": "用短密钥描述请求，用纠删码分片存储。在 4 GB 数据库的测试配置中，两台服务器作恶仍能恢复记录。"},
      {"id": 58, "note": "即使回复的服务器中有过半数作恶，也能得到包含正确答案的候选表。选出真值还需要额外依据。"}
    ]
  },
  {
    "g": "batch",
    "title": "只知道关键词，还能一次查多个吗？",
    "summary": "知道文件名却不知道行号时，可以让服务器在密文上匹配文件名。多个词既能并行查，也能组合成条件，例如只找同时含有两个词的文档。",
    "limit": "批量查多个词，通常各返回一份结果。要找同时匹配的文档，还得计算结果集合的交集。",
    "steps": [
      {"id": 17, "note": "每个关键词都编码成一串 0 和 1，每串中 1 的个数相同。服务器在密文上判等，一轮交互就能按词取值。"},
      {"id": 48, "note": "让多次查询共用一份密文，并行匹配多个编码。论文的批量测试中，相比向量化批量 PIR 最高加速 14.4 倍。"},
      {"id": 78, "note": "把每个词对应的文档集合编码成一串比特，在密文上做与、或、非运算，一次查询就能组合多个条件。"}
    ]
  },
  {
    "g": "verify",
    "title": "如何验证服务器返回的记录？",
    "summary": "有可信的数据库摘要，客户端就能核对返回记录。即使摘要由服务器自己提供，也有方案能检查多次回答是否与同一份数据库一致。",
    "limit": "验证通过只能说明记录与指定数据库相符。数据库的内容是否真实、版本是否最新，还需另行确认。",
    "steps": [
      {"id": 27, "note": "单服务器方案依赖从可信渠道取得的短摘要。多服务器方案只要至少一台诚实，就能发现伪造记录。"},
      {"id": 53, "note": "服务器预先生成一份证明，客户端可以反复核对回答。若一次验证失败，就要重新生成证明。"},
      {"id": 75, "note": "在 8 GiB 数据库上，客户端只需长期保存 512 KiB，服务器吞吐约为 VeriSimplePIR 的 40%。"}
    ]
  },
  {
    "g": "app",
    "title": "私密查表怎样变成私密搜索？",
    "summary": "查网址时，用户已经知道要核对哪一项。搜索网页或为模型找资料时，系统还要选出相关文档、排好顺序，再私下取回对应片段。",
    "limit": "只隐藏最后读了哪一行，仍可能暴露搜索词。候选筛选、排序和后续模型推理都要分别检查。",
    "steps": [
      {"id": 10, "note": "让 Firefox 私下核对风险网址，连网址哈希的前缀也不必透露给名单服务器。通信量约为原流程的 3.3 倍。"},
      {"id": 207, "note": "把网页搜索转成语义向量的近邻搜索。在 45 台机器上检索 3.6 亿个网页，端到端用时约 2.7 秒。"},
      {"id": 410, "note": "为检索增强生成同时提供语义和关键词两种查找方式。先私下筛出候选片段，再对较小的集合精算相似度。"}
    ]
  }
];

function subjectPage(g){
  const f=frontier.find(x=>x.g===g);
  const [,name,,color,route]=fieldOf(g);
  const cards=f.steps.map(({id,note})=>{
    const p=pick(id);
    return `<article><time>${p.y}</time>
      <div class="reading"><button data-paper="${id}"><strong>${esc(p.n)}</strong>${arrowUp}</button>
      <small>${esc(p.v)}${p.adj?' · 邻近研究':''}</small>
      <p>${esc(note)}</p></div>${linkBtn(p)}</article>`;
  }).join('');
  root.innerHTML=`<div class="volume" style="--tint:${color}">
   <div class="jump">${backToAtlas()}<span> / </span>${name}</div>
   <section class="topicSpread">
    <div class="question">
      <div class="running">${name}</div><h1>${esc(f.title)}</h1>
      <p>${esc(f.summary)}</p>
      <div class="condition"><h3>还要考虑什么</h3><p>${esc(f.limit)}</p></div>
      <div class="topicActions"><button class="inkBtn" data-line="${lineIndex(route)}">技术路线 ${ic('arrow',15)}</button>
      <button data-lookup="${g}">本方向 ${papers(g).length} 条文献 ${ic('book',15)}</button></div>
    </div>
    <div class="landmarks"><div><h2>代表工作</h2><button data-compare-set="${f.steps.map(t=>t.id).join(',')}">${ic('compare',16)} 对比这三篇</button></div>${cards}</div>
   </section>
   <div class="shelf">${fields.map(([key,n])=>`<button data-topic="${key}" aria-pressed="${key===g}">${n}</button>`).join('')}</div>
   ${atlasFoot()}</div>`;
}
const guideEntries=[
  ['multi','multi','多台服务器各自能看到什么？','把查询拆给不同的副本。先看不串通的条件，再看掉线和错误回复。','CGKS、FSS / DPF'],
  ['bandwidth','scan','只有一台服务器，怎样少传数据？','缩短客户端发出的请求，或压缩服务器返回的密文。两项开销要分开算。','SealPIR、Spiral'],
  ['preprocessing','prep','怎样避免每次都扫描全库？','把部分工作移到查询之前，考察本地存储、提示消耗与更新。','Piano、Plinko'],
  ['depir','theory','用户不存提示，查询还能快吗？','把预处理留给服务器。对照理论复杂度和原型的存储开销。','BIM、LMW'],
  ['keyword','batch','不知道行号，如何按关键词查？','比较密文判等和键到位置的映射，再看一次取多项时能共用哪些计算。','PIRANA、BKPIR'],
  ['verify','verify','服务器返回了错误记录怎么办？','核对证明依赖的摘要从哪里来，以及客户端要保存多少状态。','APIR、VeriSimplePIR'],
  ['simplepir','scan','只查一次，值得先下载提示吗？','拖动查询次数，比较一次性下载和每次通信。另两条分支分别改进批量和验证。','SimplePIR、YPIR'],
  ['uses','app','怎样私下查风险网址或搜索网页？','从名单查询到网页排序，检查哪些请求仍会暴露用户的兴趣。','Checklist、Tiptoe']
];
function guidePage(){
  root.innerHTML=`<div class="volume">
    <div class="jump">${backToAtlas()}</div>
    <div class="guideHead"><h1>从一个问题开始</h1><button data-tab="primer">${play} 先看查询原理</button></div>
    <div class="routeBook">${guideEntries.map(([id,g,title,desc,examples],i)=>{
      const r=lineIndex(id);
      return `<section style="--tint:${fieldOf(g)[3]}">
        <div class="routeNumber">0${i+1}<span></span></div>
        <div class="guideMain"><button data-line="${r}"><strong>${title}</strong>${arrowUp}</button><p>${desc}</p></div>
        <button class="guideExamples" data-topic="${g}">${fieldOf(g)[1]}<small>${examples}</small></button>
        <button class="readLink" data-read="${routes[r].read}">${ic('book',16)} 按时间读</button>
      </section>`
    }).join('')}</div>${atlasFoot()}</div>`;
}

// Textbook two-server XOR protocol. Each fresh request uses a new random mask.
const database=[1,0,1,1,0,0,1,0];
let wanted=3, maskBits=[], perspective='both';
function sampleMask(){
  maskBits=Array.from(crypto.getRandomValues(new Uint8Array(database.length)),x=>x&1);
}
function primerPage(){
  sampleMask();perspective='both';
  root.innerHTML=`<div class="volume">
    <div class="jump">${backToAtlas()}<span> / </span> 双服务器查询</div>
    <section class="lesson">
     <div class="question">
      <div class="running">双服务器 PIR</div>
      <h1>只取一位，<br>怎样藏住位置？</h1>
      <p>两台互不串通的服务器各存一份相同的数据库，里面有 8 个比特。选一个位置，看看它们各自收到什么。</p>
      <div class="condition"><h3>为什么能保密</h3>
      <p>每台服务器单独收到的都是随机序列，每种序列出现的概率相同。如果它们交换请求，找出唯一不同的位置，就能知道你查了哪一位。</p></div>
      <button class="sourceText" data-paper="104">读原始论文 · CGKS 1995 ${arrowUp}</button>
     </div>
     <div class="mechanism">
      <div class="chooseBit"><h2>选择目标位置</h2><button data-random="1">重新随机 ${ic('sort',15)}</button></div>
      <div class="bits selectBit">${database.map((b,i)=>`<button data-bit="${i}" aria-label="第 ${i+1} 位，值为 ${b}"><small>${i+1}</small><b>${b}</b></button>`).join('')}</div>
      <div class="observing" role="group" aria-label="切换观察视角"><button data-view="both">客户端</button><button data-view="a">服务器 A</button><button data-view="b">服务器 B</button></div>
      <div id="requests" aria-live="polite"></div>
     </div>
    </section>
    <div class="goFurther">
      <p>这里用最简单的异或方案演示隐私原理。数据库有 N 位，每台服务器就要收到 N 位请求。CGKS 论文另给出一种双服务器方案，把总通信量降到 O(N¹ᐟ³)。</p>
      <button class="inkBtn" data-topic="multi">多服务器的后续研究 ${ic('arrow',15)}</button>
      <button data-topic="scan">如果只有一台服务器呢？ ${arrowUp}</button>
    </div>${atlasFoot()}</div>`;
  renderMask();
}
function renderMask(){
  const a=maskBits,b=a.map((bit,i)=>bit^Number(i===wanted));
  const xor=bits=>bits.reduce((acc,v,i)=>acc^(v&database[i]),0);
  const both=perspective==='both';
  const request=perspective==='a'?a:b;
  const selected=database.filter((_,i)=>request[i]);
  $('.chooseBit h2').textContent=both?'选择目标位置':'服务器 '+perspective.toUpperCase()+' 读取的数据';
  $$('.selectBit button').forEach((btn,i)=>{
    btn.disabled=!both;
    if(both)btn.setAttribute('aria-pressed',i===wanted);
    else btn.removeAttribute('aria-pressed');
    btn.classList.toggle('readByServer',!both&&!!request[i]);
    btn.setAttribute('aria-label','第 '+(i+1)+' 位，值为 '+database[i]+(both?'':request[i]?'，已读取':'，未读取'));
  });
  $$('.observing button').forEach(btn=>btn.setAttribute('aria-pressed',perspective===btn.dataset.view));
  const row=(v,who)=>`<div class="maskRow"><div>发给 ${who} 的请求</div><div class="bits">${v.map((x,i)=>`<b class="${both&&i===wanted?'flip':''} ${x?'on':''}">${x}</b>`).join('')}</div><span>回复 <b>${xor(v)}</b></span></div>`;
  $('#requests').innerHTML=`<p>${both?'先随机生成 A 的请求，只翻转目标位置的一个比特，得到 B 的请求。':'这里只显示这台服务器收到的请求。它把标为 1 的位置对应的数据逐个异或，返回一个比特。'}</p>
   ${perspective!=='b'?row(a,'A'):''}${perspective!=='a'?row(b,'B'):''}
   ${both?`<div class="resultBit"><strong>${xor(a)} ⊕ ${xor(b)} = ${xor(a)^xor(b)}</strong><span>第 ${wanted+1} 位的值</span></div>
   <p>每台服务器只选取请求标为 1 的数据。异或（⊕）时，相同得 0，不同得 1。合并两份回复后，重复项抵消，只剩第 ${wanted+1} 位。</p>`:
   `<div class="oneView"><span>${selected.length>1?'将高亮的 '+selected.length+' 个值异或':selected.length?'只读一位，直接返回它的值':'没有选中任何数据，按约定返回 0'}</span>
      ${selected.length>1?'<strong>'+selected.join(' ⊕ ')+' = '+xor(request)+'</strong>':''}
      <p>仅凭这份请求，8 个位置都有可能是目标。切回“客户端”，看两份请求在哪一位不同。</p></div>`}`;
}
document.addEventListener('click',event=>{
  const el=event.target.closest('button');
  if(!el)return;
  const d=el.dataset;
  if(d.mode){atlasMode=d.mode;drawPlate();remember()}
  if(d.topic)showTab('subject',d.topic);
  if(d.year!==undefined){
    clear();
    if(+d.year)filter.y=d.year;
    filter.g=d.area||'';
    filter.scope=d.year==='0'?'早期基础':atlasMode==='counts'?'PIR 主题论文':'';
    showTab('index');
  }
  if(d.compareSet){
    compare=d.compareSet.split(',').map(Number);
    sync();comparison()
  }
  if(d.bit!==undefined||d.random){
    if(d.bit!==undefined)wanted=+d.bit;
    sampleMask();renderMask()
  }
  if(d.view){perspective=d.view;renderMask()}
});



// On narrow screens keep the group name, the paper and the finding together.
function phoneTimeline(){
  return `<div class="phoneTime">
    <div class="jumpYears" aria-label="跳至年份">${timelineYears.map(y=>`<button data-jump="${y}">${y?'’'+String(y).slice(2):'早期'}</button>`).join('')}</div>
    ${timelineYears.map(y=>{
      const entries=fields.flatMap(([g,name,q,color,key,m])=>m.map(([id])=>({p:pick(id),color,name})))
        .filter(({p})=>y?p.y===y:p.y<2018).sort((a,b)=>a.p.y-b.p.y);
      return `<section data-slice="${y}"><button data-year="${y}">${y||'1995–2017'}<span>当期文献 ${ic('arrow',14)}</span></button>
        ${entries.map(({p,color,name})=>`<button data-paper="${p.id}" style="--tint:${color}"><small>${y?'':p.y+' · '}${name}</small><strong>${esc(p.n)}</strong><span>${esc(p.s)}</span></button>`).join('')}
        </section>`;
    }).join('')}</div>`
}

const clipMark = '<svg width="15" height="17" viewBox="0 0 16 18" aria-hidden="true"><path d="M2 2h12v14L8 12l-6 4z" stroke="currentColor" fill="none" stroke-width="1.4" stroke-linejoin="round"/></svg>';
const pocketKey='pir-atlas:reading-v1';
const savedPapers=new Set();
try {
  const existing=JSON.parse(localStorage.getItem(pocketKey)||'[]');
  if(Array.isArray(existing))existing.forEach(id=>{if(D.some(p=>p.id===id))savedPapers.add(id)});
}catch{}
function savedButton(id){
  const on=savedPapers.has(id);
  return `<button class="bookmark" data-save="${id}" aria-pressed="${on}">${clipMark} ${on?'已收藏':'收藏'}</button>`;
}
function readingActions(id){
  return `<div class="readingActions">${savedButton(id)}
    <button data-copyref="${id}">${ic('external',15)} 复制链接</button>
    <button data-gotosaved>我的收藏</button>
    <small role="status"></small></div>`;
}
document.addEventListener('click',async event=>{
  const el=event.target.closest('button');
  if(!el)return;
  const d=el.dataset;
  if(d.jump!==undefined) {
    const sel=$('[data-slice="'+d.jump+'"]');
    if(sel)root.scrollTop+=sel.getBoundingClientRect().top-root.getBoundingClientRect().top-46;
  }
  if(d.save){
    const id=+d.save;
    if(savedPapers.has(id))savedPapers.delete(id);else savedPapers.add(id);
    let msg=savedPapers.has(id)?'保存在当前浏览器':'已移出收藏';
    try{localStorage.setItem(pocketKey,JSON.stringify([...savedPapers]))}catch{msg='浏览器禁用了存储，仅本次有效'}
    el.outerHTML=savedButton(id);
    $('.readingActions .bookmark').focus({preventScroll:true});
    $('.readingActions small').textContent=msg;
    if(tab==='index'){
      $('.lib-tabs [data-scope="收藏"] small').textContent=savedPapers.size;
      if(filter.scope==='收藏')results()
    }
  }
  if(d.copyref){
    const url='https://1jt.github.io/pir-atlas/#paper='+d.copyref;
    const status=$('.readingActions small');
    try{
      await navigator.clipboard.writeText(url);status.textContent='链接已复制'
    }catch{
      status.innerHTML='<input aria-label="论文网址" readonly value="'+url+'">';$('input',status).select();
    }
  }
  if(d.gotosaved!==undefined){close();clear();filter.scope='收藏';showTab('index')}
});



function turningPoints(){
  const topics=[
    ['1995 – 1997','一台服务器够不够？','早期方案把问题拆给不串通的副本。引入计算困难假设后，只用一台服务器，也能让通信量低于下载全库。',[104,111]],
    ['2000 – 2020','准备工作由谁来做？','BIM 考察服务器多存一份编码能省下多少计算。CK20 则让用户提前保存提示，换取更少的在线读取。',[112,1]],
    ['2023 – 2024','扫描更快，还是少读几行？','SimplePIR 把全库扫描做得接近内存带宽。Piano 每次只读一部分数据，但要定期补充和重建提示。',[29,46]],
    ['2025 – 2026','更新和验证各要花多少？','更新与验证各有成本。Plinko 追踪哪些提示需要修改，小存储可验证 PIR 则减少了客户端长期保存的验证数据。',[62,75]]
  ];
  return `<section class="turns"><h2>沿着四个问题读 PIR</h2><div>${topics.map(([time,title,body,ids])=>
    `<article><time>${time}</time><h3>${title}</h3><p>${body}</p><div>${ids.map(id=>`<button data-paper="${id}">${esc(pick(id).n.split(' / ')[0])} ${arrowUp}</button>`).join('')}</div></article>`
  ).join('')}</div></section>`
}
