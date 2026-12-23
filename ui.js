const $=s=>document.getElementById(s),modal=$('modal'),inside=$('inside'),from=$('from'),dest=$('dest')
// 浅色线路用深色字，保证看得清
const dark=n=>{const [r,g,b]=[1,3,5].map(i=>(parseInt(colors[n].slice(i,i+2),16)/255)**2.2);return .2126*r+.7152*g+.0722*b>.25}
const tone=n=>'--c:'+colors[n]+';--t:'+(dark(n)?'#1c1c1e':'#fff')
const chip=n=>'<span class="chip" style="'+tone(n)+'">'+n+'号线</span>'
const display=s=>s===east?'火车东站（东广场）':s
const plain=s=>s.replace(/[（）]/g,'')
const ends=l=>[...new Set(l.to)].join(' / ')
const minutes=t=>Math.max(1,Math.round(t+.0001))
const store={
 get(k,d){try{return JSON.parse(localStorage.getItem('hzmetro.'+k))??d}catch{return d}},
 set(k,v){try{localStorage.setItem('hzmetro.'+k,JSON.stringify(v))}catch{}}
}
const known=s=>nodes.has(s)
const recent=()=>{const r=store.get('recent',[]);return Array.isArray(r)?r.filter(p=>Array.isArray(p)&&p.length===2&&p.every(known)):[]}
const places=()=>{const p=store.get('places',{})||{};return Object.fromEntries(['家','公司'].map(k=>[k,known(p[k])?p[k]:'']))}

