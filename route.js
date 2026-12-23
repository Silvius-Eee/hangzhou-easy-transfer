const raw={
  "1": "湘湖 滨康路 西兴 滨和路 江陵路 近江 婺江路 城站 定安路 龙翔桥 凤起路 武林广场 西湖文化广场 打铁关 闸弄口 火车东站 彭埠 七堡 九和路 九堡 客运中心 下沙西 金沙湖 高沙路 文泽路 文海南路 云水 下沙江滨 杭州大会展中心 港城大道 南阳 向阳路 萧山国际机场",
  "2": "良渚 杜甫村 白洋 金家渡 墩祥街 三墩 虾龙圩 三坝 文新 丰潭路 古翠路 学院路 下宁桥 沈塘桥 武林门 凤起路 中河北路 建国北路 庆菱路 庆春广场 钱江路 钱江世纪城 盈丰路 飞虹路 振宁路 建设三路 建设一路 人民广场 杭发厂 人民路 潘水 曹家桥 朝阳",
  "3": "吴山前村 火车西站 龙舟北路 文一西路 绿汀路 全丰 高教路 联胜路 洪园 西溪湿地南 花坞 东岳 古墩路 古荡新村 古荡 黄龙体育中心 黄龙洞 武林门 武林广场 西湖文化广场 潮王路 香积寺 大关 善贤 新天地街 汽轮广场 华丰路 同协路 桃花湖公园 丁桥 华鹤街 黄鹤山 星桥",
  "4": "浦沿 杨家墩 中医药大学 联庄 水澄桥 复兴路 南星桥 甬江路 近江 城星路 市民中心 江锦路 钱江路 景芳 新塘 新风 火车东站 彭埠 明石路 黎明 笕桥老街 华中南路 新天地街 皋亭坝 桃源街 吴家角港 独城生态公园 平安桥 储运路 杭行路 好运街 金家渡 池华街",
  "5": "南湖东 金星 绿汀路 葛巷 创景路 良睦路 杭师大仓前 永福 五常 蒋村 浙大紫金港 三坝 萍水街 和睦 大运河 拱宸桥东 善贤 西文街 东新园 杭氧 打铁关 宝善桥 建国北路 万安桥 城站 江城路 候潮门 南星桥 长河 聚才路 江晖路 滨康路 博奥路 金鸡路 人民广场 育才北路 通惠中路 火车南站 双桥 姑娘桥",
  "6": "桂花西路 公望街 阳陂湖 高桥 富阳客运中心 受降 虎啸杏 银湖 野生动物园东 中村 音乐学院 美院象山 枫桦西路 之江文化中心 西浦路 中医药大学 伟业路 诚业路 建业路 长河 江汉路 江陵路 星民 奥体中心 博览中心 钱江世纪城 丰北 亚运村 三堡 昙花庵路 元宝塘 火车东站东广场 枸桔弄",
  "7": "吴山广场 江城路 莫邪塘 观音塘 市民中心 奥体中心 兴议 明星路 建设三路 新兴路 新汉路 新街 合欢路 盈中 坎山 新港 萧山国际机场 永盛路 新镇路 义蓬 塘新线 青六中路 启成路 江东二路",
  "8": "文海南路 工商大学云滨 桥头堡 河庄路 青西三路 青六中路 仓北村 冯娄村 新湾路",
  "9": "观音塘 新业路 钱江路 江河汇 三堡 御道 五堡 六堡 红普南路 九睦路 客运中心 乔司南 乔司 翁梅 临平南高铁站 南苑 临平 邱山大街 荷禹路 五洲路 龙安",
  "10": "逸盛路 金德路 杭行路 祥园路 渡驾桥 花园岗 和睦 北大桥 翠柏路 学院路 文三路 黄龙体育中心",
  "16": "九州街 临安广场 农林大学 青山湖 八百里 青山湖科技城 南峰 南湖 中泰 禹航路 凤新路 绿汀路",
  "19": "火车西站 创景路 海创园 荆长路 西溪湿地北 五联 文三路 沈塘桥 西湖文化广场 驿城路 火车东站东广场 御道 平澜路 耕文路 知行路 萧山国际机场 永盛路"
}
// 相邻两站行车分钟数（含停站），顺序同 raw。取自杭州地铁官网工作日首末班时刻表，2026-12-23 整理
const mins={
  "1": "2.5 2.2 2.7 2 4 2 2.2 2 3 2 2 2 2.3 2.8 3 1.8 2.4 2.5 2 2.4 4 2.2 1.8 2.3 3.8 2.5 2.8 5 2.8 2.8 3 5.5",
  "2": "2 2.8 2.8 2 2.5 2.2 2.2 2 3 2 2.3 1.5 2 2.8 2.8 2 2 3.5 2 2.3 4.7 2 2.2 2.3 2.7 2 3 2 2.2 2.5 2.5 2",
  "3": "4.5 2.5 3 3.5 5 2 2.7 2.3 2.2 2.3 2.5 2.3 2.1 2 1.9 2.5 2.2 2.2 2 2.5 3.2 2.6 2.5 3.2 3.2 2.6 2.7 2.3 2.5 2.9 2.6 2.5",
  "4": "1.8 2 2.5 3 2 3 2.6 2 2.3 1.7 2 2.2 2.2 2.2 2.2 2 2.4 3 3 2.5 3 3 2.7 2.5 2.2 2.2 3 2.3 2.2 2.8 3 2.5",
  "5": "3.2 3.5 2.8 2.3 2.7 2.5 2.3 3 3.5 2.3 3 3 2.7 2.8 3.3 2.7 2.3 2.2 2.8 2 4 1.5 2 2.7 2 2 3 3.7 2.5 2.5 3 2 2.5 2.2 2 1.8 3.2 2.2 3.5",
  "6": "3 2.2 2.8 2.3 3.7 2.2 2.8 2.7 3.3 2.8 3.3 2.7 2.4 3.2 2.6 2.9 2.2 2 2.7 2.4 2.2 2.1 2.8 2 2.1 2.7 2.5 3 2.4 2.1 2.5 2.5",
  "7": "2.5 2 3 2.2 3.7 2.8 2.8 2.8 3.2 2 3 1.8 3 3.2 3.8 4 3.8 4 2.2 2.2 2.8 2 2",
  "8": "2 4 3.7 2.7 2 3 2.2 2.5",
  "9": "2 2 2.2 2.5 2.5 2.2 2.2 2.8 2.8 2.5 4 3 3.5 3 2.5 2.7 3 3 2.2 2",
  "10": "2.5 2.2 3 2.7 2.3 2.5 2.2 3.2 2 1.8 2",
  "16": "3 4 2.8 3 4 4.3 2.8 3 3.2 3.5 2.5",
  "19": "4 3 2.2 3.5 3.5 3 2.8 2.2 4.7 3.4 3.7 3 4 3 8 3"
}
const colors={1:'#df3548',2:'#ed772d',3:'#df9306',4:'#07985e',5:'#008b9c',6:'#3055af',7:'#814c99',8:'#a63d70',9:'#b56527',10:'#be9215',16:'#bdaa0a',19:'#009dcc'}
const pairs={武林广场:[1,3,-1],西湖文化广场:[1,3,1],火车东站:[1,4,-1],彭埠:[1,4,1],客运中心:[1,9,1],钱江路:[2,4,-1],新天地街:[3,4,1],火车西站:[3,19,1],绿汀路:[3,16,1],中医药大学:[4,6,1],观音塘:[7,9,1]}
const routes=Object.entries(raw).map(([n,s])=>({n:+n,a:s.split(' ')}))
const ride={}
function setRide(n,a,m){m.split(' ').forEach((t,i)=>{ride[[n,a[i],a[i+1]]]=ride[[n,a[i+1],a[i]]]=+t})}
for(const r of routes)setRide(r.n,r.a,mins[r.n])
for(const [n,start,branch,m] of [[3,'西溪湿地南','石马 小和山 屏峰 留下','2 3 3.7 3'],[6,'美院象山','双浦 科海路 霞鸣街','3 3.5 3']]){
 const a=routes.find(r=>r.n===n).a
 setRide(n,[...branch.split(' '),start],m)
 routes.push({n,a:branch.split(' ').concat(a.slice(a.indexOf(start)))})
}
const nodes=new Map(),rides={}
for(const r of routes)for(const s of r.a){
 if(!nodes.has(s))nodes.set(s,new Set())
 nodes.get(s).add(r.n)
}
const east='火车东站东广场',main='火车东站'
const segment=(r,i)=>ride[[r.n,r.a[i],r.a[i+1]]]
for(const s of nodes.keys()){
 const options=new Map()
 for(const r of routes){
 const i=r.a.indexOf(s);if(i<0)continue
 for(const d of [1,-1]){
 let t=0
 for(let j=i+d;r.a[j];j+=d){
 t+=segment(r,Math.min(j,j-d))
 const k=[r.n,d,r.a[j]].join()
 if(options.has(k)){options.get(k).to.push(r.a.at(d>0?-1:0));continue}
 options.set(k,{n:r.n,d,s,end:r.a[j],to:[r.a.at(d>0?-1:0)],stops:r.a.slice(Math.min(i,j),Math.max(i,j)+1)[d>0?'slice':'reverse']().slice(1),t})
 }
 }
 }
 rides[s]=Array.from(options.values())
}
// 各换乘站怎么走，按公开的车站结构资料整理；分钟数是按类型估的，凤起路 5 分钟有公开报道
const ways={}
for(const [way,min,list] of [
 ['direct',2.5,'江陵路 近江 城站 打铁关 三坝 学院路 建国北路 钱江世纪城 人民广场 黄龙体育中心 善贤 创景路 和睦 江城路 三堡 文三路 武林广场 新天地街 绿汀路:3-5 绿汀路:5-16'],
 ['hall',5,'凤起路 金家渡 文海南路 萧山国际机场 市民中心 火车东站 火车东站东广场 彭埠 客运中心 观音塘 火车西站 永盛路 钱江路:2-4 绿汀路:3-16'],
 ['passage',5,'滨康路 武林门 御道 西湖文化广场:1-19 西湖文化广场:3-19 钱江路:2-9 钱江路:4-9'],
 ['passage',6,'沈塘桥']
])for(const s of list.split(' '))ways[s]={way,min}
const wayOf=(s,a,b)=>ways[s+':'+Math.min(a,b)+'-'+Math.max(a,b)]||ways[s]||{way:'',min:3.5}
function transfer(prev,r){
 if(!prev)return '上车'
 if(prev.end!==r.s)return '出站换乘'
 if(prev.n===r.n)return '换支线'
 const p=pairs[r.s]
 if(p&&p.slice(0,2).includes(prev.n)&&p.slice(0,2).includes(r.n)&&prev.d*r.d===p[2])return '同台换乘'
 return '站内换乘'
}
function search(start,end){
 if(!nodes.has(start)||!nodes.has(end)||start===end)return []
 const first={s:start,time:0,cost:0,legs:[]},q=[first],best=new Map(),out=[]
 let fast=Infinity
 for(let i=0;i<q.length;i++){
 const p=q[i],last=p.legs.at(-1)
 if(p.dead||p.time>fast+12)continue
 const ways=last&&(p.s===main||p.s===east)?rides[p.s].concat(rides[p.s===main?east:main]):rides[p.s]
 for(const r of ways){
 if(last?.n===r.n&&!(last.d===1&&r.d===-1&&['西溪湿地南','美院象山'].includes(p.s)))continue
 const kind=transfer(last,r),same=kind==='同台换乘',exit=kind==='出站换乘'
 const w=wayOf(r.s,last?.n,r.n),walk=!last?0:exit?12:same?.5:kind==='换支线'?3:w.min
 const wait=([16,19,8].includes(r.n)||([3,6].includes(r.n)&&r.to.length===1))?4:2.5
 const time=Math.round((p.time+r.t+walk+wait)*100)/100,cost=p.cost+(!last?0:exit?12:same?.5:walk+.5)
 if(time>fast+12)continue
 const key=[r.end,r.n,r.d].join(),arr=best.get(key)||[]
 if(arr.some(a=>a.time<=time+.001&&a.cost<=cost))continue
 const item={s:r.end,time,cost,legs:[...p.legs,{...r,kind,walk,wait,way:kind==='站内换乘'?w.way:''}]}
 for(const a of arr)if(time<=a.time&&cost<=a.cost)a.dead=true
 best.set(key,[...arr.filter(a=>!a.dead),item])
 if(r.end===end){fast=Math.min(fast,time);out.push(item)}
 else if(nodes.get(r.end).size>1||['西溪湿地南','美院象山'].includes(r.end))q.push(item)
 }
 }
 return out.sort((a,b)=>a.time-b.time||a.cost-b.cost)
}
const count=(p,kind)=>p.legs.filter(l=>l.kind===kind).length
// 第二条路线相对最快路线的实际好处，没有就返回空
function benefit(quick,p){
 const fewer=quick.legs.length-p.legs.length,exits=count(quick,'出站换乘')-count(p,'出站换乘'),same=count(p,'同台换乘')-count(quick,'同台换乘')
 if(fewer>0)return {label:p.legs.length===1?'直达':'少换乘',text:'少换 '+fewer+' 次'}
 if(exits>0)return {label:'不出站',text:'不用出站再安检'}
 if(!fewer&&same>0)return {label:'同台换乘',text:same+' 次换乘改成同台'}
 return null
}
// 时间范围：每次候车可能刚好赶上，也可能等满一班；走路可能快两成或慢五成。各段不会同时最坏，按平方和合并。
const total=a=>Math.sqrt(a.reduce((s,x)=>s+x*x,0))
function range(p){
 const wait=p.legs.map(l=>l.wait),walk=p.legs.map(l=>l.walk)
 return [Math.round(p.time-total([...wait,...walk.map(x=>x*.2)])),Math.round(p.time+total([...wait,...walk.map(x=>x*.5)]))]
}
// 相差不超过 5 分钟，并且在换乘误差以内，就算差不多。两条路的第一次候车不计入误差。
function similar(a,b){
 const err=[a,b].flatMap(p=>p.legs.slice(1).flatMap(l=>[l.wait,l.walk*.5]))
 return Math.abs(a.time-b.time)<=Math.min(5,total(err))
}
// 最快：估时最短。省力：多花不超过 30% 且不超过 12 分钟，并且确有好处时，换乘负担最小的一条。
// 两条差不到 1 分钟就只留省力的那条。best 是默认选中的下标。
function choices(start,end){
 const out=search(start,end),quick=out[0]
 if(!quick)return null
 const within=(p,max,part)=>p.time<=quick.time+Math.min(max,quick.time*part)+.001
 const easy=out.filter(p=>p!==quick&&within(p,12,.3)&&benefit(quick,p)&&p.cost<quick.cost).sort((a,b)=>a.time+a.cost*3-b.time-b.cost*3||a.time-b.time)[0]
 if(!easy||easy.time+easy.cost*3>=quick.time+quick.cost*3)return {list:[quick],best:0}
 if(easy.time-quick.time<1)return {list:[easy],best:0}
 return {list:[quick,easy],best:similar(quick,easy)||within(easy,5,.15)&&easy.time+easy.cost<quick.time+quick.cost?1:0,close:similar(quick,easy),gain:benefit(quick,easy)}
}
