/* WEB-06 나의 최종 결정: 학생 화면(web06). 선생님 화면은 w6Meta와 w6Same만 쓴다.
   conds = [COLAB-04 10-3 표의 조건 이름, 기록 일수, 우산 준비수량]. sales_clean.csv로 계산한 값이다. */
const W6={conds:[['전체 날짜',120,48],['비가 온 날',45,78],['비 + 기온 28℃ 이상',19,69],['비 + 주말',15,73],['비 + 토요일',7,70],['비 + 기온 28℃ 이상 + 주말',6,65],['내일과 유사한 조건',4,68]],
 ask:{'둘 다에 영향을 주는 다른 것':'판매량에 영향을 주었지만 내가 살펴보지 못한 것은 없나요?','원인과 결과가 반대인지':'원인이라고 생각한 것이 정말 먼저 일어난 일인가요?','조사한 수가 충분한지':'내가 고른 조건의 기록 일수는 충분한가요?','우연은 아닌지':'다른 해의 기록으로 계산해도 비슷한 결과가 나올까요?'}}
const w6Same=p=>{const c=W6.conds.find(c=>c[0]===p.name);return!!c&&+p.days===c[1]&&+p.umb===c[2]}
const w6Ref=d=>d.picks.map(p=>`${p.name}(${p.days}일, 우산 ${p.umb}개${w6Same(p)?'':', Colab 표와 다름'})`).join(', ')
const w6Meta=d=>`우산 ${d.umbrella}개, 부채 ${100-d.umbrella}개 · 참고한 분석 ${w6Ref(d)}`

