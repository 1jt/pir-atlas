// Small, reproducible trace of Piano (Fig. 1). Each record is a four-bit word.
// Rows here are expanded PRF outputs. The real client keeps compact keys.
const piano = (() => {
    const db = [8,3,6,1, 10,7,9,13, 5,2,0,14, 4,12,15,11];
    const main = [[1,6,8,13], [2,4,11,14], [0,7,10,12], [3,5,9,15]];
    const reserves = [[null,5,10,14], [2,null,9,15], [3,4,null,13], [0,6,9,null]];
    const spares = [3,5,11,12];
    const block = x => Math.floor(x / 4);
    const parity = (set, records) => set.reduce((sum, i) => i === null ? sum : sum ^ records[i], 0);
    const hint = set => ({ set, p:parity(set, db) });
    const initial = {
        rows: main.map(hint),
        backups: reserves.map(hint),
        replacements: spares.map(r => ({r, value:db[r]}))
    };
    // Online server receives only the request, never the client's state or target.
    const answer = request => parity(request, db);
    function query(x, before = initial) {
        const j = block(x);
        const k = before.rows.findIndex(row => row.set[j] === x);
        const used = before.rows[k], spare = before.replacements[j], backup = before.backups[j];
        if (!used || !spare || !backup) throw Error('示例中没有可用的提示或替换项');
        const request = used.set.slice();
        request[j] = spare.r;
        const reply = answer(request);
        const value = used.p ^ reply ^ spare.value;
        const fresh = { set:backup.set.slice(), p:backup.p ^ value };
        fresh.set[j] = x;
        const after = {
            rows:before.rows.slice(), backups:before.backups.slice(), replacements:before.replacements.slice()
        };
        after.rows[k] = fresh;
        after.backups[j] = after.replacements[j] = null;
        // Continue on a different block, with a fresh replacement and backup.
        const candidates = fresh.set.filter(y => y !== x && after.backups[block(y)] &&
            after.rows.findIndex(h => h.set[block(y)] === y) === k);
        const next = candidates.find(y=>y!==after.replacements[block(y)].r) ?? candidates[0];
        return { x, j, k, before, used, spare, backup, request, reply, value, fresh, after, next };
    }

    const steps = ['预处理', '找提示', '换下标', '服务器应答', '还原记录', '刷新提示'];
    const sub = ['₁','₂','₃','₄'];
    const rowName = t => 'H'+sub[t.k];
    const display = n => String(n).padStart(2, '0');
    function story(step, t, second, sample) {
        const {x,j,spare:s,used,backup,value,reply,fresh} = t;
        const h = rowName(t);
        const same = s.r === x;
        const offline = {
            main: ['每块选一条，存下异或值',
                `怎样查下标 ${x}，又不暴露位置？客户端先分 4 块读完 16 条记录，存好多条提示。比如 ${h} 存的是四个绿格的异或值 <b>${used.p}</b>。`,
                '四个下标是怎么选的？',
                `一把密钥让伪随机函数在四块中分别选出偏移 ${used.set.map(x=>x%4).join('、')}。把偏移加到各块的起点，就得到下标 ${used.set.join('、')}。每条主提示只需存密钥和异或值。`],
            spare: ['每块另存一条随机记录',
                `客户端另抽一组下标，把下标和记录值一起存下。比如第 ${j+1} 块抽到下标 ${s.r}，它的值是 <em>${s.value}</em>。第 3 步会用到它。`,
                '只存下标够吗？',
                '服务器会把这条记录和其他记录一起异或。客户端必须知道替换项的值，才能在第 5 步把它抵消。替换项与主提示独立抽取，允许抽到相同下标。'],
            backup: [`留出第 ${j+1} 块的位置`,
                `客户端还为每块准备一批备用提示。给第 ${j+1} 块准备的这一条，先把其余三块选出的值异或，存下 <b>${backup.p}</b>。第 6 步再补上空位。`,
                '需要重新读一遍数据库吗？',
                '三类数据可以在同一次扫描中准备好。读到一块，就更新主提示和需要这块的备用提示，留下替换项，然后丢掉这一块。']
        };
        return [
            ['客户端 · 离线', ...offline[sample]],
            ['客户端 · 查表', `哪条提示包含下标 ${x}？`,
                `下标 ${x} 在第 ${j+1} 块。只看这一列，从上往下找，第一个命中的是 <b>${h}</b>。${second ? '上一轮刚补进来的提示，这一轮就能用。' : '它存的异或值是 '+used.p+'。'}`,
                '如何定位这一列？',
                `下标从 0 开始，每块 4 条。${x} 除以 4，商是 ${j}，余数是 ${x%4}。客户端只需算出每条提示在第 ${j+1} 块的偏移，检查它是否等于 ${x%4}。`],
            ['客户端 · 构造请求', same ? '随机抽到了同一下标' : `把下标 ${x} 换成 ${s.r}`,
                same ? `这一块预存的随机项恰好就是下标 ${x}。照常发出请求。刻意排除目标，反而会改变抽样分布。` :
                `预处理时，客户端已存好同块的随机项，知道下标 ${s.r} 的值是 <em>${s.value}</em>。用它替换目标，另外三个下标不动。`,
                '为什么要在同一块替换？',
                '直接删掉目标会空出一块，服务器一眼就能看出目标在哪一块。同块替换后，每块仍有一个下标。替换项独立抽取，用过即丢。'],
            ['服务器 · 在线', '每块读一条',
                `服务器收到四个下标，取出对应的值，异或后只回传一个数 <b>${reply}</b>。服务器看不到主提示，也没有标记告诉它哪一项做过替换。`,
                '这一步花了多少工作？',
                '图中只算在线应答，服务器读 4 条、回 1 条。开始前客户端已经流式下载过 16 条记录。真实系统还要为下一批查询准备提示。'],
            ['客户端 · 解码', `下标 ${x} 的值是 ${value}`,
                same ? `请求和提示包含相同的记录。划去三对相同的值，再用预存的 ${s.value} 抵消应答里的 ${s.value}，就只剩目标值。` :
                `把提示和应答对齐，相同的三项两两抵消。再异或预存的 <em>${s.value}</em>，替换项也抵消了。只剩目标值 <b>${value}</b>。`,
                '异或为什么能抵消？',
                '把两个数写成二进制，对齐后逐位比较。相同写 0，不同写 1。一个数和自己异或得 0，和 0 异或还是它自己。运算顺序也可以调换。'],
            ['客户端 · 维护', `用备用提示补回 ${h}`,
                `备用提示恰好缺第 ${j+1} 块。把下标 ${x} 填进去，再把刚读到的值 ${value} 异或进去，得到新的提示值 <b>${backup.p} ⊕ ${value} = ${fresh.p}</b>。`,
                '为什么还要保留目标？',
                '旧提示用过就丢。只删除它，刚查过的位置就会少一次出现在表里的机会，影响后续请求的分布。新提示保留这个位置，其余块的下标来自独立的备用提示。已用的备用提示和替换项也一并消耗。']
        ][step];
    }
    const chunks = [0,1,2,3];
    const headings = () => chunks.map(b=>`<span>第 ${b+1} 块</span>`).join('');
    const xor = '<i aria-hidden="true">⊕</i>';
    const result = (label, equation, val) => `<div class="pf-eq"><span>${label}</span>
        <div>${equation}<i>=</i><strong>${val}</strong></div></div>`;
    const bars = (nums, color = ()=>'') => nums.map((n,i)=>
        `<b class="${color(i)}" data-column="${i}" style="--i:${i}">${n ?? '·'}</b>`).join('');

    // Only the request is passed in the server frame. No hidden target annotations.
    function database(set, server, sample, header) {
        const sparesOnly = sample==='spare';
        const start = set.findIndex(x=>x!==null);
        return `<div class="pf-cap">${server?'<span>请求中的四个下标</span>':header}
            <small><i>下标</i><b>记录值</b></small></div>
            <div class="pf-grid ${sparesOnly?'pf-spares':''}">${chunks.map(b => {
                const skip = set[b]===null;
                const pos = skip ? -1 : set[b] % 4;
                const cells = chunks.map(i => {
                    const x = b*4+i;
                    const props = `class="pf-cell ${i===pos?'hit':''}" aria-label="下标 ${x}，记录值 ${db[x]}${i===pos?'，已取样':''}"`;
                    const body = `<small>${display(x)}</small><b>${db[x]}</b>`;
                    return server ? `<span ${props}>${body}</span>` :
                        `<button ${props} data-index="${x}" title="查询下标 ${x}">${body}</button>`;
                }).join('');
                return `<div class="pf-block ${skip?'pf-omit':''} ${!skip && b!==start?'pf-with-xor':''}" style="--i:${b};--row:${pos}">
                    <div class="pf-btitle">第 ${b+1} 块</div>
                    <div class="pf-stack">${cells}${skip?'':'<i></i>'}</div>
                    <div class="pf-sum">${skip?'留空':db[set[b]]}</div>
                </div>`;
            }).join('')}</div>
            <div class="pf-under"><small>${server?'在线读取 4 条':'点击格子可换查询目标'}</small>
                ${sparesOnly ? '<span>分别保存 <strong class="rust">4</strong> 条</span>' :
                `<span>${server?'应答':sample==='backup'?'备用提示值':'主提示值'}<i>=</i><strong>${parity(set,db)}</strong></span>`}
            </div>`;
    }

    function lookup(t) {
        return `<div class="pf-cap"><span>主提示表</span><small>每格是一个下标</small></div>
            <div class="pf-table">
            <div class="pf-trow pf-th"><span></span>${headings()}<span>异或值</span></div>
            ${t.before.rows.map(({set,p},i)=>`<div class="pf-trow ${i===t.k?'match':''}" style="--line:${i}">
                <i>H${sub[i]}</i>${bars(set,b=>b===t.j?(i===t.k?'filled':'scan'):'')}<strong>${p}</strong>
            </div>`).join('')}</div>
            <div class="pf-under"><small>查找第 ${t.j+1} 块</small>
                <span>下标 ${t.x} ${ic('arrow')}<strong>${rowName(t)}</strong></span></div>`;
    }
    const strip = (name, set, classes, end='') =>
        `<div class="pf-strip"><span>${name}</span>${bars(set,classes)}<span>${end}</span></div>`;
    function swap(t, refresh) {
        const {backup, spare, fresh, j, used, request, x, value} = t;
        const slot = refresh ? x : spare.r;
        return `<div class="pf-cap"><span>${refresh?'更新主提示表':'生成请求'}</span><small>每格是一个下标</small></div>
            <div class="pf-pair">
            <div class="pf-strip pf-th"><span></span>${headings()}<span>${refresh?'异或值':''}</span></div>
            ${refresh ? strip('备用',backup.set,i=>i===j?'vacant':'',backup.p) :
                strip(rowName(t),used.set,i=>i===j?'outlined':'')}
            <div class="pf-strip pf-change" style="--column:${j+2}">
                <i>${ic('down',21)}</i><span>插入下标 ${slot}　记录值 ${refresh ? value : spare.value}</span>
            </div>
            ${refresh ? strip('新 '+rowName(t),fresh.set,i=>i===j?'filled':'',fresh.p) :
                strip('发送',request,i=>i===j?'copper':'')}
            </div>
            ${refresh ? result('新提示值', `${backup.p}${xor}${value}`,fresh.p) :
            `<div class="pf-under"><small>客户端保留</small><span>替换项的值 <strong class="rust">${spare.value}</strong></span></div>`}`;
    }
    function decoding(t, bits, digit) {
        const {used, reply, value, request, spare, j} = t;
        const num = n=>n.toString(2).padStart(4,'0');
        const addends = [used.p, reply, spare.value, value];
        const rows = bits ? addends.map((n,i) =>
            strip(['提示','应答','替换项','结果'][i], num(n).split(''), ()=>i===3?'filled':'',n)).join('') :
            strip('提示',used.set.map(x=>db[x]),i=>i===j?'filled':'gone',used.p) +
            strip('应答',request.map(x=>db[x]),i=>i===j?'copper gone':'gone',reply) +
            strip('替换项',chunks.map(i=>i===j?spare.value:null),i=>i===j?'copper gone':'blank',spare.value);
        const weights = [8,4,2,1].map((w,i)=>`<button data-digit="${i}" aria-pressed="${i===digit}"
            aria-label="查看权值为 ${w} 的一列">${w}</button>`).join('');
        const column = addends.slice(0,3).map(n=>num(n)[digit]);
        const bit = num(value)[digit];
        const binary = `<div class="pf-eq"><span>这一列有 ${column.filter(n=>n==='1').length} 个 1</span>
            <div>${column.join(xor)}<i>=</i><strong>${bit}</strong></div></div>`;
        return `<div class="pf-cap"><span>${bits?'逐位异或 · 点选一列':'划去成对的记录值'}</span>
            <button data-cmd="bits">${bits?'查看抵消':'看二进制'} ${ic('compare',15)}</button></div>
            <div class="pf-cancel ${bits?'pf-bits':''}" data-bit="${digit}">
                <div class="pf-strip pf-th"><span>${bits?'位权':''}</span>${bits?weights:headings()}
                    <span>${bits?'十进制':'异或值'}</span></div>
                ${rows}
            </div>
            ${bits ? binary : result('记录值',`${used.p}${xor}${reply}${xor}<em>${spare.value}</em>`,value)}`;
    }

    function scene(step,t,bits,sample,digit) {
        switch (step) {
            case 0: {
                const header = [['main','主提示 '+rowName(t)],['spare','替换项'],['backup','备用提示']]
                    .map(([key,name])=>`<button data-sample="${key}" aria-pressed="${sample===key}">${name}</button>`).join('');
                const set = sample==='spare' ? spares : sample==='backup' ? t.backup.set : t.used.set;
                return database(set,false,sample,`<div class="pf-samples" role="group" aria-label="预处理时保留的数据">${header}</div>`);
            }
            case 1: return lookup(t);
            case 2: return swap(t,false);
            case 3: return database(t.request,true);
            case 4: return decoding(t,bits,digit);
            case 5: return swap(t,true);
        }
    }
    function create() {
        let first = query(6), trace = first, bits = false, sample = 'main', digit = 0;
        return {
            steps, source:'https://eprint.iacr.org/2023/452.pdf#page=6', citation:'IEEE S&P 2024',
            caption:'从预处理到提示刷新',
            render(step) {
                const second = trace !== first, {value} = trace;
                const [phase,title,copy,question,note] = story(step,trace,second,sample);
                const select = `<label class="pf-select">查询下标
                    <select aria-label="选择查询下标">${db.map((_,i)=>
                        `<option value="${i}" ${i===trace.x?'selected':''}>${display(i)}</option>`).join('')}</select>
                    ${ic('next',14)}</label>`;
                const target = step===3 ? '' : second ?
                    `<span>第二次查询 · 下标 ${trace.x}</span>` : select;
                return `<div class="pf-story">
                    <div class="pf-phase">${phase}</div>
                    <h2>${title}</h2><p>${step===4 && bits ? `每列单独算。1 的个数是奇数就写 1，是偶数就写 0。把四列的结果连起来，得到 <b>${value.toString(2).padStart(4,'0')}</b>，也就是十进制的 <b>${value}</b>。` : copy}</p>
                    <details><summary>${question}</summary><p>${note}</p></details>
                    <div class="pf-context">${target}
                        ${step===5 && !second ? `<button data-cmd="continue">用新提示查下标 ${trace.next} ${ic('arrow',16)}</button>`:''}
                        ${second && step!==3 ? '<button data-cmd="first">回到第一次查询</button>':''}
                    </div>
                </div><div class="pf-figure">${scene(step, trace, bits,sample,digit)}</div>`;
            },
            action(cmd,x,step) {
                if (cmd==='index' || cmd==='index-select') {
                    first = trace = query(+x);
                    return cmd==='index' ? 1 : step;
                }
                if (cmd==='continue') {
                    trace = query(first.next, first.after);
                    return 1;
                }
                if (cmd==='first') {trace = first; return 5;}
                if (cmd==='bits') bits = !bits;
                if (cmd==='sample') sample=x;
                if (cmd==='digit') digit=+x;
                return step;
            },
            reset() {trace = first; bits=false; sample='main'; digit=0;},
            start() {return first===trace ? 0 : 1;},
            note:'教学样例采用 16 条四位记录，固定伪随机函数的输出和替换项。只展开两次不同位置的查询，省略置换、重复查询缓存和整表重建。'
        };
    }
    return {create, query, db, initial, answer};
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
        const id = Number(/^#flow=(\d+)$/.exec(location.hash)?.[1]);
        if (current?.id===id) return true;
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
                <a href="${flow.source}" target="_blank" rel="noreferrer">原文图 1 ${ic('external',16)}</a>
                <button data-cmd="copy" aria-label="复制流程链接" title="复制流程链接">
                    ${glyph('M9 9h11v12H9zM5 15H3V3h11v2')}<span>复制链接</span></button>
                <span class="pf-notice" role="status"></span>
            </div>
            <div class="pf-line" role="group" aria-label="流程步骤">
                ${flow.steps.map((name,i)=>`<button data-step="${i}"><i>0${i+1}</i><span>${name}</span></button>`).join('')}
            </div>
            <div class="pf-content"></div>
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
        function render(to) {
            step=Math.max(flow.start(),Math.min(last,to));
            content.innerHTML = flow.render(step);
            content.dataset.stage=step;
            strip.querySelectorAll('button').forEach((b,i)=>{
                if (i===step) b.setAttribute('aria-current','step');
                else b.removeAttribute('aria-current');
                b.disabled=i<flow.start();
            });
            find('.pf-count').innerHTML=`<span>0${step+1}</span> / 0${last+1}<span class="pf-sr">${flow.steps[step]}，${find('h2').textContent}</span>`;
            find('[data-cmd=previous]').disabled=step===flow.start();
            find('[data-cmd=next]').innerHTML=step===last ? '重新演示'+ic('prep',18) : '下一步'+ic('arrow',19);
            find('.pf-notes').open=false;
            dlg.scrollTop=0;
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
            const url = 'https://1jt.github.io/pir-atlas/#flow='+id;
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
                default:
                    render(flow.action(cmd,arg,step));
                    (cmd==='digit' ? find('[data-digit="'+arg+'"]') : cmd==='sample' ? find('[data-sample="'+arg+'"]') : cmd==='bits' ? find('[data-cmd=bits]') : find('select') || find('[data-cmd=next]'))
                        .focus({preventScroll:true});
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
            const {cmd,step,index,sample,digit}=b.dataset;
            if (digit!=null) return act('digit',digit);
            if (sample) return act('sample',sample);
            if (step!=null) act('jump',step);
            else if (index!=null) act('index',index);
            else act(cmd);
        });
        dlg.addEventListener('change',e=>{
            if(e.target.matches('select')) act('index-select',e.target.value);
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
        current={id,from,dispose() {
            document.removeEventListener('visibilitychange',stop);
            stop();
            clearTimeout(copyTimer);
            dlg.close();
            dlg.remove();
            document.title=title;
            if (focus?.isConnected) focus.focus({preventScroll:true});
        }};
        stop();
        render(0);
        dlg.showModal();
    }
    return {active,button,open,route};
})();
