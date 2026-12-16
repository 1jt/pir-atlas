// Piano, Figure 1. This small table stands in for keyed PRF outputs.
// A key selects four offsets. The client never keeps four indices per hint.
const piano = (() => {
    // The four chunks use different high nibbles. Each record and each
    // full hint/reply stays three decimal digits, distinct from every index.
    const db = [133,131,141,137, 160,165,173,168, 187,179,180,189, 234,224,230,239];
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
        if (!Number.isInteger(x) || x<0 || x>=16) throw RangeError('索引超出示例范围');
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
    const bin = n=>n.toString(2).padStart(8,'0');
    const op = '<i>⊕</i>';
    // Prefixes describe the kind of number. The protocol still sends integers.
    const index = n=>'#'+n;
    const offset = n=>'+'+n;
    const address = n=>`<span class="pf-index">${index(n)}</span>`;
    const shift = n=>`<span class="pf-offset">${offset(n)}</span>`;
    const amount = n=>`<b class="pf-amount">${n}</b>`;
    const format = {index,offset,value:String};
    const words = a=>a.map(x=>x===null?'–':x).join('　');

    const stageTitle = (i,compact)=>i===2 && compact ? '压缩偏移' : steps[i];
    const bar = (left,right='')=>`<div class="pf-cap">${left}<small>${right}</small></div>`;
    const foot = (label,html)=>`<div class="pf-bottom"><span>${label}</span><strong>${html}</strong></div>`;
    const tabButton = (name,txt,on)=>`<button data-sample="${name}" aria-pressed="${on}">${txt}</button>`;
    const labelBlock = b=>`第 ${b+1} 块`;
    const hl = s=>`<b class="pf-key">${s}</b>`;
    const omit = (set,j)=>set.map((n,b)=>b===j?null:n);
    const cells = (set,focus=-1,style='is-key',kind='index')=>set.map((n,b)=>
        `<b class="${b===focus?style:''} ${n===null?'is-hole':'pf-'+kind}">${n===null?'·':format[kind](n)}</b>`).join('');
    const line = (label,html,right='')=>`<div class="pf-row"><span>${label}</span>${html}<span>${right}</span></div>`;
    const columns = (end='')=>`<div class="pf-row pf-labels"><span></span>${blocks.map(b=>`<span>${labelBlock(b)}</span>`).join('')}<span>${end}</span></div>`;

    // The schematic shows the public toy database. Only the aggregate enters the trace.
    function grid(set,limit=4,example=null) {
        const interactive=example!==null;
        return `<div class="pf-grid">${blocks.map(b=>{
            const row = set[b]===null ? -1 : set[b]%4;
            const title=interactive ? `<button data-cut="${b+1}" aria-pressed="${b+1===limit}"
                title="回看读完第 ${b+1} 块的状态">${labelBlock(b)}</button>` : `<span>${labelBlock(b)}</span>`;
            return `<div class="pf-block ${b>=limit?'pf-later':''}" style="--i:${b};--r:${row}">
                ${title}<div class="pf-stack">
                ${blocks.map(i=>{
                    const x=4*b+i, tag=interactive?'button':'span';
                    const attrs=interactive?`data-cmd="inspect" data-address="${x}" aria-pressed="${x===example}"`:'';
                    return `<${tag} ${attrs} class="pf-cell ${row===i?'hit':''}"
                        aria-label="索引 ${x}，第 ${b+1} 块，偏移 ${i}，记录值 ${db[x]}${row===i?'，选入本组':''}">
                        <small class="pf-index">${index(x)}</small><b>${db[x]}</b></${tag}>`;
                }).join('')}
                ${row<0?'':'<i></i>'}</div>
                <div class="pf-sum">${b>=limit?'·':row<0?'<small>略过</small>':db[set[b]]}</div>
            </div>`;
        }).join('')}</div>`;
    }
    function reserved(entry,label='') {
        return `<div class="pf-entry">${label?`<small>${label}</small>`:''}${address(entry.r)}
            ${ic('arrow',15)}<b>${entry.value}</b></div>`;
    }
    function stock() {
        const rows=initial.replacements.map((queue,b)=>
            `<div class="pf-stock-row"><span>${labelBlock(b)}</span>
                ${queue.map(item=>reserved(item)).join('')}</div>`).join('');
        return `<div class="pf-stock">
            <div class="pf-stock-row"><span></span><span>先用</span><span>再用</span></div>${rows}</div>`+
            foot('客户端预存','<span class="pf-saved">4 块 × 2 条 = 8 条记录</span>');
    }
    function offline(sample,compact,limit,example) {
        const spare = sample==='spare', backup=sample==='backup';
        const state=compact?compactInitial:initial;
        const tabs = tabButton('main','主提示',sample==='main')+
            (compact?'':tabButton('spare','预存记录',spare))+tabButton('backup','备用提示',backup);
        const title=bar(`<div class="pf-choices">${tabs}</div>`,spare?'索引 → 值':'点一格看位置');
        if (spare) return title+stock();
        const set=backup ? omit(expand(state.backups[1][0]),1) : expand(state.rows[0]);
        const vals=set.slice(0,limit).filter(x=>x!==null).map(i=>db[i]);
        const stored=vals.length===1 ? hl(vals[0]) : `${vals.join(op)}<i>=</i>${hl(xor(vals))}`;
        return title + grid(set,limit,example) +
            foot(limit===4 ? backup?'备用异或值':'主提示 H₁' : '已读 '+limit+' / 4 块',stored);
    }
    function lookup(t) {
        return bar('主提示表','中间是索引，右侧是提示值')+
            `<div class="pf-table">${columns('提示值')}
            ${t.before.rows.map((h,i)=>line(hintLabel(i),
                expand(h).map((n,b)=>`<b class="pf-index ${b===t.j?(i===t.k?'is-key':'is-scan'):''}">${index(n)}${n===h.override?'<sup>*</sup>':''}</b>`).join(''),h.p))
                .map((row,i)=>i===t.k?row.replace('pf-row','pf-row match'):row).join('')}</div>`+
            foot(t.before!==initial && t.before!==compactInitial?'* 上轮补入的索引':'第一条匹配的提示',`${hintLabel(t.k)}<i>=</i>${hl(t.used.p)}`);
    }
    function formulate(t) {
        const {j,k,used,spare,compact,request}=t, set=expand(used);
        const original=compact ? set.map(n=>n%4) : set;
        const image = compact ?
            `<div class="pf-row pf-packet"><span>请求</span><div>${cells(request,-1,'','offset')}</div><span></span></div>` :
            line('发送',cells(request,j,'is-alt'));
        const change = compact ? `删去第 ${j+1} 项` :
            `只换索引，${spare.value} 留在本机`;
        const queue=t.before.replacements[j];
        const stock=compact ? '' : `<div class="pf-take">
            ${queue.length===1 ? '<div class="pf-entry pf-used">第一条已用</div>':''}
            ${reserved(queue[0],'本次取用')}
            ${queue.length>1?reserved(queue[1],'下一条'):''}
        </div>`;
        return bar(compact?'从块首数起':'客户端预存 · '+labelBlock(j),compact?'每块偏移从 +0 开始':'索引 → 值')+stock+
            `<div class="pf-switch">${columns()}
                ${compact?line('索引',cells(set,j)):''}
                ${line(compact?'偏移':hintLabel(k),cells(original,j,compact?'is-cut':'is-key',compact?'offset':'index'))}
                <div class="pf-turn">${ic('down',17)} ${change}</div>
                ${image}
            </div>`+foot('留在客户端',`<span class="pf-saved">${compact?'目标在'+labelBlock(j):'替换值 '+spare.value}　·　${hintLabel(k)} 的值为 ${used.p}</span>`);
    }
    // Only the wire request goes into the server view. No target-dependent styling.
    function server(request,compact,showValues,checkedRow) {
        if (compact) {
            const q=candidates(request);
            let calculation=foot('返回全部候选值',words(q));
            const rows=blocks.map(b=>{
                const set=reconstruct(request,b);
                const values=set.filter(i=>i!==null).map(i=>db[i]);
                const checked=b===checkedRow;
                if (checked) calculation=foot('第 '+(b+1)+' 项',values.join(op)+'<i>=</i>'+hl(q[b]));
                const entries=set.map(n=> n===null ? '<b class="is-hole"></b>' :
                    `<b class="pf-pair">${showValues?'':`<small class="pf-index">${index(n)}</small>`}${db[n]}</b>`);
                const readings=set.filter(n=>n!==null).map(n=>`索引 ${n} 的值 ${db[n]}`).join('，');
                return `<button class="pf-row" data-cmd="compute" data-row="${b}" aria-pressed="${checked}"
                    aria-label="缺第 ${b+1} 块，${readings}，异或值 ${q[b]}，点按验算">
                    <span>缺块 ${b+1}</span>${entries.join('')}<span>${q[b]}</span></button>`;
            }).join('');
            return bar(`<div class="pf-choices">${tabButton('indices','索引和值',!showValues)}${tabButton('values','只看值',showValues)}</div>`,'点一行验算')+
                `<div class="pf-mat">${columns('异或值')}${rows}</div>`+calculation;
        }
        const data=request.map(x=>db[x]);
        return bar('按索引取值','# 表示索引')+grid(request)+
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
            const notes=[`来自 ${hintLabel(k)}`,compact?'从候选值中取出':'服务器返回',compact?'':`查询前已存 ${address(spare.r)}`];
            return cap+`<div class="pf-decode">${terms.map((n,i)=>
                `<div><i>${i?'⊕':''}</i><span>${names[i]}</span><small>${notes[i]}</small><b>${n}</b></div>`).join('')}
                <div><i>=</i><span>目标值</span><small>索引 ${address(t.x)}</small><b>${value}</b></div></div>`+result;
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
        const weights = [128,64,32,16,8,4,2,1].map((w,i)=>`<button data-digit="${i}" aria-label="位权 ${w}" aria-pressed="${i===digit}">${w}</button>`).join('');
        return cap+`<div class="pf-bits">${line('位权',weights,'十进制')}${rows}</div>`+
            foot('这一列有 '+col.filter(b=>+b).length+' 个 1',`${col.join(op)}<i>=</i>${hl(bin(value)[digit])}`);
    }
    function renew(t) {
        const {k,j,used,backup,fresh,after,compact}=t;
        const note=compact ? '剩余备用提示' : '剩余备用提示与替换项';
        return bar('替换主表中的 '+hintLabel(k),'# 表示索引')+
            `<div class="pf-renew">${columns('异或值')}
            ${line('旧 '+hintLabel(k),cells(expand(used)),used.p)}
            ${line('备用',cells(omit(expand(backup),j)),backup.p)}
            ${line('新 '+hintLabel(k),cells(expand(fresh),j),fresh.p)}
            <small>${labelBlock(j)}${note}　${compact?'':'各 '}${after.backups[j].length} 条</small></div>`+
            foot('补入 '+index(t.x),`${backup.p}${op}${t.value}<i>=</i>${hl(fresh.p)}`);
    }
    function panel(step,t,sample,limit,mode,digit,showValues,checkedRow,example) {
        switch(step) {
            case 0: return offline(sample,t.compact,limit,example);
            case 1: return lookup(t);
            case 2: return formulate(t);
            case 3: return server(t.request,t.compact,showValues,checkedRow);
            case 4: return decode(t,mode,digit);
            case 5: return renew(t);
        }
    }

    function guide(x) {
        return `<div class="pf-guide" role="status" aria-live="polite">
            <span>索引<strong class="pf-index">${index(x)}</strong></span>
            <span>第 ${block(x)+1} 块内偏移<strong class="pf-offset">${offset(x%4)}</strong></span>
            <span>记录值<strong>${db[x]}</strong></span>
        </div>`;
    }

    function copy(step,t,sample,second) {
        const {x,j,k,used,spare,backup,value,reply,fresh,compact}=t;
        const h=hintLabel(k), blockName=labelBlock(j);
        if (step===0) {
            if(sample==='spare') return ['每块另存两条记录',
                `读到第 2 块时，客户端随机抽到 ${address(5)} 和 ${address(7)}，连同各自的值 ${amount(db[5])} 和 ${amount(db[7])} 一起保存。将来查这一块，先用第一条。`,
                '替换值的用途','查询时只发送索引。客户端用预存的值抵消替换项。每块的两份替换项按顺序取用，每份只用一次。'];
            if(sample==='backup') return ['先空出一块',
                '这是给第 2 块准备的备用提示。只取其余三块中标出的记录值做异或，查完再补上空位。',
                '备用提示如何生成','主提示和备用提示在同一次扫描中更新。每读一块，就更新所有主提示和需要这一块的备用提示，然后丢掉这一块。'];
            if(!compact) return ['先备好替换项',
                `客户端用绿格里的值计算提示，同时从每块随机存两条记录。比如在第 2 块，客户端预存了索引 ${address(5)} 和它的值 ${amount(db[5])}。`,
                '为什么提前存', '抽取时还不知道将来会查哪个位置。点击「预存记录」可看全部八条。查询时发出替换项的索引，保留它的值来还原结果。'];
            return ['先看位置，再读值',
                '# 标出位置，右侧三位数是记录值。客户端每块选一条，把绿格里的值做异或（⊕），存成一条提示。',
                '一条提示怎么生成',`索引从 #0 开始。密钥 K₁ 在四块中选出 #1、#6、#8、#13。对这四个位置的值做异或，得到 ${amount(initial.rows[0].p)}。客户端只保存密钥和这个数。读同一遍数据时还会准备其他提示${compact?'':'和替换项'}，此时还没指定要查哪条记录。`];
        }
        if(step===1) {
            const why=second ? (used.override!==null ?
                '这一行是上次查询后补回的。':'这次用到另一行。') : '';
            return [`要查 ${address(x)}`,`在${blockName}这一列，从上往下找 ${address(x)}。第一次出现在 <b>${h}</b> 行。记住最右边的提示值 ${amount(used.p)}。${why}`,
                '主表的存储格式','图中展开了每个索引，方便核对。客户端每行只存密钥、补入的索引（初始为空）和提示值。查表时只需计算目标所在列的索引。若补入的索引在这一块，就优先用它。'];
        }
        if(step===2) {
            if (compact) return [`隐去${blockName}的位置`,`${blockName}从 ${address(j*4)} 开始。${x%4===0?`${address(x)} 就在块首，`:`从这里往后数 ${x%4} 格到 ${address(x)}，`}所以偏移是 ${shift(x%4)}。删掉这一项，按顺序发送其余三个偏移。`,
                '偏移怎样计算','偏移就是索引减去块首的索引。每块的四个位置依次记为 +0、+1、+2、+3。发送时只保留偏移数值。相同的偏移可以出现多次，顺序不能改变。'];
            return [spare.r===x?'恰好抽中了目标':`用 ${address(spare.r)} 替换 ${address(x)}`,
                `查询前，客户端已在${blockName}存好 ${address(spare.r)} 和它的值 ${amount(spare.value)}。${spare.r===x?'这条记录恰好就是目标，照常发送。':`现在取出这条记录，把 ${address(spare.r)} 写进请求。`}值 ${amount(spare.value)} 留在本机。`,
                '为什么从同一块选','这样请求中每块仍有一个索引，服务器看不出替换发生在哪一块。预存记录依次使用，用过就丢。随机抽中目标本身也允许。'];
        }
        if(step===3) return compact ? ['算出四个候选值',
            '服务器不知道缺的是哪一块，就轮流空出一块，按偏移找到其余三个索引。每行只对记录值做异或，四个结果一起返回。',
            '第一行怎么读',`假设空出第 1 块，收到的第一个偏移 ${shift(t.request[0])} 就用在第 2 块。第 2 块从 #4 开始，往后数 ${t.request[0]} 格，读到 ${address(4+t.request[0])} 的值 ${amount(db[4+t.request[0]])}。换到下一行时，只需把这一条换成第 1 块的对应记录。`] :
            ['每块读一条',
            `服务器按四个索引读取记录，把四个值异或后返回 ${amount(reply)}。请求中没有标记哪一块做了替换。`,
            '读取开销','在线应答读 4 条，只传回一个值。离线预处理已经完整读过 16 条。'];
        if(step===4) return [`${address(x)} 存的是 ${amount(value)}`,compact ?
            `客户端知道空出的是${blockName}，取应答的第 ${j+1} 项 ${amount(reply[j])}。与提示值 ${amount(used.p)} 异或，其余三条记录就抵消了。` :
            `提示值和应答异或，抵消相同的三项。再用查询前存好的 ${address(spare.r)} 的值 ${amount(spare.value)} 抵消替换项，就还原了目标值。`,
            '异或与抵消','同一个数异或两次就会抵消。把数写成二进制，每列有奇数个 1 就写 1，有偶数个就写 0。'];
        return [`更新提示 ${h}`,
            `取出为${blockName}准备的备用提示。把索引 ${address(x)} 填进空位，再把刚读到的记录值 ${amount(value)} 与备用值 ${amount(backup.p)} 异或。新的提示值是 ${amount(fresh.p)}。`,
            '为什么保留这个索引',`如果只删旧提示，${address(x)} 就会在表里少出现一次。新提示存下密钥 ${keyLabel(fresh)}、索引 ${address(x)} 和提示值 ${amount(fresh.p)}。展开时${blockName}固定用 ${address(x)}，其余三块按备用密钥生成。`];
    }

    // A labelled channel keeps local data apart from every message on the wire.
    function channel(step,t) {
        const way=step===3?'right':step===0 || step===4?'left':'still';
        const label=['全库分块下载','本地查表','准备请求',t.compact?'偏移':'索引','应答','本地更新'][step];
        const payload=step===3?t.request:step===4?[].concat(t.reply):[];
        const kind=step===3 ? t.compact?'offset':'index' : 'value';
        const marked=payload.map(format[kind]);
        const tag=payload.length?'button':'div';
        const replay=payload.length?`data-cmd="transmit" title="重播${label}传输" aria-label="重播${label}传输，内容 ${payload.join('、')}" data-vector="${marked.join(' ')}" data-kind="${kind}"`:'';
        const items=marked.map((n,i)=>`<b class="pf-${kind} ${step===4 && t.compact && i===t.j?'picked':''}">${n}</b>`).join('');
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
        let mode=0, sample='main', limit=4, digit=0, showValues=false, checkedRow=-1, example=6;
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
                if(step!==3) checkedRow=-1;
                const second=round===2;
                const [title,body,question,note]=copy(step,trace,sample,second);
                const select = `<label class="pf-select">${second?'第二次查询':'查询索引'}
                    <select aria-label="选择查询索引">${db.map((_,i)=>
                        `<option value="${i}" ${i===trace.x?'selected':''} ${second&&x===i?'disabled':''}>${index(i)}</option>`).join('')}</select>
                    ${ic('next',14)}</label>`;
                const targets = step===0 || step===3 ? '' : `<div class="pf-context">${select}
                    ${step===5 && !second ? `<button data-cmd="continue">再查一条 ${ic('arrow',16)}</button>`:''}
                    ${second ? '<button data-cmd="first">回看第一次查询</button>':''}</div>`;
                return `<section class="pf-story">
                    <div class="pf-phase"><i>${pad(step+1)}</i>${step===3?'服务器':'客户端'}</div>
                    <h2>${title}</h2><p>${body}</p>
                    ${step===0 && sample!=='spare' ? guide(example):''}
                    ${targets}
                    <details><summary>${question}</summary><p>${note}</p></details>
                </section><section class="pf-figure" aria-label="${stageTitle(step,compact)}图解">
                    ${channel(step,trace)}
                    ${panel(step,trace,sample,limit,mode,digit,showValues,checkedRow,example)}
                </section>`;
            },
            action(cmd,arg,step) {
                if(cmd==='version') {
                    checkedRow=-1;
                    compact=arg==='compact';
                    example=compact?6:initial.replacements[1][0].r;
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
                if(cmd==='compute') checkedRow=checkedRow===+arg ? -1 : +arg;
                if(cmd==='inspect') example=+arg;
                if(cmd==='digit') digit=+arg;
                if(cmd==='cut') limit=+arg;
                if(cmd==='sample') {
                    if(arg.startsWith('view')) mode=+arg.slice(-1);
                    else if(arg==='indices'||arg==='values') showValues=arg==='values';
                    else sample=arg;
                }
                return step;
            },
            reset() {first();mode=0;digit=0;sample='main';limit=4;showValues=false;checkedRow=-1;example=compact?6:initial.replacements[1][0].r;},
            start() {return round-1;},
            note:'示例有 16 条记录，每条 1 字节，用三位十进制数显示。密钥对应的偏移预先给定。演示两次不同索引的查询，每块备两份材料。省略随机置换、重复查询缓存、失败处理和整表重建。'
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
            forward.innerHTML=step===last ? '重新演示'+ic('prep',18) : ['选择索引','生成请求',version.page===20?'发送偏移':'发送索引','返回应答','刷新提示'][step]+ic('arrow',19);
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
                    const key={digit:'digit',sample:'sample',cut:'cut',compute:'row',inspect:'address'}[cmd];
                    const anchor = key ? find('[data-'+key+'="'+arg+'"]') : find('.pf-select select');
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
            if (cmd==='compute') return act(cmd,b.dataset.row);
            if (cmd==='inspect') return act(cmd,b.dataset.address);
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
