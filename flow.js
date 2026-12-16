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
    function preprocess(read = j => db.slice(j*4,j*4+4), compact=false, onStep) {
        const rows = Array.from({length:8},(_,key)=>({key,override:null,p:0}));
        const backups = blocks.map(j=>[0,1].map(i=>({key:8+2*j+i,p:0})));
        const replacements = blocks.map(()=>[]);
        const state = {rows,backups,replacements};
        onStep?.(state);
        for (const j of blocks) {
            const chunk = read(j);
            const update = h => {h.p ^= chunk[offsets[h.key][j]];};
            rows.forEach(update);
            if (!compact) replacements[j] = draws[j].map(r=>({r,value:chunk[r%4]}));
            backups.forEach((queue,b)=>{if (b!==j) queue.forEach(update);});
            onStep?.(state);
        }
        return state;
    }
    function scanFrames(compact=false) {
        const frames = [];
        const copy = entries => entries.map(entry=>({...entry}));
        preprocess(undefined,compact,({rows,backups,replacements})=>frames.push({
            rows:copy(rows), backups:backups.map(copy), replacements:replacements.map(copy)
        }));
        return frames;
    }
    const initial = preprocess();
    const answer = request => xor(request.map(i=>db[i]));

    const compactInitial = preprocess(undefined,true);
    // Appendix A, Fig. 3. The server receives three offsets, no missing-block tag.
    function reconstruct(request,missing) {
        return blocks.map(b=>b===missing ? null : 4*b+request[b<missing?b:b-1]);
    }
    // Only the wire message and the public variant enter this server view.
    function serverFrames(request,compact=false) {
        const indices = compact ? reconstruct(request,0) : blocks.map(()=>null);
        const values = indices.map(i=>i===null ? null : db[i]);
        let result = compact ? xor(values.slice(1)) : 0;
        return blocks.map(b=>{
            if (!compact) {
                indices[b] = request[b];
                values[b] = db[indices[b]];
                result ^= values[b];
            } else if (b>0) {
                // Moving the gap one block right requires only one new read.
                indices[b-1] = 4*(b-1)+request[b-1];
                values[b-1] = db[indices[b-1]];
                result ^= values[b] ^ values[b-1];
                indices[b] = values[b] = null;
            }
            return {indices:indices.slice(),values:values.slice(),result};
        });
    }
    const candidates = request => serverFrames(request,true).map(frame=>frame.result);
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
    const offset = String;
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

    // Each column is expanded for the reader. The client stores the key, not this grid.
    function hintTable(t,step,sample,selected) {
        const scan=step===0, backup=scan && sample==='backup', dock=step>=2;
        const state=scan?(t.compact?compactInitial:initial):t.before;
        const list=backup ? state.backups.flat() : state.rows;
        const choices=tabButton('main','主提示',sample==='main')+
            tabButton('backup','备用提示',backup)+(t.compact?'':tabButton('spare','预存记录',sample==='spare'));
        const header=scan ? bar(`<div class="pf-choices">${choices}</div>`,sample==='spare'?'每块两条':'点行看取值') :
            bar(dock?'本地提示表':'主提示表',dock?'':'按密钥展开索引');
        const body=scan && sample==='spare'?stock():
            `<div class="pf-table" data-stay="hints">
              <div class="pf-row pf-labels"><span>${backup?'备用':'提示'}</span>
                ${blocks.map(b=>`<span>${labelBlock(b)}</span>`).join('')}
                <span>${scan?'<em>上次 ⊕ 本块</em>':''}提示值</span>
              </div>
              ${list.map((h,i)=>{
                  const set=backup?omit(expand(h),Math.floor(i/2)):expand(h);
                  const tag=scan?'button':'div';
                  const attr=scan?`data-cmd="hint" aria-pressed="${selected===i}"`:'';
                  const label=backup?'B'+sub[i+1]:hintLabel(i);
                  return `<${tag} class="pf-row ${!scan&&i===t.k?'match':''}" data-hint="${i}" ${attr}>
                    <span>${label}</span>
                    ${set.map((n,b)=>`<b data-block="${b}" class="${n===null?'is-hole':'pf-index'} ${!scan && b===t.j?(i===t.k?'is-key':'is-scan'):''}">${n===null?'':index(n)}${n!=null&&n===h.override?'<sup>*</sup>':''}</b>`).join('')}
                    <span>${scan?'<em></em>':''}<strong>${scan?0:h.p}</strong></span>
                  </${tag}>`;
              }).join('')}
            </div>`;
        const memory=dock ? `<div class="pf-kept">${step===5?'更新位置':'查询索引'} <b class="pf-index">${step===5?hintLabel(t.k):index(t.x)}</b>
            <small>${step===5?'备用值 '+t.backup.p:t.compact?'第 '+(t.j+1)+' 块':index(t.spare.r)+' 存值 '+t.spare.value}</small></div>`:
            scan ? `<div class="pf-hint-line"></div>`:
            foot(t.before!==initial && t.before!==compactInitial?'* 上轮补入的索引':'第一条匹配的提示',`${hintLabel(t.k)}<i>=</i>${hl(t.used.p)}`);
        return `<aside class="pf-memory" aria-label="客户端本地存储">${header}${body}${memory}</aside>`;
    }

    function database(t,step,sample,selected,example) {
        const scan=step===0;
        const set=!scan || sample==='spare'?blocks.map(()=>null):sample==='backup' ?
            omit(expand(t.before.backups.flat()[selected]),Math.floor(selected/2)) : expand(t.before.rows[selected]);
        const board=`<div class="pf-grid" data-stay="db">${blocks.map(b=>`<div class="pf-block" data-chunk="${b}">
            <span>${labelBlock(b)}</span><div class="pf-stack">
            ${blocks.map(i=>{
                const x=4*b+i, tag=scan?'button':'span';
                const attrs=scan?`data-cmd="inspect" data-address="${x}" aria-pressed="${x===example}"`:'';
                const hit=scan&&(sample==='spare'?draws[b].includes(x):x===set[b]);
                return `<${tag} ${attrs} class="pf-cell ${hit?'hit':''}" data-record="${x}"
                    aria-label="索引 ${x}，第 ${b+1} 块，偏移 ${i}，记录值 ${db[x]}${hit?'，选入本组':''}">
                    <small class="pf-index">${index(x)}</small><b>${db[x]}</b></${tag}>`;
            }).join('')}</div></div>`).join('')}</div>`;
        const recap=step>=4;
        const note=scan?guide(example??0):step===1?'每块 4 条，索引从 #0 开始':step===2?'尚未收到请求':'按请求读取';
        return `<aside class="pf-vault" aria-label="服务器">
            ${bar(recap?'已返回':'数据库',step<2?'4 块 · 16 条记录':'')}
            ${recap ? `<div data-stay="work" class="pf-receipt">
                ${[].concat(t.reply).map((v,i)=>`<div><small>${t.compact?'缺块 '+(i+1):'异或值'}</small><b>${v}</b></div>`).join('')}</div>`:board}
            <div class="pf-db-note">${recap?'计算结束':note}</div></aside>`;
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
        return bar(compact?'从块首数起':'客户端预存 · '+labelBlock(j),compact?'每块偏移从 0 开始':'索引 → 值')+stock+
            `<div class="pf-switch">${columns()}
                ${compact?line('索引',cells(set,j)):''}
                ${line(compact?'偏移':hintLabel(k),cells(original,j,compact?'is-cut':'is-key',compact?'offset':'index'))}
                <div class="pf-turn">${ic('down',17)} ${change}</div>
                ${image}
            </div>`+foot('留在客户端',`<span class="pf-saved">${compact?'目标在'+labelBlock(j):'替换值 '+spare.value}　·　${hintLabel(k)} 的值为 ${used.p}</span>`);
    }

    // The server renderer receives only the transmitted integers and the protocol variant.
    function server(request,compact,showValues,checkedRow) {
        const frames=serverFrames(request,compact);
        const rows=frames.map(({indices,values,result},b)=>{
            const entries=indices.map((n,i)=>n===null?'<b class="is-hole"></b>':
                `<b class="pf-pair">${showValues?'':`<small class="pf-index">${index(n)}</small>`}${values[i]}</b>`);
            const label=compact?'缺块 '+(b+1):'读到 '+(b+1);
            return `<button class="pf-row" data-cmd="compute" data-row="${b}" aria-pressed="${b===checkedRow}"
                aria-label="${label}，异或值 ${result}，点按验算">
                <span>${label}</span>${entries.join('')}<span>${result}</span></button>`;
        }).join('');
        return bar(`<div class="pf-choices">${tabButton('indices','索引和值',!showValues)}${tabButton('values','只看值',showValues)}</div>`,'点一行验算')+
            `<div class="pf-mat" data-stay="work">${columns('异或值')}${rows}</div>`+foot('','');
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
        return bar('刷新主表中的 '+hintLabel(k),'# 表示索引')+
            `<div class="pf-renew">${columns('异或值')}
            ${line('旧 '+hintLabel(k),cells(expand(used)),used.p)}
            ${line('备用',cells(omit(expand(backup),j)),backup.p)}
            ${line('新 '+hintLabel(k),cells(expand(fresh),j),fresh.p)}
            <small>${labelBlock(j)}${note}　${compact?'':'各 '}${after.backups[j].length} 条</small></div>`+
            foot('补入 '+index(t.x),`${backup.p}${op}${t.value}<i>=</i>${hl(fresh.p)}`);
    }

    // A beat is a state that can be visited in either direction, even after a replay.
    function beats(step,t) {
        switch(step) {
            case 0: return ['置零','第 1 块','第 2 块','第 3 块','第 4 块'];
            case 1: return ['确定块','查找索引','取出提示'];
            case 2: return t.compact?['展开索引','算偏移','删一项','压缩请求']:['取替换项','原提示','替换索引','生成请求'];
            case 3: return ['接收请求',...blocks.map(b=>(t.compact?'缺块 ':'读到 ')+(b+1))];
            case 4: return ['接收应答',t.compact?'选候选值':'取替换值','取主提示','还原结果'];
            case 5: return ['旧提示','删除旧行','补入索引','写回主表'];
        }
    }

    function controls(step,t) {
        return `<div class="pf-deck">
            <button data-cmd="motion" title="暂停、继续或重播这一步"></button>
            <div role="group" aria-label="分解动作">${beats(step,t).map((name,b)=>
                `<button data-cut="${b}" aria-pressed="false">${name}</button>`).join('')}</div>
            <span class="pf-status" role="status"></span>
        </div>`;
    }
    function board(step,t,sample,selected,mode,digit,showValues,checkedRow,example) {
        let center;
        if (step===2) center=formulate(t);
        if (step===3) center=server(t.request,t.compact,showValues,checkedRow);
        if (step===4) center=decode(t,mode,digit);
        if (step===5) center=renew(t);
        return `<section class="pf-figure" aria-label="${stageTitle(step,t.compact)}图解">
            ${channel(step,t)}
            <div class="pf-board ${center?'pf-docked':'pf-wide'}">
              ${hintTable(t,step,sample,selected)}
              ${center?`<div class="pf-focus">${center}</div>`:''}
              ${database(t,step,sample,selected,example)}
            </div>
            ${controls(step,t)}
        </section>`;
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
        if(step===0) {
            if(sample==='spare') return ['每块预存两条',
                `第 2 块到达时，客户端抽到 ${address(5)} 和 ${address(7)}，连同各自的值 ${amount(db[5])} 和 ${amount(db[7])} 一起保存。查询时依次取用。`,
                '为什么提前存','查询时只发送索引。客户端用预存的值抵消替换项，每份只用一次。'];
            if(sample==='backup') return ['给每块留一个空位',
                '备用提示也从 0 开始。每行跳过虚线框所在的块，其余三块各取一个值。查完后，用刚读到的记录补上空位。',
                '备用提示何时生成','主提示、备用提示在同一次扫描中更新。每块有两条备用提示，这里用 B 标记。'];
            return ['逐块生成提示表',compact?
                '客户端先把每行的提示值置 0。每收到一块，各行按蓝色索引取一个值，与原提示值异或。算完就丢弃这一块。':
                `每行从 0 开始，每块取一个值做异或。客户端还会预存替换项，比如第 2 块的 ${address(5)} 和它的值 ${amount(db[5])}。`,
                compact?'客户端存了什么':'预存了哪些记录',compact?
                '每行先生成一个密钥。表里的索引由密钥算出，展开是为了看清每行取了什么。客户端保存密钥和提示值，同一趟扫描也生成备用提示。':
                '点「预存记录」看每块抽到的两对索引和值。主提示、备用提示也在这次扫描中更新。整块数据算完即丢弃。'];
        }
        if(step===1) {
            const why=second ? (used.override!==null ?
                '这一行是上次查询后补回的。':'这次用到另一行。') : '';
            return [`要查 ${address(x)}`,`在${blockName}这一列，从上往下找 ${address(x)}。第一次出现在 <b>${h}</b> 行。记住最右边的提示值 ${amount(used.p)}。${why}`,
                '主表的存储格式','图中展开了每个索引，方便核对。客户端每行只存密钥、补入的索引（初始为空）和提示值。查表时只需计算目标所在列的索引。若补入的索引在这一块，就优先用它。'];
        }
        if(step===2) {
            if (compact) return [`删去第 ${j+1} 个偏移`,`${blockName}从 ${address(j*4)} 开始。${x%4===0?`${address(x)} 就在块首，`:`从这里往后数 ${x%4} 格到 ${address(x)}，`}所以偏移是 ${shift(x%4)}。删掉这一项，按顺序发送其余三个偏移。`,
                '偏移怎样计算','偏移就是索引减去块首的索引。每块的四个位置依次记为 0、1、2、3。发送时只保留偏移数值。相同的偏移可以出现多次，顺序不能改变。'];
            return [spare.r===x?'恰好抽中了目标':`用 ${address(spare.r)} 替换 ${address(x)}`,
                `查询前，客户端已在${blockName}存好 ${address(spare.r)} 和它的值 ${amount(spare.value)}。${spare.r===x?'这条记录恰好就是目标，照常发送。':`现在取出这条记录，把 ${address(spare.r)} 写进请求。`}值 ${amount(spare.value)} 留在本机。`,
                '为什么从同一块选','这样请求中每块仍有一个索引，服务器看不出替换发生在哪一块。预存记录依次使用，用过就丢。随机抽中目标本身也允许。'];
        }
        if(step===3) return compact ? ['算出四个候选值',
            '服务器依次假设缺了哪一块。先算第一行，再把空位右移，每次抵消一个旧值、加入一个新值。四个结果一起返回。',
            '第一行怎么读',`假设空出第 1 块，收到的第一个偏移 ${shift(t.request[0])} 就用在第 2 块。第 2 块从 #4 开始，往后数 ${t.request[0]} 格，读到 ${address(4+t.request[0])} 的值 ${amount(db[4+t.request[0]])}。换到下一行时，只需把这一条换成第 1 块的对应记录。`] :
            ['每块读一条',
            `服务器按四个索引读取记录，把四个值异或后返回 ${amount(reply)}。请求中没有标记哪一块做了替换。`,
            '读取开销','在线应答读 4 条，只传回一个值。离线预处理已经完整读过 16 条。'];
        if(step===4) return [`还原 ${address(x)} 的值`,compact ?
            `客户端知道空出的是${blockName}，取应答的第 ${j+1} 项 ${amount(reply[j])}。与提示值 ${amount(used.p)} 异或，其余三条记录就抵消了。` :
            `提示值和应答异或，抵消相同的三项。再用查询前存好的 ${address(spare.r)} 的值 ${amount(spare.value)} 抵消替换项，就还原了目标值。`,
            '异或与抵消','同一个数异或两次就会抵消。把数写成二进制，每列有奇数个 1 就写 1，有偶数个就写 0。'];
        return [`更新提示 ${h}`,
            `先删除用过的 ${h}，再取出为${blockName}准备的备用提示。补入 ${address(x)}，将备用值 ${amount(backup.p)} 与记录值 ${amount(value)} 异或，写回这一行。`,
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
        const items=marked.map(n=>`<b class="pf-${kind}">${n}</b>`).join('');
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


    // Motion only illustrates a snapshot. Seeking and replay never mutate the protocol.
    function scene(root,step,t,sample,selected,checkedRow,mode,example,timedAnimation) {
        const one=s=>root.querySelector(s), all=s=>Array.from(root.querySelectorAll(s));
        const figure=one('.pf-figure'), status=one('.pf-status');
        const labels=beats(step,t), last=labels.length-1;
        // Durations are at 1×. A receiver can start work only after the packet arrives.
        const blockFlight=1800, queryFlight=2300, gather=600;
        const chunkBeat=blockFlight+1750, messageBeat=gather+queryFlight+520;
        const schedule=[
            [1200,chunkBeat,chunkBeat,chunkBeat,chunkBeat],
            [980,1070,1070],
            [950,1180,990,1000],
            [messageBeat,1680,1680,1680,1950],
            [messageBeat,1080,1040,1000],
            [980,1300,1400,1250]
        ][step];
        const frames=step===0?scanFrames(t.compact):step===3?serverFrames(t.request,t.compact):null;
        const hints=all('[data-hint]'), records=all('[data-record]'), focus=one('.pf-focus');
        const show=(el,yes)=>el?.classList.toggle('pf-pending',!yes);
        const animate=(el,keyframes,duration=410,delay=0)=>el&&timedAnimation(el,keyframes,
            {duration,delay,fill:'backwards',easing:'cubic-bezier(.23,.72,.24,1)'});
        const pop=(el,delay=0)=>animate(el,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],400,delay);
        const light=(el,delay=0)=>animate(el,[{backgroundColor:'#79b69a77'},{}],660,delay);
        function travel(to,from,delay=0) {
            if(!from || !to) return;
            const a=from.getBoundingClientRect(), b=to.getBoundingClientRect();
            if(a.width && b.width) animate(to,[
                {opacity:.4,transform:`translate(${a.x+a.width/2-b.x-b.width/2}px,${a.y+a.height/2-b.y-b.height/2}px) scale(.68)`},
                {opacity:1,transform:'none'}],570,delay);
        }

        // The request leaves the construction area before crossing the wire.
        function send(vector,left,kind='',source) {
            const track=one('.pf-track'), frame=one('.pf-frame');
            const token=document.createElement('span');
            token.className='pf-cargo '+kind;
            token.textContent=vector;
            token.setAttribute('aria-hidden','true');
            track.append(token);
            const distance=Math.max(16,(track.clientWidth-token.offsetWidth)/2);
            const x=left?distance:-distance;
            const path=[];
            if(source?.width) {
                const r=track.getBoundingClientRect();
                const dx=source.x+source.width/2-r.x-r.width/2;
                const dy=source.y+source.height/2-r.y-r.height/2;
                path.push({offset:0,transform:`translate(${dx}px,${dy}px) scale(1.48)`,opacity:1,easing:'ease-in-out'});
            }
            const pickup=path.length?gather:0;
            const flight=kind==='block'?blockFlight:queryFlight;
            const duration=pickup+flight;
            // Hold at both ends. A nearly linear crossing keeps every digit legible.
            const at=(fraction,position,opacity=1)=>({
                offset:(pickup+fraction*flight)/duration,
                transform:`translateX(${position}px)`,opacity
            });
            path.push(at(0,x,pickup?1:0),at(.08,x),
                {...at(.16,x),easing:'cubic-bezier(.3,.15,.7,.85)'},
                at(.81,-x),at(.92,-x),at(1,-x,0));
            const motion=timedAnimation(token,path,{duration});
            motion.onfinish=motion.oncancel=()=>token.remove();
            animate(frame,[{opacity:0},{opacity:1}],260,duration-50);
            return duration;
        }
        function transmit(source) {
            const track=one('button.pf-track');
            if(!track) return;
            for (const a of track.getAnimations({subtree:true})) a.cancel();
            return send(track.dataset.vector,step===4,track.dataset.kind,source);
        }
        const setStatus=s=>status.textContent=s;
        function scan(n,moving) {
            const col=n-1, frame=frames[n], prior=frames[Math.max(col,0)];
            const backup=sample==='backup', spare=sample==='spare';
            const rows=f=>backup?f.backups.flat():f.rows;
            const before=rows(prior), current=rows(frame);
            const visibleBlock=Math.max(0,col);
            for (const el of all('[data-chunk]')) {
                const b=+el.dataset.chunk;
                el.classList.toggle('pf-arriving',b===col);
                el.classList.toggle('pf-current',b===visibleBlock);
            }

            // Stay on a record the reader inspected until the next block arrives.
            if(moving || example===null) {
                const r=spare?draws[visibleBlock][0]:indexAt(current[selected],visibleBlock);
                const selectedHere=backup&&Math.floor(selected/2)===visibleBlock?visibleBlock*4:r;
                records.forEach((cell,x)=>cell.setAttribute('aria-pressed',x===selectedHere));
                one('.pf-db-note').innerHTML=guide(selectedHere);
            }
            for(const cell of records) {
                const x=+cell.dataset.record,b=block(x);
                const rowHit=spare?draws[b].includes(x):
                    !(backup&&Math.floor(selected/2)===b)&&indexAt(current[selected],b)===x;
                cell.classList.toggle('hit',rowHit&&b<n);
            }
            one('.pf-frame small').textContent=n?`第 ${n} 块 · ${db.slice(4*col,4*n).join('  ')}`:'全库分块下载';
            if (moving && n) send(db.slice(4*col,4*n).join('  '),true,'block');
            hints.forEach((row,i)=>{
                const data=current[i], base=before[i], skip=backup&&Math.floor(i/2)===col;
                const cells=Array.from(row.querySelectorAll('[data-block]'));
                cells.forEach((c,j)=>c.classList.toggle('pf-read',j===col));
                const expr=row.querySelector('em'), total=row.querySelector('strong');
                const value=n&&!skip?db[indexAt(data,col)]:null;
                expr.innerHTML=!n?'':skip?'跳过':`${base.p} ${op} <b>${value}</b> =`;
                total.textContent=data.p;
                if(moving && n) {
                    const delay=blockFlight+65+i*92;
                    pop(expr,delay);
                    if(!skip) {
                        light(cells[col],delay);
                        // Reveal the selected byte inside its own row, without obscuring adjacent indices.
                        const term=expr.querySelector('b');
                        animate(term,[{transform:'scale(.76)',color:'#b8d8ff'},{transform:'scale(1.1)',color:'#a2e0bf'},{transform:'none'}],430,delay+115);
                        const old=document.createElement('i');
                        old.className='pf-old';
                        old.dataset.value=base.p;
                        total.append(old);
                        const swap=animate(old,[{opacity:1},{opacity:0}],210,delay+405);
                        if(swap) swap.onfinish=swap.oncancel=()=>old.remove();
                        light(total,delay+410);
                    }
                }
            });
            all('.pf-stock-row').slice(1).forEach((row,i)=>{
                row.classList.toggle('pf-unread',i>=n);
                if(moving&&i===col) pop(row,blockFlight+65);
            });
            const h=current[selected], selectedName=backup?'B'+sub[selected+1]:hintLabel(selected);
            const sum=one('.pf-hint-line');
            const picks=expand(h).slice(0,n).filter((v,i)=>!backup||i!==Math.floor(selected/2));
            sum.innerHTML=spare?`已保存 ${2*n} 条记录`:
                `<span>${selectedName}</span>${picks.length?picks.map(i=>db[i]).join(op)+'<i>=</i>':''}${hl(h.p)}`;
            if(moving&&n) pop(sum,blockFlight+580+selected*92);
            const end=one('.pf-stock .pf-saved');
            if(end) end.textContent=`${n} 块 × 2 条`;
            setStatus(n===0?'提示值全部置零':`分块下载　${n} / 4`);
        }
        function lookup(n,moving) {
            hints.forEach((el,i)=>{
                const cell=el.querySelector('[data-block="'+t.j+'"]');
                el.classList.toggle('match',n>=1&&i===t.k);
                cell.classList.toggle('is-key',n>=1&&i===t.k);
                cell.classList.toggle('is-scan',n===0||i!==t.k);
                if (moving && n===1 && i<=t.k) light(cell,90*i);
            });
            show(one('.pf-bottom'),n===2);
            if(moving && n===2) pop(one('.pf-bottom'));
            setStatus([labelBlock(t.j),hintLabel(t.k)+' 命中','提示值 '+t.used.p][n]);
        }

        function form(n,moving) {
            const rows=Array.from(focus.querySelectorAll('.pf-switch .pf-row:not(.pf-labels)'));
            const output=rows.at(-1), input=rows.at(-2);
            show(input,n>=1);
            show(one('.pf-turn'),n>=2);
            show(output,n>=3);
            if(t.compact) input.querySelectorAll('b')[t.j].classList.toggle('is-cut',n>=2);
            if(moving && !n) travel(t.compact?rows[0]:one('.pf-take'),hints[t.k]);
            if(moving && n===1) pop(input);
            if(moving && n===2) pop(one('.pf-turn'));
            if(moving && n===3) {
                const prev=Array.from(input.querySelectorAll('b'));
                output.querySelectorAll('b').forEach((el,i)=>travel(el,
                    !t.compact&&i===t.j?one('.pf-take .pf-entry:not(.pf-used)'):prev[t.compact&&i>=t.j?i+1:i],75*i));
            }
            setStatus(n===3?'请求已就绪':labels[n]);
        }

        function compute(n,moving,previous) {
            const i=checkedRow>=0?checkedRow:n-1;
            const f=frames[i], answer=one('.pf-bottom');
            const arrival=!n&&moving ? transmit(previous?.find(([key])=>key==='packet')?.[1]) : 0;
            all('[data-row]').forEach((el,b)=>{
                el.classList.toggle('pf-wait',b>=n);
                el.classList.toggle('pf-solving',b===i&&checkedRow===-1);
                if (moving && b===i) {
                    pop(el);
                    for(const pair of el.querySelectorAll('.pf-pair')) {
                        const c=Array.from(el.children).indexOf(pair)-1;
                        if(!i||f.indices[c]!==frames[i-1].indices[c]) travel(pair,records[f.indices[c]],120);
                    }
                    pop(el.lastElementChild,620);
                }
            });
            records.forEach((cell,x)=>cell.classList.toggle('hit',!!f&&f.indices.includes(x)));
            const done=n===4 && checkedRow===-1;
            if(!f) {
                answer.innerHTML='<span>收到请求</span><strong>'+one('.pf-track').dataset.vector+'</strong>';
                if(moving) pop(answer,arrival);
            } else {
                // Each subsequent hypothesis cancels a single old value and reads one new one.
                const terms=checkedRow>=0||!i ? f.values.filter(v=>v!==null) :
                    t.compact?[frames[i-1].result,frames[i-1].values[i],f.values[i-1]]:[frames[i-1].result,f.values[i]];
                const label=t.compact?'第 '+(i+1)+' 项':'累积值';
                const calc=`<span>${label}</span><strong>${terms.join(op)}<i>=</i>${hl(f.result)}</strong>`;
                const result=`<span>${t.compact?'返回全部候选值':'返回 1 个值'}</span><strong>${t.compact?words(frames.map(r=>r.result)):hl(f.result)}</strong>`;
                answer.innerHTML=done?result:calc;
                if(moving && done) {
                    const final=answer.innerHTML;
                    answer.innerHTML=calc;
                    const reveal=animate(answer,[{opacity:1},{opacity:0}],180,1240);
                    reveal.onfinish=()=>{answer.innerHTML=final;pop(answer);};
                } else if(moving) pop(answer,430);
            }
            setStatus(!n?'接收请求':done?'四行算完后返回':t.compact?'假设空出'+labelBlock(i):'已读 '+(i+1)+' 条');
        }
        function read(n,moving,previous) {
            const values=all('.pf-frame b');
            const picked=values[t.compact?t.j:0];
            picked.classList.toggle('picked',n>0);
            if(!n&&moving) transmit(previous?.find(([key])=>key==='reply')?.[1]);
            if(n===1&&moving) light(picked);
            const parts=all('.pf-decode>div');
            setStatus(['接收应答',t.compact?'客户端选第 '+(t.j+1)+' 项':'取出预存值','本地异或','还原成功'][n]);
            if(!parts.length || mode!==0) return;
            parts.forEach((el,i)=>{
                const beat=i===parts.length-1?3:i===0?2:1;
                show(el,n>=beat);
                if (moving && n===beat) {
                    if (beat===3) pop(el);
                    else travel(el.querySelector('b'),i===0?hints[t.k].querySelector('strong'):i===1?picked:one('.pf-kept small'));
                }
            });
            show(one('.pf-bottom'),n===3);
            if(n===3&&moving) pop(one('.pf-bottom'),300);
        }
        function replace(n,moving) {
            const row=hints[t.k], val=row.querySelector('strong');
            const [old,spare,fresh]=all('.pf-renew .pf-row:not(.pf-labels)');
            row.classList.toggle('pf-vacant',n===1||n===2);
            row.classList.toggle('pf-written',n===3);
            val.textContent=n===3?t.fresh.p:n?'—':t.used.p;
            old.classList.toggle('pf-struck',n>=1);
            show(spare,n>=1);show(fresh,n>=2);show(one('.pf-bottom'),n>=2);
            show(one('.pf-renew small'),n===3);
            if(moving&&n===1) {
                animate(row,[{opacity:0},{opacity:1}],620);
                animate(old,[{opacity:1},{opacity:.48}],570);
                pop(spare,470);
            }
            if(moving&&n===2) pop(fresh);
            if(moving&&n===3) {travel(val,fresh.lastElementChild);light(row,535);}
            setStatus(['读完 '+hintLabel(t.k),'删除旧 '+hintLabel(t.k),'补入 '+index(t.x),'已写回 '+hintLabel(t.k)][n]);
        }
        const update=[scan,lookup,form,compute,read,replace][step];
        return {
            last,schedule,transmit,
            frame(n,moving,previous) {
                for(const a of figure.getAnimations({subtree:true})) a.cancel();
                all('.pf-cargo,.pf-old').forEach(el=>el.remove());
                figure.dataset.beat=n;
                all('[data-cut]').forEach((b,i)=>{
                    b.setAttribute('aria-pressed',i===n);
                    b.classList.toggle('pf-past',i<n);
                });
                update(n,moving,previous);
            }
        };
    }

    function create() {
        let compact=true, round=1, trace, previous, x=6;
        let mode=0, sample='main', selected=0, digit=0, showValues=false, checkedRow=-1, example=null;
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
            render(step,local) {
                if(!local) {checkedRow=-1;mode=0;example=null;}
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
                    ${targets}
                    <details><summary>${question}</summary><p>${note}</p></details>
                </section>${board(step,trace,sample,selected,mode,digit,showValues,checkedRow,example)}`;
            },
            scene(root,step,timedAnimation) {return scene(root,step,trace,sample,selected,checkedRow,mode,example,timedAnimation);},
            action(cmd,arg,step) {
                if(cmd==='restart') {checkedRow=-1;mode=0;example=null;}
                if(cmd==='version') {
                    checkedRow=-1;
                    mode=0;
                    compact=arg==='compact';
                    example=null;
                    if (round===2) {
                        previous=query(x,base(),compact);
                        trace=query(trace.x,previous.after,compact);
                    } else first();
                    if (sample==='spare') sample='main';
                }
                if(cmd==='index-select') {
                    mode=0;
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
                if(cmd==='hint') selected=+arg;
                if(cmd!=='inspect') example=null;
                if(cmd==='sample') {
                    if(arg.startsWith('view')) mode=+arg.slice(-1);
                    else if(arg==='indices'||arg==='values') showValues=arg==='values';
                    else sample=arg;
                }
                return step;
            },
            reset() {first();mode=0;digit=0;sample='main';selected=0;showValues=false;checkedRow=-1;example=null;},
            start() {return round-1;},
            note:'示例有 16 条记录，每条 1 字节，用三位十进制数显示。密钥对应的偏移预先给定。演示两次不同索引的查询，每块备两份材料。省略随机置换、重复查询缓存、失败处理和整表重建。'
        };
    }
    return {create,query,db,initial,answer,expand,preprocess,compactInitial,candidates,reconstruct,scanFrames,serverFrames};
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
    const rates=[0.25,0.5,0.75,1,1.25,1.5,2];
    const rateKey='pir-atlas.flow.speed';
    let rate=0.75;
    try {
        const saved=Number(localStorage.getItem(rateKey));
        if(rates.includes(saved)) rate=saved;
    } catch { /* Storage may be disabled in the local edition. */ }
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
                <label class="pf-speed" title="调整播放速度">
                    <span>倍速</span>
                    <select aria-label="播放速度">${rates.map(n=>
                        `<option value="${n}" ${n===rate?'selected':''}>${n}×</option>`).join('')}</select>
                    ${ic('next',14)}
                </label>
                <details class="pf-notes"><summary title="示例说明" aria-label="示例说明"><span>示例说明</span>
                    <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M10 8.5v6M10 5.4v1.7"/></svg>
                </summary><p>${flow.note}</p></details>
                <span class="pf-count" aria-live="polite"></span>
                <button data-cmd="previous" aria-label="上一步" title="上一步 (←)">${ic('left',19)}<span>上一步</span></button>
                <button data-cmd="next" title="下一步 (→)"></button>
            </div>
        </div>`;

        document.body.append(dlg);
        const strip = find('.pf-line'), content = find('.pf-content');

        const reduced=matchMedia('(prefers-reduced-motion: reduce)');
        let clip,beat=0,autoRun=false,due=0,remaining=0;
        const pauseIcon=glyph('M8 5v14M16 5v14');
        function indicators() {
            find('[data-cmd=play]').innerHTML=autoRun?pauseIcon+'暂停播放':play()+'自动播放';
            const f=find('.pf-figure');
            if(!f) return;
            f.dataset.running=!!timer;
            const again=beat===clip.last && !remaining;
            find('[data-cmd=motion]').innerHTML=timer?pauseIcon+'暂停':again?ic('prep',16)+'重播':play()+'继续';
        }
        function clear() {
            clearTimeout(timer);
            timer=0;
        }
        // Keep the remaining *content* time independent of the user's playback speed.
        function hold() {
            remaining=Math.max(1,(due-performance.now())*rate);
            clear();
        }
        function timedAnimation(el,keys,options) {
            const effect=el.animate(keys,options);
            effect.playbackRate=rate;
            return effect;
        }
        function changeRate(next) {
            if (!rates.includes(next) || next===rate) return;
            const running=!!timer;
            if (running) hold();
            rate=next;
            try {localStorage.setItem(rateKey,String(rate));} catch { /* In-memory preference only. */ }
            // Includes in-flight transfers, manual replays and paused animations.
            for(const effect of content.getAnimations({subtree:true})) effect.updatePlaybackRate(rate);
            if (running) scheduleFrame();
        }
        function stop() {
            autoRun=false;
            if(timer) {
                hold();
                for(const a of content.getAnimations({subtree:true})) a.pause();
            }
            indicators();
        }
        function playFrame() {
            if (document.hidden) {stop();return;}
            for(const a of content.getAnimations({subtree:true})) if(a.playState==='paused') a.play();
            remaining=remaining||clip.schedule[beat];
            scheduleFrame();
        }
        function scheduleFrame() {
            const wait=remaining/rate;
            due=performance.now()+wait;
            timer=setTimeout(()=>{
                timer=0;
                remaining=0;
                if(beat<clip.last) {
                    clip.frame(++beat,!reduced.matches);
                    playFrame();
                } else if(autoRun && step<last) render(step+1);
                else stop();
            },wait);
            indicators();
        }
        function jumpFrame(n) {
            clear();
            remaining=0;
            beat=Math.min(n,clip.last);
            clip.frame(beat,false);
            indicators();
        }
        // Match the previous drawing to its smaller or larger counterpart.
        function positions() {
            const nodes=content.querySelectorAll('[data-stay]');
            const result=Array.from(nodes,el=>[el.dataset.stay,el.getBoundingClientRect()]);
            const sent=find('.pf-packet>div')||find('.pf-switch>.pf-row:last-child');
            const reply=find('.pf-mat')&&find('.pf-focus .pf-bottom strong');
            if(sent&&!sent.closest('.pf-pending')) result.push(['packet',sent.getBoundingClientRect()]);
            if(reply&&beat===clip.last&&!find('[data-row][aria-pressed=true]')) result.push(['reply',reply.getBoundingClientRect()]);
            return result;
        }
        function bridge(previous) {
            const fit=(from,el,duration)=>{
                const to=el?.getBoundingClientRect();
                if(!to?.width || !from?.width) return;
                const dx=from.x+from.width/2-to.x-to.width/2;
                const dy=from.y+from.height/2-to.y-to.height/2;
                const ratio=Math.min(3,from.width/to.width);
                if(Math.abs(dx)+Math.abs(dy)<2 && Math.abs(1-ratio)<.04) return;
                timedAnimation(el,[{transform:`translate(${dx}px,${dy}px) scale(${ratio})`,opacity:.46},{transform:'none',opacity:1}],
                    {duration,easing:'cubic-bezier(.2,.74,.23,1)'});
            };
            for(const [key,rect] of previous) {
                if(key!=='packet'&&key!=='reply') fit(rect,find('[data-stay="'+key+'"]'),540);
            }
        }

        function render(to,local=false,freeze=null) {
            clear();
            remaining=0;
            const old=local||reduced.matches?[]:positions();
            const y=dlg.scrollTop;
            const showNote=local && find('.pf-story details')?.open;
            const version=flow.version();
            const source=find('.pf-source');
            source.href='https://eprint.iacr.org/2023/452.pdf#page='+version.page;
            source.innerHTML=version.name+ic('external',16);
            strip.querySelector('[data-step="2"] span').textContent=version.step;
            step=Math.max(flow.start(),Math.min(last,to));
            content.innerHTML=flow.render(step,local);
            clip=flow.scene(content,step,timedAnimation);
            content.dataset.stage=step;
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
            // On short screens keep the live diagram above the sticky control bar.
            dlg.scrollTop=local ? y : 0;
            if (!local && (autoRun || step>0)) {
                const board=find('.pf-figure').getBoundingClientRect();
                const overlap=board.bottom-find('.pf-end').getBoundingClientRect().top+5;
                if(overlap>0) dlg.scrollTop=Math.min(board.top,overlap);
            }
            if (freeze!==null || (reduced.matches&&!autoRun)) jumpFrame(freeze??clip.last);
            else {
                beat=0;
                clip.frame(0,!reduced.matches,old);
                if(old.length) bridge(old);
                playFrame();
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
            const running=!!timer, wasAuto=autoRun;
            stop();
            switch(cmd) {
                case 'exit': return leave();
                case 'copy': return copy();
                case 'cut': {
                    // Independent inspection modes are not part of the playback timeline.
                    if(step===0 || find('[data-row][aria-pressed=true],.pf-expand,.pf-bits')) {
                        flow.action('restart',null,step);
                        render(step,true,+arg);
                        find('[data-cut="'+arg+'"]').focus({preventScroll:true});
                    } else jumpFrame(+arg);
                    return;
                }
                case 'transmit':
                    if(running || beat<clip.last) jumpFrame(clip.last);
                    if(!reduced.matches) clip.transmit();
                    return;
                case 'motion':
                    if(running) return;
                    if(beat===clip.last&&!remaining) {
                        flow.action('restart',null,step);
                        render(step,true,0);
                        find('[data-cmd=motion]').focus({preventScroll:true});
                    }
                    return playFrame();
                case 'play':
                    if(wasAuto) return;
                    autoRun=true;
                    if(!remaining&&beat===clip.last) {
                        if(step===last) {flow.reset();render(0);}
                        else if(reduced.matches) {remaining=6200;playFrame();}
                        else render(step);
                    } else playFrame();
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
                    const local=next===step;
                    const frozen=!local||cmd==='index-select'?null:step===0?beat:clip.last;
                    render(next,local,frozen);
                    const key={digit:'digit',sample:'sample',hint:'hint',compute:'row',inspect:'address'}[cmd];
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
                if(e.target.closest('summary')) stop();
                if (!e.target.closest('.pf-notes')) find('.pf-notes').open=false;
                return;
            }
            const {cmd,step,cut,sample,digit}=b.dataset;
            if (cut!=null) return act('cut',cut);
            if (cmd==='compute') return act(cmd,b.dataset.row);
            if (cmd==='hint') return act(cmd,b.dataset.hint);
            if (cmd==='inspect') return act(cmd,b.dataset.address);
            if (digit!=null) return act('digit',digit);
            if (sample) return act('sample',sample);
            if (step!=null) act('jump',step);
            else act(cmd);
        });
        dlg.addEventListener('change',e=>{
            if(e.target.matches('.pf-speed select')) changeRate(Number(e.target.value));
            else if(e.target.matches('.pf-version select')) act('version',e.target.value);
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
        dlg.showModal();
        sync();
    }
    return {active,button,open,route};
})();
