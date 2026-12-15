// One public row, three stand-alone illustrations. Neither the selected position
// nor the sampled query is put into history, URLs or persistent storage.
const pirDemo=(()=>{
  const data=[2,7,4,8,6,1,3,9,5];
  const add=ns=>ns.reduce((sum,n)=>sum+n,0);
  const sumAt=ids=>add(ids.map(i=>data[i]));
  const block=i=>Math.floor(i/3);
  const methods=[
    ['dual','双服务器','两份请求，只差一格'],
    ['homomorphic','同态查询','目标乘 1，其余乘 0'],
    ['blocks','分块读取','每块只读一个数']
  ];
  const modes=methods.map(m=>m[0]);
  const random=n=>{
    const u=new Uint32Array(1);
    do crypto.getRandomValues(u);while(u[0]>=2**32-2**32%n);
    return u[0]%n;
  };
  // A encodes a random subset. B XORs that mask with the target's unit vector.
  // For these positive values the absolute difference of the sums is the record.
  function dual(index,mask){
    const a=data.map((_,i)=>mask>>i&1);
    const b=a.map((v,i)=>v^Number(index===i));
    const sums=[a,b].map(m=>add(data.map((v,i)=>v*m[i])));
    return {a,b,sums,value:Math.abs(sums[0]-sums[1])};
  }
  // This is the plaintext meaning of the encrypted dot product, not cryptography.
  function homomorphic(index){
    const weights=data.map((_,i)=>Number(index===i));
    const products=data.map((n,i)=>n*weights[i]);
    return {weights,products,value:add(products)};
  }
  // A fresh independent example each time. Three permutations cover every
  // target. Each block has one independently sampled replacement and value.
  function prepare(){
    const groups=[[],[],[]],spares=[];
    for(let b=0;b<3;b++){
      const values=[0,1,2].map(i=>i+3*b);
      groups.forEach(g=>g.push(values.splice(random(values.length),1)[0]));
      spares.push(3*b+random(3));
    }
    return {groups,spares};
  }
  function blocks(index,setup){
    const group=setup.groups.find(g=>g.includes(index));
    const spare=setup.spares[block(index)];
    const read=group.map(i=>i===index?spare:i);
    const stored=sumAt(group),reply=sumAt(read);
    return {group,spare,read,stored,reply,value:stored-reply+data[spare]};
  }
  // Reproducible opening figure. Reroll replaces the entire example.
  const initialSetup={groups:[[1,4,6],[2,3,7],[0,5,8]],spares:[2,3,7]};
  let current='dual',index=4,view='all',example;
  const isAll=()=>view==='all';
  function sample(initial=false){
    if(current==='dual')example=dual(index,initial?0b001010110:random(512));
    if(current==='homomorphic')example=homomorphic(index);
    if(current==='blocks')example=blocks(index,initial?initialSetup:prepare());
  }
  const hash=()=>current==='dual'?'primer':'primer='+current;
  const lock=`<svg class="lockMark" width="19" height="22" viewBox="0 0 20 23" fill="none" stroke="currentColor" stroke-width="1.45" aria-label="密文" role="img"><path d="M5.3 10V6.7a4.7 4.7 0 0 1 9.4 0V10"/><rect x="2.6" y="9.5" width="14.8" height="11.3" rx="2.3"/><path d="M10 14v3.1" stroke-linecap="round"/></svg>`;
  const refresh='<svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><path d="M15.5 8A6.5 6.5 0 1 0 14 13M15.5 3v5h-5"/></svg>';
  const arrow='<svg viewBox="0 0 28 12" width="28" height="12" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><path d="M1 6h24m-5-5 5 5-5 5"/></svg>';
  const mark=key=>{
    const line=key==='dual'?'M2 10C10 10 10 3 17 3H24M2 10C10 10 10 17 17 17H24':
      key==='blocks'?'M2 2H7V8H2ZM11 2H16V8H11ZM20 2H25V8H20ZM2 12H7V18H2ZM11 12H16V18H11ZM20 12H25V18H20Z':
      'M1 2C11 2 11 10 22 10M1 10H22M1 18C11 18 11 10 22 10';
    return `<svg viewBox="0 0 27 20" width="24" height="19" aria-hidden="true"><path d="${line}" fill="none" stroke="currentColor" stroke-width="1.25"/>${key==='blocks'?'<path d="M2 2H7V8H2ZM11 12H16V18H11ZM20 2H25V8H20Z" fill="currentColor"/>':`<circle cx="${key==='dual'?3:23}" cy="10" r="2.4" fill="currentColor"/>`}</svg>`;
  };
  function page(key){
    // Old links to the two retained lessons still resolve to their general forms.
    const legacy=key==='paillier'?'homomorphic':key==='piano'?'blocks':'dual';
    current=modes.includes(key)?key:legacy;
    view='all';
    sample(index===4);
    const views=current==='dual'?[['all','完整过程'],['a','服务器 A'],['b','服务器 B']]:[['all','完整过程'],['server','服务器所见']];
    root.innerHTML=`<div class="volume basics" data-demo="${current}">
      <div class="basicsTop">
        <div class="jump">${backToAtlas()}<span>/</span>查询演示</div>
        <div class="basicModes" role="group" aria-label="查询方式">
          ${methods.map(([k,n])=>`<button data-method="${k}" aria-pressed="${k===current}">${mark(k)}${n}</button>`).join('')}
        </div>
      </div>
      <div class="study">
        <div class="studyHead">
          <div><h1></h1><p></p></div>
          <div class="lenses" role="group" aria-label="观察视角">
            ${views.map(([k,n])=>`<button data-lens="${k}">${n}</button>`).join('')}
          </div>
        </div>
        <div class="instrument">
          <div class="instrumentBar">
            <span class="nudge"></span>
            ${current==='homomorphic'?'':`<button data-fresh>${refresh}${current==='dual'?'换一组请求':'重新抽取'}</button>`}
          </div>
          <div class="arrayLine dataLine">
            <span class="gutter">数据</span>
            <div class="datumRow" role="group" aria-label="选择查询位置">
              ${data.map((v,i)=>`<button data-slot="${i}" aria-label="第 ${i+1} 格，数值 ${v}">${v}</button>`).join('')}
            </div>
            <span class="gutter totalTitle"></span>
          </div>
          <div class="notation"></div>
          <div class="outcome" role="status"></div>
        </div>
      </div>
    </div>`;
    render();
  }
  function updateHeading(title,why){
    $('.studyHead h1').textContent=title;
    $('.studyHead p').textContent=why;
  }
  function result(math,explanation){
    $('.outcome').innerHTML=`${math?`<div class="proof">${math}</div>`:''}<p>${explanation}</p>`;
  }
  function finish(expression){
    return `${expression} <span class="equals">=</span> <strong data-recovered>${example.value}</strong>`
  }
  function render(){
    const all=isAll();
    root.querySelector('.basics').classList.toggle('fromServer',!all);
    $$('[data-lens]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lens===view));
    $$('[data-slot]').forEach((b,i)=>{
      b.disabled=!all;
      b.className='';
      if(all)b.setAttribute('aria-pressed',i===index);
      else b.removeAttribute('aria-pressed');
    });
    $('.nudge').textContent=all?'点击数字，选择查询位置':'服务器保存的数据';
    $('.totalTitle').textContent=current==='homomorphic'?'':'求和';
    const label=methods.find(m=>m[0]===current)[2];
    if(current==='dual')drawTwo(label);
    if(current==='homomorphic')drawSealed(label);
    if(current==='blocks')drawBlocks(label);
  }
  function renderWires(paths,type){
    return `<div class="wireBand ${type}"><svg viewBox="0 0 900 100" preserveAspectRatio="none" aria-hidden="true">${paths}</svg></div>`
  }
  function wire(x,y,x2,y2,cls=''){
    return `<path class="${cls}" d="M${x} ${y} C${x} ${y+(y2-y)*.58} ${x2} ${y+(y2-y)*.42} ${x2} ${y2}" vector-effect="non-scaling-stroke"/>`;
  }
  function drawTwo(title){
    const all=isAll(),{a,b,sums}=example;
    updateHeading(all?title:'只看服务器 '+view.toUpperCase()+' 的请求',
      all?'给 A 一份随机清单，给 B 的清单只改动目标那一格。两台服务器互不串通，各自求和。':'请求里只有一组随机位置，另一台服务器收到什么，它看不到。');
    const rows=all?[a,b]:[example[view]];
    const joined=all?a.map((v,i)=>v||b[i]):rows[0];
    const paths=joined.map((v,i)=>v?wire(i*100+50,0,i*100+50,100,all&&i===index?'chosen':''):'').join('');
    const row=mask=>{
      const who=mask===a?'A':'B';
      const cells=mask.map((hit,i)=>`<span class="${all&&i===index?'chosen ':''}${hit?'taken':'gap'}">${hit?data[i]:'·'}</span>`).join('');
      return `<div class="arrayLine calculationLine"><span class="gutter">服务器 ${who}</span><div class="numberTrack">${cells}</div><b class="total">${sums[who==='A'?0:1]}</b></div>`;
    };
    $$('[data-slot]').forEach((b,i)=>b.classList.toggle('inUse',!!joined[i]));
    $('.notation').innerHTML=renderWires(paths,'vertical')+rows.map(row).join('');
    if(!all){
      const values=data.filter((_,i)=>joined[i]);
      return result(values.length>1?values.join(' + ')+' = '+add(values):'回复 '+add(values),
        '每格被选中的概率都是一半。两台服务器若交换清单，就能看出哪格不同。')
    }
    const hi=Math.max(...sums),lo=Math.min(...sums);
    result(finish(hi+' − '+lo),'只有第 '+(index+1)+' 格被加了一次。两个和相减，重复的数就抵消了。');
  }

  function drawSealed(title){
    const {weights,products}=example,all=isAll();
    updateHeading(all?title:'服务器看不到选择位',all?
      '客户端把这一排 0 和 1 分别加密。服务器不用解密，就能逐格相乘，再把乘积相加。':
      '服务器知道原始数据，却看不出哪个位置加密了 1。算出的乘积与总和也都保持加密。');
    $('.nudge').textContent=all?'点击数字换位置。图中显示密文对应的值。':'锁表示密文，不显示对应数值。';
    const cells=values=>values.map((v,i)=>`<span class="${all&&index===i?'chosen':''}">${all?v:lock}</span>`).join('');
    const op=char=>`<div class="opRow" aria-hidden="true">${data.map((_,i)=>`<span class="${all&&i===index?'chosen':''}">${char}</span>`).join('')}</div>`;
    const lines=data.map((_,i)=>wire(i*100+50,0,450,100,all&&i===index?'chosen':'')).join('');
    $('.notation').innerHTML=`${op('×')}
      <div class="arrayLine"><span class="gutter">选择位</span><div class="numberTrack weightTrack">${cells(weights)}</div></div>
      ${op('=')}
      <div class="arrayLine"><span class="gutter">乘积</span><div class="numberTrack productTrack">${cells(products)}</div></div>
      ${renderWires(lines,'merge')}<div class="addMark" aria-label="求和">+</div>`;
    if(all)result(`<span class="sealNote">${lock} 加密的和</span> ${arrow} <span class="sealNote">解密</span> <strong data-recovered>${example.value}</strong>`,
      '客户端解密，得到第 '+(index+1)+' 格的数。');
    else result(`<span class="sealNote">返回</span> ${lock} <span class="sealNote">一个密文</span>`,
      '只有客户端能解开回复。图中用锁代替密文，省略实际加密运算。');
  }
  function drawBlocks(title){
    const all=isAll(),{group,spare,read,stored,reply}=example;
    const which=block(index),same=spare===index;
    updateHeading(all?title:'每块都收到一次读取请求',all?
      '客户端先存下几组数的和。查询时，在含目标的那组里，用同块的已知数换掉目标。':
      '客户端只发来三个位置。服务器取出对应的数，把和发回去。');
    $('.nudge').textContent=all?'点击数字换位置。橙色是替换项。':'浅绿色标出本次读取的位置。';
    const pos=ids=>ids.map((i,j)=>wire(50+100*i,0,150+300*j,100,all&&j===which?'chosen':'')).join('');
    if(all&&same)$('.nudge').textContent='替换项恰好等于目标。可重新抽取。';
    const from=all?group:read;
    const row=local=>{
      const line=local?group:read;
      const cells=line.map((id,j)=>{
        const swapped=all&&j===which;
        const state=swapped?(local?'chosen':'substitute'):'';
        return `<span class="${state}">${local&&swapped?'?':data[id]}</span>`
      }).join('');
      return `<div class="arrayLine blockLine"><span class="gutter">${local?'事先求和':'本次读取'}</span>
        <div class="numberTrack">${cells}</div><b class="total">${local?stored:reply}</b></div>`
    };
    $$('[data-slot]').forEach((b,i)=>{
      b.classList.toggle('inUse',read.includes(i));
      b.classList.toggle('spare',all&&spare===i&&!same);
    });
    const bridge=group.map((_,j)=>j===which?`<span class="swapTag">${same?'恰好相同':'替换'} ↓</span>`:'<span class="sameValue"></span>').join('');
    $('.notation').innerHTML=renderWires(pos(from),'blockWires')+
      (all?row(true)+`<div class="switchRow">${bridge}</div>`:'')+row(false);
    if(!all)return result('<span class="sealNote">服务器返回</span> '+reply,
       '服务器不知道客户端预存的是哪组数的和，无法判断替换发生在哪一块。');
    const explanation=same?'这次抽到的替换项正好是目标。两个和相等，客户端已经知道这个数。':
      '两行相减，相同项抵消。加回替换项 '+data[spare]+'，就得到第 '+(index+1)+' 格。';
    result(finish(stored+' − '+reply+' + <em>'+data[spare]+'</em>'),explanation);
  }
  function activate(button){
    const d=button.dataset;
    if(d.method){
      if(d.method===current)return;
      showTab('primer',d.method);
      $('.basicModes [aria-pressed=true]').focus({preventScroll:true});
    }else if(d.lens){
      view=d.lens;
      render();
    }else if(d.slot!==undefined&&isAll()){
      if(index===Number(d.slot))return;
      index=Number(d.slot);
      sample();render();
    }else if('fresh' in d){
      sample();render();
    }
  }
  return {page,hash,activate,dual,blocks,prepare,homomorphic,data};
})();
function primerPage(key){pirDemo.page(key)}
function lessonHash(){return pirDemo.hash()}
document.addEventListener('click',e=>{
  const button=e.target.closest('.basics button');
  if(button)pirDemo.activate(button);
});
