
const original=itineraryData, key='korea-apple-zh-v1', $=id=>document.getElementById(id), clone=x=>JSON.parse(JSON.stringify(x)), esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));let state={days:clone(original),done:{},checks:{}},filter='全部',day='全部',editing=null;try{let v=JSON.parse(localStorage.getItem(key));if(v&&Array.isArray(v.days))state=v}catch{}

function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{alert('无法保存到浏览器，请导出备份。')}}

const fmt=x=>new Date(x+'T12:00:00').toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'short'});

const photos=["https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Hydrangea_macrophylla_in_front_of_Seongsan_Ilchulbong_volcano_at_blue_hour_in_Jeju_Island_South_Korea.jpg/960px-Hydrangea_macrophylla_in_front_of_Seongsan_Ilchulbong_volcano_at_blue_hour_in_Jeju_Island_South_Korea.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Gwangan_Bridge_and_Gwangalli_Beach_-_Gwangalli2721.jpg/960px-Gwangan_Bridge_and_Gwangalli_Beach_-_Gwangalli2721.jpg", "https://upload.wikimedia.org/wikipedia/commons/7/7f/%EB%8F%84%EC%8B%9C%EC%99%80%EC%9D%98_%EA%B3%B5%EC%A1%B4.jpg"];

const cities=['济州岛','釜山','首尔'];

$('cities').innerHTML=cities.map((c,i)=>`<article class="city" data-city="${c}"><img src="${photos[i]}" alt="${c}" loading="lazy"><div><h3>${["🌋","🌊","🏙️"][i]} ${c}</h3><small>${['1月17–20日 · 海岛自驾','1月20–22日 · 海岸风光','1月22–25日 · 都市探索'][i]}</small></div></article>`).join('');

document.querySelectorAll('[data-city]').forEach(el=>el.onclick=()=>{filter=el.dataset.city;day='全部';render();location.hash='plan'});function cityIcon(c){return ({'济州岛':'🌋','釜山':'🌊','首尔':'🏙️','交通':'✈️'})[c]||'📅'}

function activityIcon(a){const t=a.title||'';const rules=[[/租车|租赁汽车|自驾|取车|还车/,'🚗'],[/机场|候机|值机/,'🛫'],[/高铁|KTX|列车|火车|釜山站/,'🚄'],[/飞往|航班|转机/,'✈️'],[/咖啡|茶博物馆|茶园/,'☕'],[/午餐|晚餐|早餐|美食|餐厅|小吃/,'🍽️'],[/酒店|入住|退房/,'🏨'],[/购物|百货|商场|商店/,'🛍️'],[/海滩|海岸|海景|海水浴场/,'🌊'],[/龙宫寺|奉恩寺/,'🛕'],[/景福宫|韩屋/,'🏯'],[/日出峰|城山/,'🌋'],[/山茶花/,'🌺'],[/图书馆/,'📚'],[/夜景|日落/,'🌇'],[/行李/,'🧳']];return rules.find(([r])=>r.test(t))?.[1]||({'航班':'✈️','自驾':'🚗','交通':'🚇','高铁':'🚄','咖啡':'☕','美食':'🍽️','酒店':'🏨','购物':'🛍️','景点':'📸','休息':'🛌'})[a.category]||'📌'}

function render(){let all=state.days.flatMap(d=>d.activities);$('summary').textContent=`共 ${all.length} 项活动 · 已完成 ${all.filter(a=>state.done[a.id]).length} 项 · 推荐活动可自由调整`;$('filters').innerHTML=['全部','济州岛','釜山','首尔','交通'].map(c=>`<button class="${filter===c?'active':''}" data-filter="${c}">${c}</button>`).join('');$('sidebar').innerHTML=['全部',...state.days.map(d=>d.date)].map(x=>`<button data-day="${x}" class="${day===x?'active':''}">${x==='全部'?'全部日期':fmt(x)}</button>`).join('');$('mobile').innerHTML='<option>全部</option>'+state.days.map(d=>`<option value="${d.date}">${fmt(d.date)}</option>`).join('');$('mobile').value=day;$('days').innerHTML=state.days.filter(d=>(filter==='全部'||d.city===filter)&&(day==='全部'||d.date===day)).map(d=>`<article class="day"><div class="dayhead"><div><small>第 ${original.findIndex(x=>x.date===d.date)+1} 天 · ${fmt(d.date)}</small><h3>${cityIcon(d.city)} ${esc(d.title)}</h3><small>${esc(d.subtitle)}</small></div><span class="tag">${esc(d.city)}</span></div>${d.activities.map(a=>`<div class="activity ${state.done[a.id]?'done':''}"><time>${esc(a.time)}</time><div><strong><span class="emoji">${activityIcon(a)}</span> ${esc(a.title)}</strong><p>${esc(a.detail)}</p><div class="meta"><span class="tag ${a.kind==='planned'?'planned':''}">${a.kind==='planned'?'原定行程':'推荐安排'}</span><span>${esc(a.category)}</span>${a.place?`<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.place)}">📍 地图 ↗</a>`:''}<button data-action="done" data-id="${esc(a.id)}">${state.done[a.id]?'已完成 ✓':'完成'}</button><button data-action="edit" data-id="${esc(a.id)}">编辑</button><button data-action="delete" data-id="${esc(a.id)}">删除</button></div></div></div>`).join('')}<div class="note">${esc(d.notes)}</div></article>`).join('')||'<p>没有符合条件的行程。</p>'}

