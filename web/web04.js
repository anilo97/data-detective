/* WEB-04 분석 방법 고르기: 미션 내용(W4)과 학생 화면(web04). 선생님 화면은 w4Mine, w4Lines만 쓴다.
   보기 하나 = [이름, 알맞지 않은 까닭 또는 '' , 알맞을 때 덧붙일 말]. 데이터 보기는 까닭이 없으면 꼭 필요한 데이터다. */
const W4={
 types:[['요약형','전체에 어떤 특징이 있을까?','한 집단 전체의 특징'],['비교형','어떤 차이가 있을까?','둘 이상의 집단이나 조건의 차이'],['관계형','서로 관련이 있을까?','두 값이 함께 달라지는지'],['시계열형','시간에 따라 어떻게 변할까?','시간이 지나면서 달라지는 모습']],
 steps:[['type','1. 어떤 유형의 질문인가요?'],['data','2. 어떤 데이터가 필요한가요? 필요한 것을 모두 고르세요'],['calc','3. 어떻게 계산할까요?'],['graph','4. 어떤 그래프로 나타낼까요?']],
 groups:[['전체의 특징',['01','04','05']],['집단 비교',['02','07','08']],['변화와 관계',['03','06']]],
 m:{
 '01':{q:'우리 학교 학생들의 하루 평균 스마트폰 사용 시간은 얼마일까?',who:'우리 학교 학생 전체',type:'요약형',
  data:[['학년','학년끼리 비교하는 질문이 아닙니다.'],['학생별 하루 사용 시간',''],['스마트폰 기종','기종은 사용 시간을 구하는 데 필요하지 않습니다.']],
  calc:[['모든 시간을 더한 합계','합계는 조사한 학생이 많을수록 커집니다. 한 사람이 보통 얼마나 쓰는지 알 수 없습니다.'],['평균','','질문이 평균을 묻고 있습니다.'],['평균과 중앙값 함께 보기','','아주 오래 쓰는 학생이 있으면 평균이 커집니다. 중앙값을 함께 보면 알 수 있습니다.']],
  graph:[['막대그래프','평균 하나만 그리면 막대가 한 개뿐입니다. 학생들의 시간이 어떻게 퍼져 있는지 보이는 그래프를 골라 보세요.'],['선그래프','시간에 따른 변화를 묻는 질문이 아닙니다.'],['히스토그램','','평균 주변에 학생이 얼마나 모여 있는지 보입니다.'],['상자그림','','중앙값과 가운데 절반의 범위가 보입니다.']]},
 '02':{q:'학년별 스마트폰 사용 시간에는 어떤 차이가 있을까?',who:'우리 학교 1~3학년 학생',type:'비교형',
  data:[['학생별 하루 사용 시간',''],['시험 점수','점수와의 관계를 묻는 질문이 아닙니다.'],['학년','']],
  calc:[['학년별 합계','학생 수가 많은 학년의 합계가 커집니다. 한 사람을 기준으로 비교해야 합니다.'],['전교생 평균','평균이 하나만 나와서 학년끼리 비교할 수 없습니다.'],['학년별 평균','','학년마다 학생 수가 달라도 비교할 수 있습니다.'],['학년별 중앙값','','아주 오래 쓰는 학생이 있어도 영향을 적게 받습니다.']],
  graph:[['막대그래프','','학년별 평균이나 중앙값의 차이가 잘 보입니다.'],['원그래프','학년별 평균은 더해서 전체가 되는 값이 아닙니다.'],['상자그림','','학년 안에서 시간이 얼마나 퍼져 있는지도 비교할 수 있습니다.'],['선그래프','학년은 시간의 흐름이 아니라 서로 다른 집단입니다.']]},
 '03':{q:'최근 10년 동안 대구의 연평균 기온은 어떻게 변화했을까?',who:'대구의 최근 10년 기온 기록',type:'시계열형',
  data:[['연도',''],['다른 도시의 기온','대구의 변화만 묻고 있습니다.'],['대구의 연평균 기온',''],['대구의 강수량','기온의 변화를 묻고 있습니다.']],
  calc:[['10년 전체의 평균 하나','값이 하나만 나와서 변화를 볼 수 없습니다.'],['연도순으로 놓고 살펴보기','','오르내린 모습과 전체 흐름을 볼 수 있습니다.'],['첫해와 마지막 해만 비교하기','중간에 어떻게 오르내렸는지 알 수 없습니다. 어느 한 해가 유난히 더웠을 수도 있습니다.'],['해마다 전년과의 차이 구하기','','어느 해에 크게 달라졌는지 볼 수 있습니다.']],
  graph:[['원그래프','원그래프는 전체에서 차지하는 비율을 볼 때 씁니다.'],['히스토그램','어느 구간에 많은지는 보이지만 연도 순서가 사라집니다.'],['막대그래프','','해마다의 값을 비교할 수 있습니다. 흐름은 선그래프에서 더 잘 보입니다.'],['선그래프','','시간에 따른 흐름이 가장 잘 보입니다.']]},
 '04':{q:'학생들의 수면 시간은 주로 어느 구간에 집중되어 있을까?',who:'우리 학교 학생 전체',type:'요약형',
  data:[['학생별 하루 수면 시간',''],['학년','학년끼리 비교하는 질문이 아닙니다.'],['시험 점수','점수와의 관계를 묻는 질문이 아닙니다.']],
  calc:[['평균만 구하기','평균이 7시간이어도 7시간쯤 자는 학생이 많은지는 알 수 없습니다.'],['시간 구간별로 학생 수 세기','','어느 구간에 학생이 많은지 바로 알 수 있습니다.'],['수면 시간의 합계','합계로는 어디에 모여 있는지 알 수 없습니다.']],
  graph:[['상자그림','','학생의 가운데 절반이 모인 범위가 보입니다.'],['막대그래프','막대그래프는 서로 떨어진 항목을 비교할 때 씁니다. 이어지는 숫자를 구간으로 나눈 그래프를 골라 보세요.'],['히스토그램','','어느 구간에 학생이 많은지 가장 잘 보입니다.'],['선그래프','시간이 흐르며 달라지는 값을 묻는 질문이 아닙니다.']]},
 '05':{q:'우리 학교 학생들이 가장 자주 이용하는 등교 교통수단 중 대중교통이 차지하는 비율은 얼마일까?',who:'우리 학교 학생 전체',type:'요약형',
  data:[['등교에 걸리는 시간','걸린 시간이 아니라 교통수단을 묻고 있습니다.'],['학년','학년끼리 비교하는 질문이 아닙니다.'],['학생별로 가장 자주 이용하는 교통수단','']],
  calc:[['대중교통 학생 수 ÷ 전체 학생 수 × 100','','전체 학생을 기준으로 나누어야 비율이 됩니다.'],['대중교통 학생 수만 세기','200명이라고 해도 전체가 몇 명인지 모르면 많은지 알 수 없습니다.'],['대중교통 학생 수 ÷ 걸어오는 학생 수 × 100','나누는 수가 전체 학생이 아닙니다. 자전거나 승용차로 오는 학생이 빠집니다.']],
  graph:[['히스토그램','교통수단은 숫자가 아니라 종류입니다.'],['원그래프','','전체에서 대중교통이 차지하는 몫이 보입니다.'],['선그래프','시간에 따른 변화를 묻는 질문이 아닙니다.'],['막대그래프','','교통수단별 비율을 서로 비교하기 쉽습니다.']]},
 '06':{q:'공부 시간과 시험 점수 사이에는 어떤 관계가 있을까?',who:'공부 시간과 점수를 모두 조사한 학생',type:'관계형',
  data:[['학생별 공부 시간',''],['같은 학생의 시험 점수',''],['학교 이름','공부 시간과 점수의 관계를 보는 데 필요하지 않습니다.']],
  calc:[['공부 시간 평균과 점수 평균을 따로 구하기','두 평균만으로는 공부를 많이 한 학생의 점수가 높은지 알 수 없습니다.'],['상관계수 구하기','','두 값이 함께 달라지는 정도를 볼 수 있습니다. 04차시에서 배웁니다.'],['공부 시간 구간별 평균 점수 구하기','','공부 시간이 길어질 때 점수가 어떻게 달라지는지 볼 수 있습니다.']],
  graph:[['선그래프','선그래프는 시간 순서로 이어지는 값에 씁니다. 학생들 사이에는 순서가 없습니다.'],['산점도','','학생 한 명이 점 하나가 되어 두 값의 관계가 보입니다.'],['원그래프','전체에서 차지하는 비율을 묻는 질문이 아닙니다.'],['막대그래프','','공부 시간을 구간으로 나누어 평균 점수를 비교할 때 알맞습니다. 학생 한 명씩의 관계는 산점도에서 더 잘 보입니다.']],
  more:'관계가 보여도 공부 시간 때문에 점수가 올랐다고 바로 말할 수는 없습니다.'},
 '07':{q:'시험 기간과 평상시의 하루 평균 수면 시간은 얼마나 다를까?',who:'같은 학생들의 시험 기간과 평상시 기록',type:'비교형',
  data:[['시기(시험 기간, 평상시)',''],['시험 점수','점수와의 관계를 묻는 질문이 아닙니다.'],['학생별 하루 수면 시간','']],
  calc:[['시기별 하루 평균','','두 시기의 날수가 달라도 비교할 수 있습니다.'],['시기별 수면 시간 합계','평상시가 날수가 더 많아서 합계도 커집니다.'],['두 시기를 합친 평균','평균이 하나만 나와서 두 시기를 비교할 수 없습니다.'],['학생마다 두 시기의 차이를 구해 평균 내기','','같은 학생끼리 비교하므로 얼마나 달라졌는지 더 잘 보입니다.']],
  graph:[['원그래프','두 시기의 평균은 더해서 전체가 되는 값이 아닙니다.'],['상자그림','','시기마다 수면 시간이 얼마나 퍼져 있는지도 보입니다.'],['산점도','산점도는 두 가지 숫자의 관계를 볼 때 씁니다. 시기는 숫자가 아니라 종류입니다.'],['막대그래프','','두 시기의 평균 차이가 잘 보입니다.']]},
 '08':{q:'지역별 청소년 인구 1만 명당 문화시설 수는 어떻게 다를까?',who:'비교할 모든 지역의 같은 해 기록',type:'비교형',
  data:[['지역',''],['전체 인구','청소년이 아닌 사람까지 들어갑니다.'],['청소년 인구',''],['문화시설 수',''],['지역의 넓이','넓이가 아니라 청소년 수를 기준으로 묻고 있습니다.']],
  calc:[['문화시설 수만 비교하기','인구가 많은 지역은 시설도 많기 쉽습니다. 청소년 수를 함께 생각해야 합니다.'],['청소년 인구 ÷ 문화시설 수','시설 하나를 몇 명이 쓰는지 나타내는 값입니다. 질문은 1만 명당 시설 수입니다.'],['문화시설 수 ÷ 청소년 인구 × 10,000','','인구가 다른 지역도 같은 기준으로 비교할 수 있습니다.']],
  graph:[['막대그래프','','지역별 차이가 잘 보입니다. 큰 순서로 놓으면 더 읽기 쉽습니다.'],['원그래프','1만 명당 시설 수는 더해서 전체가 되는 값이 아닙니다.'],['선그래프','지역은 시간처럼 이어지는 순서가 없습니다.']]}
 },
 topics:{급식:'‘무슨 요일에 …’, ‘… 메뉴가 나온 날은 …’',등교:'‘집에서 나온 시각과 …’, ‘비 오는 날에는 …’',수면:'‘평일과 주말에 …’, ‘잠든 시각과 …’',용돈:'‘나는 용돈을 어디에 …’, ‘한 달 동안 …’',운동:'‘운동한 날과 하지 않은 날 …’, ‘… 동안 기록이 …’',동아리:'‘활동 시간과 …’, ‘어떤 활동에 …’'},
 graphs:['막대그래프','선그래프','히스토그램','원그래프','상자그림','산점도','100% 누적 막대그래프'],
 fit:{요약형:['막대그래프','히스토그램','원그래프','상자그림'],비교형:['막대그래프','상자그림','100% 누적 막대그래프'],관계형:['산점도','막대그래프'],시계열형:['선그래프','막대그래프']}
}
/* 고른 것 하나를 살펴본다. ok와 보여 줄 문장을 돌려준다. */
function w4Check(m,k,v){
 if(k==='type'){const d=W4.types.find(x=>x[0]===v)?.[2];return v===m.type?{ok:1,t:`${v}이 맞습니다. 이 질문이 묻는 것: ${d}`}:{t:`${v}은 이런 것을 물을 때 씁니다: ${d}. 질문을 다시 읽어 보세요.`}}
 if(k==='data'){const bad=m.data.filter(o=>o[1]&&v.includes(o[0])),miss=m.data.filter(o=>!o[1]&&!v.includes(o[0]))
  return bad.length||miss.length?{t:[...bad.map(o=>`‘${o[0]}’: ${o[1]}`),...(miss.length?['더 필요한 데이터가 있습니다.']:[])].join(' ')}:{ok:1,t:'필요한 데이터를 모두 골랐습니다.'}}
 const o=m[k].find(o=>o[0]===v);if(!o)return{t:''};return o[1]?{t:o[1]}:{ok:1,t:o[2]}
}
const w4Ok=(d,i)=>!!d?.m?.[i]?.ok,w4Ready=d=>W4.groups.every(([,a])=>a.some(i=>w4Ok(d,i))),w4Show=v=>Array.isArray(v)?v.join(', '):v
/* 선생님 화면: 내 생활의 질문 / 미션별로 처음 고른 것과 바꾼 것 */
const w4Mine=r=>r?.data.done?{q:`${r.data.mine.q}\n${r.data.mine.why}`,meta:`${r.data.mine.type} · 모을 데이터: ${r.data.mine.data} · ${r.data.mine.graph}`}:null
function w4Lines(r){
 const ids=Object.keys(W4.m).filter(i=>w4Ok(r?.data,i));if(!ids.length)return null
 return ids.map(i=>{const x=r.data.m[i],ch=W4.steps.filter(([k])=>!w4Check(W4.m[i],k,x.first[k]).ok)
  return`${i} ${W4.m[i].q} ${ch.length?ch.map(([k])=>`/ 처음 ‘${w4Show(x.first[k])}’ → 다시 ‘${w4Show(x.pick[k])}’`).join(' '):`/ 처음부터 알맞게 고름: ${x.pick.calc}, ${x.pick.graph}`}`})
}

