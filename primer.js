const database=[1,0,1,1,0,0,1,0];
let wanted=3, maskBits=[], perspective='both';
function sampleMask(){
  maskBits=Array.from(crypto.getRandomValues(new Uint8Array(database.length)),x=>x&1);
}
function renderMask(){
  const a=maskBits,b=a.map((bit,i)=>bit^Number(i===wanted));
  const xor=bits=>bits.reduce((acc,v,i)=>acc^(v&database[i]),0);
  pairSketch(a,b,xor);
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
  $('#requests').innerHTML=`<p>${both?'随机生成 A 的请求。只翻转目标位，得到 B 的请求。':'服务器把请求中标为 1 的数据逐个异或，只回传一位。'}</p>
   ${perspective!=='b'?row(a,'A'):''}${perspective!=='a'?row(b,'B'):''}
   ${both?`<div class="resultBit"><strong>${xor(a)} ⊕ ${xor(b)} = ${xor(a)^xor(b)}</strong><span>第 ${wanted+1} 位的值</span></div>
   <p>异或（⊕）时，相同得 0，不同得 1。两台服务器各自返回一个比特，合起来就是第 ${wanted+1} 位。</p>`:
   `<div class="oneView"><span>${selected.length>1?'将高亮的 '+selected.length+' 个值异或':selected.length?'只读一位，直接返回它的值':'没有选中任何数据，按约定返回 0'}</span>
      ${selected.length>1?'<strong>'+selected.join(' ⊕ ')+' = '+xor(request)+'</strong>':''}
      <p>仅凭这份请求，8 个位置都有可能是目标。切回“客户端”，看两份请求在哪一位不同。</p></div>`}`;
}

