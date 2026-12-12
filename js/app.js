const C=window.LESSONS, R=window.RELEASES;
const L=C.flatMap((c,ci)=>c.lessons.map(l=>Object.assign(l,{ci}))), $=id=>document.getElementById(id);
const NOTE={gc:'Java 27: G1 is now the default on every machine size.',virtual:'Java 24: blocking inside synchronized no longer pins the carrier in nearly all cases.',run:'Java 11: java Main.java runs a single source file directly.',memory:'Java 27: object headers are compact by default, so heaps shrink a little.',ctor:'Java 25: statements may now come before super() or this().',loader:'Java 24 and later: ahead-of-time class loading can speed up startup.'};
let cur=0,step=0,timer=null,view='map',pos=0,done=new Set(),anim=0;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
try{done=new Set(JSON.parse(get('jdone')||'[]'))}catch(e){}
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const md=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
const hi=s=>String(s).split(/(\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])'|\b(?:abstract|boolean|break|case|catch|char|class|continue|default|do|double|else|enum|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|new|null|private|protected|public|record|return|sealed|static|super|switch|synchronized|this|throw|throws|true|false|try|var|void|volatile|while)\b)/m).map((t,i)=>{const e=esc(t);return i%2?`<span class="${t.startsWith('//')?'cm':/^["']/.test(t)?'st':'kw'}">${e}</span>`:e}).join('');

/* ---------- map ---------- */
function map(){
  const last=Math.max(0,L.findIndex(l=>l.id==get('jlast')));pos=last;
  const next=L.find(l=>!done.has(l.id))||L[0];
  $('view').innerHTML=`<h2>Ride Java from first program to the JVM</h2><p class="sub">Each station is one animated lesson. Nine lines, ${L.length} stations. Choose any stop and the train takes you there.</p><div class="row" style="margin-top:14px"><button class="go" id="resume">Next stop: ${esc(next.title)}</button><span class="mut">${done.size} of ${L.length} stations visited</span></div><div id="map"></div>`;
  $('resume').onclick=()=>ride(L.indexOf(next));
  const M=$('map'),W=M.clientWidth,per=W>900?6:W>620?4:2,pad=Math.min(70,W/(per*2)),dx=(W-pad*2)/(per-1),dy=128,top=40;
  const P=L.map((l,i)=>{const r=Math.floor(i/per),k=i%per;return{x:pad+dx*(r%2?per-1-k:k),y:top+r*dy,r}});
  const seg=i=>{const a=P[i],b=P[i+1];if(a.r==b.r)return`L${b.x} ${b.y}`;const out=a.x>W/2?1:-1,bx=Math.max(8,Math.min(W-8,a.x+out*(pad-6)));return`C${bx+out*30} ${a.y} ${bx+out*30} ${b.y} ${b.x} ${b.y}`};
  const H=P[P.length-1].y+90;
  let paths='';L.forEach((l,i)=>{if(i<L.length-1)paths+=`<path class="track" d="M${P[i].x} ${P[i].y} ${seg(i)}" style="stroke:var(--c${L[i+1].ci})"/>`});
  M.style.height=H+'px';
  M.innerHTML=`<svg width="${W}" height="${H}"><path id="route" fill="none" d="M${P[0].x} ${P[0].y} ${P.slice(1).map((_,i)=>seg(i)).join(' ')}"/>${paths}</svg>`+L.map((l,i)=>{
    const p=P[i],w=Math.min(dx-10,150),first=!i||L[i-1].ci!=l.ci;
    return`${first?`<span class="zone" style="left:${Math.max(0,Math.min(W-190,p.x-40))}px;top:${p.y-40}px;background:var(--c${l.ci})">${esc(C[l.ci].name)}</span>`:''}<button class="stop ${done.has(l.id)?'done':''}" data-i="${i}" style="left:${p.x}px;top:${p.y}px;border-color:var(--c${l.ci})" aria-label="${esc(l.title)}${done.has(l.id)?', visited':''}"></button><span class="lbl" style="left:${Math.max(0,Math.min(W-w,p.x-w/2))}px;top:${p.y+20}px;width:${w}px">${esc(l.title)}</span>`}).join('')+'<div id="train"></div>';
  const route=$('route'),len=route.getTotalLength(),at=[];
  let s=0;P.forEach(p=>{while(s<len){const q=route.getPointAtLength(s);if(Math.hypot(q.x-p.x,q.y-p.y)<5)break;s+=3}at.push(s)});
  const place=d=>{const q=route.getPointAtLength(d),n=route.getPointAtLength(Math.min(len,d+4)),o=route.getPointAtLength(Math.max(0,d-4));$('train').style.transform=`translate(${q.x}px,${q.y}px) rotate(${Math.atan2(n.y-o.y,n.x-o.x)}rad)`};
  place(at[pos]);
  M.onclick=e=>{const i=e.target.dataset.i;if(i===undefined)return;const from=at[pos],to=at[+i],id=++anim,t0=performance.now(),dur=still()?0:Math.min(1400,350+Math.abs(to-from)/4);
    const f=t=>{if(id!=anim||view!='map')return;const k=dur?Math.min(1,(t-t0)/dur):1,e2=k<.5?2*k*k:1-(2-2*k)**2/2;place(from+(to-from)*e2);k<1?requestAnimationFrame(f):ride(+i)};requestAnimationFrame(f)};
}

