{
const $=s=>document.querySelector(s), el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rich=s=>esc(s).replace(/\x02/g,'<b>').replace(/\x03/g,'</b>');
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const X=o=>(o-124)*809.02, Y=a=>(44-a)*1000;
const WD={일:'일요일',월:'월요일',화:'화요일',수:'수요일',목:'목요일',금:'금요일',토:'토요일'};
const dayOf=n=>TRIP.find(d=>d.d===n);

/* ───── 지도에 쓰는 자료 ───── */
const CITY=[ // 전체 지도에 세우는 도시
 {n:'인천',t:'12일 출발',i:'home',p:[126.43,37.47],go:12},{n:'나가사키',t:'12일',i:'ship0',p:[129.87,32.76],go:12},
 {n:'이마리',t:'13일',i:'pot',p:[129.88,33.26],go:13},{n:'크루즈',t:'14일 밤',i:'ship',p:[132.9,34.1],go:14},
 {n:'교토',t:'15·16일',i:'temple',p:[135.76,35.01],go:16},
 {n:'가나자와',t:'17일',i:'stonelamp',p:[136.65,36.56],go:17},{n:'도쿄',t:'18~20일',i:'tower',p:[139.75,35.69],go:18},
 {n:'센다이',t:'21일',i:'pine',p:[140.88,38.26],go:21}];
const FERRY=[[130.999,33.87],[131.2,33.97],[131.6,33.8],[132.2,33.86],[132.75,34.02],[133.05,34.15],[133.5,34.23],[133.85,34.38],[134.35,34.46],[134.75,34.5],[135.02,34.6],[135.22,34.56],[135.39,34.511]];
const LEGS={
0:[['plane',[[126.43,37.47],[127.6,34.6],[129.914,32.917]]],
   ['bus',[[129.914,32.917],[130.035,32.85],[129.87,32.76],[130.0,33.05],[129.89,33.19],[129.88,33.27],[129.87,33.53],[130.02,33.43],[130.36,33.58],[130.75,33.85],[130.999,33.87]]],
   ['ship',FERRY],
   ['bus',[[135.39,34.511],[135.53,34.685],[135.81,34.89],[135.76,35.01],[136.27,35.35],[136.1,35.7],[136.2,36.08],[136.65,36.56],[137.2,36.3],[137.95,36.2],[138.6,35.7],[139.3,35.68],[139.75,35.69],[139.95,36.4],[140.4,37.3],[140.5,37.9],[141.1,38.75],[140.88,38.26]]],
   ['plane',[[140.917,38.14],[136.5,40.2],[130.5,39.6],[126.43,37.47]]]]};
// 가까이 몰린 곳이 잘 보이게 확대해서 맞출 장소. 나머지는 지도 가장자리에 세운다
const FOCUS={12:['평화공원','희생자 추도비','글로버 가든','루크플라자호텔'],13:['이삼평 묘소','도잔신사','이시바신사','오카와치야마','상생교','이마리그랜드호텔'],
 17:['가나자와성','윤봉길 의사 암장지','아나크라운플라자','모리모토역'],18:['니주바시','사쿠라다몬','히비야공원','이치가야 위령탑'],19:['후세 다쓰지 묘소','릿쿄대학','선샤인시티프린스호텔','순난자 추도비','도젠지','요코하마'],
 20:['우에노공원','국립서양미술관','도쿄도미술관']};
const EDGE={12:{in:['plane',-150,-75]},14:{out:['ship',170,-40]},15:{in:['ship',-150,70]},21:{in:['bus',-60,190]}}; // 화면 밖에서 들어오거나 나가는 길
const MODE={22:['plane']};
const FIT={0:[126.3,31.1,141.2,40.3],22:[126.3,35.0,141.2,40.3]}; // 나머지 날은 장소에 맞춤
const RIVER=[['가모강',[[135.745,35.25],[135.752,35.12],[135.7535,35.075],[135.7615,35.05],[135.7715,35.03],[135.7712,35.009],[135.7718,35.0037],[135.768,34.996],[135.7672,34.9893],[135.7625,34.97],[135.748,34.95],[135.738,34.935]]],
 ['가쓰라강',[[135.5,35.03],[135.58,35.02],[135.655,35.03],[135.6778,35.0125],[135.687,35.0],[135.71,34.981],[135.72,34.955],[135.738,34.935],[135.69,34.885]]],
 ['우지강',[[135.9,34.98],[135.905,34.945],[135.87,34.9],[135.822,34.88],[135.807,34.893],[135.79,34.92],[135.769,34.928],[135.735,34.91],[135.69,34.885],[135.64,34.815],[135.54,34.735],[135.505,34.71],[135.44,34.685]]],
 ['아라카와강',[[139.63,35.82],[139.72,35.785],[139.79,35.755],[139.826,35.727],[139.842,35.69],[139.853,35.645]]]];
const BIWA=[[136.1,35.505],[136.17,35.49],[136.235,35.4],[136.265,35.36],[136.235,35.28],[136.14,35.225],[136.07,35.17],[135.97,35.12],[135.94,35.07],[135.915,35.02],[135.9,34.99],[135.872,35.01],[135.885,35.06],[135.92,35.12],[135.94,35.2],[136.0,35.27],[136.045,35.33],[136.05,35.4],[136.085,35.46]];
const FUJI='<svg width="64" height="46" viewBox="0 0 64 46"><path d="M2 45L25 9q7-7 14 0l23 36z" fill="#6fa3cf"/><path d="M25 9q7-7 14 0l8 13-5-1-4 5-6-5-6 5-4-5-5 1z" fill="#fff"/><path d="M39 9l23 36H44z" fill="#4a7fc1" opacity=".35"/></svg>';
const WHALE='<svg width="82" height="60" viewBox="0 0 82 60"><path d="M30 14q-1-9-8-10M31 14q2-9 9-10" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M8 36q0-18 26-18 24 0 30 16 6-2 6-10-7 0-8-7 8 0 11 5 4-5 9-3-1 8-8 9-1 16-14 21-28 7-43 0Q8 45 8 36z" fill="#4a7fc1"/><path d="M9 40q18 10 47 8-12 6-26 5Q11 52 9 40z" fill="#fff"/><circle cx="21" cy="35" r="2.400" fill="#22345a"/><circle cx="16" cy="40" r="3" fill="#ff9fb0"/><path d="M2 55q6-5 13 0t13 0 13 0 13 0 13 0 13 0" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/></svg>';
const CLOUD='<svg width="86" height="42" viewBox="0 0 86 42"><path d="M18 40a13 13 0 0 1 1-26 20 20 0 0 1 37-4 15 15 0 0 1 13 30z" fill="#fff" opacity=".92"/></svg>';
const DECO=[ // [내용, 경도, 위도, 어디에서 보이나(all: 전체 지도, day: 날짜 지도, 둘 다: *)]
 ['<div class="t">동해</div>',133.6,38.5,'all'],['<div class="t">태평양</div>',138.4,33.0,'all'],['<div class="t s">독도</div>',131.87,37.42,'all'],
 [FUJI,138.73,35.36,'all'],[WHALE,134.6,31.2,'all'],[CLOUD,132.2,40.9,'all'],
 ['<div class="t s">비와호</div>',136.1,35.3,'day'],['<div class="t s">가모강</div>',135.7705,35.0165,'day'],['<div class="t s">우지강</div>',135.775,34.925,'day'],['<div class="t s">가쓰라강</div>',135.7,34.992,'day'],
 ['<div class="t">세토내해</div>',131.3,33.95,'day'],['<div class="t">오사카만</div>',135.32,34.58,'day'],['<div class="t">도쿄만</div>',139.86,35.55,'day'],['<div class="t">동해</div>',136.2,36.45,'day'],['<div class="t">오무라만</div>',129.86,32.95,'day'],['<div class="t">태평양</div>',141.3,37.2,'day'],
 [FUJI,138.73,35.36,'day']];

/* ───── 지도 그리기 ───── */
const reader=$('#reader'),hello=$('#hello'),map=$('#map'),land=$('#land'),route=$('#route'),over=$('#over'),deco=$('#deco'),car=$('#car');
const smooth=(p,close)=>{const n=p.length,g=i=>close?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];let d=`M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
 for(let i=0;i<(close?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2),k=6.5;d+=`C${[b[0]+(c[0]-a[0])/k,b[1]+(c[1]-a[1])/k,c[0]-(e[0]-b[0])/k,c[1]-(e[1]-b[1])/k,c[0],c[1]].map(v=>v.toFixed(1)).join(' ')}`}return d+(close?'Z':'')};
const TINT=['#d3ecb6','#e3f3c4','#c4e5b4','#eef6cc'];
{ const t=['','','',''];MAP.pref.forEach(([n,d],i)=>t[i%4]+=d);
  land.innerHTML=MAP.other.map(([n,d])=>`<path d="${d}" fill="${n==='South Korea'?'#ffe3d3':'#eef0ea'}"/>`).join('')
  +t.map((d,i)=>`<path d="${d}" fill="${TINT[i]}" stroke="#fff" stroke-width="1.300"/>`).join('')
  +`<path d="${smooth(BIWA.map(([o,a])=>[X(o),Y(a)]),true)}" fill="#8ed3e6"/>`
  +`<g id="near" style="opacity:0;transition:opacity .3s"><path d="${MAP.inner}" fill="none" stroke="#fff" stroke-width="1.800"/>${RIVER.map(([n,p])=>`<path d="${smooth(p.map(([o,a])=>[X(o),Y(a)]))}" fill="none" stroke="#8ed3e6" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>`
  +`<circle cx="${X(131.867)}" cy="${Y(37.241)}" r="70" fill="#ffe3d3"/>`; }
deco.innerHTML=DECO.map(d=>`<div style="opacity:0">${d[0]}</div>`).join('');
let W=390,H=430,cam=null,cur=null,job=0;
const size=()=>{const r=map.getBoundingClientRect();W=r.width;H=r.height};
const px=([o,a])=>{const s=W/cam.w;return[(X(o)-cam.x)*s+W/2,(Y(a)-cam.y)*s+H/2]};
function draw(){const h=cam.w*H/W;land.setAttribute('viewBox',`${cam.x-cam.w/2} ${cam.y-h/2} ${cam.w} ${h}`)}
function placeDeco(k){[...deco.children].forEach((e,i)=>{const[,o,a,m]=DECO[i],[x,y]=px([o,a]);const on=(k===0||k===22?m==='all':m==='day')&&x>20&&x<W-20&&y>20&&y<H-20;
  e.style.opacity=on?1:0;e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`})}
const pinsOf=k=>k===0?CITY.map(c=>({n:c.n,t:c.t,i:c.i,p:c.p,go:'#d'+c.go})):
  merged(dayOf(k).s.map((s,j)=>({n:s.s||s.n,i:s.i,p:s.p,calm:s.calm,alt:s.alt,no:j,go:s.r?`#p${k}-${j}`:''})).filter(q=>q.p&&q.i!=='bus')).map((c=>q=>({...q,k:q.alt?c:++c}))(0));
function merged(list){ // 같은 자리에 두 번 가는 곳(호텔 등)은 핀 하나로
  const out=[];for(const q of list){const m=out.find(o=>Math.abs(o.p[0]-q.p[0])<1e-4&&Math.abs(o.p[1]-q.p[1])<1e-4);if(!m)out.push(q)}return out}
function fit(k){size();const top=k?66:52,side=k?66:34,bot=k?112:44;let b=FIT[k];
  if(!b){const p=pinsOf(k).filter(q=>!FOCUS[k]||FOCUS[k].includes(q.n)).map(q=>q.p);b=[Math.min(...p.map(q=>q[0])),Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[0])),Math.max(...p.map(q=>q[1]))]}
  const x0=X(b[0]),x1=X(b[2]),y0=Y(b[3]),y1=Y(b[1]),w=Math.max(x1-x0,30),h=Math.max(y1-y0,30);
  const s=Math.min((W-2*side)/w,(H-top-bot)/h);return{w:W/s,x:(x0+x1)/2,y:(y0+y1)/2+((bot-top)/2)/s}}
const UP=32; // 핀 동그라미 가운데에서 위쪽 끝까지
function spread(els,block,lift){ // 화살표가 들어갈 틈을 넉넉히 두고, 안 되면 조금씩 좁힌다
  let r;for(const g of lift?[[10,7]]:[[52,40],[40,30],[30,22],[20,14],[10,7]]){r=place(els,block,lift,g);if(r.ok)break}return r.B}
function place(els,block,lift,gap){ // 핀이 겹치지 않게 밀어 주기. 여러 번 해 보고 가장 덜 겹치고 덜 움직인 것을 고른다
  const mk=()=>els.map(e=>({a:[Math.max(e.box.w/2+6,Math.min(W-e.box.w/2-6,e.a[0])),Math.max(UP+8,Math.min(H-e.box.h+4,e.a[1]))-lift],w:e.box.w+gap[0],u:UP+gap[1]-7,d:e.box.h-24+7,m:gap[0]/2}));
  const lim=b=>{const h=b.w/2-b.m+5;b.x=Math.max(h+4,Math.min(W-h-4,b.x));b.y=Math.max(UP+5,Math.min(H-b.d-14,b.y))};
  const over=(p,q)=>{const ox=(p.w+q.w)/2-Math.abs(p.x-q.x),oy=Math.min(p.y+p.d,q.y+q.d)-Math.max(p.y-p.u,q.y-q.u);return ox>0&&oy>0?[ox,oy]:null};
  const push=(p,q)=>{const o=over(p,q);if(!o)return;const pc=p.y+(p.d-p.u)/2,qc=q.y+(q.d-q.u)/2;if(o[0]*p.g<o[1]){const s=p.x<q.x?-1:1;if(q.fix)p.x+=s*o[0];else{p.x+=s*o[0]/2;q.x-=s*o[0]/2}}else{const s=pc<qc?-1:1;if(q.fix)p.y+=s*o[1];else{p.y+=s*o[1]/2;q.y-=s*o[1]/2}}};
  let best=null,bs=1e18,bad=1,seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let t=0;t<60;t++){const B=mk(),g=[1,.6,1.6,.35][t%4],j=t<4?1:18+t;for(const b of B){b.g=g;b.x=b.a[0]+(rnd()-.5)*j;b.y=b.a[1]+(rnd()-.5)*j}
    for(let n=0;n<260;n++){const pull=n<170?.035:0;for(let i=0;i<B.length;i++){const b=B[i];b.x+=(b.a[0]-b.x)*pull;b.y+=(b.a[1]-b.y)*pull;for(let k=i+1;k<B.length;k++)push(b,B[k]);for(const f of block)push(b,f);lim(b)}}
    let s=0,o1=0;B.forEach((b,i)=>{s+=Math.pow(Math.hypot(b.x-b.a[0],b.y-b.a[1]),1.5);for(let k=i+1;k<B.length;k++){const o=over(b,B[k]);if(o&&o[0]>1.5&&o[1]>1.5){o1++;s+=3e4+o[0]*o[1]*40}}for(const f of block){const o=over(b,f);if(o&&o[0]>1.5&&o[1]>1.5){o1++;s+=1e4+o[0]*o[1]*10}}});
    for(let i=0;i<B.length;i++)for(let k=i+1;k<B.length;k++){const ax=els[i].a[0]-els[k].a[0],ay=els[i].a[1]-els[k].a[1],bx=B[i].x-B[k].x,by=B[i].y-B[k].y;if(Math.abs(ay)>=Math.abs(ax)?(Math.abs(ay)>5&&ay*by<0):(Math.abs(ax)>5&&ax*bx<0))s+=900} // 동서남북이 뒤집히지 않게
    if(!lift)for(let i=0;i<B.length-1;i++)for(let k=i+2;k<B.length-1;k++){const c=[B[i],B[i+1],B[k],B[k+1]].map(b=>[b.x,b.y]);if(cross(...c))s+=700}
    if(s<bs){bs=s;best=B;bad=o1}}
  for(const b of best){b.w-=gap[0]-10;b.u=UP}
  return{B:best,ok:!bad}}
const cross=(a,b,c,d)=>{const o=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0};
function arrows(k,P,block){ // 핀에서 다음 핀으로 가는 휘어진 화살표. 다른 핀을 되도록 피해서 간다
  const inside=(b,x,y,m=0)=>Math.abs(x-b.x)<b.w/2-5+m&&y>b.y-b.u-m&&y<b.y+b.d-5+m, circ=(b,x,y)=>Math.hypot(x-b.x,y-b.y)<33||(Math.abs(x-b.x)<b.w/2-2&&y>b.y+18&&y<b.y+b.d);
  const seg=[],done=[];const pair=[];pins.forEach((q,i)=>{if(q.alt)return;let n=pins.findIndex((r,j)=>j>i&&!r.alt);if(n>0){pair.push([i,n]);for(let j=i+1;j<n;j++)pair.push([j,n])}});
  const e=EDGE[k]||{},ghost=(b,o)=>({x:b.x+o[1],y:b.y+o[2],w:0,u:0,d:0,g:1});const L=pair.map(([i,n],x)=>[P[i],P[n],(MODE[k]||[])[x]||'bus',i,n]);
  if(e.in)L.unshift([ghost(P[0],e.in),P[0],e.in[0],-1,0]);if(e.out)L.push([P[P.length-1],ghost(P[P.length-1],e.out),e.out[0],P.length-1,-1]);
  for(const[A,B,m,i,n]of L){const dx=B.x-A.x,dy=B.y-A.y,len=Math.hypot(dx,dy)||1;let bc=1e9,bp=null;
    for(const f of[.14,-.14,.28,-.28,.45,-.45,.65,-.65,.9,-.9,1.2,-1.2]){const c=[A.x+dx/2-dy*f,A.y+dy/2+dx*f],pt=[];for(let u=0;u<=40;u++){const t=u/40,v=1-t;pt.push([v*v*A.x+2*v*t*c[0]+t*t*B.x,v*v*A.y+2*v*t*c[1]+t*t*B.y])}
      let s=Math.abs(f)*len*.10+Math.abs(f)*14;for(const q of P)if(q!==A&&q!==B)for(const p of pt)if(inside(q,p[0],p[1],5))s+=16;
      if(i>=0&&n>=0)for(const p of pt){if(p[0]<8||p[0]>W-8||p[1]<8||p[1]>H-18)s+=14;for(const f of block)if(Math.abs(p[0]-f.x)<f.w/2&&Math.abs(p[1]-f.y)<f.u)s+=14}for(const d of done)for(let a=2;a<38;a+=3)for(let b=2;b<38;b+=3)if(cross(pt[a],pt[a+3]||pt[40],d[b],d[b+3]||d[40]))s+=60;
      if(s<bc){bc=s;bp={c,pt}}}
    done.push(bp.pt);const fine=[];for(let u=0;u<=160;u++){const t=u/160,v=1-t;fine.push([v*v*A.x+2*v*t*bp.c[0]+t*t*B.x,v*v*A.y+2*v*t*bp.c[1]+t*t*B.y])}
    let s0=0,s1=160;if(i>=0)while(s0<150&&circ(A,...fine[s0]))s0++;if(n>=0)while(s1>s0+6&&circ(B,...fine[s1]))s1--;s1=Math.max(s0+4,s1-1);
    const vis=fine.slice(s0,s1+1),z=vis[vis.length-1],y=vis[Math.max(0,vis.length-7)],ang=Math.atan2(z[1]-y[1],z[0]-y[0])*180/Math.PI;
    seg.push({m,i,n,pt:bp.pt,d:`M${A.x.toFixed(1)} ${A.y.toFixed(1)}Q${bp.c.map(v=>v.toFixed(1)).join(' ')} ${B.x.toFixed(1)} ${B.y.toFixed(1)}`,v:'M'+vis.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L'),tip:n>=0?[z[0],z[1],ang]:null})}
  return seg}
let pins=[],legs=[],raf=0;
function layout(k){ // 핀과 길을 화면 좌표로
  size();draw();placeDeco(k);
  over.innerHTML='';pins=pinsOf(k).map((q,i)=>{const e=el('div','pin wait'+(q.calm?' calm':''));
    e.innerHTML=`<${q.go?'button':'span'}><span class="c">${svgIcon(q.i)}${k?`<i>${q.k}</i>`:''}</span><span class="l">${esc(q.n)}${q.t?`<small>${esc(q.t)}</small>`:''}</span></${q.go?'button':'span'}>`;
    if(q.go){e.firstChild.onclick=()=>go(q.go);e.firstChild.setAttribute('aria-label',q.n+(k?' 이야기 보기':' 가는 날 보기'))}
    over.append(e);const r=e.firstChild.getBoundingClientRect();return{...q,e,a:px(q.p),box:{w:r.width,h:r.height}}});
  const block=[];const m=map.getBoundingClientRect();for(const b of [$('#dday'),$('#mapbtn')])if(!b.hidden){const r=b.getBoundingClientRect();block.push({x:r.left-m.left+r.width/2,y:r.top-m.top+r.height/2,w:r.width+8,u:r.height/2+4,d:r.height/2+4,fix:1,a:[0,0]})}
  const pos=spread(pins,block,k?0:34);
  [...deco.children].forEach(e=>{if(!e.firstChild.classList?.contains('t')||e.style.opacity!=='1')return;const r=e.getBoundingClientRect(),x=r.left-m.left+r.width/2,y=r.top-m.top+r.height/2;if(pos.some(b=>Math.abs(b.x-x)<(b.w+r.width)/2&&y+r.height/2>b.y-b.u&&y-r.height/2<b.y+b.d)||block.some(b=>Math.abs(b.x-x)<(b.w+r.width)/2&&Math.abs(b.y-y)<b.u+r.height/2))e.style.opacity=0});
  const COL={bus:'#e8416a',ship:'#2f73b8',plane:'#d98a10'};legs=k?arrows(k,pos,block):LEGS[0].map(([m,p])=>{const d=smooth(p.map(px));return{m,d,v:d}});
  if(k)[...deco.children].forEach(e=>{if(!e.firstChild.classList?.contains('t')||e.style.opacity!=='1')return;const r=e.getBoundingClientRect(),x=r.left-m.left,y=r.top-m.top;if(legs.some(l=>l.pt.some(p=>p[0]>x-6&&p[0]<x+r.width+6&&p[1]>y-6&&p[1]<y+r.height+6)))e.style.opacity=0});
  let svg='<defs>'+legs.map((l,i)=>`<mask id="mk${i}" maskUnits="userSpaceOnUse" x="-900" y="-900" width="4000" height="4000"><path class="mk" d="${l.d}" fill="none" stroke="#fff" stroke-width="18"/></mask>`).join('')+'</defs>';
  svg+=legs.map((l,i)=>`<g mask="url(#mk${i})"><path d="${l.v}" fill="none" stroke="#fff" stroke-width="${k?10:8}" stroke-linecap="round" stroke-linejoin="round"/><path d="${l.v}" fill="none" stroke="${COL[l.m]}" stroke-width="${k?5:4}" stroke-linecap="round" stroke-dasharray="${l.m==='bus'?(k?'':'9 8'):'1 9'}"/></g>`).join('');
  if(k)svg+=legs.map(l=>`<g class="tip" style="opacity:0;transition:opacity .2s">${l.tip?`<path d="M4 0L-15 -11L-10 0L-15 11Z" transform="translate(${l.tip[0].toFixed(1)} ${l.tip[1].toFixed(1)}) rotate(${l.tip[2].toFixed(1)})" fill="${COL[l.m]}" stroke="#fff" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"/>`:''}</g>`).join('');
  else svg+=pins.map((q,i)=>{const d=`M${q.a[0]} ${q.a[1]}L${pos[i].x} ${pos[i].y+(pos[i].y<q.a[1]?20:-20)}`;return`<g class="st" style="opacity:0;transition:opacity .25s"><path d="${d}" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="${d}" stroke="#f0506e" stroke-width="3" stroke-linecap="round"/><circle cx="${q.a[0]}" cy="${q.a[1]}" r="6" fill="#f0506e" stroke="#fff" stroke-width="2.500"/></g>`}).join('');
  route.innerHTML=svg;const mk=[...route.querySelectorAll('.mk')],st=[...route.querySelectorAll('.st')],tp=[...route.querySelectorAll('.tip')];
  legs.forEach((l,i)=>{l.p=mk[i];l.L=l.p.getTotalLength();l.g=tp[i];l.p.style.strokeDasharray=`${l.L} ${l.L+40}`});const T=legs.reduce((s,l)=>s+l.L,0);
  pins.forEach((q,i)=>{q.st=st[i];q.e.style.transform=`translate(${pos[i].x.toFixed(1)}px,${pos[i].y.toFixed(1)}px)`;let acc=0;
    if(k){q.f=0;for(const l of legs){if(l.i===i){q.f=acc/T;break}acc+=l.L;if(l.n===i){q.f=acc/T;break}}return}
    let best=1e9;for(const l of legs){for(let d=0;d<=l.L;d+=Math.max(3,l.L/160)){const p=l.p.getPointAtLength(d),D=Math.hypot(p.x-q.a[0],p.y-q.a[1]);if(D<best-1.5){best=D;q.f=(acc+d)/T}}acc+=l.L}})}
function show(q){if(!q.e.classList.contains('wait'))return;q.e.classList.remove('wait');q.e.classList.add('pop');if(q.st)q.st.style.opacity=1}
function setCar(m,x,y,flip){if(car.dataset.m!==m){car.dataset.m=m;car.innerHTML=svgIcon(m)}car.hidden=false;car.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scaleX(${flip?-1:1})`}
function frame(f){const T=legs.reduce((s,l)=>s+l.L,0);let left=f*T;legs.forEach((l,i)=>{const d=Math.max(0,Math.min(l.L,left));l.p.style.strokeDashoffset=l.L-d;if(l.g)l.g.style.opacity=left>=l.L-3?1:0;
   if(left>=0&&(left<=l.L||i===legs.length-1)){const a=l.p.getPointAtLength(d),b=l.p.getPointAtLength(Math.min(l.L,d+4)),c=l.p.getPointAtLength(Math.max(0,d-4));setCar(l.m,a.x,a.y,l.m==='plane'&&b.x<c.x)}left-=l.L;if(left<=0&&left>-1e-6)left=-1});
   for(const q of pins)if(f>=q.f-.004)show(q)}
function cruise(id,ms){const T0=performance.now();const T=legs.reduce((s,l)=>s+l.L,0);const step=t=>{if(id!==job)return;if(reader.hidden&&hello.hidden&&scrollY<H+90){let d=((t-T0)%ms)/ms*T;for(const l of legs){if(d<=l.L){const a=l.p.getPointAtLength(d),c=l.p.getPointAtLength(Math.max(0,d-4));setCar(l.m,a.x,a.y,l.m==='plane'&&a.x<c.x-.5);break}d-=l.L}}requestAnimationFrame(step)};requestAnimationFrame(step)}
function run(ms){const id=++job;const T0=performance.now();if(calm.matches||document.hidden){frame(1);pins.forEach(show);return}
  const step=t=>{if(id!==job)return;const u=Math.min(1,(t-T0)/ms),f=u<.5?2*u*u:1-2*(1-u)*(1-u);frame(cur===0?(u*.55+f*.45):f);if(u<1)requestAnimationFrame(step);else{pins.forEach(show);cruise(id,cur===0?30000:16000)}};requestAnimationFrame(step)}
function visit(k,quick){const id=++job,first=!cam,to=fit(k);cur=k;$('#dday').hidden=k!==0;over.innerHTML='';route.innerHTML='';car.hidden=true;$('#near').style.opacity=0;[...deco.children].forEach(e=>e.style.opacity=0);
  const end=()=>{cam=to;layout(k);$('#near').style.opacity=k&&cam.w<4200?1:0;quick?(frame(1),pins.forEach(show),calm.matches||cruise(job,k?16000:30000)):run(k===0?8200:k===16||k===19?4200:3400)};
  if(!fontOK){fontJob.then(()=>{if(id===job)end()});cam=to;draw();return}
  if(first||quick||calm.matches||document.hidden)return end();
  const a={...cam},T0=performance.now(),ms=1000;
  const step=t=>{if(id!==job)return;const u=Math.min(1,(t-T0)/ms),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,w=Math.exp(Math.log(a.w)+(Math.log(to.w)-Math.log(a.w))*e);
    const g=Math.abs(a.w-to.w)<1?e:(a.w-w)/(a.w-to.w);cam={w,x:a.x+(to.x-a.x)*g,y:a.y+(to.y-a.y)*g};draw();if(u<1)requestAnimationFrame(step);else end()};requestAnimationFrame(step)}
$('#replay').onclick=()=>{layout(cur);run(cur===0?8200:3600)};
let rs;const ro=new ResizeObserver(()=>{const w=map.clientWidth,h=map.clientHeight;if(!cam||(Math.abs(w-W)<2&&Math.abs(h-H)<2))return;clearTimeout(rs);rs=setTimeout(()=>visit(cur,true),160)});ro.observe(map);
const fontJob=Promise.race([document.fonts?.load?document.fonts.load('16px Jua','나가사키이마리교토도쿄센다이'):0,new Promise(r=>setTimeout(r,2500))]).catch(()=>{});let fontOK=false;fontJob.then(()=>fontOK=true);

/* 담당 가이드 연락처: 자동 수집기가 긁어 가지 못하게 풀어 쓰지 않고 둔다 */
const GD=new TextDecoder().decode(Uint8Array.from(atob('7Iug64+Z7IiZfDAxMC04ODcwLTYwNjk='),c=>c.charCodeAt(0))).split('|'),GT='tel:+82'+GD[1].slice(1).replace(/-/g,'');
/* ───── 날짜 줄과 하루 일정 ───── */
const daysBox=$('#days>div'),panel=$('#panel');let stamps=store.get('mj-stamps',{});
let sim=0; // 미리 보기로 보는 날짜(12~22), 0이면 진짜 오늘
const now=()=>{const t=new Date();if(!sim)return t;return new Date(2027,0,sim,sim===12?5:9,sim===12?40:40)};
const today=()=>{const t=now();return new Date(t.getFullYear(),t.getMonth(),t.getDate())};
const tripDay=()=>{const n=-left();return n>=0&&n<=10?12+n:0};
const left=()=>Math.round((new Date(2027,0,12)-today())/864e5);
function dday(){const n=left();$('#dday').innerHTML=n===1?'내일<b>출발!</b>':n>0?`떠나기까지<b>${n}일</b>`:n>-11?`여행<b>${1-n}일째</b>`:'잘<br>다녀왔어요'}
const mini=()=>`<svg class="ok" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#fff" stroke="#db3259" stroke-width="3"/><path d="M12 20l6 6 11-12" fill="none" stroke="#db3259" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function drawDays(k){daysBox.innerHTML=`<button class="day" data-k="0"${k===0?' aria-current="true"':''}><span class="w">지도</span><span class="n">${svgIcon('bag')}</span><span class="c">전체</span></button>`+TRIP.map(d=>`<button class="day${d.w==='토'?' sat':d.w==='일'?' sun':''}" data-k="${d.d}"${k===d.d?' aria-current="true"':''} aria-label="1월 ${d.d}일 ${WD[d.w]} ${d.c}${stamps[d.d]?', 도장 찍음':''}"><span class="w">${d.w}</span><span class="n">${d.d}</span><span class="c">${d.c}</span>${stamps[d.d]?mini():''}</button>`).join('');
  daysBox.querySelectorAll('button').forEach(b=>b.onclick=()=>{go(b.dataset.k==='0'?'#home':'#d'+b.dataset.k)});
  const a=daysBox.querySelector('[aria-current]');if(a)daysBox.scrollTo({left:a.offsetLeft-daysBox.clientWidth/2+a.offsetWidth/2,behavior:calm.matches?'auto':'smooth'})}
const IMG=n=>`img/${n}.webp`;
const firstPhoto=d=>d.h?d.h:d.d===15?'p125-1':(d.s.find(s=>s.h&&!['p10-0'].includes(s.h))||d.s.find(s=>s.h)||{}).h;
function drawHome(){panel.innerHTML=`<button class="ticket" data-go="#d12"><header><span>가는 비행기</span><span>1월 12일 화요일</span></header><div class="leg"><div><b>인천</b><span>08:00</span></div>${svgIcon('plane')}<div><b>나가사키</b><span>09:30</span></div></div><div class="tear"><span>대한항공 KE2191<br>05:50까지 인천공항 제2터미널 3층 H카운터로 모여요</span><span class="bar"></span></div></button>
<button class="ticket back" data-go="#d22"><header><span>오는 비행기</span><span>1월 22일 금요일</span></header><div class="leg"><div><b>센다이</b><span>12:45</span></div>${svgIcon('plane')}<div><b>인천</b><span>15:15</span></div></div><div class="tear"><span>대한항공 KE2196</span><span class="bar"></span></div></button>
<h2 class="sec">열하루 여행길</h2><ul class="road">${TRIP.map(d=>{const h=firstPhoto(d);return`<li><button data-go="#d${d.d}">${h?`<img src="${IMG(h)}" alt="" loading="lazy">`:`<span class="no">${svgIcon(d.d===22?'home':'bus')}</span>`}<span><small>1월 ${d.d}일 ${WD[d.w]}</small><b>${esc(d.t)}</b></span></button></li>`}).join('')}</ul>
<h2 class="sec">담당 가이드</h2><div class="links"><a href="${GT}">${GD[0]}<small>${GD[1]} · 누르면 전화가 걸려요</small></a></div>
<h2 class="sec">여행 전에 챙겨요</h2><div class="links"><button data-go="#x5">답사 준비<small>비짓 재팬 웹, 데이터, 날씨와 옷차림, 환전, 짐</small></button><button data-go="#hotel">호텔과 크루즈 정보<small>주소, 전화번호, 사진</small></button><button data-go="#x3">일본 화폐<small>지폐와 동전 알아보기</small></button></div>
<h2 class="sec">읽을거리</h2><div class="links"><button data-go="#plan">일본 열도 항일 답사를 기획하며<small>이 여행을 만든 이야기</small></button><button data-go="#guide">일정 안내 글<small>처음 계획을 적은 글이라 지금 일정과 다른 곳이 있어요</small></button><button data-go="#all">자료집 글 모두 보기<small>1권과 2권</small></button></div>`;wire(panel)}
function drawDay(k){const d=dayOf(k),n=k-11,nx=dayOf(k+1);const seen=pinsOf(k);
  const num=new Map();d.s.forEach((s,j)=>{const q=s.p&&s.i!=='bus'&&seen.find(q=>Math.abs(q.p[0]-s.p[0])<1e-4&&Math.abs(q.p[1]-s.p[1])<1e-4);if(q)num.set(j,q.k)});
  panel.innerHTML=`${tripDay()===k?'<div id="now"></div>':''}<div class="hd"><p>1월 ${k}일 ${WD[d.w]} · 여행 ${n}일째</p><h2>${esc(d.t)}</h2></div><ol class="stops">${d.s.map((s,j)=>{const tap=s.r;const no=num.get(j);
   const ic=`<span class="ico">${svgIcon(s.i)}${no?`<i>${no}</i>`:''}</span>`,body=`<time>${s.tm}</time><b>${esc(s.n)}</b>${s.x?`<small>${esc(s.x)}</small>`:''}`;
   return`<li style="--i:${j}"${s.calm?' class="calm"':''}>${ic}${tap?`<button class="card" data-go="#p${k}-${j}">${s.h?`<img src="${IMG(s.h)}" alt="" loading="lazy">`:''}<span>${body}<span class="go">${/^(hotel|air)$/.test(s.r[0][0])?'자세히 보기':'이야기 읽기'}</span></span></button>`:`<div class="plain">${body}</div>`}</li>`}).join('')}</ol>
  <div class="stampbox"><button id="stamp"></button></div>${nx?`<button class="big" data-go="#d${nx.d}">다음 날, 1월 ${nx.d}일 ${esc(nx.c)}</button>`:`<button class="big" data-go="#home">전체 지도 보기</button>`}`;wire(panel);drawStamp(k);drawNow(k)}
const mins=t=>/^\d\d:\d\d$/.test(t)?+t.slice(0,2)*60+ +t.slice(3):null;
function drawNow(k){const b=$('#now');panel.querySelectorAll('.stops li.now').forEach(l=>l.classList.remove('now'));if(!b)return;const d=dayOf(k),t=now(),m=t.getHours()*60+t.getMinutes();
  const T=d.s.map(s=>mins(s.tm));let c=-1,n=-1;T.forEach((v,j)=>{if(v===null)return;if(v<=m)c=j;else if(n<0)n=j});
  const row=(l,j)=>{const s=d.s[j],tap=s.r;return`<${tap?`button data-go="#p${k}-${j}"`:'div'} class="nw">${svgIcon(s.i)}<span><small>${l} ${s.tm}</small><b>${esc(s.n)}</b></span></${tap?'button':'div'}>`};
  b.innerHTML=`<p class="tag">오늘</p>${c>=0?row('지금',c):''}${n>=0?row('다음',n):''}${c<0&&n<0?`<p class="nt">오늘은 ${esc(d.c)}${k===22?' 돌아가는':'에서 보내는'} 날이에요</p>`:''}`;
  if(c>=0)panel.querySelectorAll('.stops li')[c].classList.add('now');b.querySelectorAll('[data-go]').forEach(e=>e.onclick=()=>go(e.dataset.go))}
setInterval(()=>{if(!document.hidden&&base[0]==='d')drawNow(+base.slice(1))},60000);
function drawStamp(k,hit){const d=dayOf(k),b=$('#stamp'),on=stamps[k];b.className=(on?'on':'')+(hit?' hit':'');b.setAttribute('aria-pressed',!!on);b.setAttribute('aria-label',on?`${d.c} 도장 지우기`:`${d.c} 여행 도장 찍기`);
  b.innerHTML=on?`<svg viewBox="0 0 200 200"><g fill="none" stroke="#db3259"><circle cx="100" cy="100" r="92" stroke-width="6"/><circle cx="100" cy="100" r="82" stroke-width="2.500"/></g><path d="M22 78h156v46H22z" fill="#fff" stroke="#db3259" stroke-width="4"/><text x="100" y="112" text-anchor="middle" font-family="Jua,sans-serif" font-size="${d.c.length>3?29:32}" fill="#db3259">${esc(d.c)}</text><text x="100" y="56" text-anchor="middle" font-family="Jua,sans-serif" font-size="20" fill="#db3259">다녀왔어요</text><text x="100" y="152" text-anchor="middle" font-family="Jua,sans-serif" font-size="20" fill="#db3259">2027. 1. ${k}</text></svg>`:'여기를 눌러<br>여행 도장 꾹!';
  b.onclick=()=>{if(stamps[k])delete stamps[k];else stamps[k]=1;store.set('mj-stamps',stamps);drawStamp(k,!!stamps[k]);const s=daysBox.scrollLeft;drawDays(k);daysBox.scrollLeft=s}}
const wire=r=>r.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));

/* ───── 글 읽는 화면 ───── */
let TEXT=null,loading=null;
const load=()=>loading||=fetch('text.json?v=7').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>TEXT=Object.fromEntries(j.map(c=>[c.id,c]))).catch(e=>{loading=null;throw e});
const art=$('#reader article'),bar=$('#bar');
function blocks(bs){return bs.map(b=>{switch(b.k){
 case'i':{const n=b.im.length,wide=n>1&&b.im.every(i=>i[1]>=1400);return`<div class="ph${wide?' wide':n===4?' many four':n>2?' many':''}">${b.im.map(i=>`<button data-img="${i[0]}" aria-label="사진 크게 보기"><img src="${IMG(i[0])}" width="${i[1]}" height="${i[2]}" loading="lazy" alt="자료 사진">${i[3]?`<span>${esc(i[3])}</span>`:''}</button>`).join('')}</div>`}
 case'a':return`<a class="yt${/youtu/.test(b.t)?'':' ln'}" href="${esc(b.t)}" target="_blank" rel="noopener">${/youtu/.test(b.t)?'유튜브 영상 보기':/visit-japan/.test(b.t)?'비짓 재팬 웹 열기':/carry-on/.test(b.t)?'대한항공 휴대 수하물 안내 열기':/baggage/.test(b.t)?'대한항공 위탁 수하물 안내 열기':'누리집 열기'}</a>`;
 case'gd':return`<dl class="kv"><dt>담당 가이드</dt><dd>${GD[0]}</dd><dt>전화</dt><dd><a href="${GT}">${GD[1]}</a></dd></dl>`;
 case'kv':return`<dl class="kv">${b.r.map(([n,v])=>`<dt>${n}</dt><dd>${/^http/.test(v)?`<a href="${esc(v)}" target="_blank" rel="noopener">${esc(v.replace(/^https?:\/\/(www\.)?|\/$/g,''))}</a>`:/^0\d+-\d+-\d+$/.test(v)?`<a href="tel:${v[1]==='5'?v.replace(/-/g,''):'+81'+v.slice(1).replace(/-/g,'')}">${v}</a>`:esc(v)}</dd>`).join('')}</dl>`;
 case's':return`<h3 class="sub">${esc(b.t)}</h3>`;
 case'b':return`<div class="box">${blocks(b.b)}</div>`;
 case't':return`<ol class="chron">${b.r.map(([n,y,p])=>`<li><b>${esc(n)}</b>${y?`<i>${esc(y)}</i>`:''}${p.map(q=>`<p class="tx">${rich(q)}</p>`).join('')}</li>`).join('')}</ol>`;
 default:return`<p class="tx${b.k==='p'?'':' '+b.k}${b.g?' g':''}">${rich(b.t)}</p>`}}).join('')}
function part(r){const c=TEXT[r[0]];let bs,whole=false;
  if(Array.isArray(r[1])){bs=r[1].map(i=>c.b[i]);if(r[2])bs=[{k:'b',b:bs[0].b.slice(...r[2])}]}else{bs=c.b.slice(r[1],r[2]);whole=r[1]===0&&r[2]===c.b.length}
  return{c,whole,h:blocks(bs)}}
const from=c=>c.id==='guide'?'일정 안내 글에서':c.id==='plan'?'답사를 기획하며에서':c.v?'':'답사 안내 자료에서';
const link=id=>{const c=TEXT[id];return`<button data-go="#${id}">${esc(c.t)}<small>${esc(c.n||'자료집 앞부분')}</small></button>`};
const by=cs=>{const v=[1,2].filter(n=>cs.some(c=>c.v===n)).map(n=>n+'권');return v.length?`<p class="by">글 김태빈, 「2027 일본열도 항일답사 자료집」 ${v.join(', ')}</p>`:'<p class="by">「일본 열도 항일 답사 안내 자료」에 실린 내용이에요.</p>'};
function placePage(k,j){const s=dayOf(k).s[j];let h=s.h?`<div class="hero"><img src="${IMG(s.h)}" alt=""></div>`:`<div class="noimg">${svgIcon(s.i)}</div>`;
  h+=`<p class="when">1월 ${k}일 ${s.tm}</p><h2>${esc(s.n)}</h2>${s.x?`<p class="note">${esc(s.x)}</p>`:''}`;
  let last='';for(const r of s.r){const p=part(r),g=from(p.c);if(last!==r[0])h+=`<section class="src">${g?`<p>${g}</p>`:`<p>${p.c.n}${p.whole?'':' 가운데 이곳 이야기'}</p><h3>${esc(p.c.t)}</h3>`}</section>`;h+=p.h;last=r[0]}
  const more=[...new Set(s.a||[])].filter(id=>!s.r.some(r=>r[0]===id&&r[1]===0&&r[2]===TEXT[id].b.length));
  if(more.length)h+=`<h3 class="sec">같이 읽기</h3><div class="links">${more.map(link).join('')}</div>`;
  return h+by(s.r.map(r=>TEXT[r[0]]))}
const textPage=id=>{const c=TEXT[id];return`<div class="noimg"></div><p class="when">${esc(c.n||'자료집 앞부분')}</p><h2>${esc(c.t)}</h2>${id==='guide'?'<p class="note">처음 계획을 적은 글이라 지금 일정과 다른 곳이 있어요. 날짜를 누르면 나오는 일정이 최신이에요.</p>':''}<p class="hint">사진을 누르면 크게 볼 수 있어요.</p><section class="src" style="margin-top:14px"></section>${blocks(c.b)}${by([c])}`};
const allPage=()=>{const g=(t,f)=>`<h3 class="sec">${t}</h3><div class="links">${Object.values(TEXT).filter(f).map(c=>link(c.id)).join('')}</div>`;return`<div class="noimg">${svgIcon('poem')}</div><h2>자료집 글 모두 보기</h2>${g('1권',c=>c.v===1)}${g('2권',c=>c.v===2&&c.n!=='별책')}${g('2권 별책',c=>c.n==='별책')}`};
async function openReader(id){const was=!reader.hidden;reader.hidden=false;bar.hidden=false;document.documentElement.style.overflow='hidden';if(!was){reader.classList.remove('in');void reader.offsetWidth;reader.classList.add('in')}
  if(!TEXT)art.innerHTML='<div class="noimg"></div><p class="note">글을 불러오고 있어요…</p>';reader.scrollTop=0;
  try{await load()}catch{if(at!==id)return;art.innerHTML='<div class="noimg"></div><h2>글을 불러오지 못했어요</h2><p class="note">인터넷 연결을 확인하고 다시 눌러 주세요.</p><p style="margin-top:18px"><button class="big" id="again">다시 불러오기</button></p>';$('#again').onclick=()=>openReader(id);return}
  if(at!==id)return;const m=/^p(\d+)-(\d+)$/.exec(id);art.innerHTML=m?placePage(+m[1],+m[2]):id==='all'?allPage():textPage(id);wire(art);
  art.querySelectorAll('[data-img]').forEach(b=>b.onclick=()=>zoom(b.dataset.img));reader.scrollTop=spot[id]||0;reader.focus({preventScroll:true})}
function closeReader(){if(reader.hidden)return;reader.hidden=true;bar.hidden=true;art.innerHTML='';document.documentElement.style.overflow=''}
const spot={};

/* 사진 크게 */
const Z=$('#zoom'),zi=$('#zoom img'),zb=$('#zoom>div');let zl=1,zf;
function zset(n){const cx=(zb.scrollLeft+zb.clientWidth/2)/Math.max(1,zb.scrollWidth),cy=(zb.scrollTop+zb.clientHeight/2)/Math.max(1,zb.scrollHeight);zl=n;zi.style.width=n*100+'%';zb.scrollLeft=cx*zb.scrollWidth-zb.clientWidth/2;zb.scrollTop=cy*zb.scrollHeight-zb.clientHeight/2;$('#zin').textContent=n>=3?'원래 크기로':'더 크게'}
function zoom(n){zf=document.activeElement;zi.src=IMG(n);Z.hidden=false;zset(1);Z.focus({preventScroll:true})}
const zclose=()=>{Z.hidden=true;zi.removeAttribute('src');zf?.focus?.({preventScroll:true})};
$('#zin').onclick=()=>zset(zl>=3?1:zl===1?1.8:3);$('#zx').onclick=zclose;zi.onclick=()=>zset(zl>=3?1:zl===1?1.8:3);

/* 글씨 크기 */
const SZ=[['보통',1],['크게',1.16],['더 크게',1.34]];let z=store.get('mj-z',0);if(!SZ[z])z=0;
const setZ=i=>{z=i;document.documentElement.style.setProperty('--z',SZ[i][1]);store.set('mj-z',i);$('#fsbox').innerHTML=SZ.map((s,n)=>`<button class="pill" aria-pressed="${n===i}" style="font-size:${16+n*3}px">${s[0]}</button>`).join('');$('#fsbox').querySelectorAll('button').forEach((b,n)=>b.onclick=()=>setZ(n))};
setZ(z);$('#fsbtn').onclick=e=>{const b=$('#fsbox');b.hidden=!b.hidden;e.currentTarget.setAttribute('aria-expanded',!b.hidden)};
$('#fsbtn2').onclick=()=>{const top=reader.scrollTop/Math.max(1,reader.scrollHeight);setZ((z+1)%3);reader.scrollTop=top*reader.scrollHeight;$('#fsbtn2').textContent='글씨 '+SZ[z][0]};$('#fsbtn2').textContent='글씨 '+SZ[z][0];

/* ───── 화면 옮기기 ───── */
let at=null,base='',trail=[];
const known=h=>h==='home'||/^d(\d+)$/.test(h)&&dayOf(+h.slice(1))||(()=>{const m=/^p(\d+)-(\d+)$/.exec(h);const s=m&&dayOf(+m[1])?.s[+m[2]];return s&&s.r})()||/^(plan|guide|all|hotel|air|x[1-5]|c([1-9]|[12]\d|3[0-7]))$/.test(h);
function go(h){const t=h.slice(1);if(location.hash.slice(1)===t)render(t);else location.hash=t}
function render(h){if(!known(h))h='home';if(at&&!reader.hidden)spot[at]=reader.scrollTop;const main=h==='home'||h[0]==='d';
  if(main){const k=h==='home'?0:+h.slice(1),same=base===h;at=h;const was=!reader.hidden;closeReader();trail=[h];
    if(!same||!was){base=h;drawDays(k);k?drawDay(k):drawHome();if(cam||known.on)scrollTo({top:0,behavior:'auto'});visit(k)}known.on=1}
  else{const m=/^p(\d+)-/.exec(h);const want=m?'d'+m[1]:base||'home';if(base!==want){base=want;const k=want==='home'?0:+want.slice(1);drawDays(k);k?drawDay(k):drawHome();visit(k,true)}
    if(!trail.length)trail=[base];const i=trail.indexOf(h);if(i>=0)trail.length=i+1;else trail.push(h);at=h;const prev=trail[trail.length-2]||base;$('#back').textContent=prev==='home'?'전체 지도로 돌아가기':prev[0]==='d'?`${+prev.slice(1)}일 일정으로 돌아가기`:'앞 글로 돌아가기';openReader(h)}}
$('#back').onclick=()=>go('#'+(trail[trail.length-2]||base||'home'));
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!Z.hidden)zclose();else if(!reader.hidden)$('#back').click()}});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h.startsWith('try-'))start();else render(h)});

