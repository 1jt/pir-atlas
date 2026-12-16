// Piano, Figure 1. This small table stands in for keyed PRF outputs.
// A key selects four offsets. The client never keeps four indices per hint.
const piano = (() => {
    const db = [8,3,6,1, 10,7,9,13, 5,2,0,14, 4,12,15,11];
    const blocks = [0,1,2,3];
    const offsets = [
        [1,2,0,1], [2,0,3,2], [0,3,2,0], [3,1,1,3],
        [1,3,3,3], [0,2,1,2], [3,0,0,0], [2,1,2,1],
        [1,1,2,2], [2,0,3,0], [2,3,1,3], [1,2,3,2],
        [3,0,3,1], [0,1,0,2], [0,2,1,1], [1,0,2,3]
    ];
    const draws = [[3,0],[5,7],[11,8],[12,14]];
    const block = x => Math.floor(x / 4);
    const indexAt = ({key,override},j) => override != null && block(override)===j
        ? override : 4*j + offsets[key][j];
    const expand = h => blocks.map(j=>indexAt(h,j));
    const xor = terms => terms.reduce((p,v)=>p^v,0);

    // One pass. At each iteration only the current chunk is available.
    function preprocess(read = j => db.slice(j*4,j*4+4), compact=false) {
        const rows = Array.from({length:8},(_,key)=>({key,override:null,p:0}));
        const backups = blocks.map(j=>[0,1].map(i=>({key:8+2*j+i,p:0})));
        const replacements = [];
        for (const j of blocks) {
            const chunk = read(j);
            const update = h => {h.p ^= chunk[offsets[h.key][j]];};
            rows.forEach(update);
            replacements.push(compact ? [] : draws[j].map(r=>({r,value:chunk[r%4]})));
            backups.forEach((queue,b)=>{if (b!==j) queue.forEach(update);});
        }
        return {rows,backups,replacements};
    }
    const initial = preprocess();
    const answer = request => xor(request.map(i=>db[i]));

    const compactInitial = preprocess(undefined,true);
    // Appendix A, Fig. 3. The server receives three offsets, no missing-block tag.
    function candidates(request) {
        const q = [xor(request.map((v,i)=>db[4*(i+1)+v]))];
        request.forEach((v,i)=>q.push(q[i] ^ db[4*(i+1)+v] ^ db[4*i+v]));
        return q;
    }
    function reconstruct(request,missing) {
        return blocks.map(b=>b===missing ? null : 4*b+request[b<missing?b:b-1]);
    }
    // Each viewable trace is a snapshot. Reviewing a step never consumes another entry.
    function query(x, before=initial, compact=false) {
        if (!Number.isInteger(x) || x<0 || x>=16) throw RangeError('下标超出示例范围');
        const j = block(x);
        const k = before.rows.findIndex(h=>indexAt(h,j)===x);
        const used=before.rows[k], spare=before.replacements[j][0], backup=before.backups[j][0];
        if (!used || (!compact && !spare) || !backup) throw Error('这组示例只准备了两轮查询的材料');
        const request = expand(used).map((index,b)=>compact ? index%4 : b===j ? spare.r : index);
        if (compact) request.splice(j,1);
        const reply = compact ? candidates(request) : answer(request);
        const value = compact ? used.p ^ reply[j] : used.p ^ reply ^ spare.value;
        const fresh = {key:backup.key, override:x, p:backup.p ^ value};
        const after = {
            rows:before.rows.map((h,i)=>i===k ? fresh : h),
            backups:before.backups.map((q,b)=>j===b ? q.slice(1) : q),
            replacements:compact ? before.replacements : before.replacements.map((q,b)=>j===b ? q.slice(1) : q)
        };
        return {x,j,k,before,used,spare,backup,request,reply,value,fresh,after,compact};
    }

    const steps = ['预处理','定位提示','同块替换','服务器应答','异或还原','刷新提示'];
    const sub = '₀₁₂₃₄₅₆₇₈₉';
    const hintLabel = k=>'H'+sub[k+1];
    const keyLabel = h=>'K'+String(h.key+1).split('').map(i=>sub[i]).join('');
    const pad = n=>String(n).padStart(2,'0');
    const bin = n=>n.toString(2).padStart(4,'0');
    const op = '<i>⊕</i>';
    const words = a=>a.map(x=>x===null?'–':x).join('　');

    const stageTitle = (i,compact)=>i===2 && compact ? '压缩偏移' : steps[i];
    const bar = (left,right='')=>`<div class="pf-cap">${left}<small>${right}</small></div>`;
    const foot = (label,html)=>`<div class="pf-bottom"><span>${label}</span><strong>${html}</strong></div>`;
    const tabButton = (name,txt,on)=>`<button data-sample="${name}" aria-pressed="${on}">${txt}</button>`;
    const labelBlock = b=>`第 ${b+1} 块`;
    const hl = s=>`<b class="pf-key">${s}</b>`;
    const omit = (set,j)=>set.map((n,b)=>b===j?null:n);
    const cells = (set,focus=-1,style='is-key')=>set.map((n,b)=>
        `<b class="${b===focus?style:''} ${n===null?'is-hole':''}">${n??'·'}</b>`).join('');
    const line = (label,html,right='')=>`<div class="pf-row"><span>${label}</span>${html}<span>${right}</span></div>`;
    const columns = (end='')=>`<div class="pf-row pf-labels"><span></span>${blocks.map(b=>`<span>${labelBlock(b)}</span>`).join('')}<span>${end}</span></div>`;

    // The schematic shows the public toy database. Only the aggregate enters the trace.
    function grid(set,limit=4,spare=false,interactive=false) {
        return `<div class="pf-grid ${spare?'pf-spares':''}">${blocks.map(b=>{
            const row = set[b]===null ? -1 : set[b]%4;
            const title=interactive ? `<button data-cut="${b+1}" aria-pressed="${b+1===limit}"
                title="回看读完第 ${b+1} 块的状态">${labelBlock(b)}</button>` : `<span>${labelBlock(b)}</span>`;
            return `<div class="pf-block ${b>=limit?'pf-later':''}" style="--i:${b};--r:${row}">
                ${title}<div class="pf-stack">
                ${blocks.map(i=>{const x=4*b+i;return `<span class="pf-cell ${row===i?'hit':''}">
                    <small>${pad(x)}</small><b>${db[x]}</b></span>`;}).join('')}
                ${row<0?'':'<i></i>'}</div>
                <div class="pf-sum">${b>=limit?'·':row<0?'<small>略过</small>':db[set[b]]}</div>
            </div>`;
        }).join('')}</div>`;
    }
    function offline(sample,compact,limit) {
        const spare = sample==='spare', backup=sample==='backup';
        const state=compact?compactInitial:initial;
        const tabs = tabButton('main','主提示',sample==='main')+
            (compact?'':tabButton('spare','替换项',spare))+tabButton('backup','备用提示',backup);
        const set=spare ? state.replacements.map(q=>q[0].r) :
            backup ? omit(expand(state.backups[1][0]),1) : expand(state.rows[0]);
        const vals=set.slice(0,limit).filter(x=>x!==null).map(i=>db[i]);
        const stored=spare ? `<span class="pf-saved">${limit} 组下标与值</span>` : `${vals.join(op)}<i>=</i>${hl(xor(vals))}`;
        return bar(`<div class="pf-choices">${tabs}</div>`,'小字下标　大字记录值') +
            grid(set,limit,spare,true) +
            foot(limit===4 ? spare?'各块第一项':backup?'备用异或值':'主提示 H₁' : '已读 '+limit+' / 4 块',stored);
    }
    function lookup(t) {
        return bar('主提示表','按密钥展开下标')+
            `<div class="pf-table">${columns('异或值')}
            ${t.before.rows.map((h,i)=>line(hintLabel(i),
                expand(h).map((n,b)=>`<b class="${b===t.j?(i===t.k?'is-key':'is-scan'):''}">${n}${n===h.override?'<sup>*</sup>':''}</b>`).join(''),h.p))
                .map((row,i)=>i===t.k?row.replace('pf-row','pf-row match'):row).join('')}</div>`+
            foot(t.before!==initial && t.before!==compactInitial?'* 上轮补入的下标':'首条命中',`${hintLabel(t.k)}<i>·</i>p = ${hl(t.used.p)}`);
    }
    function formulate(t) {
        const {j,k,used,spare,compact,request}=t, set=expand(used);
        const original=compact ? set.map(n=>n%4) : set;
        const image = compact ?
            `<div class="pf-row pf-packet"><span>请求</span><div>${cells(request)}</div><span></span></div>` :
            line('发送',cells(request,j,'is-alt'));
        const change = compact ? `删去第 ${j+1} 项` :
            `替换下标　${t.x} → ${spare.r}`;
        return bar(compact?'下标除以 4 取余':'只替换目标所在的块',compact?'偏移范围 0 – 3':'格内均为下标')+
            `<div class="pf-switch">${columns()}
                ${compact?line('下标',cells(set,j)):''}
                ${line(compact?'偏移':hintLabel(k),cells(original,j,compact?'is-cut':'is-key'))}
                <div class="pf-turn">${ic('down',17)} ${change}</div>
                ${image}
            </div>`+foot('留在客户端',`<span class="pf-saved">${compact?'目标在'+labelBlock(j):'替换值 '+spare.value}　·　${hintLabel(k)} 的值为 ${used.p}</span>`);
    }
    // Only the wire request goes into the server view. No target-dependent styling.
    function server(request,compact,showValues) {
        if (compact) {
            const q=candidates(request);
            const rows=blocks.map(b=>{
                const set=reconstruct(request,b);
                const values=set.filter(i=>i!==null).map(i=>db[i]);
                return `<button class="pf-row" data-cmd="compute" data-row="${b}"
                    data-equation="${values.join(',')}" data-parity="${q[b]}" aria-pressed="false"
                    aria-label="缺第 ${b+1} 块，验算第 ${b+1} 项">
                    <span>缺 ${b+1}</span>${cells(set.map(i=>i===null||!showValues?i:db[i]))}<span>${q[b]}</span></button>`;
            }).join('');
            return bar(`<div class="pf-choices">${tabButton('indices','下标',!showValues)}${tabButton('values','记录值',showValues)}</div>`,'点一行验算')+
                `<div class="pf-mat">${columns('异或值')}${rows}</div>`+
                foot('返回全部候选值',words(q));
        }
        const data=request.map(x=>db[x]);
        return bar('按下标取值','小字下标　大字记录值')+grid(request)+
            foot('返回 1 个值',`${data.join(op)}<i>=</i>${hl(answer(request))}`);
    }

    function decode(t, mode, digit) {
        const {j,k,used,reply,value,request,spare,compact}=t;
        const terms=compact ? [used.p,reply[j]] : [used.p,reply,spare.value];
        const names=['主提示',compact?'第 '+(j+1)+' 项':'应答','替换值'];
        const menu = ['实际计算','展开验算','二进制'].map((s,i)=>tabButton('view'+i,s,mode===i)).join('');
        const cap = bar(`<div class="pf-choices">${menu}</div>`,['','讲解用全库','点一列'][mode]);
        const result = foot('记录值',`${terms.join(op)}<i>=</i>${hl(value)}`);
        if (mode===0) {
            const notes=[`来自 ${hintLabel(k)}`,compact?'从候选值中取出':'服务器返回',compact?'':`预存于下标 ${spare.r}`];
            return cap+`<div class="pf-decode">${terms.map((n,i)=>
                `<div><i>${i?'⊕':''}</i><span>${names[i]}</span><small>${notes[i]}</small><b>${n}</b></div>`).join('')}
                <div><i>=</i><span>目标值</span><small>下标 ${t.x}</small><b>${value}</b></div></div>`+result;
        }
        if (mode===1) {
            // Explanatory identity only. This expansion needs the database.
            const vals = (set,original) => set.map((n,b)=>
                `<b class="${n===null?'empty':b===j && original?'is-key':b===j?'erase alt':'erase'}">${n===null?'':db[n]}</b>`).join('');
            return cap+`<div class="pf-expand">${columns('异或值')}
                ${line('主提示',vals(expand(used),true),used.p)}
                ${line(names[1],vals(compact ? reconstruct(request,j) : request,false),terms[1])}
                ${compact?'':line('替换值',vals(blocks.map(i=>i===j?spare.r:null),false),spare.value)}
                <small>逐项展开仅供验算。客户端只用右栏的数字。</small>
            </div>`+result;
        }
        const rows = [...terms,value].map((n,i)=>line(i===terms.length?'结果':names[i],
            bin(n).split('').map((bit,b)=>`<b data-column="${b}" class="${b===digit?'is-lit':''}">${bit}</b>`).join(''),n)).join('');
        const col=terms.map(n=>bin(n)[digit]);
        const weights = [8,4,2,1].map((w,i)=>`<button data-digit="${i}" aria-label="位权 ${w}" aria-pressed="${i===digit}">${w}</button>`).join('');
        return cap+`<div class="pf-bits">${line('位权',weights,'十进制')}${rows}</div>`+
            foot('这一列有 '+col.filter(b=>+b).length+' 个 1',`${col.join(op)}<i>=</i>${hl(bin(value)[digit])}`);
    }
    function renew(t) {
        const {k,j,used,backup,fresh,after,compact}=t;
        const note=compact ? '剩余备用提示' : '剩余备用提示与替换项';
        return bar('替换主表中的 '+hintLabel(k),'下标展开图')+
            `<div class="pf-renew">${columns('异或值')}
            ${line('旧 '+hintLabel(k),cells(expand(used)),used.p)}
            ${line('备用',cells(omit(expand(backup),j)),backup.p)}
            ${line('新 '+hintLabel(k),cells(expand(fresh),j),fresh.p)}
            <small>${labelBlock(j)}${note}　${compact?'':'各 '}${after.backups[j].length} 条</small></div>`+
            foot('新提示值',`${backup.p}${op}${t.value}<i>=</i>${hl(fresh.p)}`);
    }
    function panel(step,t,sample,limit,mode,digit,showValues) {
        switch(step) {
            case 0: return offline(sample,t.compact,limit);
            case 1: return lookup(t);
            case 2: return formulate(t);
            case 3: return server(t.request,t.compact,showValues);
            case 4: return decode(t,mode,digit);
            case 5: return renew(t);
        }
    }

    function copy(step,t,sample,second) {
        const {x,j,k,used,spare,backup,value,reply,fresh,compact}=t;
        const h=hintLabel(k), blockName=labelBlock(j);
        if (step===0) {
            if(sample==='spare') return ['每块另存两条记录',
                '独立抽取下标，把记录值一起存下。图中显示每块的第一条。比如第 2 块，存下的是下标 5 和值 7。',
                '替换值的用途','在线替换时只发下标。客户端用预存的值消掉替换项。这里每块准备两份，按顺序取用，每份只用一次。'];
            if(sample==='backup') return ['给每一块留一个空位',
                '图中是给第 2 块准备的备用提示。它跳过这一块，只把其余三块的值异或起来，等查询后再补齐。',
                '备用提示如何生成','主提示和备用提示在同一次扫描中更新。每读一块，就更新所有主提示和不跳过该块的备用提示，然后丢掉这一块。'];
            return ['先读一遍数据库',
                '服务器按顺序传来 4 块数据，每块 4 条。客户端为每条提示在每块选一个值，异或后丢掉原数据。图中是第一条提示 H₁。',
                '密钥与偏移',`密钥 K₁ 在四块选出的偏移是 1、2、0、1，加上各块起点就得到下标 1、6、8、13。H₁ 只存 K₁ 和异或值 3。扫描时一并准备备用提示${compact?'':'和替换项'}，此时还没有查询目标。`];
        }
        if(step===1) {
            const why=second ? (used.override!==null ?
                '这条提示是上一轮补入的。':'这一轮命中了另一条提示。') : '提示值是 '+used.p+'。';
            return [`查找下标 ${x}`,`它在${blockName}。依次计算每把密钥在这一块选出的下标，第一条命中的是 <b>${h}</b>。${why}`,
                '主表的存储格式',`这里展开了各列，方便核对。客户端只算${blockName}这一列。每行存密钥、补入下标（初始为空）和异或值。若补入下标在这一块，就优先用它。`];
        }
        if(step===2) {
            if (compact) return [`删去${blockName}的偏移`,`每个下标除以 4，余数就是块内偏移。删去目标对应的第 ${j+1} 项，把余下三个偏移按原顺序发给服务器。`,
                '顺序和重复项','服务器按收到的先后顺序把偏移填进其余三块。相同的偏移可以出现多次。删掉重复项或打乱顺序，记录就对不上了。'];
            return [spare.r===x?'替换项恰好是目标':`下标 ${x} 换成 ${spare.r}`,
                `取${blockName}下一条没用过的替换项。${spare.r===x?'这次抽到了同一下标，仍照常发送。':'只改这一块。'}值 <em>${spare.value}</em> 留在客户端，发给服务器的只有四个下标。`,
                '替换项的抽取','每块独立抽取。替换后仍然每块一个下标。抽中目标也允许，刻意避开它会改变抽样分布。'];
        }

        if(step===3) return compact ? ['算出四个候选值',
            '服务器轮流空出一块，把偏移依次填进其余三块，读出记录并异或。它不知道客户端要哪一项，四个结果一起返回。',
            '相邻两行如何复用计算',`第一行读三条。空位每右移一格，只换一项。例如从首行到第二行，去掉下标 ${4+t.request[0]} 的值，加入下标 ${t.request[0]} 的值。${reply[0]} ⊕ ${db[4+t.request[0]]} ⊕ ${db[t.request[0]]} = ${reply[1]}。`] :
            ['每块只读一条',
            `服务器按收到的下标取值，异或后返回 <b>${reply}</b>。请求中没有任何标记说明哪一块做了替换。`,
            '离线与在线的开销','在线应答读 4 条，只传回一个值。离线预处理已经完整读过 16 条。'];
        if(step===4) return [`还原下标 ${x} 的值`,compact ?
            `客户端知道缺的是${blockName}，取应答的第 ${j+1} 项 <b>${reply[j]}</b>。与 ${h} 的提示值异或，剩下的就是 <b>${value}</b>。` :
            `把提示值和应答异或，公共项抵消。再异或预存的替换值 <em>${spare.value}</em>，就得到 <b>${value}</b>。`,
            '异或与抵消','同一个数异或两次就会抵消。把数写成二进制，每列有奇数个 1 就写 1，有偶数个就写 0。'];
        return [`为 ${h} 换一把密钥`,
            `取${blockName}的下一条备用提示，用刚读到的值 ${value} 补齐异或值。新 ${h} 存下密钥 <b>${keyLabel(fresh)}</b>、补入下标 <b>${x}</b> 和异或值 <b>${fresh.p}</b>。`,
            '补入下标的作用',`只删旧提示会让下标 ${x} 在表里少出现一次。保留它，其余位置由备用密钥重新生成。以后展开 ${keyLabel(backup)} 时，${blockName}固定用 ${x}，覆盖密钥原本选出的下标 ${expand(backup)[j]}。`];
    }

    // A labelled channel keeps local data apart from every message on the wire.
    function channel(step,t) {
        const way=step===3?'right':step===0 || step===4?'left':'still';
        const label=['全库分块下载','本地查表','准备请求',t.compact?'偏移向量':'下标向量','应答','本地更新'][step];
        const payload=step===3?t.request:step===4?[].concat(t.reply):[];
        const tag=payload.length?'button':'div';
        const replay=payload.length?`data-cmd="transmit" title="重播${label}传输" aria-label="重播${label}传输，内容 ${payload.join('、')}" data-vector="${payload.join(' ')}"`:'';
        const items=payload.map((n,i)=>`<b class="${step===4 && t.compact && i===t.j?'picked':''}">${n}</b>`).join('');
        const terminal=`<svg viewBox="0 0 48 40" aria-hidden="true">
            <rect x="3" y="3" width="42" height="28" rx="2"/><path d="M3 25H45M18 31l-1 6h14l-1-6M12 37h24M10 10l4 4-4 4m8 1h9"/>
            <circle cx="39" cy="28" r=".7"/></svg>`;
        const rack=`<svg viewBox="0 0 48 40" aria-hidden="true">
            ${[3,15,27].map(y=>`<g transform="translate(0,${y})"><rect x="4" width="40" height="10" rx="1"/>
            <path d="M9 5h11M32 5h1M38 5h1"/></g>`).join('')}</svg>`;
        return `<div class="pf-wire ${way}" data-actor="${step===3?'server':'client'}">
            <span class="pf-client">${terminal}客户端</span>
            <${tag} class="pf-track" ${replay}>
                ${way==='still' ? `<small>${label}</small>` :
                `<div class="pf-frame"><small>${label}</small>${items}</div><i></i>`}
            </${tag}>
            <span class="pf-server">${rack}服务器</span></div>`;
    }

    function create() {
        let compact=true, round=1, trace, previous, x=6;
        let mode=0, sample='main', limit=4, digit=0, showValues=false;
        const base=()=>compact?compactInitial:initial;
        function first() {
            round=1;
            previous=null;
            trace=query(x,base(),compact);
        }
        first();
        return {
            steps, citation:'IEEE S&P 2024',
            caption:'从预处理到提示刷新',
            version(){
                return compact ? {name:'附录 A',page:20,step:'压缩偏移'} : {name:'图 1',page:6,step:'同块替换'};
            },
            render(step) {
                const second=round===2;
                const [title,body,question,note]=copy(step,trace,sample,second);
                const select = `<label class="pf-select">${second?'第二次查询':'查询下标'}
                    <select aria-label="选择查询下标">${db.map((_,i)=>
                        `<option value="${i}" ${i===trace.x?'selected':''} ${second&&x===i?'disabled':''}>${pad(i)}</option>`).join('')}</select>
                    ${ic('next',14)}</label>`;
                const targets = step===0 || step===3 ? '' : `<div class="pf-context">${select}
                    ${step===5 && !second ? `<button data-cmd="continue">再查一条 ${ic('arrow',16)}</button>`:''}
                    ${second ? '<button data-cmd="first">回看第一次查询</button>':''}</div>`;
                return `<section class="pf-story">
                    <div class="pf-phase"><i>${pad(step+1)}</i>${step===3?'服务器':'客户端'}</div>
                    <h2>${title}</h2><p>${body}</p>
                    ${targets}
                    <details><summary>${question}</summary><p>${note}</p></details>
                </section><section class="pf-figure" aria-label="${stageTitle(step,compact)}图解">
                    ${channel(step,trace)}
                    ${panel(step,trace,sample,limit,mode,digit,showValues)}
                </section>`;
            },
            action(cmd,arg,step) {
                if(cmd==='version') {
                    compact=arg==='compact';
                    if (round===2) {
                        previous=query(x,base(),compact);
                        trace=query(trace.x,previous.after,compact);
                    } else first();
                    if (sample==='spare') sample='main';
                }
                if(cmd==='index-select') {
                    if (round===2) trace=query(+arg,previous.after,compact);
                    else {x=+arg;first();}
                }
                if(cmd==='continue') {
                    previous=trace;
                    round=2;
                    // A fixed second example, independent of the contents of the hint table.
                    trace=query(x===9?6:9,previous.after,compact);
                    mode=0;
                    return 1;
                }
                if(cmd==='first') {first();return 5;}
                if(cmd==='digit') digit=+arg;
                if(cmd==='cut') limit=+arg;
                if(cmd==='sample') {
                    if(arg.startsWith('view')) mode=+arg.slice(-1);
                    else if(arg==='indices'||arg==='values') showValues=arg==='values';
                    else sample=arg;
                }
                return step;
            },
            reset() {first();mode=0;digit=0;sample='main';limit=4;showValues=false;},
            start() {return round-1;},
            note:'16 条四位记录，密钥对应的偏移预先给定。演示两次不同下标的查询，每块备两份材料。省略随机置换、重复查询缓存、失败处理和整表重建。'
        };
    }
    return {create,query,db,initial,answer,expand,preprocess,compactInitial,candidates,reconstruct};
})();