/* ---------- lesson ---------- */
const ride=(i,s=0)=>{step=s;const h='#'+L[i].id;if(location.hash==h)route();else location.hash=h};
function lesson(){
  const l=L[cur];put('jlast',l.id);
  const z=l.quiz,opts=z.o.map(o=>[o,Math.random()]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]);
  $('view').innerHTML=`<div style="--lc:var(--c${l.ci})">
  <div class="row"><span class="badge" style="color:var(--lc)">${esc(C[l.ci].name)} · station ${cur+1}</span><span class="badge mut">Code needs Java ${l.min}+</span></div>
  <h2 style="margin-top:6px">${esc(l.title)}</h2><p class="sub">${esc(l.summary)}</p>
  <div class="stage" id="board"></div>
  <div class="panel say"><div aria-live="polite"><h3 id="st"></h3><p id="sx"></p></div><div class="row"><button id="prev">Back</button><button id="play">Play</button><button id="next" class="go"></button></div></div>
  <div class="dots" id="dots"></div>
  <div class="two"><div class="panel"><div class="row" style="margin-bottom:10px"><h3 style="margin-right:auto">Main.java</h3><button id="run">Run</button><button id="copy">Copy</button></div><pre><code id="src" style="background:none;padding:0;font-size:13px">${hi(l.code)}</code></pre><pre id="out" hidden style="margin-top:8px;color:var(--str)"></pre></div>
  <div class="panel"><h3>Ticket check</h3><p>${md(z.q)}</p>${opts.map(o=>`<button class="opt" data-ok="${o[1]?1:0}">${md(o[0])}</button>`).join('')}<p id="why" style="margin-top:10px" aria-live="polite"></p>${NOTE[l.id]?`<p class="mut" style="margin-top:14px">${esc(NOTE[l.id])}</p>`:''}</div></div></div>`;
  $('view').querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const ok=b.dataset.ok=='1';b.classList.add(ok?'ok':'no');$('why').innerHTML=ok?'<b>Correct.</b> '+md(z.why):'<b>Not that one.</b> Try again.'});
  $('prev').onclick=()=>{stop();move(-1)};$('next').onclick=()=>{stop();move(1)};
  $('play').onclick=()=>{if(timer)return stop();if(step==l.steps.length-1){step=0;draw()}$('play').textContent='Pause';timer=setInterval(()=>{if(step<l.steps.length-1){step++;draw()}if(step==l.steps.length-1)stop()},4500)};
  $('dots').onclick=e=>{if(e.target.dataset.i){stop();step=+e.target.dataset.i;draw()}};
  $('run').onclick=()=>{const o=$('out');o.hidden=!o.hidden;o.textContent='';$('run').textContent=o.hidden?'Run':'Hide output';if(o.hidden)return;const t=l.out;if(still()){o.textContent=t;return}let n=0;const f=()=>{if(!o.isConnected||o.hidden)return;n+=2;o.textContent=t.slice(0,n);if(n<t.length)setTimeout(f,16)};f()};
  $('copy').onclick=()=>{const sel=()=>{const r=document.createRange();r.selectNodeContents($('src'));getSelection().removeAllRanges();getSelection().addRange(r);$('copy').textContent='Selected'};navigator.clipboard?navigator.clipboard.writeText(l.code).then(()=>$('copy').textContent='Copied',sel):sel()};
  draw();
}
const W=190,H=68,GX=92,GY=62;
function draw(){
  const l=L[cur],s=l.steps[step],set={};l.steps.slice(0,step+1).forEach(t=>Object.assign(set,t.set));
  const P={};l.nodes.forEach(n=>P[n[0]]={x:n[3]*(W+GX),y:n[4]*(H+GY),n});
  const all=Object.values(P),vw=Math.max(...all.map(p=>p.x))+W+80,vh=Math.max(...all.map(p=>p.y))+H+80,on=new Set(s.on);
  const edge=(p,dx,dy)=>{const t=Math.min((W/2+10)/Math.abs(dx||1e-9),(H/2+10)/Math.abs(dy||1e-9));return[p.x+W/2+dx*t,p.y+H/2+dy*t]};
  let lines='',pills='';
  s.link.forEach(([a,b,lab])=>{const A=P[a],B=P[b],dx=B.x-A.x,dy=B.y-A.y,[x1,y1]=edge(A,dx,dy),[x2,y2]=edge(B,-dx,-dy),d=`M${x1} ${y1}L${x2} ${y2}`;
    lines+=`<path class="edge" d="${d}" marker-end="url(#ah)"/><path class="ties" d="${d}"/>`+(still()?'':`<g><rect x="-11" y="-6" width="22" height="12" rx="5" fill="var(--hot)"/><animateMotion dur="1.7s" repeatCount="indefinite" rotate="auto" path="${d}"/></g>`);
    if(lab){const w=lab.length*6.7+12,mx=(x1+x2)/2,my=(y1+y2)/2;pills+=`<g class="pill"><rect x="${mx-w/2}" y="${my-10}" width="${w}" height="20" rx="4"/><text x="${mx}" y="${my+4}">${esc(lab)}</text></g>`}});
  let nodes='',tags='';
  all.forEach(({x,y,n})=>{const[id,label,sub]=n,lit=on.has(id);
    nodes+=`<g transform="translate(${x} ${y})"><g class="node ${lit?'on':on.size?'off':''}"><rect width="${W}" height="${H}" rx="22"/><text class="l" x="${W/2}" y="29">${esc(label)}</text><text class="u" x="${W/2}" y="50">${esc(set[id]??sub)}</text></g></g>`;
    if(s.note[id]){const t=s.note[id],w=t.length*6.7+14;tags+=`<g class="tag"><rect x="${x+W/2-w/2}" y="${y+H+4}" width="${w}" height="20" rx="4"/><text x="${x+W/2}" y="${y+H+18}">${esc(t)}</text></g>`}});
  $('board').innerHTML=`<svg viewBox="-40 -40 ${vw} ${vh}" style="max-width:${Math.round(vw*1.25)}px" role="img" aria-label="Diagram: ${esc(s.t)}"><defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--lc)"/></marker></defs>${nodes}${lines}${pills}${tags}</svg>`;
  const b=$('board'),f=P[s.on[0]];if(f&&b.scrollWidth>b.clientWidth)b.scrollLeft=(f.x+W/2+40)/vw*b.scrollWidth-b.clientWidth/2;
  $('st').textContent=`${step+1}. ${s.t}`;$('sx').innerHTML=md(s.x);
  $('dots').innerHTML=l.steps.map((t,i)=>`<button class="${i<=step?'f':''}" aria-label="Step ${i+1}" data-i="${i}"></button>`).join('');
  $('prev').disabled=!step&&!cur;
  const end=step==l.steps.length-1;$('next').textContent=!end?'Next step':cur<L.length-1?'Next station':'Back to map';
  if(end){done.add(l.id);put('jdone',JSON.stringify([...done]))}
}
function stop(){clearInterval(timer);timer=null;const p=$('play');if(p)p.textContent='Play'}
function move(d){const l=L[cur],t=step+d;
  if(t>=0&&t<l.steps.length){step=t;draw()}
  else if(d>0){if(cur<L.length-1){ride(cur+1);scrollTo(0,0)}else location.hash='map'}
  else if(cur>0)ride(cur-1,L[cur-1].steps.length-1);
}