function show(title,html,kind=''){
 $('title').textContent=title;inside.innerHTML=html;modal.className=kind
 if(!modal.open)modal.showModal()
 inside.scrollTop=0
}
$('close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}

function setField(field,s){field.dataset.s=s;field.querySelector('b').textContent=s?display(s):field.dataset.hint;field.classList.toggle('empty',!s);field.setAttribute('aria-label',(field===from?'起点':'终点')+'，'+(s?display(s):'未选择'))}
const value=field=>field.dataset.s||''
function home(){$('results').innerHTML='';$('msg').textContent='';$('home').hidden=false;showRecent();setLink()}
// 选完一个站：两头都有就直接出结果，否则接着选另一头
function choose(field,s,next=true){
 setField(field,s);modal.close();home()
 if(value(from)&&value(dest))query()
 else if(next)pick(field===from?dest:from)
}
function pick(field,place=''){
 const use=s=>{
 if(!place)return choose(field,s)
 store.set('places',{...places(),[place]:s});pick(field)
 }
 show(place?'把哪个站设为“'+place+'”':field===from?'选择起点':'选择终点','<div class="search"><svg width="17" height="17" viewBox="0 0 17 17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="7" r="5"/><path d="M11 11l4 4"/></svg><input id="finder" placeholder="站名或拼音" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" aria-label="搜索站名或拼音"></div>'+(place?'':'<div class="pills" id="mine"></div>')+'<div id="lines"></div><div id="list" class="group"></div>','tall')
 const finder=$('finder')
 let line=0
 function refresh(){
 const q=finder.value.toLowerCase().replace(/[（）()\s'’]/g,'')
 if(q)line=0
 const stations=line?[...new Set(routes.filter(r=>r.n===line).flatMap(r=>r.a))]:[...nodes.keys()].map(s=>[s,match(s,q)]).filter(x=>x[1]>=0).sort((a,b)=>a[1]-b[1]||a[0].localeCompare(b[0],'zh')).map(x=>x[0])
 $('list').innerHTML=stations.map(s=>'<button data-s="'+s+'"><b>'+display(s)+'</b><span>'+[...nodes.get(s)].map(n=>'<i class="num" style="'+tone(n)+'" aria-label="'+n+'号线">'+n+'</i>').join('')+'</span></button>').join('')||'<p>没有这个站。试试站名里的一两个字，或拼音首字母。</p>'
 for(const b of $('list').children)if(b.dataset.s)b.onclick=()=>use(b.dataset.s)
 for(const b of $('lines').children)b.setAttribute('aria-pressed',+b.dataset.n===line)
 inside.scrollTop=0
 }
 if(!place){
 const p=places(),own=Object.values(p),last=[...new Set(recent().flat())].filter(s=>!own.includes(s)).slice(0,3)
 $('mine').innerHTML=Object.entries(p).map(([k,s])=>s?'<button data-s="'+s+'"><small>'+k+'</small>'+display(s)+'</button>':'<button class="link" data-set="'+k+'">设置'+k+'</button>').join('')+last.map(s=>'<button data-s="'+s+'">'+display(s)+'</button>').join('')+(own.some(Boolean)?'<button class="link" id="editmine">编辑</button>':'')
 for(const b of $('mine').children){if(b.dataset.s)b.onclick=()=>use(b.dataset.s);if(b.dataset.set)b.onclick=()=>pick(field,b.dataset.set)}
 if($('editmine'))$('editmine').onclick=()=>{
 $('mine').innerHTML=Object.entries(p).map(([k,s])=>'<button class="link" data-set="'+k+'">'+(s?'更换':'设置')+k+'</button>'+(s?'<button class="link" data-del="'+k+'">清除'+k+'</button>':'')).join('')
 for(const b of $('mine').children)b.onclick=()=>{if(b.dataset.del){store.set('places',{...places(),[b.dataset.del]:''});pick(field)}else pick(field,b.dataset.set)}
 }
 }
 $('lines').innerHTML=Object.keys(raw).map(n=>'<button class="num" data-n="'+n+'" style="'+tone(n)+'" aria-label="'+n+'号线">'+n+'</button>').join('')
 for(const b of $('lines').children)b.onclick=()=>{finder.value='';line=line===+b.dataset.n?0:+b.dataset.n;refresh()}
 finder.oninput=refresh;finder.onkeydown=e=>{const b=$('list').querySelector('[data-s]');if(e.key==='Enter'&&!e.isComposing&&finder.value&&b)use(b.dataset.s)}
 refresh();finder.focus()
}
for(const field of [from,dest])field.onclick=()=>pick(field)
$('swap').onclick=()=>{const [a,b]=[value(from),value(dest)];setField(from,b);setField(dest,a);if(a&&b)query()}

// 行程条：彩色是坐车，灰色是候车和走路
const bar=p=>'<span class="bar" aria-hidden="true">'+p.legs.map(l=>'<i style="flex:'+(l.walk+l.wait)+'"></i><i style="flex:'+l.t+';background:'+colors[l.n]+'"></i>').join('')+'</span>'
const span=p=>{const [a,b]=range(p);return a+'–'+b}
const changes=p=>p.legs.length===1?'直达':'换乘 '+(p.legs.length-1)+' 次'
function swapStep(prev,l){
 if(l.kind==='同台换乘'){
 const hint=l.s==='西湖文化广场'&&prev.stops.slice(0,-1).includes('武林广场')?'路过武林广场先别下，坐到这一站再换。':''
 return '<div class="platform" role="img" aria-label="同台换乘：从'+prev.n+'号线下车，走到同一站台对面，上'+l.n+'号线"><div class="track" style="'+tone(prev.n)+'"><b>'+prev.n+'号线</b><span>从这边下车</span></div><div class="walk"><svg width="14" height="20" viewBox="0 0 14 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 2v15M2 12l5 5 5-5"/></svg><span><b>同台换乘</b>走到站台对面，不用上下楼</span></div><div class="track" style="'+tone(l.n)+'"><b>'+l.n+'号线</b><span>往 '+ends(l)+'</span></div></div>'+(hint?'<p class="hint">'+hint+'</p>':'')
 }
 const text=l.kind==='出站换乘'?'先出站，走到'+display(l.s)+'再安检进站，预留 '+l.walk+' 分钟。':l.kind==='换支线'?'换同一条线的另一条支线，上车前看清终点站。':({direct:'两边站台有通道直接相连，',hall:'要先上到站厅，再下到 '+l.n+'号线站台，',passage:'要走一段换乘通道，'}[l.way]||'跟指示牌去 '+l.n+'号线，')+'步行估 '+minutes(l.walk)+' 分钟。'
 return '<div class="change"><b>'+l.kind+'</b>'+text+'</div>'
}
function detail(p){
 return '<ol class="trip group">'+p.legs.map((l,i)=>{
 const prev=p.legs[i-1]
 return '<li class="stop'+(i?'':' first')+'"><b>'+display(prev?prev.end:l.s)+'</b>'+(prev?swapStep(prev,l):'')+'</li><li class="ride" style="'+tone(l.n)+'"><div>'+chip(l.n)+'<span>往 '+ends(l)+' 方向</span></div><details><summary>'+l.stops.length+' 站，'+minutes(l.t)+' 分钟</summary><p>'+l.stops.map(display).join('、')+'</p></details></li>'
 }).join('')+'<li class="stop last"><b>'+display(p.s)+'</b><small>到达</small></li></ol>'
}
function query(want=-1){
 const a=value(from),b=value(dest)
 $('results').innerHTML='';$('msg').textContent=''
 if(!a||!b)return pick(!a?from:dest)
 if(a===b){home();$('msg').textContent='起点和终点是同一个站，换一个试试。';return}
 $('home').hidden=true
 const again='<button id="again">查别的路线</button>'
 if([a,b].includes(main)&&[a,b].includes(east)){
 setLink(a,b);$('results').innerHTML='<div class="group note">两站之间走地下通道就能到，不用坐地铁。如果是换乘，要先出站，再安检进站。</div><div class="actions">'+again+'</div>';$('again').onclick=reset;return
 }
 const c=choices(a,b)
 if(!c){$('msg').textContent='暂时没有可用路线。';return}
 const {list,gain,close}=c
 let now=list[want]?want:c.best
 $('results').innerHTML=(list.length>1?'<div id="options" role="group" aria-label="选择路线"></div>':'<div class="group summary"></div>')+'<div id="detail"></div><div class="actions"><button id="share">分享路线</button>'+again+'</div><p class="foot">时间含候车和换乘。赶上车接近左边的数，错过一班接近右边的数，以现场为准。</p>'
 function draw(){
 const p=list[now]
 if(list.length>1){
 const more=Math.max(1,Math.round(list[1].time)-Math.round(list[0].time))
 $('options').innerHTML=list.map((r,i)=>'<button aria-pressed="'+(i===now)+'"><span class="name">'+(i?gain.label:'最快')+(i===c.best?'<em>推荐</em>':'')+'</span><span class="time'+(span(r).length>5?' long':'')+'"><b>'+span(r)+'</b> 分钟</span>'+bar(r)+'<span class="why">'+(i?(close?'时间差不多，':'多约 '+more+' 分钟，')+gain.text:changes(r))+'</span></button>').join('')
 ;[...$('options').children].forEach((x,i)=>x.onclick=()=>{now=i;draw();$('options').children[i].focus()})
 }else{
 const same=count(p,'同台换乘')
 document.querySelector('.summary').innerHTML='<span class="time"><b>'+span(p)+'</b> 分钟</span><span class="why">'+changes(p)+(same?'，'+(same===p.legs.length-1?'都是同台':same+' 次同台'):'')+'</span>'+bar(p)
 }
 $('detail').innerHTML=detail(p)
 $('share').onclick=()=>share(a,b,p,list.length>1?now:-1)
 setLink(a,b,list.length>1?now:-1)
 }
 draw();$('again').onclick=reset
 store.set('recent',[[a,b],...recent().filter(r=>r[0]!==a||r[1]!==b)].slice(0,5))
 scrollTo({top:0})
}
function reset(){setField(from,'');setField(dest,'');home();scrollTo({top:0})}
const link=(a,b,now)=>'#'+new URLSearchParams({from:a,to:b,...(now>=0?{route:now?'easy':'fast'}:{})})
function setLink(a,b,now=-1){try{history.replaceState(null,'',a?link(a,b,now):location.pathname+location.search)}catch{}}
async function share(a,b,p,now){
 const online=/^https?:$/.test(location.protocol),btn=$('share')
 const text=display(a)+' → '+display(b)+'，约 '+span(p)+' 分钟：'+p.legs.map((l,i)=>(i?'在'+display(p.legs[i-1].end)+(l.kind==='站内换乘'?'换乘':l.kind):'')+l.n+'号线往'+ends(l).replaceAll(' ','')+'方向').join('，')
 const url=location.href.split('#')[0]+link(a,b,now)
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share(online?{title:'轻松换乘',text,url}:{text});return}catch(e){if(e.name==='AbortError')return}}
 const full=online?text+'\n'+url:text
 try{await navigator.clipboard.writeText(full);btn.textContent=online?'已复制路线和链接':'已复制路线文字'}
 catch{show('复制这段文字','<textarea id="copy" readonly rows="6"></textarea>');$('copy').value=full;$('copy').select();return}
 setTimeout(()=>btn.textContent='分享路线',2000)
}
function rows(el,list){
 el.innerHTML=list.map(([a,b])=>'<button><b>'+display(a)+'</b><i>→</i><b>'+display(b)+'</b></button>').join('')
 ;[...el.children].forEach((x,i)=>x.onclick=()=>{setField(from,list[i][0]);setField(dest,list[i][1]);query()})
}
function showRecent(){
 const list=recent();$('history').hidden=!list.length;$('demo').hidden=!!list.length;rows($('recent'),list)
}
rows($('examples'),[['龙翔桥','大关'],['九堡','新塘'],['朝阳','景芳']])
$('forget').onclick=()=>{store.set('recent',[]);showRecent()}
function openLink(){
 const h=new URLSearchParams(location.hash.slice(1)),a=h.get('from'),b=h.get('to')
 if(!a&&!b)return
 if(!known(a)||!known(b)){home();$('msg').textContent='链接里的车站没找到，重新选一下吧。';return}
 // mode 是旧版链接的写法
 const want=h.get('route')==='easy'||h.get('mode')==='2'?1:h.get('route')==='fast'||h.get('mode')==='0'?0:-1
 setField(from,a);setField(dest,b);query(want)
}
addEventListener('hashchange',openLink)
// Piecewise station anchors in schematic coordinates
const paths=[
'0 1070 1160 1 1070 1070 4 1070 945 5 915 825 7 795 725 9 705 675 12 705 480 13 810 440 15 1080 440 16 1150 440 20 1360 440 25 1650 440 27 1650 570 32 1890 890',
'0 315 70 1 440 70 7 440 400 8 440 510 11 570 510 13 635 550 14 635 595 15 705 615 17 810 615 20 1050 695 21 1180 840 25 1270 1000 27 1270 1070 32 1270 1300',
'0 240 130 1 240 330 2 190 355 3 190 410 4 230 475 6 230 595 15 570 595 17 635 595 18 705 550 19 705 480 23 675 350 24 870 255 32 1250 85',
'0 780 1190 2 780 1090 6 830 905 8 915 825 10 1000 770 12 1050 695 16 1080 440 17 1150 440 19 1180 305 20 1180 255 22 870 255 23 865 170 29 515 170 31 440 170 32 325 230',
'0 65 475 2 230 475 4 285 430 5 285 400 11 440 400 13 515 365 16 675 350 18 810 350 20 810 440 22 810 615 24 795 725 25 775 785 27 830 905 28 930 1020 29 960 1070 31 1070 1070 34 1270 1070 39 1510 1160',
'0 115 1350 3 115 1180 5 215 1120 11 485 1120 15 780 1090 19 930 1020 21 1070 945 23 1100 870 25 1180 840 28 1125 660 31 1080 370 32 1080 285',
'0 715 785 1 775 785 3 925 735 4 1000 770 5 1100 870 6 1100 1000 8 1270 1000 12 1530 1000 16 1890 890 17 1980 855 18 2030 795 21 2030 440 23 2030 300',
'0 1650 440 5 2030 440 8 2220 440',
'0 925 735 2 1050 695 4 1125 660 5 1190 630 8 1340 620 10 1360 440 20 1360 55',
'0 515 60 2 515 170 6 515 365 9 570 510 10 570 550 11 570 595',
'0 12 850 4 12 640 9 90 535 11 230 475',
'0 240 330 1 285 430 4 405 550 6 570 550 7 635 550 8 705 480 10 1080 370 11 1190 630 15 1890 890 16 1980 855',
'0 135 670 3 305 670 4 345 595','0 485 1280 3 485 1120']
function diagram(){
 const pts=new Map();let svg=''
 routes.forEach((r,id)=>{
 let a=paths[id].split(' ').map(Number),p=[]
 for(let k=0;k<a.length-3;k+=3){
 const [i,x,y,j,u,v]=a.slice(k,k+6)
 for(let h=i;h<=j;h++){let f=(h-i)/(j-i);pts.set(r.a[h],[x+f*(u-x),y+f*(v-y)])}
 }
 for(const s of r.a){const xy=pts.get(s);p.push(xy);if(id>=12&&['西溪湿地南','美院象山'].includes(s))break}
 svg+='<polyline points="'+p.join(' ')+'" fill="none" stroke="'+colors[r.n]+'" stroke-width="7" stroke-linejoin="round"/>'
 })
 for(const [s,[x,y]] of pts)svg+='<g data-s="'+s+'"><circle cx="'+x+'" cy="'+y+'" r="'+(pairs[s]?9:5)+'" class="'+(pairs[s]?'same':'')+'"/><text transform="translate('+ (x+6)+' '+(y-10)+') rotate(-38)" font-size="15">'+display(s)+'</text></g>'
 return '<svg viewBox="-15 -50 2370 1450" width="1900" xmlns="http://www.w3.org/2000/svg">'+svg+'</svg>'
}
$('network').onclick=()=>{
 show('线网图','<p class="foot">拖动浏览，点站名选站。实心圆点是能同台换乘的站。</p><div id="map">'+diagram()+'</div><div class="pills"><button id="minus">缩小</button><button id="plus">放大</button><button id="all">全图</button></div><h2>同台换乘站</h2><p class="foot">只有特定方向能同台，查路线时会自动判断。</p><div class="group">'+Object.entries(pairs).map(([s,[a,b]])=>'<button data-s="'+s+'"><b>'+s+'</b><span>'+chip(a)+chip(b)+'</span></button>').join('')+'</div>','tall')
 const m=$('map'),svg=m.firstElementChild
 function zoom(w){let x=(m.scrollLeft+m.clientWidth/2)/svg.clientWidth,y=(m.scrollTop+m.clientHeight/2)/svg.clientHeight;svg.setAttribute('width',Math.max(m.clientWidth,Math.min(3600,w)));m.scrollLeft=svg.clientWidth*x-m.clientWidth/2;m.scrollTop=svg.clientHeight*y-m.clientHeight/2}
 m.scrollLeft=655-m.clientWidth/2;m.scrollTop=480-m.clientHeight/2
 $('minus').onclick=()=>zoom(svg.clientWidth/1.4);$('plus').onclick=()=>zoom(svg.clientWidth*1.4);$('all').onclick=()=>zoom(m.clientWidth)
 for(const g of inside.querySelectorAll('[data-s]'))g.onclick=()=>{const s=g.dataset.s;show(display(s),'<div class="actions"><button id="a">设为起点</button><button id="b">设为终点</button></div>');$('a').onclick=()=>choose(from,s,false);$('b').onclick=()=>choose(dest,s,false)}
}
showRecent()
openLink()