/* ───── 여행 날에 켜면 나오는 인사 ───── */
const CAM='<svg viewBox="0 0 40 40"><g fill="#f0506e"><circle cx="20" cy="10" r="9"/><circle cx="30" cy="17" r="9"/><circle cx="26" cy="29" r="9"/><circle cx="14" cy="29" r="9"/><circle cx="10" cy="17" r="9"/></g><circle cx="20" cy="20" r="8" fill="#fff"/><circle cx="20" cy="20" r="5.500" fill="#ffcf4a"/></svg>';
const SNOW='<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="#fff"/></svg>',HEART='<svg viewBox="0 0 40 40"><path d="M20 34C8 25 3 19 5 12c2-7 11-8 15-1 4-7 13-6 15 1 2 7-3 13-15 22z" fill="#f0506e"/></svg>',STAR='<svg viewBox="0 0 40 40"><path d="M20 4l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffcf4a"/></svg>',LEAF='<svg viewBox="0 0 40 40"><path d="M6 34C4 16 16 5 35 5c1 19-9 31-27 29z" fill="#8fc98f"/><path d="M8 33Q18 20 30 10" stroke="#fff" stroke-width="2" fill="none"/></svg>';
const HI={ // 날마다 다른 그림, 하늘색, 날리는 것
 12:{i:'plane',f:[CAM,STAR,HEART]},13:{i:'pot',t:'오늘은 도자기 마을에 가는 날이에요',f:[svgIcon('pot'),CAM],sky:'#cfe6fb'},14:{i:'ship',t:'오늘 밤은 바다 위 크루즈에서 자요',f:[STAR,SNOW],sky:'#a9d3f5'},
 15:{i:'phoenix',t:'오사카 지나 우지, 교토로 가는 날이에요',f:[LEAF,CAM],sky:'#dcefd2'},16:{i:'temple',t:'하루 종일 교토에서 보내는 날이에요',f:[CAM,svgIcon('lantern')],sky:'#ffe0d6'},17:{i:'stonelamp',t:'동해를 보며 가나자와로 가는 날이에요',f:[SNOW,SNOW,CAM],sky:'#b9def0'},
 18:{i:'bus',t:'북알프스를 지나 도쿄로 가는 날이에요',f:[SNOW,SNOW],sky:'#bcd9f3'},19:{i:'tower',t:'도쿄를 걷고 요코하마의 밤을 보는 날이에요',f:[STAR,svgIcon('lantern')],sky:'#d9d6f5'},20:{i:'museum',t:'미술관을 산책하는 날이에요',f:[CAM,STAR],sky:'#ffeac2'},
 21:{i:'pine',t:'마지막 도시, 센다이로 가는 날이에요',f:[SNOW,SNOW,SNOW],sky:'#c4e4ee'},22:{i:'home',t:'열하루 여행을 마치고 집으로 가는 날이에요',f:[HEART,CAM,STAR],sky:'#ffd9df'}};