/* ---------- releases ---------- */
let era=0,from=8,to=25;
function releases(){
  const vs=R.releases.map(r=>r[0]);
  $('view').innerHTML=`<h2>Release time machine</h2><p class="sub">The same program, written the way each Java version allows. Drag the lever and watch it change. Yellow marks lines that are new since the previous stop.</p>
  <div class="panel" style="margin-top:16px"><div class="row"><label for="lever"><h3 id="ename"></h3></label><span class="badge mut" id="elines"></span></div>
  <input id="lever" type="range" min="0" max="${R.timeline.length-1}" value="${era}" style="width:100%;margin:12px 0;accent-color:var(--hot)">
  <div class="row mut" style="justify-content:space-between;font:600 12px var(--mono)">${R.timeline.map(e=>`<span>${e.v}</span>`).join('')}</div>
  <p id="etext" style="margin:12px 0"></p><pre class="diff" id="ecode"></pre><p class="mut" id="enote" style="margin-top:8px;font-size:14px"></p></div>
  <h2 style="margin-top:38px">What do I gain by upgrading?</h2><p class="sub">Pick the version you are on and the one you are moving to. Large yellow rings are long-term support releases.</p>
  <div class="row" style="margin-top:12px"><label>From <select id="from">${vs.map(v=>`<option value="${v}">Java ${v}</option>`).join('')}</select></label><label>To <select id="to">${vs.map(v=>`<option value="${v}">Java ${v}</option>`).join('')}</select></label></div>
  <div class="line" id="line"></div><div id="feats"></div>`;
  const lever=()=>{era=+$('lever').value;const e=R.timeline[era],prev=era?new Set(R.timeline[era-1].code.split('\n').map(x=>x.trim())):null;
    const lines=e.code.split('\n');$('ename').textContent=e.name;$('elines').textContent=`${lines.filter(x=>x.trim()).length} lines`;$('etext').textContent=e.text;
    $('ecode').innerHTML=lines.map(x=>`<div class="${prev&&x.trim().length>1&&!prev.has(x.trim())?'new':''}">${hi(x)||' '}</div>`).join('');
    $('enote').textContent=e.tested?'Compiled and run for this release level. Prints circle 3, square 4.':'Not compiled here: no Java 25 compiler was available. Check it on your own JDK 25.'};
  $('lever').oninput=lever;lever();
  const show=()=>{
    $('from').value=from;$('to').value=to;
    $('line').innerHTML=R.releases.map(([v,d,lts])=>`<button class="yr ${lts?'lts':''} ${v>from&&v<=to?'in':''} ${v==from||v==to?'sel':''}" data-v="${v}" aria-label="Java ${v}, ${d}${lts?', long-term support':''}"><b>${v}</b><small>${d}</small></button>`).join('');
    const F=R.features.filter(f=>f.v>from&&f.v<=to);
    $('feats').innerHTML=F.length?`<h3 style="margin:14px 0">${F.length} changes between Java ${from} and Java ${to}</h3>`+F.map(f=>`<div class="panel" style="margin-bottom:12px"><div class="row"><span class="badge" style="color:var(--hot)">Java ${f.v}</span><h3>${esc(f.n)}</h3></div><p class="mut">${esc(f.w)}</p><div class="ba"><div><small>Before</small><pre>${hi(f.b)}</pre></div><div><small>Java ${f.v}${f.t?' · compiled':''}</small><pre>${hi(f.a)}</pre></div></div></div>`).join(''):'<p class="mut">Choose a "To" version that is newer than the "From" version.</p>';
  };
  $('from').onchange=e=>{from=+e.target.value;show()};$('to').onchange=e=>{to=+e.target.value;show()};
  $('line').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const v=+b.dataset.v;if(v<=from)from=v;else to=v;const x=$('line').scrollLeft;show();$('line').scrollLeft=x};
  show();
}

