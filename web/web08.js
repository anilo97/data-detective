/* WEB-08 「소나기」 인사이트(08차시 7-1 「소나기」). 네 칸은 고르고 두 칸은 쓴다.
   저장 이름은 insight08 (web08은 폐지한 옛 활동의 기록이 남아 있을 수 있어 쓰지 않는다).
   저장 형태 = {region, rule, ev:[증거 번호 2개], why, limit, idea, done}
   g = 지역: [고등학교 수, 500m 안에 공원이 있는 학교 수, 1km 안에도 없는 학교 수, 근린공원만 볼 때의 비율]. 노션 08차시 1-1, 5-1~5-3의 표와 같다. */
const W8={
 g:{남구:[7,7,0,14.3],달서구:[23,21,0,43.5],서구:[6,5,1,66.7],동구:[11,9,1,36.4],북구:[17,13,2,52.9],달성군:[10,7,0,20],수성구:[17,10,0,29.4],중구:[4,1,0,0],군위군:[1,0,0,0]},
 rules:['500m 이내에 공원이 있는 학교의 비율','가까운 공원이 없는 학교의 수','공원까지 아주 먼 학교','이용할 만한 공원의 종류'],
 limits:['학생이 실제로 사는 곳이나 방과 후에 다니는 길을 반영하지 못했다.','직선거리라서 도로, 횡단보도, 하천을 반영하지 못했다.','공원의 실제 출입구 위치를 반영하지 못했다.','500m가 모든 학생에게 알맞은 기준인지 확인하지 못했다.','학교마다 다른 학생 수를 반영하지 못했다.','공원 자료에 중복이나 잘못된 기록이 있을 수 있다.','대구 바깥의 가까운 공원을 반영하지 못했다.','청소년이 실제로 이용하기 좋은 공원인지 확인하지 못했다.']}
const w8Val=[([n,a])=>a/n*100,([n,a])=>n-a,x=>x[2],x=>x[3]]
/* 다른 지역과 견준 순서. 0곳이거나 네 번째부터는 쓰지 않는다. */
function w8Rank(r,i){
 const v=w8Val[i](W8.g[r]),all=Object.values(W8.g).map(w8Val[i]),low=i===0||i===3
 if(!low&&!v)return''
 const k=all.filter(x=>low?x<v:x>v).length+1,tie=all.filter(x=>x===v).length>1
 if(k>3)return''
 return`, 9개 지역 중 ${tie?'공동으로 ':''}${['','가장','두 번째로','세 번째로'][k]} ${low?'낮다':'많다'}`
}
function w8Ev(r,i){
 const [n,a,far,near]=W8.g[r],k=w8Rank(r,i)
 return[`500m 안에 공원이 있는 학교는 ${n}곳 중 ${a}곳(${(a/n*100).toFixed(1)}%)이다${k}.`,`500m 안에 공원이 없는 학교는 ${n-a}곳이다${k}.`,`1km로 넓혀도 공원이 없는 학교는 ${far}곳이다${k}.`,`근린공원만 보면 500m 안에 공원이 있는 학교는 ${near.toFixed(1)}%이다${k}.`][i].replace('%이다, ','%로, ').replace('이다, ','으로, ')
}
/* 고른 증거를 다시 생각해 보게 하는 안내. 저장은 막지 않는다. */
function w8Hint(r,ev){
 const [n,a,far]=W8.g[r],weak=ev.filter(i=>i===0?a===n:i===1?a===n:i===2?!far:false),o=[]
 if(weak.length)o.push(`“${w8Ev(r,weak[0])}” 이 숫자는 주장을 뒷받침하기 어렵습니다. 지역이나 증거를 다시 살펴보세요.`)
 if(ev.includes(0)&&ev.includes(1))o.push('두 숫자는 같은 사실을 다르게 나타낸 것입니다. 하나는 다른 숫자로 바꿔 보세요.')
 return o.map(x=>`<p class="hint">${x}</p>`).join('')
}
const w8Claim=r=>`${r}의 학교 주변 공원 접근성을 먼저 살펴봐야 한다.`
const w8Lines=r=>{const d=r?.data;return d?.done?[['주장',w8Claim(d.region)],['중요하게 본 기준',d.rule],['증거',d.ev.map(i=>w8Ev(d.region,i)).join(' ')],['추론',d.why],['한계',d.limit],['제안',d.idea]]:null}
/* 선생님 화면 */
const w8Teacher=r=>w8Lines(r)?.map(x=>x.join(': '))

