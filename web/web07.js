/* WEB-07 3일차 미리 연습하기(05차시 「소나기」). 함께 한 공원 탐구를 예시로 보며 다른 궁금증으로 같은 칸을 채운다. 저장 형태 = {scene, view, first 처음 궁금증, type, q 탐구 질문, data, how, dist 가까운 공원 거리 예상, done}
   dist는 07차시 계산 결과와 비교하고, 나머지는 연습 기록이다. 질문 유형은 W4.types를 함께 쓴다. */
const W7={
 scenes:['소녀가 징검다리에 앉아 물장난을 하는 장면','소년이 징검다리 앞에서 기다리는 장면','두 사람이 개울가에서 만나는 장면','두 사람이 들판과 산으로 놀러 가는 장면','갑자기 소나기가 내리는 장면'],
 views:{불편함:'무엇이 불편할까?',부족함:'무엇이 부족할까?',효율성:'더 좋은 방법은 없을까?',위험:'어떤 위험이 있을까?',격차:'누구에게 어떤 차이가 있을까?',선택:'어떤 선택이 더 합리적일까?'},
 form:{요약형:['[대상]의 [잴 것]은 어떻게 분포하고 있을까?','우리 학교 학생들의 하루 통학 시간은 어떻게 분포할까?'],비교형:['[대상]은 [비교할 조건]에 따라 [잴 것]에 어떤 차이가 있을까?','고등학생의 통학 시간은 교통수단에 따라 얼마나 다를까?'],관계형:['[잴 것 A]와 [잴 것 B] 사이에는 어떤 관계가 있을까?','통학 거리와 통학 시간 사이에는 어떤 관계가 있을까?'],시계열형:['[대상]의 [잴 것]은 [기간] 동안 어떻게 변화했을까?','최근 5년 동안 청소년의 평균 수면 시간은 어떻게 변화했을까?']},
 hows:{'공공데이터·통계 찾기':'공공기관이 공개한 자료에서 찾습니다.','작품에서 찾기':'작품에 나온 횟수, 금액, 시간을 세어 표로 만듭니다.','직접 조사하기':'설문을 하거나 직접 관찰해 기록합니다.','실험하거나 계산하기':'조건을 정하고 재거나 계산합니다.'},
 dists:['300m 이내','300m보다 멀고 500m 이내','500m보다 멀고 1km 이내','1km보다 멀다']}
/* 선생님 화면 */
const w7Teacher=r=>r?.data.done?{meta:`장면: ${r.data.scene} · 관점: ${r.data.view}`,lines:[`처음 궁금증: ${r.data.first}`,`데이터 탐구 질문(${r.data.type}): ${r.data.q}`,`필요한 데이터: ${r.data.data} (${r.data.how})`,`학교에서 가장 가까운 공원까지의 거리 예상: ${r.data.dist}`]}:null