const rain=(f,n)=>calm.matches?'':[...Array(n)].map((_,i)=>`<i class="fl" style="left:${(i*37+Math.random()*20)%100}%;width:${18+Math.random()*20}px;animation-duration:${4.500+Math.random()*4}s;animation-delay:${-Math.random()*7}s;--x:${(Math.random()*120-60).toFixed(0)}px;--r:${(Math.random()*540-270).toFixed(0)}deg">${f[i%f.length]}</i>`).join('');
const burst=(f,n)=>calm.matches?'':[...Array(n)].map((_,i)=>{const a=Math.PI*2*i/n+Math.random()*.4,d=130+Math.random()*300;return`<i class="bu" style="width:${18+Math.random()*24}px;--x:${(Math.cos(a)*d).toFixed(0)}px;--y:${(Math.sin(a)*d-90).toFixed(0)}px;--r:${(Math.random()*720-360).toFixed(0)}deg;animation-delay:${(Math.random()*.25).toFixed(2)}s">${f[i%f.length]}</i>`}).join('');
function bye(k){hello.hidden=true;hello.innerHTML='';document.documentElement.style.overflow='';store.set('mj-hi',sim?store.get('mj-hi',0):k);if(location.hash==='#d'+k||at==='d'+k){base='';render('d'+k)}else go('#d'+k)}
function greet(k){const h=HI[k],d=dayOf(k);hello.hidden=false;document.documentElement.style.overflow='hidden';hello.style.background=k===12?'linear-gradient(#7fcdea,#d8f3fa 70%,#fff)':`linear-gradient(${h.sky},#fff 78%)`;
  if(k!==12){hello.innerHTML=`${rain(h.f,20)}<div class="hc"><div class="hp">${svgIcon(h.i)}</div><p class="h1">좋은 아침이에요!</p><h2>여행 ${k-11}일째예요</h2><p class="h3 l">${h.t}</p><button class="big" id="hgo">오늘 일정 보기</button></div>`;$('#hgo').onclick=()=>bye(k);hello.focus({preventScroll:true});return}
  hello.innerHTML=`<div class="cl c1">${CLOUD}</div><div class="cl c2">${CLOUD}</div><div class="cl c3">${CLOUD}</div><div class="hc" id="hc"><h2>드디어<br>떠나는 날이에요!</h2><button class="bp" id="bp" aria-label="탑승권 뜯고 출발하기"><span class="bm"><span class="bh">탑승권</span><span class="bl"><b>인천</b>${svgIcon('plane')}<b>나가사키</b></span><span class="bi"><span>모임<b>05:50</b></span><span>날짜<b>1월 12일</b></span><span>출발<b>08:00</b></span></span></span><span class="bs"><span class="bh">KE2191</span><span class="bar v"></span></span></button><p class="h3" id="tip">탑승권을 눌러서 뜯어 보세요</p></div>`;
  $('#bp').onclick=()=>{const c=$('#hc');if(c.classList.contains('go'))return;c.classList.add('go');$('#tip').textContent='';hello.insertAdjacentHTML('beforeend',`<div class="fly">${svgIcon('plane')}</div>${burst(HI[12].f,46)}`);
    setTimeout(()=>{c.className='hc in';c.innerHTML=`<div class="hp">${svgIcon('bag')}</div><h2>잘 다녀오세요!</h2><p class="h3">열하루 여행, 지금 출발해요</p><button class="big" id="hgo">첫날 일정 보기</button>`;hello.insertAdjacentHTML('afterbegin',rain(HI[12].f,26));$('#hgo').onclick=()=>bye(12)},calm.matches?0:2300)};hello.focus({preventScroll:true})}
