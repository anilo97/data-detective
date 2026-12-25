/* WEB-03 데이터 오류 탐정: 내용(W3)과 학생 화면(web03). 선생님 화면은 W3와 w3Lines만 쓴다. */
const W3={
 cols:['날짜','날씨','최고기온','강수량','요일','우산','부채'],
 rows:[['7/1','맑음','25℃','0','월','3','18'],['7/2','비','24℃','5','화','31','7'],['7/6','맑음','32℃','0','토','5','46'],['7/7','비','30℃','7','일','38','25'],['7/10','흐림','29℃','','수','7','27'],['7/13','비옴','28℃','10','토요일','54','22'],['7/13','비옴','28℃','10','토요일','54','22'],['7/14','맑음','30℃','0','일','4','39'],['7/18','비','22℃','15','목','999','3']],
 types:[['miss','비어 있음'],['dup','중복'],['out','유난히 큰 값'],['type','숫자로 계산할 수 없음'],['expr','같은 뜻, 다른 표현']],
 /* at: 이 문제로 인정하는 칸, mark: 찾은 뒤 표시할 칸, opts: [처리 방법, 알맞지 않은 까닭(없으면 알맞은 처리)] */
 issues:[
  {id:'miss',type:'miss',name:'7/10 강수량이 비어 있음',hint:'강수량',at:(r,c)=>r===4&&c===3,mark:(r,c)=>r===4&&c===3,
   clue:'7월 10일의 관측 기록을 찾을 수 없습니다. 비가 왔는지, 얼마나 왔는지 알 수 없습니다.',
   opts:[['0으로 바꾸기','0mm는 ‘비가 오지 않았다’는 뜻입니다. 모르는 것과 비가 오지 않은 것은 다릅니다.'],['빈칸으로 두기'],['이 줄 지우기','그날 우산 7개, 부채 27개를 판 기록까지 사라집니다. 비어 있는 것은 강수량뿐입니다.']]},
  {id:'dup',type:'dup',name:'7/13 기록이 두 번 있음',hint:'날짜',at:r=>r===5||r===6,mark:(r,c)=>r===6&&c===0||r===5&&c===0,
   clue:'이 장부는 하루에 한 줄만 씁니다. 7월 13일의 두 줄은 모든 칸이 똑같습니다.',
   opts:[['한 줄만 남기기'],['두 줄 모두 두기','7월 13일에 판 수량이 두 번 더해집니다.'],['두 줄 모두 지우기','7월 13일에 실제로 판 기록까지 사라집니다.']]},
  {id:'out',type:'out',name:'7/18 우산이 999개',hint:'우산',at:(r,c)=>r===8&&c===5,mark:(r,c)=>r===8&&c===5,
   clue:'원본 장부를 찾아보니 63개라고 적혀 있습니다. 옮겨 적을 때 잘못 입력했습니다.',
   opts:[['이 줄 지우기','비가 15mm 온 날의 기록이 모두 사라집니다. 장부에서 실제 수량을 확인했으니 고칠 수 있습니다.'],['999개 그대로 두기','장부에서 잘못 입력한 값이라고 확인했습니다. 그대로 두면 합계와 평균이 크게 달라집니다.'],['63개로 고치기']]},
  {id:'temp',type:'type',name:'최고기온에 ℃가 붙어 있음',hint:'최고기온',at:(r,c)=>c===2,mark:(r,c)=>c===2,
   clue:'기록한 사람이 단위까지 함께 썼습니다. 컴퓨터는 ‘25℃’를 숫자가 아니라 글자로 읽습니다.',
   opts:[['그대로 두기','글자로 남아 있으면 평균 기온을 계산할 수 없습니다.'],['℃를 떼고 숫자로 바꾸기'],['최고기온 열 지우기','기온에 따라 판매량이 어떻게 다른지 알아볼 수 없게 됩니다.']]},
  {id:'wx',type:'expr',name:'‘비’와 ‘비옴’을 섞어 씀',hint:'날씨',at:(r,c)=>c===1&&W3.rows[r][1][0]==='비',mark:(r,c)=>c===1&&W3.rows[r][1]==='비옴',
   clue:'기록한 사람이 달라서 같은 날씨를 다르게 썼습니다. 둘 다 비가 온 날입니다.',
   opts:[['‘비’로 통일하기'],['‘비옴’ 줄 지우기','비가 온 날의 판매 기록이 사라집니다. 쓰는 방법만 다를 뿐 내용은 맞습니다.'],['그대로 두기','‘비’와 ‘비옴’을 서로 다른 날씨로 세게 됩니다. 비 온 날의 수가 실제보다 적게 나옵니다.']]},
  {id:'day',type:'expr',name:'‘토’와 ‘토요일’을 섞어 씀',hint:'요일',at:(r,c)=>c===4&&W3.rows[r][4][0]==='토',mark:(r,c)=>c===4&&W3.rows[r][4]==='토요일',
   clue:'다른 줄은 요일을 한 글자로 썼습니다. ‘토’와 ‘토요일’은 같은 요일입니다.',
   opts:[['그대로 두기','‘토’와 ‘토요일’을 서로 다른 요일로 세게 됩니다.'],['‘토’로 통일하기'],['요일 열 지우기','평일과 주말의 판매량을 비교할 수 없게 됩니다.']]}]
}
const w3Right=x=>x.opts.findIndex(o=>!o[1]),w3Solved=(s,x)=>s.pick[x.id]===w3Right(x)
const w3Num=n=>n.toLocaleString('ko-KR',{maximumFractionDigits:1})
/* 처리한 문제 목록(id)에 따른 표와 우산 계산 결과 */
function w3Calc(done){
 const has=i=>done.includes(i),rows=W3.rows.map((r,i)=>{r=[...r];if(has('temp'))r[2]=r[2].replace('℃','');if(has('wx')&&r[1]==='비옴')r[1]='비';if(has('day')&&r[4]==='토요일')r[4]='토';if(has('out')&&r[5]==='999')r[5]='63';return{r,gone:has('dup')&&i===6}})
 const u=rows.filter(x=>!x.gone).map(x=>+x.r[5]),sum=u.reduce((a,b)=>a+b,0);return{rows,n:u.length,sum,avg:sum/u.length}
}
/* 선생님 화면에 보여 줄 줄. 다시 했어도 처음 끝낸 기록을 보여 준다. */
function w3Lines(rec){
 const tries=[...(rec?.history||[]).map(h=>h.data),rec?.data].filter(d=>d?.done);if(!tries.length)return null
 const d=tries[0],name=(x,i)=>x.opts[i]?.[0]??'?',ch=W3.issues.filter(x=>d.first?.[x.id]!==w3Right(x))
 return{meta:`6개 문제를 모두 찾고 처리함 · 힌트 ${+d.hints||0}번${tries.length>1?` · 모두 ${tries.length}번 해 봄(처음 기록)`:''}`,
  lines:[...ch.map(x=>`${x.name}: 처음에는 ‘${name(x,d.first?.[x.id])}’ → 다시 생각해 ‘${name(x,w3Right(x))}’`),...(ch.length?[]:['여섯 문제 모두 처음부터 알맞은 처리 방법을 고름']),`결과를 가장 크게 바꿨다고 고른 문제: ${W3.issues.find(x=>x.id===d.big)?.name??'?'}`]}
}
const w3Compare=()=>{const a=w3Calc([]),b=w3Calc(['dup']),c=w3Calc(['dup','out']),row=(t,f)=>`<tr><th scope="row">${t}</th><td>${f(a)}</td><td>${f(b)}</td><td class="u">${f(c)}</td></tr>`
 return`<table><thead><tr><th></th><th>고치기 전</th><th>중복을<br>정리한 뒤</th><th>999까지<br>고친 뒤</th></tr></thead><tbody>${row('기록 수',x=>x.n+'줄')}${row('우산 합계',x=>w3Num(x.sum)+'개')}${row('우산 평균',x=>w3Num(x.avg)+'개')}</tbody></table>`}