function web07(){
 const top='<span class="tag">WEB-07 · 05차시</span><h1>3일차 미리 연습하기</h1>'+flow(0),go=f=>{f();scrollTo(0,0)}
 const old=rec.web07?.data
 const s=draft('web07')||(old?structuredClone(old):{scene:'',view:'',first:'',type:'',q:'',data:'',how:'',dist:'',done:false})
 const keep=()=>setDraft('web07',s)
 const ex=t=>`<p class="hint"><b>공원 탐구 예시</b> ${t}</p>`
 const chips=(k,a)=>`<div class="chips" data-k="${k}">${a.map(v=>`<button type="button" data-v="${v}">${v}</button>`).join('')}</div>`
 function form(){
  let own=!!s.scene&&!W7.scenes.includes(s.scene)
  page(top+`${old?.done?'<button type="button" id="bk" style="margin-bottom:12px">← 고치지 않고 돌아가기</button>':''}<p class="muted">3일차에는 <b>내가 고른 책</b>으로 이 칸을 채웁니다. 오늘은 「소나기」의 다른 궁금증 하나로 가볍게 연습해 봅시다.</p>
  <section><h2>1. 어떤 장면에 관심이 가나요?</h2>${ex('두 사람이 들판과 산으로 놀러 가는 장면')}${chips('scene',[...W7.scenes,'다른 장면 쓰기'])}<label class="f" id="ow">내가 고른 장면<input id="os" maxlength="100" value="${esc(own?s.scene:'')}" placeholder="누가 무엇을 하는 장면인지 쓰세요"></label></section>
  <section><h2>2. 어떤 눈으로 보았나요?</h2>${ex('격차 · 오늘날 청소년은 지역에 따라 자연환경을 이용할 기회가 다를까?')}${chips('view',Object.keys(W7.views))}<p class="hint" id="vh" role="status"></p>
  <label for="fi"><b>그 장면에서 처음 떠오른 궁금증</b> <span class="muted">떠오른 대로 한 문장으로 쓰세요.</span></label><textarea id="fi" maxlength="200" style="min-height:64px">${esc(s.first)}</textarea></section>
  <section><h2>3. 데이터로 답할 수 있는 질문으로 바꾸세요</h2>${ex('비교형 · 대구의 고등학교는 지역에 따라 주변 공원 접근성에 어떤 차이가 있을까?')}<p><b>무엇을 알고 싶은 질문인가요?</b></p>${chips('type',W4.types.map(t=>t[0]))}<div class="hint" id="qh" role="status"></div>
  <label for="qq"><b>나의 데이터 탐구 질문</b> <span class="muted">누구를, 무엇을 재는지가 드러나게 쓰세요.</span></label><textarea id="qq" maxlength="200" style="min-height:64px">${esc(s.q)}</textarea></section>
  <section><h2>4. 답하려면 어떤 데이터가 필요한가요?</h2>${ex('학교 위치, 공원 위치 · 공공데이터·통계 찾기')}<label class="f" style="margin-top:0">필요한 데이터를 낱말로 쓰세요<input id="da" maxlength="120" value="${esc(s.data)}" placeholder="예: 통학 거리, 교통수단, 통학 시간"></label><p style="margin-top:14px"><b>어떻게 구할 수 있을까요?</b></p>${chips('how',Object.keys(W7.hows))}<p class="hint" id="hh" role="status"></p></section>
  <section><h2>5. 우리 학교는 어떨까요?</h2><p>정동고등학교에서 <b>가장 가까운 공원</b>까지 직선거리로 얼마나 될까요? 아는 대로 예상해 보세요. 07차시에 직접 계산해서 비교합니다.</p>${chips('dist',W7.dists)}</section>
  <p class="err" id="err" role="alert"></p><button class="main" id="sv">연습 저장하기</button>`)
  const paint=()=>{
   for(const k of ['scene','view','type','how','dist'])app.querySelectorAll(`[data-k=${k}] button`).forEach(b=>b.setAttribute('aria-pressed',k==='scene'?(own?b.dataset.v==='다른 장면 쓰기':b.dataset.v===s.scene):b.dataset.v===s[k]))
   $('ow').hidden=!own;$('vh').textContent=s.view?W7.views[s.view]:'';$('hh').textContent=s.how?W7.hows[s.how]:''
   $('qh').innerHTML=s.type?`<b>이렇게 써 보세요:</b> ${W7.form[s.type][0]}<br><b>다른 주제의 예:</b> ${W7.form[s.type][1]}`:''
  }
  app.querySelectorAll('[data-k] button').forEach(b=>b.onclick=()=>{const k=b.parentNode.dataset.k,v=b.dataset.v
   if(k==='scene'){own=v==='다른 장면 쓰기';s.scene=own?$('os').value:v}else s[k]=v
   keep();paint();if(k==='scene'&&own)$('os').focus()})
  for(const [id,k] of [['os','scene'],['fi','first'],['qq','q'],['da','data']])$(id).oninput=e=>{s[k]=e.target.value;keep()}
  paint()
  if(old?.done)$('bk').onclick=()=>{setDraft('web07');go(web07)}
  $('sv').onclick=()=>busy($('sv'),'err',async()=>{
   const bad=m=>{throw new Error(m)},d={...s,done:true};for(const k of ['scene','first','q','data'])d[k]=d[k].trim()
   if(d.scene.length<5)bad(own?'1번에 내가 고른 장면을 써 주세요.':'1번에서 장면을 골라 주세요.')
   if(!d.view)bad('2번에서 어떤 눈으로 보았는지 골라 주세요.');if(d.first.length<5)bad('2번에 처음 떠오른 궁금증을 한 문장으로 써 주세요.')
   if(!d.type)bad('3번에서 질문 유형을 골라 주세요.');if(d.q.length<8)bad('3번에 데이터 탐구 질문을 한 문장으로 써 주세요.')
   if(d.q===d.first&&$('sv').dataset.sure!=='1'){$('sv').dataset.sure='1';bad('처음 궁금증과 똑같습니다. 누구를, 무엇을 재는지 넣어 바꿔 보세요. 이미 충분하다면 한 번 더 누르세요.')}
   if(d.data.length<2)bad('4번에 필요한 데이터를 써 주세요.');if(!d.how)bad('4번에서 데이터를 구하는 방법을 골라 주세요.');if(!d.dist)bad('5번에서 거리를 예상해 골라 주세요.')
   rec.web07=await Store.save('web07',d);setDraft('web07');go(web07)})
 }
 function done(){
  const d=old,r=rec.read?.data
  page(top+`<div class="ok"><b>연습을 저장했습니다.</b></div>
  <section><h2>궁금증이 이렇게 바뀌었습니다</h2><small>${esc(d.scene)} · ${esc(d.view)}</small><p style="margin-top:10px"><b>처음 궁금증</b></p><p class="quote">${esc(d.first)}</p><p><b>데이터 탐구 질문</b> <small>${esc(d.type)}</small></p><p class="quote"><b>${esc(d.q)}</b></p><p><b>필요한 데이터</b> ${esc(d.data)} <small>${esc(d.how)}</small></p><button id="ed">고치기</button></section>
  <section><h2>우리 학교에서 가장 가까운 공원</h2><p>내 예상: <b>${esc(d.dist)}</b></p><small>07차시에 직접 계산한 거리와 비교합니다.</small></section>
  ${r?.done?`<section><h2>내 책에서도 이렇게 합니다</h2><small>「${esc(r.book.t)}」을 읽고 궁금했던 점</small>${r.notes.map(n=>`<p class="quote">${esc(n.q)}</p>`).join('')}<p>3일차에는 이 궁금증으로 오늘 연습한 칸을 다시 채웁니다. 지금은 쓰지 않아도 됩니다.</p></section>`:''}
  <a class="btn main" href="#home">나의 활동으로 가기</a>`)
  $('ed').onclick=()=>go(form)
 }
 old?.done&&!draft('web07')?done():form()
}