function chooser(){hello.hidden=false;document.documentElement.style.overflow='hidden';hello.style.background='#fff';hello.innerHTML=`<div class="hc"><h2>그날 화면 미리 보기</h2><div class="ch">${TRIP.map(d=>`<button class="pill" data-t="${d.d}">${d.d}일 ${esc(d.c)}</button>`).join('')}</div><button class="big" id="hx">닫기</button></div>`;
  hello.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>preview(+b.dataset.t));$('#hx').onclick=()=>{hello.hidden=true;hello.innerHTML='';document.documentElement.style.overflow='';sim=0;dday();base='';render(at||'home')}}
function preview(k){sim=k;dday();closeReader();greet(k)}
let taps=[];$('.top h1').onclick=()=>{const t=Date.now();taps=taps.filter(x=>t-x<2500);taps.push(t);if(taps.length>=5){taps=[];chooser()}};
// 인사가 뜨는 마지막 시각(분). 출발일은 비행기 출발(08:00) 2시간 뒤, 다른 날은 첫 일정 시작 1시간 뒤. 휴대폰 현지 시각 기준
const until=k=>k===12?600:mins(dayOf(k).s[0].tm)+60;
const late=k=>{const t=now();return t.getHours()*60+t.getMinutes()>=until(k)};
let opened=null;
function start(){dday();const k=tripDay();opened=k;const h=location.hash.slice(1),t=/^try-(1[2-9]|2[0-2])$/.exec(h);
  if(t){render('d'+t[1]);preview(+t[1]);return}
  if(!k){render(h||'home');return}
  const seen=store.get('mj-hi',0)===k||late(k);render(h&&seen&&h!=='home'?h:'d'+k);if(!seen)greet(k)}
document.addEventListener('visibilitychange',()=>{if(document.hidden||sim)return;dday();if(!hello.hidden&&opened&&tripDay()===opened&&late(opened)){hello.hidden=true;hello.innerHTML='';document.documentElement.style.overflow='';base='';render('d'+opened)}if(opened!==null&&tripDay()!==opened)start();else if(base[0]==='d')drawNow(+base.slice(1))});
start();load().catch(()=>{});
}