/* ---------- labs ---------- */
function labs(){
  $('view').innerHTML=`<h2>Break things on purpose</h2><p class="sub">Explore Java with interactive simulations. The examples describe Java behavior; they do not execute Java in your browser.</p>
  <div class="panel lab-modern"><div class="row"><span class="badge">Java 8+</span><h3>Stream pipeline</h3></div><p class="mut">Choose a filter and a transformation, then run the terminal operation to see the result.</p>
  <div class="row lab-controls"><label>Filter <select id="stream-filter"><option value="even">Even numbers</option><option value="odd">Odd numbers</option></select></label><label>Map <select id="stream-map"><option value="double">Double</option><option value="square">Square</option></select></label><button class="go" id="stream-run">Collect results</button></div>
  <pre id="stream-code"></pre><p id="stream-result" class="lab-result" aria-live="polite"></p></div>
  <div class="panel lab-modern"><div class="row"><span class="badge">Java 21+</span><h3>Virtual thread scheduler</h3></div><p class="mut">Compare two tasks in a simplified single-worker model. A virtual thread can release its carrier while waiting; a platform thread keeps its worker occupied.</p>
  <div class="row lab-controls"><label>Thread type <select id="thread-kind"><option value="virtual">Virtual threads</option><option value="platform">Platform thread pool</option></select></label><button class="go" id="thread-next">Next step</button><button id="thread-reset">Reset</button></div>
  <pre id="thread-code"></pre><div id="thread-stage" class="lab-stage" aria-live="polite"></div><p class="mut">This is one possible schedule, not a timing guarantee. Real carrier scheduling and blocking behavior vary.</p></div>
  <div class="panel lab-modern"><div class="row"><span class="badge">Java 21+</span><h3>Record patterns and switch</h3></div><p class="mut">Choose a value to see how a record pattern extracts its coordinates and a guard selects a case.</p>
  <div class="row lab-controls"><label>Input <select id="pattern-input"><option value="diagonal">Point(2, 2)</option><option value="other">Point(3, 1)</option><option value="null">null</option></select></label></div>
  <pre id="pattern-code"></pre><p id="pattern-result" class="lab-result" aria-live="polite"></p></div>
  <div class="panel" style="margin-top:18px"><h3>HashMap sorter</h3><p class="mut">Type a key and watch which bucket it lands in. Try <code>Aa</code> then <code>BB</code>. The hash is computed the way Java's String does it.</p>
  <div class="row" style="margin-top:10px"><input type="text" id="key" aria-label="Key" maxlength="12" value="Aa"><button class="go" id="putk">put(key)</button><button id="many">Add 4 random keys</button><button id="hclear">Clear</button></div><p id="hmsg" style="margin-top:10px" aria-live="polite"></p><div class="buckets" id="bks"></div></div>
  <div class="panel" style="margin-top:16px"><h3>You are the thread scheduler</h3><p class="mut">Two threads each run <code>count++</code> once. Choose who moves. Can you make an update disappear?</p>
  <div class="row" style="margin-top:10px"><button id="sync" aria-pressed="false">synchronized: off</button><button id="rreset">Reset</button></div><div class="thr" id="thr"></div><p id="rmsg" style="margin-top:10px" aria-live="polite"></p></div>
  <div class="panel" style="margin-top:16px"><h3>Garbage collector</h3><p class="mut">Click a reference line to cut it, then run the collector. D and E point at each other. Is that enough to keep them alive?</p>
  <div class="row" style="margin-top:10px"><button class="go" id="gcrun">Run GC</button><button id="gcreset">Reset</button></div><svg class="gc" id="gc" viewBox="0 0 640 300"></svg><p id="gmsg" aria-live="polite"></p></div>`;
  /* hashmap */
  let cap=8,keys=[],fresh='';
  const hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(Math.imul(31,h)+s.charCodeAt(i))|0;return h},idx=(k,c)=>(hash(k)^(hash(k)>>>16))&(c-1);
  const hd=()=>{$('bks').innerHTML=Array.from({length:cap},(_,i)=>`<div class="bk">[${i}]${keys.filter(k=>idx(k,cap)==i).map(k=>`<span class="${k==fresh?'fresh':''}">${esc(k)}</span>`).join('')}</div>`).join('')};
  const add=k=>{if(!k)return;if(keys.includes(k)){fresh=k;$('hmsg').textContent=`"${k}" is already there, so its value is replaced. Size stays ${keys.length}.`;return hd()}
    const i=idx(k,cap),hit=keys.some(x=>idx(x,cap)==i);keys.push(k);fresh=k;let m=`"${k}" hashCode ${hash(k)} → bucket ${i}${hit?' (collision, chained)':''}.`;
    if(keys.length>cap*.75){cap*=2;m+=` Size ${keys.length} passed 75% of capacity, so the table doubled to ${cap} and every key was placed again.`}$('hmsg').textContent=m;hd()};
  $('putk').onclick=()=>add($('key').value);$('key').onkeydown=e=>{if(e.key=='Enter')add($('key').value)};
  $('many').onclick=()=>{for(let i=0;i<4&&keys.length<40;i++)add(Math.random().toString(36).slice(2,5))};
  $('hclear').onclick=()=>{cap=8;keys=[];fresh='';$('hmsg').textContent='Starting with 8 buckets here (a real HashMap starts with 16).';hd()};hd();
  /* race */
  let count,T,lock,sync=false;
  const ops=['read count','add 1','write count'];
  const rd=()=>{const t=i=>`<div class="box"><b>Thread ${'AB'[i]}</b><ol>${ops.map((o,k)=>`<li class="${T[i].pc==k?'at':''}">${o}</li>`).join('')}</ol><p class="mut">local: ${T[i].r??'-'}</p><button data-t="${i}" ${T[i].pc==3||(sync&&lock!==null&&lock!=i)?'disabled':''}>${T[i].pc==3?'Finished':sync&&lock!==null&&lock!=i?'Blocked':'Step '+'AB'[i]}</button></div>`;
    $('thr').innerHTML=t(0)+`<div><div class="mut">count</div><div class="big">${count}</div></div>`+t(1);
    $('rmsg').textContent=T[0].pc==3&&T[1].pc==3?(count==2?'count is 2. Both updates survived. Now reset and interleave the reads.':'count is 1. One update was lost. That is a race condition.'):''};
  const rr=()=>{count=0;lock=null;T=[{pc:0,r:null},{pc:0,r:null}];rd()};
  $('thr').onclick=e=>{const i=e.target.dataset.t;if(i===undefined)return;const t=T[+i];if(sync)lock=+i;if(t.pc==0)t.r=count;else if(t.pc==1)t.r++;else count=t.r;t.pc++;if(t.pc==3)lock=null;rd()};
  $('rreset').onclick=rr;$('sync').onclick=()=>{sync=!sync;$('sync').setAttribute('aria-pressed',sync);$('sync').textContent='synchronized: '+(sync?'on':'off');rr()};rr();
  /* gc */
  const N={root:[60,150,'Stack'],A:[210,80,'A'],B:[370,50,'B'],C:[520,90,'C'],D:[300,230,'D'],E:[470,230,'E']};
  let E,dead,live;
  const gd=()=>{$('gc').innerHTML=E.map(([a,b],i)=>{const[x1,y1]=N[a],[x2,y2]=N[b],o=a=='E'&&b=='D'?14:a=='D'&&b=='E'?-14:0;return`<line data-e="${i}" x1="${x1}" y1="${y1+o}" x2="${x2}" y2="${y2+o}"><title>Cut ${a} to ${b}</title></line>`}).join('')+Object.entries(N).map(([k,[x,y,t]])=>`<g class="${live.has(k)?'live':''} ${dead.has(k)?'dead':''}"><circle cx="${x}" cy="${y}" r="${k=='root'?40:32}"/><text x="${x}" y="${y+6}">${t}</text></g>`).join('')};
  const gr=()=>{E=[['root','A'],['A','B'],['B','C'],['A','D'],['D','E'],['E','D']];dead=new Set;live=new Set;$('gmsg').textContent='Everything is reachable from the stack.';gd()};
  $('gc').onclick=e=>{const l=e.target.closest('line');if(!l)return;const[a,b]=E.splice(+l.dataset.e,1)[0];live=new Set;$('gmsg').textContent=`Cut ${a} → ${b}. Nothing is reclaimed until the collector runs.`;gd()};
  $('gcrun').onclick=()=>{live=new Set(['root']);let q=['root'];while(q.length){const n=q.pop();E.forEach(([a,b])=>{if(a==n&&!live.has(b)&&!dead.has(b)){live.add(b);q.push(b)}})}
    const gone=Object.keys(N).filter(k=>!live.has(k)&&!dead.has(k));gone.forEach(k=>dead.add(k));E=E.filter(([a,b])=>!dead.has(a)&&!dead.has(b));$('gmsg').textContent=gone.length?`Collected ${gone.join(', ')}. No path from the stack reached ${gone.length>1?'them':'it'}.`:'Nothing to collect. Cut a reference first.';gd()};
  $('gcreset').onclick=gr;gr();
  /* streams */
  const streamDraw=()=>{
    const even=$('stream-filter').value=='even',square=$('stream-map').value=='square';
    $('stream-code').textContent=`List<Integer> result = Arrays.asList(1, 2, 3, 4, 5, 6).stream()\n    .filter(n -> n % 2 == ${even?0:1})\n    .map(n -> ${square?'n * n':'n * 2'})\n    .collect(Collectors.toList());`;
    $('stream-result').textContent='Pipeline ready. Nothing is evaluated until the terminal operation runs.';
  };
  $('stream-filter').onchange=streamDraw;$('stream-map').onchange=streamDraw;
  $('stream-run').onclick=()=>{
    const even=$('stream-filter').value=='even',square=$('stream-map').value=='square';
    const result=[1,2,3,4,5,6].filter(n=>n%2==(even?0:1)).map(n=>square?n*n:n*2);
    $('stream-result').textContent=`Collected: [${result.join(', ')}]`;
  };streamDraw();
  /* virtual threads */
  let threadStep=0;
  const threadDraw=()=>{
    const virtual=$('thread-kind').value=='virtual';
    $('thread-code').textContent=`try (var executor = Executors.${virtual?'newVirtualThreadPerTaskExecutor()':'newFixedThreadPool(1)'}) {\n    executor.submit(() -> {\n        Thread.sleep(1000); // blocking work\n        return "A done";\n    });\n    executor.submit(() -> System.out.println("B runs"));\n}`;
    const steps=virtual?[
      'Ready: A and B are submitted; the carrier is available.',
      'A starts and waits on sleep. Its carrier can run another virtual thread.',
      'B runs on the available carrier while A is waiting.',
      'A resumes when its wait ends; both tasks can finish.'
    ]:[
      'Ready: A and B are submitted to a pool with one platform thread.',
      'A starts and waits on sleep. The pool worker remains occupied.',
      'A resumes and finishes; B is still queued.',
      'The worker is free, so B runs and finishes.'
    ];
    $('thread-stage').textContent=`Step ${threadStep+1} of ${steps.length}: ${steps[threadStep]}`;
    $('thread-next').disabled=threadStep==steps.length-1;
  };
  $('thread-kind').onchange=()=>{threadStep=0;threadDraw()};
  $('thread-next').onclick=()=>{threadStep++;threadDraw()};
  $('thread-reset').onclick=()=>{threadStep=0;threadDraw()};threadDraw();
  /* record patterns */
  $('pattern-code').textContent=`record Point(int x, int y) {}\n\nString describe(Point p) {\n    return switch (p) {\n        case null -> "no point";\n        case Point(int x, int y) when x == y -> "on diagonal: " + x;\n        case Point(int x, int y) -> "off diagonal: " + x + ", " + y;\n    };\n}`;
  const patternDraw=()=>{
    const results={diagonal:'on diagonal: 2',other:'off diagonal: 3, 1',null:'no point'};
    $('pattern-result').textContent=`Result: ${results[$('pattern-input').value]}`;
  };
  $('pattern-input').onchange=patternDraw;patternDraw();
}

/* ---------- router ---------- */
function route(){
  stop();anim++;const h=location.hash.slice(1),i=L.findIndex(l=>l.id==h);
  view=i>=0?'lesson':h=='releases'||h=='labs'?h:'map';
  if(i>=0){cur=i;step=Math.min(step,L[i].steps.length-1);lesson()}else({map,releases,labs})[view]();
  document.querySelectorAll('header [data-go]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.go==view));
}
document.querySelector('header').onclick=e=>{const g=e.target.dataset.go;if(g){if(location.hash=='#'+g)route();else location.hash=g}};
$('theme').onclick=()=>{const r=document.documentElement,d=r.dataset.theme?r.dataset.theme=='dark':!matchMedia('(prefers-color-scheme:light)').matches;r.dataset.theme=d?'light':'dark'};
document.addEventListener('keydown',e=>{if(view!='lesson'||/INPUT|SELECT/.test(e.target.tagName)||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key=='ArrowRight'){stop();move(1)}if(e.key=='ArrowLeft'){stop();move(-1)}});
addEventListener('hashchange',()=>{route();step=0;scrollTo(0,0)});
let rw=innerWidth,rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(view=='map'&&innerWidth!=rw){rw=innerWidth;map()}},200)});
route();step=0;