function web04(){
 const s=draft('web04')||structuredClone(rec.web04?.data||{m:{},mine:{q:'',why:'',type:'',data:'',graph:''},done:false}),keep=()=>setDraft('web04',s)
 const top=`<span class="tag">WEB-04 · 03차시</span><h1>질문에 맞는 분석 방법을 고르세요</h1>${flow(1)}`
 const chips=(k,a)=>`<div class="chips" data-k="${k}">${a.map(n=>`<button type="button" data-v="${esc(n)}">${n}</button>`).join('')}</div>`
 const typeChips=k=>`<div class="chips" data-k="${k}">${W4.types.map(([n,d])=>`<button type="button" data-v="${n}">${n}<small>${d}</small></button>`).join('')}</div>`
 const press=(k,v)=>app.querySelectorAll(`[data-k=${k}] button`).forEach(b=>b.setAttribute('aria-pressed',Array.isArray(v)?v.includes(b.dataset.v):b.dataset.v===v))
 const go=f=>{f();scrollTo(0,0)}
 const missions=()=>W4.groups.map(([n,a])=>`<div class="case"><h3>${a.some(i=>w4Ok(s,i))?'✓ ':''}${n}</h3>${a.map(i=>`<button type="button" class="pickm" data-m="${i}"><b>${w4Ok(s,i)?'✓':i}</b> ${W4.m[i].q}</button>`).join('')}</div>`).join('')
 const bindM=()=>app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>go(()=>mission(b.dataset.m)))
 function list(){
  const n=W4.groups.filter(([,a])=>a.some(i=>w4Ok(s,i))).length,ready=n===3
  page(top+`<section><h2>1부. 묶음마다 미션을 하나씩 골라 푸세요</h2><p class="muted">세 묶음에서 하나씩, 모두 3개를 풀면 됩니다. 더 하고 싶으면 다른 미션도 풀 수 있습니다.</p><p><b>${n}/3 묶음 완료</b></p>${missions()}</section>
  <section${ready?'':' class="wait"'}><h2>2부. 내 생활에서 질문 찾기</h2>${ready?'<p>이제 내가 궁금한 것에 같은 방법을 써 봅시다.</p><button class="main" id="my">내 질문 만들기</button>':'<p>1부의 미션 3개를 풀면 시작할 수 있습니다.</p>'}</section>`)
  bindM();if(ready)$('my').onclick=()=>go(mine)
 }
 function mission(i){
  const m=W4.m[i],old=s.m[i],p=old?{...old.pick}:{type:'',data:[],calc:'',graph:''};let shown=!!old?.ok
  page(top+`<button type="button" id="bk">← 미션 목록</button><section style="margin-top:12px"><span class="tag">미션 ${i}</span><h2 class="big">${m.q}</h2><p class="muted">분석 대상: ${m.who}</p>
  ${W4.steps.map(([k,t])=>`<div class="case"><h3>${t}</h3>${k==='type'?typeChips(k):chips(k,m[k].map(o=>o[0]))}<div data-f="${k}"></div></div>`).join('')}</section><p class="err" id="err" role="alert"></p><div id="rs4" role="status"></div><button class="main" id="ck">확인하기</button>`)
  $('bk').onclick=()=>go(list)
  const judge=()=>W4.steps.map(([k])=>[k,w4Check(m,k,p[k])])
  const tell=()=>{const r=judge(),ok=r.every(x=>x[1].ok);r.forEach(([k,c])=>app.querySelector(`[data-f=${k}]`).innerHTML=`<p class="${c.ok?'okline':'err'}">${c.ok?'✓ ':''}${esc(c.t)}</p>`)
   $('rs4').innerHTML=ok?`<div class="ok"><b>알맞은 분석 계획입니다.</b>${m.more?' '+m.more:''}</div>`:'';$('ck').textContent=ok?'미션 목록으로 가기':'다시 확인하기';return ok}
  W4.steps.forEach(([k])=>{press(k,p[k]);app.querySelectorAll(`[data-k=${k}] button`).forEach(b=>b.onclick=()=>{
   const v=b.dataset.v;p[k]=k==='data'?(p.data.includes(v)?p.data.filter(x=>x!==v):[...p.data,v]):v;press(k,p[k]);app.querySelector(`[data-f=${k}]`).innerHTML='';$('rs4').innerHTML='';$('err').textContent='';shown=false;$('ck').textContent='확인하기'})})
  if(shown)tell()
  $('ck').onclick=()=>{
   if(shown)return go(list)
   const none=W4.steps.findIndex(([k])=>!p[k].length);if(none>=0)return $('err').textContent=`${none+1}번을 골라 주세요.`
   $('err').textContent=''
   const ok=tell(),first=s.m[i]?.first||structuredClone(p)
   if(!s.m[i]?.ok||ok)s.m[i]={first,pick:structuredClone(p),ok};keep();shown=ok
   if(ok)store().catch(()=>{});else app.querySelector('p.err:not(#err)').scrollIntoView({block:'center'})
  }
 }
 /* 저장되면 임시 글은 지운다. 저장하는 동안 더 고쳤으면 남겨 둔다. */
 async function store(){const snap=JSON.stringify(s),r=await Store.save('web04',JSON.parse(snap));rec.web04=r;if(JSON.stringify(s)===snap)setDraft('web04')}
 function mine(){
  const q=s.mine
  page(top+`<button type="button" id="bk">← 미션 목록</button><section style="margin-top:12px"><h2>2부. 데이터로 확인하고 싶은 내 생활의 질문</h2>
  <p class="muted">떠오르지 않으면 주제를 눌러 보세요.</p><div class="chips" id="tp">${Object.keys(W4.topics).map(t=>`<button type="button">${t}</button>`).join('')}</div><p class="hint" id="th" role="status"></p>
  <label class="f">1. 궁금한 질문을 한 문장으로 쓰세요<input id="mq" maxlength="100" value="${esc(q.q)}"></label>
  <label class="f">왜 궁금한가요? 한 문장으로 쓰세요<textarea id="mw" maxlength="200" style="min-height:64px">${esc(q.why)}</textarea></label>
  <div class="case"><h3>2. 어떤 유형의 질문인가요?</h3>${typeChips('type')}</div>
  <label class="f">3. 어떤 데이터를 모아야 하나요? 단어 두세 개로 쓰세요<input id="md" maxlength="80" value="${esc(q.data)}"></label><small>친구 이름처럼 누구인지 알 수 있는 정보는 쓰지 마세요.</small>
  <div class="case"><h3>4. 어떤 그래프가 알맞을까요?</h3>${chips('graph',W4.graphs)}<p class="hint" id="gh" role="status"></p></div></section>
  <p class="err" id="err" role="alert"></p><button class="main" id="sv">내 질문 저장하기</button>`)
  $('bk').onclick=()=>go(list)
  $('tp').childNodes.forEach(b=>b.onclick=()=>{$('th').textContent=`이런 말로 시작해 보세요: ${W4.topics[b.textContent]}`;$('tp').childNodes.forEach(x=>x.setAttribute('aria-pressed',x===b))})
  for(const [id,k] of [['mq','q'],['mw','why'],['md','data']])$(id).oninput=e=>{q[k]=e.target.value;keep()}
  const paint=()=>{press('type',q.type);press('graph',q.graph);$('gh').textContent=q.type&&q.graph&&!W4.fit[q.type].includes(q.graph)?`${q.type} 질문에 자주 쓰는 그래프: ${W4.fit[q.type].join(', ')}. 다시 생각해 보세요. 까닭이 있으면 그대로 두어도 됩니다.`:''}
  paint();for(const k of ['type','graph'])app.querySelectorAll(`[data-k=${k}] button`).forEach(b=>b.onclick=()=>{q[k]=b.dataset.v;keep();paint()})
  $('sv').onclick=()=>busy($('sv'),'err',async()=>{
   const bad=m=>{throw new Error(m)}
   if(q.q.trim().length<8)bad('1번에 질문을 한 문장으로 써 주세요.');if(q.why.trim().length<8)bad('왜 궁금한지 한 문장으로 써 주세요.')
   if(!q.type)bad('2번에서 질문 유형을 골라 주세요.');if(q.data.trim().length<2)bad('3번에 모을 데이터를 써 주세요.');if(!q.graph)bad('4번에서 그래프를 골라 주세요.')
   for(const k of ['q','why','data'])q[k]=q[k].trim();const was=s.done;s.done=true;try{await store()}catch(e){s.done=was;throw e}go(done)})
 }
 function done(){
  const q=s.mine,left=Object.keys(W4.m).filter(i=>!w4Ok(s,i)).length
  page(top+`<div class="ok"><b>내 질문을 저장했습니다.</b> 12차시에서 자동으로 불러옵니다. 다시 쓰지 않아도 됩니다.</div>
  <section><h2>내 생활의 질문</h2><p class="quote"><b>${esc(q.q)}</b>\n${esc(q.why)}</p><p>${esc(q.type)} · 모을 데이터: ${esc(q.data)} · ${esc(q.graph)}</p><button id="ed">내 질문 고치기</button></section>
  <section><h2>내가 푼 미션</h2><ul class="plain">${Object.keys(W4.m).filter(i=>w4Ok(s,i)).map(i=>`<li><b>${W4.m[i].q}</b><br>${W4.m[i].type} · ${esc(s.m[i].pick.calc)} · ${esc(s.m[i].pick.graph)}</li>`).join('')}</ul>${left?`<button id="mo" style="margin-top:8px">남은 미션 ${left}개 더 풀기</button>`:''}</section><a class="btn main" href="#home">나의 활동으로 가기</a>`)
  $('ed').onclick=()=>go(mine);if(left)$('mo').onclick=()=>go(list)
 }
 s.done&&!draft('web04')?done():list()
}
