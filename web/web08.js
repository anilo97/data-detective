/* WEB-08 나의 분석 기준과 예상(06차시). 저장 형태 = {radius, kind, metric, why, guess, dist, done}
   radius·kind·metric은 07차시 실습 09(radius, kind, 볼 열)에 그대로 쓴다. guess와 dist는 07차시 결과와 비교한다. */
const W8={
 radius:{'300m':300,'500m':500,'1km':1000},
 kind:{'모든 도시공원':'전체','근린공원만':'근린공원'},
 metric:{'가장 가까운 공원까지의 평균 거리':['평균거리m','평균 거리가 가장 먼 지역을 찾습니다. 1번에서 고른 거리는 쓰지 않습니다.'],'가까운 공원이 있는 학교의 비율':['충족비율','비율이 가장 낮은 지역을 찾습니다.'],'가까운 공원이 없는 학교의 수':['미충족수','학교 수가 가장 많은 지역을 찾습니다.']},
 guess:['그렇다','아니다','뚜렷하지 않다'],
 dist:['300m 이내','300m보다 멀고 500m 이내','500m보다 멀고 1km 이내','1km보다 멀다']}
const W8Q='공원이 많은 구·군일수록 가까운 공원이 있는 학교의 비율도 높을까?'
/* 선생님 화면 */
const w8Teacher=r=>r?.data.done?{meta:`${r.data.radius} 이내 · ${r.data.kind} · ${r.data.metric}`,lines:[`이렇게 정한 이유: ${r.data.why}`,`${W8Q} 예상: ${r.data.guess}`,`학교에서 가장 가까운 공원까지의 거리 예상: ${r.data.dist}`]}:null

function web08(){
 const top='<span class="tag">WEB-08 · 06차시</span><h1>나의 분석 기준과 예상</h1>'+flow(1),go=f=>{f();scrollTo(0,0)}
 const old=rec.web08?.data
 const s=draft('web08')||(old?structuredClone(old):{radius:'',kind:'',metric:'',why:'',guess:'',dist:rec.web07?.data.dist||'',done:false})
 const keep=()=>setDraft('web08',s)
 const chips=(k,a)=>`<div class="chips" data-k="${k}">${a.map(v=>`<button type="button" data-v="${v}">${v}</button>`).join('')}</div>`
 function form(){
  page(top+`${old?.done?'<button type="button" id="bk" style="margin-bottom:12px">← 고치지 않고 돌아가기</button>':''}<p class="muted">소년과 소녀 같은 학생들에게 <b>가까운 공원이 가장 필요한 지역</b>을 찾으려고 합니다. 어떤 기준으로 찾을지 정하세요. 정답은 없습니다.</p>
  <section><h2>1. 어디까지 가까운 공원일까요?</h2><p class="muted">학교에서 공원까지의 직선거리입니다.</p>${chips('radius',Object.keys(W8.radius))}</section>
  <section><h2>2. 어떤 공원을 넣을까요?</h2>${chips('kind',Object.keys(W8.kind))}</section>
  <section><h2>3. 지역을 무엇으로 비교할까요?</h2>${chips('metric',Object.keys(W8.metric))}<p class="hint" id="mh" role="status"></p></section>
  <section><h2>4. 왜 이렇게 정했나요?</h2><label for="wy" class="muted">두 사람 같은 학생들을 떠올리며 한두 문장으로 쓰세요.</label><textarea id="wy" maxlength="400">${esc(s.why)}</textarea></section>
  <section><h2>5. 결과를 예상해 보세요</h2><p><b>${W8Q}</b></p>${chips('guess',W8.guess)}<p style="margin-top:18px"><b>정동고등학교에서 가장 가까운 공원까지 직선거리로 얼마나 될까?</b></p>${chips('dist',W8.dist)}</section>
  <p class="err" id="err" role="alert"></p><button class="main" id="sv">나의 기준 저장하기</button>`)
  const paint=()=>{app.querySelectorAll('[data-k] button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===s[b.parentNode.dataset.k]));$('mh').textContent=s.metric?W8.metric[s.metric][1]:''}
  app.querySelectorAll('[data-k] button').forEach(b=>b.onclick=()=>{s[b.parentNode.dataset.k]=b.dataset.v;keep();paint()})
  $('wy').oninput=e=>{s.why=e.target.value;keep()}
  paint()
  if(old?.done)$('bk').onclick=()=>{setDraft('web08');go(web08)}
  $('sv').onclick=()=>busy($('sv'),'err',async()=>{
   const d={...s,why:s.why.trim(),done:true}
   for(const [k,m] of [['radius','1번에서 거리를 골라 주세요.'],['kind','2번에서 공원을 골라 주세요.'],['metric','3번에서 비교할 것을 골라 주세요.']])if(!d[k])throw new Error(m)
   if(d.why.length<10)throw new Error('4번에 이유를 한 문장 이상 써 주세요.')
   if(!d.guess||!d.dist)throw new Error('5번에서 두 질문의 예상을 모두 골라 주세요.')
   rec.web08=await Store.save('web08',d);setDraft('web08');go(web08)})
 }
 function done(){
  const d=old
  page(top+`<div class="ok"><b>나의 기준을 저장했습니다.</b></div>
  <section><h2>나의 분석 기준</h2><p><b>${esc(d.radius)} 이내</b> · <b>${esc(d.kind)}</b> · <b>${esc(d.metric)}</b></p><p class="quote">${esc(d.why)}</p><button id="ed">고치기</button></section>
  <section><h2>나의 예상</h2><p>${W8Q} <b>${esc(d.guess)}</b></p><p>학교에서 가장 가까운 공원까지의 거리 <b>${esc(d.dist)}</b></p><small>07차시에 직접 계산한 결과와 비교합니다.</small></section>
  <section><h2>07차시 Colab에서 이렇게 씁니다</h2><p>실습 09에서 두 값을 바꿉니다.</p><p class="quote"><code>radius = ${W8.radius[d.radius]}</code><br><code>kind = "${W8.kind[d.kind]}"</code></p><p>결과 표에서 볼 열: <b>${W8.metric[d.metric][0]}</b></p><small>${W8.metric[d.metric][1]}</small></section>
  <a class="btn main" href="#home">나의 활동으로 가기</a>`)
  $('ed').onclick=()=>go(form)
 }
 old?.done&&!draft('web08')?done():form()
}
