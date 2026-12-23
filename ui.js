const $=s=>document.getElementById(s),modal=$('modal'),inside=$('inside'),from=$('from'),dest=$('dest')
let mode=1
const chip=n=>'<span class="chip" style="background:'+colors[n]+'">'+n+'号线</span>'
const display=s=>s===east?'火车东站（东广场）':s
function show(title,html){
 $('title').textContent=title;inside.innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
$('close').onclick=()=>modal.close()
function choose(field,s){
 field.value=display(s);modal.close();$('msg').textContent='';$('results').innerHTML='';$('demo').hidden=false
}
function pick(field,initial=''){
 show(field===from?'选择出发站':'选择目的站','<input id="finder" placeholder="搜索站名，如 武林" autocomplete="off" aria-label="搜索站名"><div class="options" id="lines"></div><div id="list" class="list"></div>')
 const finder=$('finder')
 function refresh(n){
 let q=finder.value.replace(/[（）()\s]/g,'')
 const stations=n?[...new Set(routes.filter(r=>r.n==n).flatMap(r=>r.a))]:[...nodes.keys()].filter(s=>s.includes(q)||s+'站'===q).sort((a,b)=>a.localeCompare(b,'zh'))
 $('list').innerHTML=stations.map(s=>'<button data-s="'+s+'"><span>'+[...nodes.get(s)].map(chip).join('')+'</span>'+display(s)+'</button>').join('')||'<p>没找到这个站，试试输入部分站名。</p>'
 $('list').scrollTop=0
 for(const b of $('list').children)b.onclick=()=>b.dataset.s&&choose(field,b.dataset.s)
 }
 $('lines').innerHTML=Object.keys(raw).map(n=>'<button style="border-bottom:3px solid '+colors[n]+'">'+n+'号线</button>').join('')
 for(const b of $('lines').children)b.onclick=()=>{finder.value='';refresh(parseInt(b.textContent));for(const x of $('lines').children)x.style.fontWeight=x===b?750:400}
 finder.oninput=()=>refresh();finder.value=initial;refresh();finder.focus()
}
for(const field of [from,dest]){field.onclick=()=>pick(field);field.onkeydown=e=>{if(e.key==='Enter')pick(field)}}
$('swap').onclick=()=>{[from.value,dest.value]=[dest.value,from.value];if(from.value&&dest.value)query(false)}
const tabs=[...document.querySelectorAll('nav button')]
tabs.forEach((b,i)=>b.onclick=()=>{mode=i;tabs.forEach(x=>x.classList.toggle('on',x===b));if(from.value&&dest.value)query(false)})
function card(p,heading,reason){
 const legs=p.legs
 return '<section><div class="row"><b>'+heading+'</b><small>'+legs.reduce((a,l)=>a+l.stops.length,0)+' 站 · '+(legs.length===1?'直达':(legs.length-1)+' 次换乘')+'</small></div><div class="row"><div>约 <span class="time">'+Math.round(p.time)+'</span> 分钟</div><div>'+legs.map(l=>chip(l.n)).join('')+'</div></div><div class="tip">'+reason+'</div><div style="padding-top:12px">'+legs.map((l,i)=>{
 const same=l.kind==='同台换乘',prev=legs[i-1]
 let note=same?'下车后到对面站台，无需上下楼。':l.kind==='出站换乘'?'需出站步行至另一站，预留安检时间。':l.kind==='换支线'?'换乘另一支线，请确认列车终点。':'按站内换乘指示前往下一站台。'
 if(same&&l.s==='西湖文化广场'&&prev.stops.slice(0,-1).includes('武林广场'))note='先经过武林广场，在这里下车，去对面站台。'
 return '<div class="leg" style="--c:'+colors[l.n]+'"><b>'+display(l.s)+'</b>'+(i?'<div class="'+(same?'tag':'muted')+'">'+l.kind+'</div><small>'+note+'</small>':'')+chip(l.n)+'往 '+[...new Set(l.to)].join(' / ')+' 方向<details><summary>乘坐 '+l.stops.length+' 站 · 约 '+Math.round(l.t+.0001)+' 分钟</summary><p>'+l.stops.map(display).join(' → ')+'</p></details></div>'
 }).join('')+'<div class="finish"><b>'+display(p.s)+' · 到达</b></div></div><small>含预计候车和换乘时间，实际以现场为准。</small></section>'
}
function query(scroll=true){
 const [a,b]=[from,dest].map(x=>x.value.replace(/[（）]/g,''))
 $('results').innerHTML='';$('msg').textContent=''
 if(!a||!b)return pick(!a?from:dest)
 if(a===b){$('msg').textContent='起点与终点相同，请重新选择。';return}
 $('demo').hidden=true
 if([a,b].includes(main)&&[a,b].includes(east)){$('results').innerHTML='<section>两站之间请按现场指示步行，经出站通道换乘，留足安检时间。</section>';return}
 const [p,alt]=plan(a,b,mode)
 if(!p){$('msg').textContent='暂无可用路线';return}
 const x=p.legs.filter(l=>l.kind==='同台换乘').length
 const reason=p.legs.length===1&&alt&&mode?'一趟直达，比预计最快多 '+(Math.round(p.time)-Math.round(alt.time))+' 分钟。':p.legs.length===1?'一趟直达，中途不用换车。':(alt&&mode?'比预计最快多 '+Math.max(0,Math.round(p.time)-Math.round(alt.time))+' 分钟，':'预计最快，')+(x?x+' 次同台换乘。':'请按下方站点换车。')
 $('results').innerHTML=card(p,tabs[mode].textContent,reason)+(alt?'<details><summary>对比'+(mode?'最快路线':'综合推荐')+' · 约 '+Math.round(alt.time)+' 分钟</summary>'+card(alt,mode?'预计最快':'综合推荐',alt.legs.slice(1).map(l=>l.s+' · '+l.kind).join('，')||'直达')+'</details>':'')
 if(scroll)$('results').scrollIntoView({behavior:'smooth',block:'start'})
}
$('go').onclick=()=>query()
for(const [a,b] of [['龙翔桥','大关'],['九堡','新塘'],['朝阳','景芳']]){
 const btn=document.createElement('button');btn.innerHTML=a+'　→　'+b+'<span>查看路线 ›</span>';btn.onclick=()=>{from.value=a;dest.value=b;query()};$('examples').append(btn)
}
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
'0 240 330 1 285 430 4 405 550 6 570 550 7 635 550 8 705 480 10 1080 370 11 1190 630 14 1890 890 15 1980 855',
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
 for(const [s,[x,y]] of pts)svg+='<g data-s="'+s+'"><circle cx="'+x+'" cy="'+y+'" r="'+(pairs[s]?9:5)+'" fill="'+(pairs[s]?'#ffcf71':'white')+'" stroke="#25564b" stroke-width="2"/><text transform="translate('+ (x+6)+' '+(y-10)+') rotate(-38)" font-size="15">'+display(s)+'</text></g>'
 return '<svg viewBox="-15 -50 2370 1450" width="1900" xmlns="http://www.w3.org/2000/svg">'+svg+'</svg>'
}
$('network').onclick=()=>{
 show('杭州地铁 · 线网示意图','<small>拖动浏览，点站名选站。金色圆点代表有同台换乘的车站。</small><div class="options"><button id="minus">缩小 −</button><button id="plus">放大 ＋</button><button id="all">全图</button></div><div id="map">'+diagram()+'</div><h3>11 个同台换乘站</h3><small>只有特定方向可同台，查询路线时自动判断。</small>'+Object.entries(pairs).map(([s,[a,b]])=>'<div class="row line"><button data-s="'+s+'">'+s+' ›</button><div>'+chip(a)+chip(b)+'</div></div>').join(''))
 const m=$('map'),svg=m.firstElementChild
 function zoom(w){let x=(m.scrollLeft+m.clientWidth/2)/svg.clientWidth,y=(m.scrollTop+m.clientHeight/2)/svg.clientHeight;svg.setAttribute('width',Math.max(m.clientWidth,Math.min(3600,w)));m.scrollLeft=svg.clientWidth*x-m.clientWidth/2;m.scrollTop=svg.clientHeight*y-m.clientHeight/2}
 m.scrollLeft=655-m.clientWidth/2;m.scrollTop=480-m.clientHeight/2
 $('minus').onclick=()=>zoom(svg.clientWidth/1.4);$('plus').onclick=()=>zoom(svg.clientWidth*1.4);$('all').onclick=()=>zoom(m.clientWidth)
 for(const g of inside.querySelectorAll('[data-s]'))g.onclick=()=>{const s=g.dataset.s;show(display(s),'<div class="options"><button id="a">设为起点</button><button id="b">设为终点</button></div>');$('a').onclick=()=>choose(from,s);$('b').onclick=()=>choose(dest,s)}
}
