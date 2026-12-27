
(async function(){
const RG=["23区", "東京市町村", "神奈川", "埼玉", "千葉", "大阪", "京都", "兵庫", "愛知", "福岡", "北海道", "宮城", "広島", "静岡", "新潟", "岡山", "滋賀", "山梨", "茨城", "栃木", "群馬", "長野", "岐阜", "三重", "富山", "石川", "福井", "奈良", "和歌山", "鳥取", "島根", "山口", "徳島", "香川", "愛媛", "青森", "岩手", "秋田", "山形", "福島", "佐賀", "長崎", "熊本", "大分", "宮崎", "鹿児島", "沖縄", "高知"],RN=[3140, 2145, 4862, 5340, 5743, 8615, 7466, 8983, 14560, 6191, 25980, 4768, 3724, 3619, 7237, 2646, 2472, 1293, 3793, 2336, 1699, 2249, 6701, 2972, 3329, 3140, 2729, 2526, 1916, 1629, 1265, 2485, 1338, 908, 2399, 3144, 2229, 2008, 2612, 4183, 968, 1990, 2422, 1948, 1304, 1624, 1221, 2043],PCT=(r,g)=>Math.max(1,Math.ceil(r*100/RN[g])),TL=p=>p<=1?'最上位':p<=10?'上位':p<=30?'中の上':p<=70?'中堅':'ひかえめ';
let D=[];
const decode=rows=>rows.map(r=>({ward:r[0],town:r[1],lat:r[2],lng:r[3],score:r[4],url:r[5],ty:r[6],rank:r[7],rg:r[8]}));
const $=id=>document.getElementById(id);const TN=['金運','縁結び・恋愛','仕事・勝運','学業','子宝・安産','健康・厄除'];
// 地図（canvas）
const cv=$('map');if(cv){D=decode(await fetch('/assets/towns.json?v=202611231416').then(r=>r.json()));const ctx=cv.getContext('2d'),tip=$('tip');const W=cv.width,H=cv.height,pad=10;const la=D.map(d=>d.lat),lo=D.map(d=>d.lng);const la0=Math.min(...la),la1=Math.max(...la),lo0=Math.min(...lo),lo1=Math.max(...lo);const k=Math.cos(35.7*Math.PI/180);const s=Math.min((W-2*pad)/((lo1-lo0)*k),(H-2*pad)/(la1-la0));const ox=(W-(lo1-lo0)*k*s)/2,oy=(H-(la1-la0)*s)/2;
const col=v=>{const t=Math.min(1,v/60);const a=[240,226,196],b=[178,45,45];return 'rgb('+a.map((x,i)=>Math.round(x+(b[i]-x)*t)).join(',')+')';};
const P=[...D].sort((a,b)=>a.score-b.score).map(d=>({d,x:ox+(d.lng-lo0)*k*s,y:H-(oy+(d.lat-la0)*s)}));
P.forEach(p=>{ctx.fillStyle=col(p.d.score);ctx.beginPath();ctx.arc(p.x,p.y,p.d.score>=50?2.6:1.7,0,7);ctx.fill();});
const hit=e=>{const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;const rr=(14*W/r.width)**2;let b=null,bd=rr;for(const p of P){const q=(p.x-x)**2+(p.y-y)**2;if(q<bd){bd=q;b=p;}}return b;};
cv.addEventListener('mousemove',e=>{const p=hit(e);if(!p){tip.style.display='none';return;}tip.textContent=p.d.ward+p.d.town+' '+p.d.score+'点';tip.style.display='block';tip.style.left=Math.min(e.clientX+10,innerWidth-200)+'px';tip.style.top=(e.clientY-30)+'px';});
cv.addEventListener('mouseleave',()=>tip.style.display='none');cv.addEventListener('click',e=>{const p=hit(e);if(p)location.href=p.d.url;});}
// 検索・並べ替え
const list=$('list');if(!list)return;const q=$('q'),so=$('sort'),wd=$('ward'),rs=$('rg');let shown=30;
const W23='千代田区,中央区,港区,新宿区,文京区,台東区,墨田区,江東区,品川区,目黒区,大田区,世田谷区,渋谷区,中野区,杉並区,豊島区,北区,荒川区,板橋区,練馬区,足立区,葛飾区,江戸川区'.split(',');const wk=d=>d.rg*1000+(d.rg==0?W23.indexOf(d.ward):+((d.url.match(/\/c(\d+)\//)||[0,999])[1]));
function wards(){if(!wd)return;wd.length=1;const m=new Map();D.filter(d=>!rs||rs.value===''||d.rg==rs.value).forEach(d=>{if(!m.has(d.ward))m.set(d.ward,wk(d));});[...m.keys()].sort((a,b)=>m.get(a)-m.get(b)).forEach(w=>{const o=document.createElement('option');o.value=w;o.textContent=w;wd.append(o);});}
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function render(){if(!ready)return;
 // Save only this history entry's filters, never a copy of the town data.
 const filters={region:rs?.value||'',ward:wd?.value||'',query:q.value,sort:so.value,shown};
 try{history.replaceState({...history.state,townFilters:filters},'')}catch{}
 let a=D.filter(d=>(!rs||rs.value===''||d.rg==rs.value)&&(!wd||!wd.value||d.ward===wd.value)&&(!q.value||(d.ward+d.town).includes(q.value.trim())));const v=so.value;if(/^t\d$/.test(v)){const k=+v[1];a=[...a].sort((x,y)=>y.ty[k]-x.ty[k]||y.score-x.score);}list.textContent='';
a.slice(0,shown).forEach(d=>{const c=el('a','card');c.href=d.url;const r=el('div','row');const rk=el('span','rank',d.rank+'位');rk.append(el('small',null,RG[d.rg]+'・上位'+PCT(d.rank,d.rg)+'%'));const n=el('span','name',d.town);n.prepend(el('small',null,d.ward));const sc=el('span','score',String(d.score));sc.append(el('small',null,' 点'));r.append(rk,n,sc);c.append(r);const b=el('div','bar'),i=el('i');i.style.width=d.score+'%';b.append(i);c.append(b);const bd=el('div','badges');TN.map((t,j)=>[t,d.ty[j]]).filter(x=>x[1]>=2).sort((x,y)=>y[1]-x[1]).slice(0,3).forEach(([t,v])=>bd.append(el('span','luck',t+'★'.repeat(v))));c.append(bd);list.append(c);});
$('more').style.display=a.length>shown?'block':'none';$('count').textContent=a.length.toLocaleString()+'件';if(!a.length)list.append(el('p','hint','条件に合う町が見つかりませんでした。町名の一部（例：「本町」）で探してみてください。'));}
// Keep nationwide searches available without an automatic 20 MB request.
let ready=false, request;
const loadButton=el('button','btn sub','全国を読み込む（約20 MB）');
loadButton.type='button';
loadButton.id='loadNational';
list.before(loadButton);
loadButton.onclick=()=>load();
$('count').setAttribute('role','status');
function resetList(){
 ready=false;
 list.replaceChildren();
 $('more').style.display='none';
 if(wd){wd.length=1;wd.disabled=true;}
 loadButton.hidden=!!rs?.value;
 loadButton.disabled=false;
 $('count').textContent='地域を選ぶか、全国を読み込んでください。';
}
async function load(saved=null){
 request?.abort();
 const controller=request=new AbortController();
 resetList();
 const region=rs?.value||'';
 loadButton.disabled=true;
 $('count').textContent='読み込み中…';
 try{
  const suffix=region?'-'+Number(region):'';
  const response=await fetch('/assets/towns'+suffix+'.json?v=202611231416',{signal:controller.signal});
  if(!response.ok)throw Error('HTTP '+response.status);
  const rows=await response.json();
  if(controller!==request)return;
  if(!Array.isArray(rows)||!rows.length||rows.some(r=>r.length!==9||(region&&r[8]!=region)))throw Error('invalid region');
  D=decode(rows);
  wards();
  if(wd){
   wd.disabled=false;
   if(saved?.ward && Array.from(wd.options).some(o=>o.value===saved.ward))wd.value=saved.ward;
  }
  loadButton.hidden=true;
  ready=true;
  shown=saved?.shown||30;
  render();
 }catch(e){
  if(controller!==request)return;
  resetList();
  $('count').textContent='読み込めませんでした。';
  const retry=el('button','btn sub','再試行');
  retry.onclick=()=>load(saved);
  list.append(retry);
 }
}
if(rs)rs.onchange=load;
q.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&!ready&&!loadButton.disabled)load();});
resetList();
const hs=location.hash.match(/^#(t[0-5])$/);if(hs){so.value=hs[1];}
addEventListener('hashchange',()=>{const h=location.hash.match(/^#(t[0-5])$/);if(h){so.value=h[1];shown=30;if(ready)render();else load();}});
// 検索欄のフォーカスが外れた時に、押しかけのリンクを再生成しない。
// タッチ開始後のスクロールや並べ替えで、別の町に移った押下を無効にする。
let pressedCard;
list.addEventListener('pointerdown', e=>{
  if(e.isPrimary) pressedCard=e.target.closest('a.card');
});
list.addEventListener('pointercancel', ()=>{pressedCard=null;});
list.addEventListener('click', e=>{
  const card=e.target.closest('a.card');
  if(e.detail && pressedCard && card && card!==pressedCard) e.preventDefault();
  pressedCard=null;
}, true);
const refilter=()=>{shown=30;render();};
if(q)q.oninput=refilter;
[so,wd].forEach(x=>{if(x)x.onchange=refilter;});
$('more').onclick=()=>{shown+=30;render();};
function restore(){
 const saved=history.state?.townFilters;
 if(saved){
  if(rs)rs.value=saved.region;
  q.value=saved.query;
  if(Array.from(so.options).some(o=>o.value===saved.sort))so.value=saved.sort;else if(hs)so.value=hs[1];
 }
 if(rs?.value||saved||hs||!rs)load(saved);
}
addEventListener('pageshow',e=>{
 if(!e.persisted)setTimeout(restore,0);
});
})();
