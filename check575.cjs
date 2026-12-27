const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
try{
const p=await b.newPage({serviceWorkers:'block'});p.setDefaultTimeout(2100)
let requests=[],offline=false
await p.route('**/*',r=>{
 let path=new URL(r.request().url()).pathname.slice(1)
 if(!r.request().url().startsWith('https://local.test/'))return r.abort()
 if(!path)path='index.html'
 if(path==='about.html')return r.fulfill({contentType:'text/html',body:'<p>next</p>'})
 if(path==='assets/towns.json'){requests.push(path);return r.fulfill({path:'assets/towns-0.json'})}
 if(path.includes('towns')){requests.push(path);if(offline&&path.includes('-1.'))return r.fulfill({status:503,body:''})}
 return fs.existsSync(path)&&fs.statSync(path).isFile()?r.fulfill({path}):r.abort()
})
const fails=[],check=(x,name)=>{if(!x)fails.push(name)}
await p.setViewportSize({width:393,height:852})
await p.goto('https://local.test/ranking.html#t1')
await p.waitForSelector('#list a')
assert.equal(await p.inputValue('#sort'),'t1')
await p.selectOption('#rg','0');await p.waitForSelector('#list a')
await p.selectOption('#sort','t2');await p.fill('#q','神田')
const snapshot=()=>p.evaluate(()=>['rg','q','sort'].map(k=>document.getElementById(k).value).concat(document.querySelector('#count').textContent,document.querySelector('#list a').pathname))
const before=await snapshot()
assert.equal(before[4],'/chiyoda/t095.html')
await p.goto('https://local.test/about.html');await p.goBack();await p.waitForSelector('#list a')
assert.deepEqual(await snapshot(),before)
await p.evaluate(()=>location.hash='t3')
await p.waitForFunction(()=>document.querySelector('#sort').value==='t3')
for(const width of [320,393,1280])for(const size of [1,1.5]){
 await p.setViewportSize({width,height:width===320?568:width===393?852:800})
 requests=[];await p.goto('https://local.test/');await p.waitForTimeout(130)
 check(!requests.length,'initial load')
 const btn=p.getByText('表示エリアの町を読み込む',{exact:true})
 if(size>1)await p.evaluate(()=>Array.from(document.querySelectorAll('body *'),e=>[e,parseFloat(getComputedStyle(e).fontSize)]).forEach(([e,n])=>e.style.fontSize=n*1.5+'px'))
 await btn.evaluate(e=>e.scrollIntoView({block:'center'}));await p.waitForTimeout(250)
 const hits=await btn.evaluate(e=>{
 let r=e.getBoundingClientRect(),n=0
 for(let x=.5;x<10;x++)for(let y=.5;y<10;y++)n+=e.contains(document.elementFromPoint(r.x+r.width*x/10,r.y+r.height*y/10))
 return n})
 check(hits>=90,'hit '+width+'/'+size)
 if(hits){await btn.click();await p.waitForTimeout(800);check(requests.length>0,'pins');console.log('initial markers',await p.locator('#kmap .leaflet-marker-icon').count());check(await p.locator('#kmap .leaflet-marker-icon').count()>0,'visible');await p.locator('.leaflet-control-zoom-in').click();await p.waitForTimeout(380);check(new Set(requests).size===requests.length,'duplicate')}
 console.log(width,size,hits,await p.locator('#kmap .leaflet-marker-icon').count())
}
await p.setViewportSize({width:393,height:852})
for(const next of ['ranking.html#t1','about.html']){
 await p.goto('https://local.test/');await p.selectOption('#rg','0');await p.fill('#q','神田')
 await p.waitForSelector('#list a')
 const all=p.getByText('全国を読み込む',{exact:false})
 check(!await all.isVisible(),'national button')
 const count=await p.innerText('#count')
 await p.goto('https://local.test/'+next);await p.goBack();await p.waitForTimeout(540)
 console.log(next,count,await p.innerText('#count'),await p.locator('#list a').count())
 check(await p.innerText('#count')===count&&await p.locator('#list a').count()===30,'restore')
 offline=true;await p.selectOption('#rg','1');await p.waitForSelector('#list button')
 check(!await all.isVisible(),'503 button')
 offline=false;await p.fill('#q','');await p.click('#list button');await p.waitForSelector('#list a')
}
await p.goto('https://local.test/?fresh');await p.waitForTimeout(150);requests=[]
await p.locator('#loadNational').click()
await p.waitForSelector('#list a')
check(requests.includes('assets/towns.json'),'national request')
assert.deepEqual(fails,[])
}finally{await b.close()}})()