function web06(edit){
 const top=`<span class="tag">WEB-06 · 04차시</span><h1>나의 최종 결정</h1>${flow(4)}`
 const a=rec.web01?.data,b=rec.web02?.data.umbrella!=null?rec.web02.data:null,r=rec.web06?.data
 const past=(name,d,ref)=>`<h3 class="dec">${name}</h3>${d?`<div class="bars">${bar('',d.umbrella)}</div><small>${ref}</small><p class="quote">${esc(d.reason)}</p>`:'<small>기록 없음</small>'}`
 const before=past('첫 번째 결정',a,'일기예보와 내 경험')+past('두 번째 결정',b,b?`판매 기록 8일 · 참고한 날 ${esc(b.days.join(', '))}`:'')
 if(r&&!edit&&!draft('web06')){
  page(top+`<div class="ok"><b>최종 결정을 저장했습니다.</b> ${a?'첫 번째 결정과 비교: '+diff(a.umbrella,r.umbrella):''}</div>
  <section><h2>나의 세 번의 결정</h2>${before}${past('최종 결정',r,`Colab 분석 · ${esc(r.picks.map(p=>`${p.name}(${p.days}일, 우산 ${p.umb}개)`).join(', '))}`)}</section>
  <section><h2>더 정확히 정하려면 필요한 데이터</h2><small>내 기준: ${esc(r.rule)}</small><p class="quote">${esc(r.need)}</p><button id="ed">최종 결정 고치기</button></section><a class="btn main" href="#home">나의 활동으로 가기</a>`)
  $('ed').onclick=()=>{web06(true);scrollTo(0,0)};return
 }
 const s=draft('web06')||(r?structuredClone(r):{picks:[],umbrella:b?.umbrella??a?.umbrella??50,reason:'',rule:'',need:''})
 const fixed=rec.web05?.data.rule;if(fixed)s.rule=fixed
 const keep=()=>setDraft('web06',s)
 page(top+FORE+`<section><h2>앞에서 내린 결정</h2>${before}</section>
 <section><h2>1. 참고한 분석을 고르세요</h2><p class="muted">COLAB-04의 <b>10-3 표</b>를 옆에 열어 두세요. 결정에 참고한 조건을 2개까지 고릅니다.</p><div class="chips" id="cs">${W6.conds.map(c=>`<button type="button">${c[0]}</button>`).join('')}</div></section>
 <section id="nums"><h2>2. 표의 숫자를 옮겨 쓰세요</h2><div id="ns"></div></section>
 <section><h2>3. 최종 수량을 정하세요</h2><p class="muted">분석 결과와 다르게 정해도 됩니다. 정답은 없습니다.</p>${picker(s.umbrella)}${b||a?'<p id="df" style="text-align:center;font-weight:650"></p>':''}</section>
 <section><h2>4. 그렇게 정한 이유를 쓰세요</h2><label for="rs" class="muted">두세 문장으로 쓰세요. 참고한 숫자와, 그 숫자를 그대로 따르거나 바꾼 까닭을 넣습니다.</label><textarea id="rs" maxlength="600">${esc(s.reason)}</textarea></section>
 <section><h2>5. 내 결정을 의심해 보세요</h2>${fixed?`<p>WEB-05에서 고른 나만의 기준: <b>${esc(fixed)}</b></p>`:`<p class="muted">무엇을 먼저 확인할지 하나 고르세요.</p><div class="chips" id="ru">${Object.keys(W6.ask).map(k=>`<button type="button">${k}</button>`).join('')}</div>`}<p class="hint" id="aq"></p>
 <label for="nd"><b>더 정확히 정하려면 어떤 데이터가 필요한가요?</b> <span class="muted">한 문장으로 쓰세요.</span></label><textarea id="nd" maxlength="300">${esc(s.need)}</textarea></section>
 <p class="err" id="err" role="alert"></p><button class="main" id="sv">최종 결정 저장하기</button>`)
 const base=b||a,ask=()=>{$('aq').textContent=W6.ask[s.rule]||'';$('ru')?.childNodes.forEach(x=>x.setAttribute('aria-pressed',x.textContent===s.rule))}
 const nums=()=>{
  $('cs').childNodes.forEach(x=>{const on=s.picks.some(p=>p.name===x.textContent);x.setAttribute('aria-pressed',on);x.disabled=!on&&s.picks.length>=2})
  $('ns').innerHTML=s.picks.length?s.picks.map((p,i)=>`<div class="num"><b>${p.name}</b><label>기록 일수 <input type="number" inputmode="numeric" min="0" data-i="${i}" data-f="days" value="${esc(String(p.days))}"> 일</label><label>우산 준비수량 <input type="number" inputmode="numeric" min="0" max="100" data-i="${i}" data-f="umb" value="${esc(String(p.umb))}"> 개</label><p class="hint" role="status"></p></div>`).join(''):'<p class="muted">1번에서 조건을 고르면 쓸 칸이 나옵니다.</p>'
  const tell=i=>{const p=s.picks[i];$('ns').children[i].querySelector('.hint').textContent=p.days!==''&&p.umb!==''&&!w6Same(p)?'Colab 표를 다시 확인해 보세요.':''}
  $('ns').querySelectorAll('input').forEach(e=>{e.oninput=()=>{s.picks[e.dataset.i][e.dataset.f]=e.value;keep()};e.onchange=()=>tell(e.dataset.i)});s.picks.forEach((_,i)=>tell(i))
 }
 const df=()=>{if(base)$('df').textContent=(b?'두':'첫')+' 번째 결정과 비교: '+diff(base.umbrella,s.umbrella)}
 $('cs').childNodes.forEach(x=>x.onclick=()=>{const n=x.textContent;s.picks=s.picks.some(p=>p.name===n)?s.picks.filter(p=>p.name!==n):[...s.picks,{name:n,days:'',umb:''}];keep();nums()})
 $('ru')?.childNodes.forEach(x=>x.onclick=()=>{s.rule=x.textContent;keep();ask()})
 bindPicker(v=>{s.umbrella=v;keep();df()});$('rs').oninput=e=>{s.reason=e.target.value;keep()};$('nd').oninput=e=>{s.need=e.target.value;keep()}
 nums();df();ask()
 $('sv').onclick=()=>busy($('sv'),'err',async()=>{
  const bad=m=>{throw new Error(m)},ok=(v,max)=>/^\d+$/.test(String(v))&&+v<=max
  if(!s.picks.length)bad('1번에서 참고한 분석을 하나 이상 골라 주세요.')
  if(s.picks.some(p=>!ok(p.days,120)||!ok(p.umb,100)))bad('2번에 기록 일수와 우산 준비수량을 숫자로 써 주세요. 일수는 120, 수량은 100을 넘지 않습니다.')
  if(s.reason.trim().length<10)bad('4번에 이유를 두세 문장으로 써 주세요.')
  if(!s.rule)bad('5번에서 먼저 확인할 것을 하나 골라 주세요.')
  if(s.need.trim().length<5)bad('5번에 더 필요한 데이터를 한 문장으로 써 주세요.')
  rec.web06=await Store.save('web06',{picks:s.picks.map(p=>({name:p.name,days:+p.days,umb:+p.umb})),umbrella:s.umbrella,reason:s.reason.trim(),rule:s.rule,need:s.need.trim()});setDraft('web06');web06();scrollTo(0,0)})
}