// The shell owns transport controls, focus and history. A paper owns its trace.
const paperFlows = (() => {
    const registry = new Map([[46,piano.create]]);
    const glyph = (path,w=17) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
    const play = () => glyph('M6 4l13 8-13 8Z');
    function button(id, variant='full') {
        if (!registry.has(+id)) return '';
        const subtitle = variant==='full'?`<small>${registry.get(+id)().caption}</small>`:'';
        return `<button class="flowLink ${variant}" data-flow="${+id}" aria-haspopup="dialog">
            ${play()}查看流程${subtitle}${variant==='mini'?'':ic('arrow',16)}</button>`;
    }
    let current;
    const active = () => !!current;
    function open(id, anchor) {
        if (!registry.has(id) || active()) return;
        const from = location.hash || '#home';
        const focus = tip.contains(anchor) ? previewPaper : anchor;
        hideTip();
        history.pushState({flowFrom:from},'','#flow='+id);
        mount(id, from, focus);
    }
    function route() {
        const id = Number(/^#flow=(\d+)(?:&v=revised)?$/.exec(location.hash)?.[1]);
        if (current?.id===id) {current.sync();return true;}
        if (current) {
            const {from, dispose} = current;
            dispose();
            current = null;
            if (from===(location.hash||'#home')) return true;
        }
        if (!registry.has(id)) return false;
        mount(id, root.className ? history.state?.flowFrom : null, document.activeElement);
        return true;
    }
    function mount(id,from,focus) {
        hideTip();
        const flow = registry.get(id)(), last = flow.steps.length-1;
        const dlg = document.createElement('dialog');
        dlg.id = 'protocolFlow';
        dlg.setAttribute('aria-labelledby','pf-heading');
        const find = selector=>dlg.querySelector(selector);
        const paper = pick(id);
        let step=0, timer=0, copyTimer=0;
        const title = document.title;
        const label = esc(paper.n);
        document.title = paper.n+' · 论文流程 | PIR Atlas';
        const back = from && !from.startsWith('#paper=') ? '返回' : '返回论文';
        dlg.innerHTML = `<div class="pf-shell">
            <div class="pf-top">
                <button data-cmd="exit" title="退出流程 (Esc)">${ic('left',19)}${back}</button>
                <h1 id="pf-heading" tabindex="-1" autofocus>${label}<span>${esc(flow.citation)}</span></h1>
                <label class="pf-version"><select aria-label="选择 Piano 版本">
                    <option value="compact">会议版 · 发送偏移</option>
                    <option value="revised">修订稿 · 同块替换</option>
                </select>${ic('next',15)}</label>
                <a class="pf-source" target="_blank" rel="noreferrer"></a>
                <button data-cmd="copy" aria-label="复制流程链接" title="复制流程链接">
                    ${glyph('M9 9h11v12H9zM5 15H3V3h11v2')}<span>复制链接</span></button>
                <span class="pf-notice" role="status"></span>
            </div>
            <div class="pf-content"></div>
            <div class="pf-line" role="group" aria-label="流程步骤">
                ${flow.steps.map((name,i)=>`<button data-step="${i}"><i>0${i+1}</i><span>${name}</span></button>`).join('')}
            </div>
            <div class="pf-end">
                <button data-cmd="play" title="自动播放或暂停 (空格)"></button>
                <details class="pf-notes"><summary>示例说明</summary><p>${flow.note}</p></details>
                <span class="pf-count" aria-live="polite"></span>
                <button data-cmd="previous" aria-label="上一步" title="上一步 (←)">${ic('left',19)}<span>上一步</span></button>
                <button data-cmd="next" title="下一步 (→)"></button>
            </div>
        </div>`;

        document.body.append(dlg);
        const strip = find('.pf-line'), content = find('.pf-content');
        function stop() {
            clearTimeout(timer);
            timer = 0;
            find('[data-cmd=play]').innerHTML = play()+'自动播放';
        }
        function auto() {
            if (document.hidden || step===last) { stop(); return; }
            find('[data-cmd=play]').innerHTML = glyph('M8 5v14M16 5v14')+'暂停播放';
            timer = setTimeout(()=>{ render(step+1); auto(); }, 7000);
        }
        function render(to,local=false) {
            const y=dlg.scrollTop;
            const showNote=local && find('.pf-story details')?.open;
            const version=flow.version();
            const source=find('.pf-source');
            source.href='https://eprint.iacr.org/2023/452.pdf#page='+version.page;
            source.innerHTML=version.name+ic('external',16);
            strip.querySelector('[data-step="2"] span').textContent=version.step;
            step=Math.max(flow.start(),Math.min(last,to));
            content.innerHTML = flow.render(step);
            content.dataset.stage=step;
            content.classList.toggle('pf-local',local);
            if (showNote) find('.pf-story details').open=true;
            strip.querySelectorAll('button').forEach((b,i)=>{
                if (i===step) b.setAttribute('aria-current','step');
                else b.removeAttribute('aria-current');
                b.disabled=i<flow.start();
            });
            find('.pf-count').innerHTML=`<span class="pf-sr">${step+1} / ${last+1}　${find('h2').textContent}</span>`;
            find('[data-cmd=previous]').disabled=step===flow.start();
            const forward=find('[data-cmd=next]');
            forward.innerHTML=step===last ? '重新演示'+ic('prep',18) : ['选择下标','生成请求',version.page===20?'发送偏移':'发送下标','返回应答','刷新提示'][step]+ic('arrow',19);
            forward.title=forward.textContent+' (→)';
            find('.pf-notes').open=false;
            dlg.scrollTop=local ? y : 0;
            if (!local && dlg.open && dlg.clientHeight<760) {
                const overlap=find('.pf-figure').getBoundingClientRect().bottom-
                    find('.pf-end').getBoundingClientRect().top+8;
                dlg.scrollTop=Math.min(content.offsetTop,Math.max(0,overlap));
            }
        }
        function leave() {
            stop();
            if (from) history.back();
            else {
                history.replaceState(null,'','#paper='+id);
                restore();
            }
        }
        async function copy() {
            const url = 'https://1jt.github.io/pir-atlas/'+location.hash;
            const notice = find('.pf-notice');
            try {
                await navigator.clipboard.writeText(url);
                notice.textContent='已复制流程链接';
            } catch {
                notice.textContent=url;
                const range = document.createRange();
                range.selectNodeContents(notice);
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
            }
            clearTimeout(copyTimer);
            copyTimer=setTimeout(()=>notice.textContent='',4500);
        }
        function act(cmd, arg) {
            const running = !!timer;
            stop();
            switch(cmd) {
                case 'exit': return leave();
                case 'copy': return copy();
                case 'transmit': {
                    const wire=find('.pf-wire');
                    content.classList.remove('pf-local');
                    for (const effect of wire.getAnimations({subtree:true})) {
                        effect.cancel();
                        effect.play();
                    }
                    return;
                }
                case 'play':
                    if (!running) {
                        if(step===last) {flow.reset();render(0);}
                        auto();
                    }
                    return;
                case 'jump': return render(+arg);
                case 'previous': return render(step-1);
                case 'next':
                    if(step===last) {flow.reset();render(0);}
                    else render(step+1);
                    return;
                case 'version':
                    history.replaceState(history.state,'','#flow='+id+(arg==='revised'?'&v=revised':''));
                    render(flow.action(cmd,arg,step),true);
                    return;
                default: {
                    const next=flow.action(cmd,arg,step);
                    render(next,next===step);
                    const anchor = ['digit','sample','cut'].includes(cmd)
                        ? find('[data-'+cmd+'="'+arg+'"]') : find('.pf-select select');
                    (anchor || find('[data-cmd=next]')).focus({preventScroll:true});
                }
            }
        }
        dlg.addEventListener('click', e=>{
            e.stopPropagation();
            const col=e.target.closest('.pf-bits b');
            if (col) return act('digit',col.dataset.column);
            const b=e.target.closest('button');
            if (!b) {
                stop();
                if (!e.target.closest('.pf-notes')) find('.pf-notes').open=false;
                return;
            }
            const {cmd,step,cut,sample,digit}=b.dataset;
            if (cut!=null) return act('cut',cut);
            if (cmd==='compute') {
                stop();
                const bottom=find('.pf-bottom');
                const wasActive=b.getAttribute('aria-pressed')==='true';
                const rows=Array.from(dlg.querySelectorAll('[data-cmd=compute]'));
                rows.forEach(row=>row.setAttribute('aria-pressed',String(!wasActive && row===b)));
                const label=bottom.querySelector('span'),number=bottom.querySelector('strong');
                if (wasActive) {
                    label.textContent='返回全部候选值';
                    number.textContent=rows.map(r=>r.dataset.parity).join('　');
                } else {
                    label.textContent='第 '+(+b.dataset.row+1)+' 项';
                    number.innerHTML=b.dataset.equation.split(',').map(Number).join('<i>⊕</i>')+
                        '<i>=</i><b class="pf-key">'+Number(b.dataset.parity)+'</b>';
                }
                return;
            }
            if (digit!=null) return act('digit',digit);
            if (sample) return act('sample',sample);
            if (step!=null) act('jump',step);
            else act(cmd);
        });
        dlg.addEventListener('change',e=>{
            if(e.target.matches('.pf-version select')) act('version',e.target.value);
            else if(e.target.matches('.pf-select select')) act('index-select',e.target.value);
        });
        dlg.addEventListener('keydown',e=>{
            e.stopPropagation();
            if (e.altKey||e.ctrlKey||e.metaKey||e.target.matches('select')) return;
            const key=e.key;
            if (key==='ArrowLeft' || key==='ArrowRight') {
                e.preventDefault();
                if (key==='ArrowLeft') act('previous');
                else if (step<last) act('next');
            } else if (key===' ' && !e.target.closest('summary,button:not([data-cmd=exit])')) {
                e.preventDefault();
                if (!e.repeat) act('play');
            }
        });
        dlg.addEventListener('cancel', e=>{e.preventDefault();leave();});
        document.addEventListener('visibilitychange',stop);
        function sync() {
            stop();
            const v=location.hash.endsWith('&v=revised')?'revised':'compact';
            find('.pf-version select').value=v;
            render(flow.action('version',v,step));
        }
        current={id,from,sync,dispose() {
            document.removeEventListener('visibilitychange',stop);
            stop();
            clearTimeout(copyTimer);
            dlg.close();
            dlg.remove();
            document.title=title;
            if (focus?.isConnected) focus.focus({preventScroll:true});
        }};
        sync();
        dlg.showModal();
    }
    return {active,button,open,route};
})();