// Shared example: four library buildings, with a public count for each floor.
// These deliberately tiny parameters teach the arithmetic. They provide no security.
const queryLessons=[
  {key:'xor',short:'异或',name:'异或拆分',sub:'CGKS',ink:'#356698',topic:'multi',paper:104,
   title:'两份请求，只差一位',intro:'两台互不串通的服务器各有一份相同的数据。要取第几位，就让两份请求只在那一位不同。',
   source:'Chor 等 · FOCS 1995',cost:'每台各收 8 位请求，各回 1 位。这里只演示异或原理，论文还给出了通信量为 O(N¹ᐟ³) 的双服务器方案。'},
  {key:'paillier',short:'密文选取',name:'密文选取',sub:'Paillier',ink:'#146b59',topic:'scan',
   title:'把选择藏在密文里',intro:'四座图书馆，每馆四层。选一格查余座。客户端在这一格写上 1，其余写 0，再把 16 个数分别加密。',
   source:'Paillier · EUROCRYPT 1999',url:'https://www.cs.tau.ac.il/~fiat/crypt07/papers/Pai99pai.pdf#page=13',
   cost:'这里只用到 Paillier 的加法同态性质。每格发一个密文，请求长度随记录数线性增长。小密钥仅供演示。'},
  {key:'simplepir',short:'矩阵提示',name:'矩阵提示',sub:'SimplePIR',ink:'#146b59',topic:'scan',paper:29,
   title:'一次取回整列',intro:'一列对应一座馆。客户端预存一张辅助表，叫作提示。请求里藏着列号，楼层留在本机。',
   source:'Henzinger 等 · USENIX Security 2023',
   cost:'提示由数据库和公开矩阵相乘得到，可以复用。这里用小整数演示消去与舍入，真实方案的隐私依赖带误差学习（LWE）假设。'},
  {key:'piano',short:'分块读取',name:'分块读取',sub:'Piano',ink:'#a65727',topic:'prep',paper:46,
   title:'在线只读四格',intro:'客户端先读完 16 格。每组从每层各取一格，保存四个数的异或值，叫作提示。查询时找出包含目标的那组。',
   source:'Zhou 等 · IEEE S&P 2024',
   cost:'每次演示独立准备提示和替换项。实际系统还要处理缓存、提示补充和更新。反复使用同一组提示或替换项会泄露信息。'},
  {key:'keyword',short:'关键词',name:'关键词匹配',sub:'Constant-weight PIR',ink:'#577932',topic:'batch',paper:17,
   title:'用馆名查余座',intro:'只知道馆名，也能查到整座馆的记录。每个馆名有一串四位编码，恰好有两个 1。试试查一个没有收录的馆名。',
   source:'Mahdavi 与 Kerschbaum · USENIX Security 2022',
   cost:'这里只演示恒重码的匹配电路。实际协议在密文上匹配并打包传输。例子中馆名和编码都唯一，本例另加一个命中标志，区分“满座”和“查无此馆”。'}
];
const seatDB=[[3,12,5,7],[8,4,0,6],[1,9,13,2],[5,0,4,11]];
const branches=['东馆','南馆','西馆','北馆','新馆'];
const keyCodes=['1100','1010','1001','0110','0101'];
const lab={key:'xor',pos:9,view:'client',miss:false,run:null};
function lessonHash(){return lab.key==='xor'?'primer':'primer='+lab.key}
const lessonFind=key=>queryLessons.find(x=>x.key===key)||queryLessons[0];
const modLab=(x,m)=>(x%m+m)%m;
function labRandom(n){
  const u=new Uint32Array(1);
  do crypto.getRandomValues(u);while(u[0]>=2**32-(2**32)%n);
  return u[0]%n;
}
const labList=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const labXor=xs=>xs.reduce((x,y)=>x^y,0);
const labDot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
function labPower(b,e,m){
  let v=1n;
  for(;e>0n;e>>=1n,b=b*b%m)if(e&1n)v=v*b%m;
  return v;
}
// Paillier, g=n+1, n=7*11. λ=30 and μ=30⁻¹ mod 77.
function sealedSelection(pos){
  const bits=seatDB.flat().map((_,i)=>Number(i===pos));
  const rs=bits.map(()=>{let r;do r=labRandom(76)+1;while(r%7===0||r%11===0);return r});
  const query=bits.map((bit,i)=>Number((1n+77n*BigInt(bit))*labPower(BigInt(rs[i]),77n,5929n)%5929n));
  const terms=seatDB.flat().map((v,i)=>Number(labPower(BigInt(query[i]),BigInt(v),5929n)));
  const reply=terms.reduce((v,w)=>v*w%5929,1);
  const plain=Number((labPower(BigInt(reply),30n,5929n)-1n)/77n*18n%77n);
  return {query,rs,bits,terms,reply,plain};
}
// SimplePIR applied to a 4 × 4 database. q=4096, p=16, scale=256.
// With |e_j| ≤ 1 each row contributes at most 4*15=60, below half the scale.
const labA=[[3181,1203],[931,2691],[1526,3203],[4001,775]];
const labHint=seatDB.map(row=>[0,1].map(c=>labDot(row,labA.map(pair=>pair[c]))%4096));
function matrixSelection(pos,s=[labRandom(4096),labRandom(4096)],e=labList(4,()=>labRandom(3)-1)){
  const q=v=>modLab(v,4096);
  const query=labA.map((pair,j)=>q(labDot(pair,s)+e[j]+(j===pos%4?256:0)));
  const reply=seatDB.map(row=>q(labDot(row,query)));
  const cancel=labHint.map(pair=>q(labDot(pair,s)));
  const residual=reply.map((v,i)=>q(v-cancel[i]));
  const column=residual.map(v=>Math.round(v/256)%16);
  return {query,reply,s,e,cancel,residual,column,plain:column[Math.floor(pos/4)]};
}
// Single-use Piano illustration. Each of the four hidden groups contains one
// position per block. Independent permutations ensure every target has a group.
function blockSelection(pos){
  const permutations=seatDB.map((_,r)=>{
    const ids=[0,1,2,3].map(c=>4*r+c);
    for(let i=3;i>0;i--){const j=labRandom(i+1);[ids[i],ids[j]]=[ids[j],ids[i]]}
    return ids;
  });
  const db=seatDB.flat(),block=Math.floor(pos/4);
  const spare=labList(4,i=>4*i+labRandom(4));
  const k=permutations[block].indexOf(pos);
  const group=permutations.map(row=>row[k]);
  const hint=labXor(group.map(i=>db[i]));
  const replace=spare[block];
  const query=group.map((i,r)=>r===block?replace:i);
  const reply=labXor(query.map(i=>db[i]));
  return {group,hint,replace,query,reply,plain:hint^reply^db[replace]};
}
// Eq. (5) of Constant-weight PIR. This evaluates the plaintext circuit only.
function keywordSelection(key){
  const bits=Array.from(keyCodes[key],Number);
  const gates=keyCodes.slice(0,4).map(s=>[...s].flatMap((b,i)=>b==='1'?[i]:[]));
  const match=gates.map(([i,j])=>bits[i]*bits[j]);
  const hit=match.reduce((a,b)=>a+b,0);
  const reply=seatDB.map(row=>labDot(row,match));
  return {bits,gates,match,hit,reply,plain:hit?reply:null};
}
function runLesson(){
  const {key,pos}=lab;
  lab.run=key==='paillier'?sealedSelection(pos):key==='simplepir'?matrixSelection(pos):
    key==='piano'?blockSelection(pos):keywordSelection(lab.miss?4:pos%4);
}