function openEdit(a,d){editing=a?.id||null;$('formtitle').textContent=a?'编辑活动':'新增活动';$('date').innerHTML=state.days.map(x=>`<option value="${x.date}">${fmt(x.date)}</option>`).join('');$('date').value=d||state.days[0].date;for(const [id,k] of [['time','time'],['name','title'],['place','place'],['detail','detail']])$(id).value=a?.[k]||'';$('editor').showModal()}

$('filters').onclick=e=>{if(e.target.dataset.filter){filter=e.target.dataset.filter;day='全部';render()}};

$('sidebar').onclick=e=>{if(e.target.dataset.day){day=e.target.dataset.day;filter='全部';render()}};

$('mobile').onchange=e=>{day=e.target.value;filter='全部';render()};

$('days').onclick=e=>{let b=e.target.closest('[data-action]');if(!b)return;let id=b.dataset.id,d=state.days.find(d=>d.activities.some(a=>a.id===id)),a=d.activities.find(a=>a.id===id);if(b.dataset.action==='edit'){openEdit(a,d.date);return}if(b.dataset.action==='done')state.done[id]=!state.done[id];if(b.dataset.action==='delete'&&confirm('确定删除这项活动？'))d.activities=d.activities.filter(a=>a.id!==id);save();render()};

$('add').onclick=()=>openEdit(null,day==='全部'?null:day);

$('cancel').onclick=()=>$('editor').close();

$('form').onsubmit=e=>{e.preventDefault();let old=state.days.find(d=>d.activities.some(a=>a.id===editing)),a=old?.activities.find(a=>a.id===editing)||{id:'custom-'+Date.now(),kind:'suggested',category:'自定义'};Object.assign(a,{time:$('time').value,title:$('name').value,place:$('place').value,detail:$('detail').value});let target=state.days.find(d=>d.date===$('date').value);if(old!==target){if(old)old.activities=old.activities.filter(x=>x.id!==editing);target.activities.push(a)}target.activities.sort((a,b)=>a.time.localeCompare(b.time));save();$('editor').close();day=target.date;filter='全部';render()};

const checks=['确认所有航班及返程日期','确认济州岛取车及还车','确认1月22日KTX车票（以官方售票时间为准）','确认海云台天空胶囊列车预约及天气','准备保暖内衣、防风外套及冬季鞋'];function renderChecks(){$('checks').innerHTML=checks.map((c,i)=>`<label><input type="checkbox" data-i="${i}" ${state.checks[i]?'checked':''}> ${c}</label>`).join('')}

$('checks').onchange=e=>{state.checks[e.target.dataset.i]=e.target.checked;save()};

$('export').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));a.download='韩国旅行备份.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};

$('import').onclick=()=>$('file').click();

$('file').onchange=async e=>{try{let v=JSON.parse(await e.target.files[0].text());if(!Array.isArray(v.days)||v.days.length!==11||!v.days.every(d=>Array.isArray(d.activities)&&original.some(x=>x.date===d.date)))throw Error();state={days:v.days,done:v.done||{},checks:v.checks||{}};save();render();renderChecks()}catch{alert('无法导入此备份文件。')}e.target.value=''};

$('reset').onclick=()=>{if(confirm('确定清除所有个人修改？')){state={days:clone(original),done:{},checks:{}};save();render();renderChecks()}};

let n=Math.ceil((new Date('2027-01-16T00:00:00+09:00')-Date.now())/86400000);$('countdown').textContent=Math.max(0,n);if(n<=0)$('countlabel').textContent='出发日已到';render();renderChecks();