function web03(again){
 const top=`<span class="tag">WEB-03 · 02차시</span><h1>판매 기록에 숨은 문제를 찾아 고치세요</h1>${flow(2)}`,r=rec.web03?.data
 if(r?.done&&!again&&!draft('web03')){
  page(top+`<div class="ok"><b>문제 6개를 모두 찾아 처리했습니다.</b> 이제 분석할 수 있는 데이터가 되었습니다.</div>
  <section><h2>나의 판단</h2><ul class="plain">${W3.issues.map(x=>{const f=r.first[x.id];return`<li><b>${x.name}</b><br>${f!==w3Right(x)?`처음: ${esc(x.opts[f]?.[0])} → `:''}${x.opts[w3Right(x)][0]}</li>`}).join('')}</ul></section>
  <section><h2>우산 계산 결과</h2>${w3Compare()}<p><b>내가 고른, 결과를 가장 크게 바꾼 문제:</b> ${esc(W3.issues.find(x=>x.id===r.big)?.name)}</p><p>${r.big==='out'?'표에서도 확인됩니다. ':'표를 다시 보세요. '}999를 63으로 고치자 평균이 142.6개에서 25.6개로 바뀌었습니다.</p><p class="muted">다른 문제는 우산 합계를 바꾸지 않지만, 날씨별·요일별로 비교하거나 기온을 계산할 때 결과를 바꿉니다.</p></section>
  <div class="row"><a class="btn main" href="#home">나의 활동으로 가기</a><button id="ag">처음부터 다시 하기</button></div>`)
  $('ag').onclick=()=>{web03(true);scrollTo(0,0)};return
 }
 const s=draft('web03')||(r&&!r.done&&!again?structuredClone(r):{found:[],hints:0,clue:[],first:{},pick:{},big:''}),I=W3.issues
 let sel=null,msg='',hint='';const keep=()=>setDraft('web03',s)
 page(top+`<p>두 아들이 쓴 원본 장부입니다. 그대로 계산하면 결과가 틀릴 수 있습니다.</p>
 <section><h2>1. 이상한 칸을 누르고, 어떤 문제인지 고르세요</h2><div class="row"><b id="ct" role="status"></b><button type="button" class="push" id="ht">힌트 보기</button></div><p class="hint" id="hm" role="status"></p><div id="tb"></div><div id="ask" aria-live="polite"></div><ul class="plain" id="fd"></ul></section>
 <div id="s2"></div><div id="s3"></div>`)
 function table(){
  const done=I.filter(x=>w3Solved(s,x)).map(x=>x.id),found=I.filter(x=>s.found.includes(x.id)),v=w3Calc(done)
  $('tb').innerHTML=`<table class="ledger"><thead><tr>${W3.cols.map(c=>`<th>${c==='최고기온'?'최고<br>기온':c}</th>`).join('')}</tr></thead><tbody>${v.rows.map((x,i)=>`<tr class="${x.gone?'gone':''}">${x.r.map((t,c)=>{const hit=found.find(q=>q.mark(i,c)),on=sel&&sel[0]===i&&sel[1]===c
   return`<td><button type="button" data-r="${i}" data-c="${c}" class="${hit?done.includes(hit.id)?'fixed':'found':''}"${on?' aria-pressed="true"':''}${s.found.length===6?' disabled':''} aria-label="${i+1}번째 줄 ${W3.cols[c]} ${t||'비어 있음'}">${t||'&nbsp;'}</button></td>`}).join('')}</tr>`).join('')}</tbody></table>`
  $('tb').querySelectorAll('button').forEach(b=>b.onclick=()=>{sel=[+b.dataset.r,+b.dataset.c];msg='';table();ask();$('tb').querySelector('[aria-pressed]').focus({preventScroll:true});$('ask').scrollIntoView({block:'nearest'})})
  $('ct').textContent=`6개 중 ${s.found.length}개 찾음`;$('ht').hidden=s.found.length===6;$('hm').textContent=hint
  $('fd').innerHTML=found.map(x=>`<li>✓ ${x.name}</li>`).join('')
 }
 function ask(){
  if(!sel)return $('ask').innerHTML=msg?`<p class="${msg[0]}">${msg[1]}</p>`:s.found.length?'':'<p class="muted">아직 고른 칸이 없습니다. 표에서 이상해 보이는 칸을 누르세요.</p>'
  const [i,c]=sel,t=W3.rows[i][c]
  $('ask').innerHTML=`<div class="askbox"><b>${W3.rows[i][0]} 줄의 ${W3.cols[c]}: ${t||'(비어 있음)'}</b> <span>어떤 문제인가요?</span><div class="chips">${W3.types.map(([k,n])=>`<button type="button" data-t="${k}">${n}</button>`).join('')}</div>${msg?`<p class="${msg[0]}">${msg[1]}</p>`:''}</div>`
  $('ask').querySelectorAll('button').forEach(b=>b.onclick=()=>{
   const here=I.filter(x=>x.at(i,c)),x=here.find(x=>x.type===b.dataset.t)
   if(x&&s.found.includes(x.id))msg=['muted','이미 찾은 문제입니다. 다른 칸도 살펴보세요.']
   else if(x){s.found.push(x.id);hint='';sel=null;msg=['okline',`찾았습니다: ${x.name}`];keep();if(s.found.length===6)save1()}
   else msg=['err',here.some(x=>!s.found.includes(x.id)&&x.type!=='dup')?'이 칸에 문제가 있는 것은 맞습니다. 어떤 문제인지 다시 골라 보세요.':'이 칸에서는 그 문제가 보이지 않습니다. 위아래 줄과 비교해 보세요.']
   table();ask();step2()})
 }
 /* 모두 찾으면 중간 저장. 이미 끝낸 기록이 있으면 완료 표시가 사라지므로 저장하지 않는다. 실패해도 이 브라우저에는 남아 있다. */
 const save1=()=>{if(!rec.web03?.data.done)Store.save('web03',structuredClone(s)).then(x=>{if(!rec.web03?.data.done)rec.web03=x}).catch(()=>{})}
 $('ht').onclick=()=>{const x=I.find(x=>!s.found.includes(x.id));if(!hint){s.hints++;keep()}hint=`‘${x.hint}’ 열을 위에서 아래로 살펴보세요.`;table()}
 function step2(){
  if(s.found.length<6)return
  const done=I.filter(x=>w3Solved(s,x)).map(x=>x.id),v=w3Calc(done)
  $('s2').innerHTML=`<section><h2>2. 단서를 확인하고 처리 방법을 고르세요</h2><p class="muted">고를 때마다 위의 표와 아래 숫자가 바뀝니다.</p><div class="live" role="status"><span>처리 <b>${done.length}/6</b></span><span>기록 <b>${v.n}줄</b></span><span>우산 합계 <b>${w3Num(v.sum)}개</b></span><span>평균 <b>${w3Num(v.avg)}개</b></span></div>
  ${I.map(x=>{const ok=w3Solved(s,x),p=s.pick[x.id];return`<div class="case" data-id="${x.id}"><h3>${ok?'✓ ':''}${x.name}</h3>${s.clue.includes(x.id)?`<p><b>단서</b> ${x.clue}</p><div class="chips">${x.opts.map((o,j)=>`<button type="button" data-o="${j}" aria-pressed="${p===j}"${ok?' disabled':''}>${o[0]}</button>`).join('')}</div>${ok?'<p class="okline">알맞은 처리입니다.</p>':p!=null?`<p class="err">${x.opts[p][1]} 다시 골라 보세요.</p>`:''}`:'<button type="button" class="cl">단서 보기</button>'}</div>`}).join('')}</section>`
  $('s2').querySelectorAll('.case').forEach(e=>{const x=I.find(x=>x.id===e.dataset.id),re=q=>{keep();table();step2();$('s2').querySelector(`[data-id=${x.id}] ${q}`)?.focus({preventScroll:true})}
   e.querySelector('.cl')?.addEventListener('click',()=>{s.clue.push(x.id);re('[data-o]')})
   e.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const j=+b.dataset.o;s.first[x.id]??=j;s.pick[x.id]=j;re(`[data-o="${j}"]`)})})
  step3(done.length===6)
 }
 function step3(ready){
  if(!ready||$('sv'))return
  $('s3').innerHTML=`<section><h2>3. 고치기 전과 후를 비교하세요</h2>${w3Compare()}<p><b>우산 계산 결과를 가장 크게 바꾼 문제는 무엇인가요?</b> 하나를 고르세요.</p><div class="chips" id="bg">${I.map(x=>`<button type="button" data-b="${x.id}">${x.name}</button>`).join('')}</div></section><p class="err" id="err" role="alert"></p><button class="main" id="sv">저장하고 마치기</button>`
  const paint=()=>$('bg').childNodes.forEach(b=>b.setAttribute('aria-pressed',b.dataset.b===s.big));paint()
  $('bg').childNodes.forEach(b=>b.onclick=()=>{s.big=b.dataset.b;keep();paint()})
  $('sv').onclick=()=>busy($('sv'),'err',async()=>{if(!s.big)throw new Error('가장 크게 바꾼 문제를 하나 골라 주세요.');rec.web03=await Store.save('web03',{...s,done:true});setDraft('web03');web03();scrollTo(0,0)})
 }
 table();ask();step2()
}