function lessonMark(key){
  const dot=(x,y,r=1.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
  let paths='';
  if(key==='xor')paths='<path d="M3 16C12 16 9 6 17 6H30M3 16C12 16 9 26 17 26H30M17 10H27M17 22H27"/>'+dot(3,16,2.4)+dot(30,6)+dot(30,26);
  if(key==='paillier')paths=labList(5,i=>`<path d="M2 ${4+i*6}C16 ${4+i*6} 17 16 30 16" opacity="${i===1?1:.65}"/>`+dot(2,4+i*6,i===1?2:1)).join('')+dot(30,16,2.2);
  if(key==='simplepir'||key==='piano')paths=labList(16,i=>{
    const hot=key==='simplepir'?i%4===2:[1,7,8,14].includes(i);
    return `<rect x="${2+i%4*8}" y="${2+Math.floor(i/4)*8}" width="4" height="4" fill="${hot?'currentColor':'none'}" opacity="${hot?1:.6}"/>`
  }).join('');
  if(key==='keyword')paths=labList(4,i=>dot(3,4+i*8,i===0||i===2?2.3:1.1)+`<path d="M3 ${4+i*8}C15 ${4+i*8} 14 ${i%2?24:9} 23 ${i%2?24:9}H30" opacity="${i%2?.4:1}"/>`).join('')+dot(30,9,2);
  return `<svg aria-hidden="true" viewBox="0 0 34 32" fill="none" stroke="currentColor" stroke-width="1.25">${paths}</svg>`
}
function lessonNav(){
  const items=queryLessons.map((l,i)=>`<button data-lesson="${l.key}" aria-pressed="${l.key===lab.key}" style="--inkLab:${l.ink}" aria-label="${i?'单服务器，':''}${l.name}，${l.sub}">
    ${lessonMark(l.key)}<span><strong>${l.name}</strong><b>${l.short}</b><small>${l.sub}</small></span></button>`).join('');
  return `<div class="jump labhead">${backToAtlas()}<span>/</span>查询演示
    <button class="compareLab" data-overview aria-expanded="false" aria-controls="labOverview">${ic('compare',15)} 方案对照</button></div>
    <div class="schemeFamily" aria-hidden="true"><span>双服务器</span><span>单服务器</span></div>
    <div class="labNav" role="group" aria-label="切换查询方案">${items}</div>
    <div id="labOverview" hidden></div>`
}
function compareLessons(){
  const rows=[
    ['2 台','8 位 × 2','2 位','各自遍历选择序列','两台服务器不串通'],
    ['1 台','16 个密文','1 个密文','16 次密文幂运算','每格的选择位独立加密'],
    ['1 台','4 个整数','4 个整数','扫描 16 格','客户端预存 4 × 2 的提示'],
    ['1 台','4 个下标','1 个异或值','在线读取 4 格','先读完整张表，保存提示和替换项'],
    ['1 台','4 位馆名编码（示意）','4 层数据和命中标志','匹配 4 个馆名','键编码唯一，密文上求积']
  ];
  const labels=['服务器','请求','回复','服务器工作','前提'];
  return `<p>下表只统计这五个例子的在线查询。密文、整数和下标的长度不同，数量不能直接换算成流量。</p>
    <table><thead><tr><th>演示</th>${labels.map(t=>'<th>'+t+'</th>').join('')}</tr></thead>
    <tbody>${rows.map((row,i)=>`<tr><th scope="row"><button data-lesson="${queryLessons[i].key}">${queryLessons[i].sub} ${arrowUp}</button></th>
    ${row.map((txt,j)=>`<td data-label="${labels[j]}">${txt}</td>`).join('')}</tr>`).join('')}</tbody></table>`
}
function lessonFoot(l){
  const next=queryLessons[(queryLessons.indexOf(l)+1)%queryLessons.length];
  const sourceLink=l.url?
    `<a href="${l.url}" target="_blank" rel="noreferrer">${l.source} ${arrowUp}</a>`:
    `<button class="sourceText" data-paper="${l.paper}">${l.source} ${arrowUp}</button>`;
  return `<div class="lessonNotes"><div><span>${l.key==='paillier'?'加法同态原理':'相关论文'}</span> ${sourceLink}</div>
      <p>${l.cost}</p>
      <button class="labNext" data-lesson="${next.key}">下一例　${next.name} ${ic('arrow',17)}</button></div>`
}
function primerPage(key){
  const l=lessonFind(key);
  lab.key=l.key;
  lab.view='prepare';
  lab.miss=false;
  const dual=l.key==='xor';
  if(dual){sampleMask();perspective='both'}else runLesson();
  root.innerHTML=`<div class="volume lab" style="--inkLab:${l.ink}">${lessonNav()}
    <section class="lesson labSheet ${dual?'replicas':'single'}">
      <div class="question"><div class="running">${l.sub}　·　${dual?'双服务器':'单服务器'} PIR</div>
        <h1>${l.title}</h1><p>${l.intro}</p>
        ${dual?'<div class="pairSketch"></div>':seatPicker(l)}
      </div>
      ${dual?dualWorkbench():singleWorkbench(l)}
    </section>${lessonFoot(l)}${atlasFoot()}</div>`;
  if(dual)renderMask();else displayQuery();
}
function dualWorkbench(){
  return `<div class="mechanism">
    <div class="chooseBit"><h2>选取一个比特</h2><button data-random="1">${rerollIcon()} 重新随机</button></div>
    <div class="bits selectBit">${database.map((b,i)=>`<button data-bit="${i}" aria-label="第 ${i+1} 位，值为 ${b}"><small>${i+1}</small><b>${b}</b></button>`).join('')}</div>
    <div class="observing" role="group" aria-label="切换观察视角"><button data-view="both">客户端</button><button data-view="a">服务器 A</button><button data-view="b">服务器 B</button></div>
    <div id="requests" aria-live="polite"></div></div>`;
}
function pairSketch(a,b,xor){
  const both=perspective==='both';
  const visibleMasks=both?[a,b]:[perspective==='a'?a:b];
  const paths=visibleMasks.map(mask=>{
    const y=mask===a?15:109;
    const lines=mask.map((bit,i)=>{
      if(!bit)return '';
      const x=18+39*i,hot=both&&i===wanted;
      return `<path d="M${x} 62 C${x} ${y} ${286+i*4} ${y} 334 ${y}" fill="none" stroke="${hot?'#b44b28':'#5c87ad'}" stroke-width="${hot?1.8:1.05}" />`
    }).join('');
    return lines+`<circle cx="334" cy="${y}" r="2.8" fill="#356698"/><text x="347" y="${y+5}" fill="#305476">${mask===a?'A':'B'} · ${xor(mask)}</text>`;
  }).join('');
  const dots=database.map((bit,i)=>{
    const on=visibleMasks.some(m=>m[i]),hot=both&&i===wanted;
    const x=18+39*i;
    return `<circle cx="${x}" cy="62" r="11" fill="${hot?'#b44b28':on?'#356698':'#faf9f6'}" stroke="${hot?'#b44b28':'#9cb4c8'}"/><text x="${x}" y="67" text-anchor="middle" fill="${on?'white':'#54728b'}">${bit}</text>`
  }).join('');
  const txt=both?'两台服务器都选中的数据在异或时抵消。只有第 '+(wanted+1)+' 位用了一次。':
    '从一台服务器看，256 种请求等概率出现。两台服务器若交换请求，对比哪一位不同，就能知道目标。';
  $('.pairSketch').innerHTML=`<svg viewBox="0 0 400 124" role="img" aria-label="各服务器选中的数据与各自的回复">
    <g font-family="var(--mono)" font-size="14">${paths}${dots}</g></svg>
    <p>${txt}</p>`;
}
function rerollIcon(){
  return '<svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><path d="M15.5 8A6.5 6.5 0 1 0 14 13M15.5 3v5h-5"/></svg>'
}
function seatPicker(l){
  const kw=l.key==='keyword';
  return `<div class="shelfDB">
   <div class="dbTitle"><span>阅览室余座</span><small>示例数据</small></div>
   ${kw?`<div class="keyMenu" role="group" aria-label="按馆名选择">${branches.map((s,i)=>`<button data-word="${i}">${s}</button>`).join('')}</div>`:''}
   <div class="dbCells">
    <span></span>${branches.slice(0,4).map((s,i)=>`<span data-wing="${i}">${s}</span>`).join('')}
    ${seatDB.map((r,j)=>`<span>${j+1} 层</span>`+r.map((v,i)=>`<button data-seat="${j*4+i}" aria-label="${branches[i]}${j+1} 层，余座 ${v}">${v}</button>`).join('')).join('')}
   </div><div class="dbLegend"></div></div>`
}
function singleWorkbench(l){
  return `<div class="mechanism">
    <div class="labControls">
      <div class="observing" role="group" aria-label="切换观察视角"><button data-eye="prepare"><i>1</i>生成请求</button><button data-eye="server"><i>2</i>服务器计算</button><button data-eye="client"><i>3</i>客户端还原</button></div>
      ${l.key!=='keyword'?`<button data-again>${rerollIcon()} ${l.key==='piano'?'换一组提示':'重新随机'}</button>`:'<span>匹配示意</span>'}
    </div>
    <div id="runOutput" aria-live="polite"></div>
    <div class="stageAdvance"><button data-advance></button></div>
    <details class="working"><summary>展开计算过程</summary><div class="calculation"></div></details>
  </div>`
}

const placeName=i=>branches[i%4]+' '+(Math.floor(i/4)+1)+' 层';
const dbVal=i=>seatDB.flat()[i];
const vectorLab=v=>'['+v.join(', ')+']';
const detailLab=items=>items.map(([name,str])=>`<div><b>${name}</b><span>${str}</span></div>`).join('');
function numbersLab(name,values,hot=-1,cls=''){
  return `<div class="labVec ${cls}"><span>${name}</span>${values.map((v,i)=>`<b class="${i===hot?'selected':''}">${v}</b>`).join('')}</div>`
}
function liveAnswer(label,value,units=''){
  return `<div class="readout"><span>${label}</span><strong>${value}</strong>${units?`<small>${units}</small>`:''}</div>`
}
function readSeat(value){
  return liveAnswer(placeName(lab.pos)+' 的余座',value,'座');
}
function headingLab(what,caption){
  return `<div class="labCaption"><h2>${what}</h2><span>${caption}</span></div>`
}
function displayQuery(){
  const {key,pos,view,miss,run}=lab, server=view==='server',kw=key==='keyword', piano=key==='piano';
  const keyId=miss?4:pos%4;
  $$('[data-eye]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.eye===view));
  $$('[data-word]').forEach((b,i)=>{
    b.disabled=server;
    if(server)b.removeAttribute('aria-pressed');else b.setAttribute('aria-pressed',keyId===i);
  });
  $$('[data-seat]').forEach((b,i)=>{
    b.disabled=server;
    const target=!server&&(kw?i%4===keyId:pos===i);
    if(!server)b.setAttribute('aria-pressed',target);else b.removeAttribute('aria-pressed');
    b.classList.toggle('readSeat',piano&&run.query.includes(i)&&!target);
    b.classList.toggle('swapSeat',piano&&!server&&run.replace===i&&!target);
    b.classList.toggle('colSeat',key==='simplepir'&&!server&&i%4===pos%4&&!target);
  });
  $('.dbLegend').innerHTML=server?(piano?'着色的四格是本次读取的位置。':'服务器知道整张余座表。目标由客户端选择。'):
     piano?`<span>查询目标</span><span class="touched">一同读取</span><span class="spare">${run.replace===pos?'替换项恰好是目标':'替换项'}</span>`:
     kw?'点馆名或表中任意一格，查询整座馆。':key==='simplepir'?'深色是查询目标，浅色是一起取回的数据。':'点选任意一格。再点同一格，密文通常会变。';
  const [output,calc]=({paillier:paillierPanel,simplepir:simplePanel,piano:pianoPanel,keyword:keywordPanel})[key](run,server);
  const prepare=view==='prepare';
  $('#runOutput').innerHTML=prepare?preparation(run):output;
  $('.working').hidden=prepare;
  $('.stageAdvance').hidden=view==='client';
  $('[data-advance]').innerHTML=(prepare?'下一步 · 服务器计算':'下一步 · 客户端还原')+' '+ic('arrow',16);
  $('.calculation').innerHTML=detailLab(calc);
  $('.working summary').textContent=server?'服务器的计算过程':'展开计算过程';
}
function paillierPanel(x,server){
  const wires=labList(4,i=>labList(4,j=>`<path d="M${50+i*100+j*4-6} 0 C${50+i*100+j*4-6} 26 ${200+j*2-3} 10 ${200+j*2-3} 41" />`).join('')).join('');
  const c=`${headingLab('加密后的选择表','16 个密文')}
    <div class="cipherGrid">${x.query.map((q,i)=>`<span class="${!server&&lab.pos===i?'selected':''}">${q}</span>`).join('')}</div>
    <svg class="converge" aria-hidden="true" viewBox="0 0 400 42" preserveAspectRatio="none">${wires}</svg>
    <div class="packet">服务器回复 <b>${x.reply}</b></div>`;
  const info=`<p class="labExplain">服务器按每格的余座数对密文求幂，再把 16 项相乘。${server?'每格都参与运算。真实密钥足够大时，服务器难以辨认哪一个密文加密了 1。':'解密相当于把余座数乘上对应的 0 或 1 再求和，只剩目标值。'}</p>`;
  const steps=[
    ['公钥','n = 77，g = 78。为方便复算，使用可轻易分解的小整数 77。'],
    ...server?[]:[['选择位',vectorLab(x.bits)],['随机数 r',vectorLab(x.rs)],['逐格加密','c = (1 + 77 × 选择位) × r⁷⁷ mod 5929。每格独立选与 77 互素的 r。']],
    ['逐格求幂',vectorLab(x.terms)],['密文相乘','上述 16 项的乘积 mod 5929 = '+x.reply],
    ...server?[]:[['客户端解密',`((${x.reply}³⁰ mod 5929 − 1) ÷ 77) × 18 mod 77 = ${x.plain}。这里 77 = 7 × 11，私钥参数为 30 和 18。`]]
  ];
  return [c+info+(server?'':readSeat(x.plain)),steps]
}
function simplePanel(x,server){
  const r=Math.floor(lab.pos/4),j=lab.pos%4;
  const col=server?-1:r;
  const rounded=Math.round(x.residual[r]/256);
  let board=headingLab('请求与回复','整数运算 · 模 4096')+
    numbersLab('请求按馆',x.query)+
    numbersLab('回复按层',x.reply);
  const steps=[['公开矩阵 A',labA.map(vectorLab).join('　')]];
  if(!server){
    board+=numbersLab('减去提示项',x.residual,col)+numbersLab('解出余座',x.column,col,'decoded')+
      `<p class="labExplain">以第 ${r+1} 层为例，回复 ${x.reply[r]} 减去提示项 ${x.cancel[r]}，按模 4096 计算得到 ${x.residual[r]}。最近的 256 倍数是 ${rounded*256}，除以 256${rounded===16?'，再对 16 取模':''}，得到 ${x.plain}。</p>`+
      readSeat(x.plain);
    steps.push(['预处理','数据库 D 与公开矩阵相乘，提示 H = DA mod 4096。四行依次为 '+labHint.map(vectorLab).join('　')],
      ['本次随机数','秘密向量 s = '+vectorLab(x.s)+'，小噪声 e = '+vectorLab(x.e)],
      ['请求','先算 As + e，再给第 '+(j+1)+' 个分量加 256，最后对 4096 取模。']);
  }else{
    board+=`<p class="labExplain">服务器对四层做同样的乘加。四个请求数对应四座馆，四个回复数对应四层。楼层编号留在本机。</p>`+
      seatDB.map((row,i)=>`<div class="serverFormula"><span>${i+1} 层</span><b>${row.map((v,j)=>v+'×'+x.query[j]).join(' + ')}</b><strong>${x.reply[i]}</strong></div>`).join('');
  }
  steps.push(['服务器回复','每层余座数与请求向量做内积，模 4096。以第 1 层为例，'+seatDB[0].map((v,i)=>v+' × '+x.query[i]).join(' + ')+' ≡ '+x.reply[0]+'。']);
  if(!server)steps.push(['抵消随机项','用 Hs = '+vectorLab(x.cancel)+' 抵消回复中的 DAs，剩下 256 倍的目标列和少量噪声。'],
    ['舍入','各行的误差绝对值最多为 60，小于 256 的一半。除以 256 后四舍五入，再对 16 取模。']);
  return [board,steps]
}
function pianoPanel(x,server){
  const db=seatDB.flat();
  const row=(ids,hot,rep)=>`<div class="blockRow">${ids.map(i=>`<div class="${i===hot?rep?'changed':'selected':''}"><span>${placeName(i)}</span><b>${db[i]}</b></div>`).join('')}</div>`;
  const hintEq=x.group.map(i=>db[i]).join(' ⊕ ')+' = '+x.hint;
  const ansEq=x.query.map(i=>db[i]).join(' ⊕ ')+' = '+x.reply;
  const same=x.replace===lab.pos;
  let board=server?'':headingLab('本地提示','异或值 '+x.hint)+row(x.group,lab.pos,false);
  board+=headingLab('服务器读取','异或值 '+x.reply)+row(x.query,server?-1:x.replace,true);
  if(server)board+=`<p class="labExplain">请求只包含每层的一处位置。服务器逐层读出四个数，做按位异或，返回一个数。</p><div class="xorLab">${ansEq}</div>
    <p class="labExplain">若客户端直接删掉目标，这一层就会缺一个位置，服务器便能推断目标所在的楼层。补入随机位置后，服务器看到的始终是每层一个位置。</p>`;
  else board+=`<p class="labExplain">${same?'这次随机替换项恰好是目标。两组相同，前两项抵消，客户端已存的替换值就是答案。':
    '把目标换成同层已知的'+placeName(x.replace)+'。提示和回复异或后，共有的三格抵消。再异或掉替换值 '+db[x.replace]+'，就还原了目标。'}</p>
    <div class="xorLab">${x.hint} ⊕ ${x.reply} ⊕ ${db[x.replace]} = ${x.plain}</div>${readSeat(x.plain)}`;
  const steps=[['在线读取',x.query.map(placeName).join('、')],['按位异或',ansEq]];
  if(!server){
    steps.unshift(['预处理','每层的四个馆随机排序，把各层排在同一位置的馆编成一组，共四组。另在每层独立随机选一个替换项并记住它的值。'],['使用的提示',hintEq]);
    steps.push(['按二进制核对',[x.hint,x.reply,db[x.replace],x.plain].map((n,i)=>(i===0?'':i===3?' = ':' ⊕ ')+n.toString(2).padStart(4,'0')).join('')]);
  }
  return [board,steps]
}
function keywordPanel(x,server){
  const k=lab.miss?4:lab.pos%4;
  const product=([i,j])=>'q'+'₁₂₃₄'[i]+' × q'+'₁₂₃₄'[j];
  let board=headingLab(server?'密文匹配示意':'馆名编码',server?'服务器端电路':'每个编码有两个 1');
  board+=numbersLab(server?'请求':branches[k],server?['E(q₁)','E(q₂)','E(q₃)','E(q₄)']:x.bits);
  board+=`<div class="gateTable">${x.gates.map((pair,i)=>`<div class="${!server&&x.match[i]?'hit':''}"><span>${branches[i]}</span><span class="gateDots" aria-label="${keyCodes[i]}">${Array.from(keyCodes[i],b=>`<i class="k${b}"></i>`).join('')}</span><b>${product(pair)}</b><em>${server?'密文':x.match[i]}</em></div>`).join('')}</div>`;
  if(server)board+='<p class="labExplain">E 表示加密。服务器按每个馆名中两个实心点的位置，取对应的查询密文相乘。四个匹配结果仍是密文，服务器按这些权重合并各馆记录。</p>';
  else board+=`<p class="labExplain">实心点表示 1。按每行两个实心点的位置，把查询中的两位相乘。${x.hit?'只有'+branches[k]+'得到 1。余座数从左到右对应一至四层。':'没有一行得到 1，命中标志为 0。'}</p>`+
    (x.hit?liveAnswer(branches[k]+'各层余座',x.reply.join(' · '),'座'):liveAnswer('新馆','未收录'));
  const steps=[['四个键',keyCodes.slice(0,4).map((v,i)=>branches[i]+' '+v).join('　')],
    ['匹配','用 q₁ 到 q₄ 表示查询的四个位。两边都恰有两个 1，所以两个位置都匹配就表示整个编码相同。'],
    ['合并','匹配位的和作为命中标志。每层的四个值分别乘对应匹配位，再相加。这里用明文复算，真实协议用密文计算。']];
  if(!server)steps.push(['命中标志',x.match.join(' + ')+' = '+x.hit],['四层回复',vectorLab(x.reply)]);
  return [board,steps];
}

document.addEventListener('click',event=>{
  const el=event.target.closest('button');
  if(!el||!el.closest('.lab'))return;
  const d=el.dataset;
  if(d.lesson){
    const viaNav=!!el.closest('.labNav');
    showTab('primer',d.lesson);
    if(viaNav)$('.labNav [aria-pressed=true]').focus({preventScroll:true});
    return;
  }
  if('overview' in d){
    const box=$('#labOverview');
    if(!box.innerHTML)box.innerHTML=compareLessons();
    box.hidden=!box.hidden;el.setAttribute('aria-expanded',!box.hidden);return;
  }
  if(d.bit!==undefined||d.random){
    if(d.bit!==undefined)wanted=+d.bit;
    sampleMask();renderMask();return;
  }
  if(d.view){perspective=d.view;renderMask();return}
  if(d.eye || 'advance' in d){
    lab.view=d.eye||(lab.view==='prepare'?'server':'client');
    displayQuery();
    if(!d.eye){
      $('.labControls [aria-pressed=true]').focus({preventScroll:true});
      if($('.labControls').getBoundingClientRect().top<root.getBoundingClientRect().top)
        $('.labControls').scrollIntoView({block:'start'});
    }
    return;
  }
  if('seat' in d || 'word' in d || 'again' in d){
    if('seat' in d){lab.pos=+d.seat;lab.miss=false}
    if('word' in d){
      lab.miss=d.word==='4';
      if(!lab.miss)lab.pos=lab.pos-lab.pos%4+Number(d.word);
    }
    runLesson();displayQuery();
  }
});

// The three views are projections of one transcript. Switching views never
// rerolls the query, so that the arithmetic can be followed end to end.
function preparation(x){
  const {pos,key}=lab;
  const title=branches[pos%4];
  if(key==='paillier'){
    return headingLab('写一张选择表','明文 · 只在本机')+
      `<div class="cipherGrid weightGrid">${x.bits.map((v,i)=>`<span class="${v?'selected':''}">${v}</span>`).join('')}</div>
        <p class="labExplain">每一格单独抽一个随机数加密。即使同样是 0，加密后也可能得到不同的数。</p>
        <div class="exampleEq">${placeName(pos)}　1　→　密文 ${x.query[pos]}</div>
        <p class="labExplain">发给服务器的是 16 个密文。</p>`;
  }
  if(key==='simplepir'){
    const values=labA.map(row=>labDot(row,x.s)%4096);
    return headingLab('把列号写入请求','模 4096')+
      numbersLab('矩阵乘积',values)+numbersLab('加噪声',x.e)+
      numbersLab('列标记',values.map((_,j)=>j===pos%4?256:0),pos%4)+numbersLab('发出请求',x.query)+
      `<p class="labExplain">用公开矩阵 A 乘本次的秘密向量 ${vectorLab(x.s)}，再加入小噪声。${title}在第 ${1+pos%4} 列，给这个分量加上 256。四个数都对 4096 取余。</p>`
  }
  if(key==='piano'){
    const items=xs=>xs.map(i=>placeName(i)).join('　');
    return headingLab('在提示中找到目标','每层一格')+
      `<p class="labExplain">${items(x.group)}</p>
      <div class="exampleEq">${x.group.map(dbVal).join(' ⊕ ')} = ${x.hint}</div>
      <p class="labExplain">客户端保存了异或值 ${x.hint}。去掉目标会让第 ${1+Math.floor(pos/4)} 层空出来，所以用这一层提前随机抽到的${placeName(x.replace)}补上。${x.replace===pos?'这次恰好抽到了目标本身。':''}</p>
      ${headingLab('发出的四个位置','不发余座数')}
      <div class="blockRow">${x.query.map((i,r)=>`<div class="${r===Math.floor(pos/4)?'changed':''}">${placeName(i)}</div>`).join('')}</div>`;
  }
  const k=lab.miss?4:pos%4;
  return headingLab('把馆名换成编码','双方约定的字典')+
    `<div class="gateTable codeList">${branches.map((b,i)=>`<div class="${i===k?'hit':''}"><span>${b}</span><b>${keyCodes[i].split('').join('　')}</b><span>${i===k?'本次查询':''}</span></div>`).join('')}</div>
    <p class="labExplain">每个馆名都对应不同的编码。要查${branches[k]}，就用 ${keyCodes[k]}。真实协议把编码加密后发出，服务器用密文逐一比对。</p>`;
}