function web08(edit){
 const old=rec.insight08?.data,top='<span class="tag">WEB-08 · 08차시</span><h1>소년과 소녀에게 답해 봅시다</h1>'+flow(4)
 if(old?.done&&edit!==true&&!draft('web08')){
  page(top+`<div class="ok"><b>「소나기」 인사이트를 저장했습니다.</b> 3일차의 MY REPORT에도 자동으로 들어갑니다.</div>
  <section><h2>「소나기」 인사이트</h2>${w8Lines(rec.insight08).map(([n,t])=>`<div class="st"><h3>${n}</h3><p style="white-space:pre-wrap">${esc(t)}</p></div>`).join('')}<button id="ed">고치기</button></section>${nextBtn('web08')}`)
  $('ed').onclick=()=>{web08(true);scrollTo(0,0)};return
 }
 const s=draft('web08')||(old?structuredClone(old):{region:'',rule:'',ev:[],why:'',limit:'',idea:'',done:false}),keep=()=>setDraft('web08',s)
 const chips=(k,a)=>`<div class="chips" data-k="${k}">${a.map(v=>`<button type="button" data-v="${v}">${v}</button>`).join('')}</div>`
 const rows=(k,a)=>`<div data-k="${k}">${a.map(v=>`<button type="button" class="pickm end" data-v="${v}">${v}</button>`).join('')}</div>`
 page(top+`${old?.done?'<button type="button" id="bk" style="margin-bottom:12px">← 고치지 않고 돌아가기</button>':''}<p>두 사람 같은 학생들을 위해 <b>어느 지역의 공원 접근성을 먼저 살펴봐야 할까요?</b> <span class="muted">네 칸은 고르고, 두 칸만 씁니다. 정답은 없습니다.</span></p>
 <section><h2>① 주장: 먼저 살펴볼 지역을 고르세요</h2>${chips('region',Object.keys(W8.g))}</section>
 <section><h2>② 기준: 무엇을 가장 중요하게 보았나요?</h2>${rows('rule',W8.rules)}</section>
 <section><h2>③ 증거: 주장을 뒷받침하는 숫자를 두 개 고르세요</h2><div id="ev"></div></section>
 <section><h2>④ 추론: 이 증거가 왜 주장을 뒷받침하나요?</h2><label for="wy" class="muted">②에서 고른 기준과 ③의 숫자를 이어 한두 문장으로 쓰세요.</label><textarea id="wy" maxlength="400">${esc(s.why)}</textarea></section>
 <section><h2>⑤ 한계: 이번 분석으로 알 수 없는 것을 하나 고르세요</h2>${rows('limit',W8.limits)}</section>
 <section><h2>⑥ 제안: 두 사람 같은 학생에게 도움이 될 방법은?</h2><label for="id" class="muted">한두 문장으로 쓰세요. 확신하기 어렵다면 “먼저 조사해 보자”는 제안도 좋습니다.</label><textarea id="id" maxlength="400">${esc(s.idea)}</textarea></section>
 <p class="err" id="err" role="alert"></p><button class="main" id="sv">인사이트 저장하기</button>`)
 const paint=()=>{
  for(const k of ['region','rule','limit'])app.querySelectorAll(`[data-k=${k}] button`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===s[k]))
  $('ev').innerHTML=s.region?[0,1,2,3].map(i=>`<button type="button" class="pickm end" data-e="${i}" aria-pressed="${s.ev.includes(i)}">${s.region}: ${w8Ev(s.region,i)}${W8.rules[i]===s.rule?' <span class="okline">내 기준과 이어져요</span>':''}</button>`).join('')+w8Hint(s.region,s.ev):'<p class="muted">①에서 지역을 고르면 그 지역의 숫자가 나옵니다.</p>'
  $('ev').querySelectorAll('button').forEach(b=>b.onclick=()=>{const i=+b.dataset.e;s.ev=s.ev.includes(i)?s.ev.filter(x=>x!==i):[...s.ev,i].slice(-2);keep();paint();$('ev').querySelector(`[data-e="${i}"]`).focus()})
 }
 app.querySelectorAll('[data-k] button').forEach(b=>b.onclick=()=>{const k=b.parentNode.dataset.k;if(k==='region'&&s.region!==b.dataset.v)s.ev=[];s[k]=b.dataset.v;keep();paint()})
 $('wy').oninput=e=>{s.why=e.target.value;keep()};$('id').oninput=e=>{s.idea=e.target.value;keep()};paint()
 if(old?.done)$('bk').onclick=()=>{setDraft('web08');web08();scrollTo(0,0)}
 $('sv').onclick=()=>busy($('sv'),'err',async()=>{
  const bad=m=>{throw new Error(m)}
  if(!s.region)bad('①에서 지역을 골라 주세요.');if(!s.rule)bad('②에서 기준을 골라 주세요.');if(s.ev.length!==2)bad('③에서 증거를 두 개 골라 주세요.')
  if(s.why.trim().length<10)bad('④에 이유를 한 문장 이상 써 주세요.');if(!s.limit)bad('⑤에서 한계를 하나 골라 주세요.');if(s.idea.trim().length<10)bad('⑥에 제안을 한 문장 이상 써 주세요.')
  rec.insight08=await Store.save('insight08',{...s,ev:[...s.ev].sort(),why:s.why.trim(),idea:s.idea.trim(),done:true});setDraft('web08');web08();scrollTo(0,0)})
}
