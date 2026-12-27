/* READ 독서 미션: 책 고르기와 독서 기록. 저장 형태 = {field, book:{t,a}, notes:[{s 장면, kind, q 궁금한 점}], done}
   책, 장면, 궁금한 점, 관심 분야는 09차시에서 불러온다. books = [제목, 작가, 소재, 읽는 시간, 무료 원문 주소] */
const RD={
 books:[['운수 좋은 날','현진건','날씨, 교통, 노동, 가족','약 20~30분','https://ko.wikisource.org/wiki/운수_좋은_날'],['메밀꽃 필 무렵','이효석','장터, 이동, 지역, 인연','약 20~30분','https://ko.wikisource.org/wiki/메밀꽃_필_무렵'],['금 따는 콩밭','김유정','농업, 금광, 경제적 선택','약 20~30분','https://ko.wikisource.org/wiki/금_따는_콩밭'],['봄·봄','김유정','농촌, 노동, 약속, 갈등','약 20~30분','https://ko.wikisource.org/wiki/봄봄'],
 ['자전거 도둑','박완서','자전거, 도시 생활, 사고, 책임','약 20~30분'],['갯마을','오영수','바다, 어업, 자연환경','약 25~40분'],['삼포 가는 길','황석영','산업화, 지역 개발, 이동','약 30~45분'],['비 오는 날이면 가리봉동에 가야 한다','양귀자','집수리, 노동, 경제적 어려움','약 30~45분'],['우리가 빛의 속도로 갈 수 없다면','김초엽','우주여행, 과학기술, 사회 변화','약 30~45분'],['관내분실','김초엽','인공지능, 기억, 가족','약 30~45분']],
 fields:{'컴퓨터공학·인공지능':[9,8],'경영학·경제학':[2,0],'수학·통계학':[2,0],'물리학·우주과학':[8],'환경공학·해양과학':[5],'건축학·도시공학':[6,7],'교통공학·안전공학':[4,0],'지리학·관광학':[1,6],'보건·의료·사회복지':[0,7],'법학·행정학':[3,4],'심리학·사회학':[9,3],'농업·생명과학':[2,5],'아직 모르겠다':[]},
 kinds:['어려움을 겪는 장면','중요한 선택을 하는 장면','환경에 따라 달라지는 장면','사람마다 차이가 나는 장면','정말 그런지 의문이 드는 장면']}
const rBook=b=>`「${b.t}」 ${b.a}`
/* 선생님 화면 */
function rTeacher(r){
 if(!r)return null
 const d=r.data,old=[...new Set((r.history||[]).map(h=>rBook(h.data.book)))].filter(t=>t!==rBook(d.book))
 return{meta:`${rBook(d.book)} · 관심 분야 ${d.field}${old.length?` · 전에 고른 책 ${old.join(', ')}`:''}`,lines:d.done?d.notes.flatMap(n=>[`장면(${n.kind}): ${n.s}`,`궁금한 점: ${n.q}`]):['책을 골랐고, 독서 기록은 아직 쓰지 않았습니다.']}
}

function read(){
 const top='<span class="tag">READ · 독서 미션</span><h1>나의 탐구 도서와 독서 기록</h1>',go=f=>{f();scrollTo(0,0)}
 const d=()=>rec.read?.data
 function choose(){
  let field=d()?.field||'';const cur=d()?.book
  page(top+`${cur?'<button type="button" id="bk" style="margin-bottom:12px">← 책을 바꾸지 않고 돌아가기</button>':''}
  <section><h2>1. 관심 분야를 고르세요</h2><p class="muted">고르면 아래 추천 목록에서 어울리는 책이 위로 올라옵니다.</p><div class="chips" id="fd">${Object.keys(RD.fields).map(f=>`<button type="button">${f}</button>`).join('')}</div></section>
  <section><h2>2. 읽을 책을 쓰세요</h2><p class="muted">이미 정한 책이 있으면 제목과 작가를 쓰세요. 인물과 사건이 있는 이야기면 됩니다. 월요일까지 읽습니다.</p><label class="f">제목<input id="bt" maxlength="60" value="${esc(cur?.t)}"></label><label class="f">작가<input id="ba" maxlength="40" value="${esc(cur?.a)}"></label><p class="err" id="er2" role="alert"></p><button class="main" id="bo" style="margin-top:12px">이 책으로 정하기</button></section>
  <section><h2>아직 책을 정하지 못했나요?</h2><p class="muted">아래에서 한 편을 고르면 됩니다. <b>책이 있어야 해요</b>라고 적힌 작품은 책이나 전자책을 구할 수 있을 때만 고르세요.</p><p class="err" id="err" role="alert"></p><div id="bs"></div></section>`)
  if(cur)$('bk').onclick=()=>go(main)
  const save=(btn,err,t,a)=>busy(btn,err,async()=>{
   if(!field)throw new Error('1번에서 관심 분야를 먼저 골라 주세요.')
   if(t.length<1||a.length<1)throw new Error('제목과 작가를 모두 써 주세요.')
   const same=cur&&cur.t===t&&cur.a===a,had=d()?.notes?.length,un=draft('read')
   /* 전에 이 책으로 저장한 기록이 있으면 되살린다 */
   const back=same?d():(rec.read?.history||[]).map(h=>h.data).findLast(x=>x.book.t===t&&x.book.a===a&&x.notes.length)
   if(cur&&!same&&(had||un)&&btn.dataset.sure!=='1'){btn.dataset.sure='1';throw new Error(`${had?`책을 바꾸면 「${cur.t}」에 저장한 독서 기록이 화면에서 사라집니다. 나중에 이 책을 다시 고르면 되살아납니다.`:''}${un?`${had?' ':''}아직 저장하지 않은 글은 지워지고 되살릴 수 없습니다.`:''} 그래도 바꾸려면 한 번 더 눌러 주세요.`)}
   rec.read=await Store.save('read',{field,book:{t,a},notes:back?.notes||[],done:back?.done||false});if(!same)setDraft('read');go(main)})
  const paint=()=>{
   $('fd').childNodes.forEach(b=>b.setAttribute('aria-pressed',b.textContent===field))
   const fit=RD.fields[field]||[],order=[...fit,...RD.books.keys()].filter((v,i,a)=>a.indexOf(v)===i)
   $('bs').innerHTML=order.map(i=>{const b=RD.books[i],on=cur?.t===b[0]&&cur?.a===b[1];return`<div class="nb book"><div><b>${b[0]}</b> <small>${b[1]}</small>${fit.includes(i)?' <span class="okline">관심 분야와 어울려요</span>':''}<br><small>${b[2]} · ${b[3]}</small><br>${b[4]?`<a href="${encodeURI(b[4])}" target="_blank" rel="noopener">무료로 읽기</a>`:'<small class="hint">책이 있어야 해요</small>'}</div><button type="button" data-b="${i}" aria-pressed="${on}" aria-label="${b[0]} 고르기">${on?'고른 책':'고르기'}</button></div>`}).join('')
   $('bs').querySelectorAll('[data-b]').forEach(x=>x.onclick=async()=>{const b=RD.books[x.dataset.b];await save(x,'err',b[0],b[1]);$('err')?.textContent&&$('err').scrollIntoView({block:'center'})})
  }
  $('fd').childNodes.forEach(b=>b.onclick=()=>{field=b.textContent;$('err').textContent='';paint()});paint()
  $('bo').onclick=()=>save($('bo'),'er2',$('bt').value.trim(),$('ba').value.trim())
 }
 const card=()=>{const b=d().book,k=RD.books.find(x=>x[0]===b.t&&x[1]===b.a);return`<section><h2>나의 탐구 도서</h2><p><b>「${esc(b.t)}」</b> ${esc(b.a)}<br><small>관심 분야: ${esc(d().field)}</small></p><div class="row">${k?.[4]?`<a class="btn" href="${encodeURI(k[4])}" target="_blank" rel="noopener">무료로 읽기</a>`:''}<button id="ch">책이나 관심 분야 바꾸기</button></div></section>`}
 function main(edit){
  if(!d())return choose()
  if(d().done&&edit!==true&&!draft('read')){
   page(top+`<div class="ok"><b>독서 기록을 저장했습니다.</b> 09차시에서 자동으로 불러옵니다. 다시 쓰지 않아도 됩니다.</div>${card()}
   <section><h2>나의 독서 기록</h2>${d().notes.map(n=>`<div class="nb"><small>${esc(n.kind)}</small><p class="quote">${esc(n.s)}</p><small>궁금한 점</small><p class="quote">${esc(n.q)}</p></div>`).join('')}<button id="ed">고치거나 장면 더하기</button></section>${nextBtn('read')}`)
   $('ch').onclick=()=>go(choose);$('ed').onclick=()=>go(()=>main(true));return
  }
  const s=draft('read')||{notes:d().notes.length?structuredClone(d().notes):[{s:'',kind:'',q:''}]},keep=()=>setDraft('read',s)
  page(top+`${d().done?'':'<div class="ok"><b>책을 정했습니다.</b> 책을 읽은 뒤 이 화면으로 돌아와 아래를 쓰세요. 지금 쓰지 않아도 됩니다.</div>'}${card()}
  ${s.notes.map((n,i)=>`<section data-n="${i}"><h2>${i?`관심 있는 장면 ${i+1}`:'책을 읽고 나서 쓰세요'}</h2><label for="s${i}"><b>관심 있는 장면</b> <span class="muted">기억에 남은 장면을 한두 문장으로 쓰세요.</span></label><textarea id="s${i}" maxlength="400">${esc(n.s)}</textarea>
  <p><b>어떤 장면인가요?</b></p><div class="chips">${RD.kinds.map(k=>`<button type="button" aria-pressed="${n.kind===k}">${k}</button>`).join('')}</div>
  <label for="q${i}"><b>궁금한 점</b> <span class="muted">그 장면에서 생긴 궁금증을 한 문장으로 쓰세요. 예: 비가 오면 부채 판매량은 정말 줄어들까?</span></label><textarea id="q${i}" maxlength="300">${esc(n.q)}</textarea>${i?'<button type="button" class="rm">이 장면 빼기</button>':''}</section>`).join('')}
  ${s.notes.length<3?'<button type="button" id="ad" style="margin-bottom:12px">장면 하나 더 쓰기</button>':''}<p class="err" id="err" role="alert"></p><button class="main" id="sv">독서 기록 저장하기</button>`)
  $('ch').onclick=()=>go(choose)
  const redo=()=>{keep();const y=scrollY;main(true);scrollTo(0,y)}
  app.querySelectorAll('[data-n]').forEach(e=>{const n=s.notes[e.dataset.n],i=+e.dataset.n
   $('s'+i).oninput=x=>{n.s=x.target.value;keep()};$('q'+i).oninput=x=>{n.q=x.target.value;keep()}
   e.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{n.kind=b.textContent;keep();e.querySelectorAll('.chips button').forEach(c=>c.setAttribute('aria-pressed',c===b))})
   if(i)e.querySelector('.rm').onclick=()=>{s.notes.splice(i,1);redo()}})
  if($('ad'))$('ad').onclick=()=>{s.notes.push({s:'',kind:'',q:''});redo();$('s'+(s.notes.length-1)).focus()}
  $('sv').onclick=()=>busy($('sv'),'err',async()=>{
   const a=s.notes.map(n=>({s:n.s.trim(),kind:n.kind,q:n.q.trim()})).filter((n,i)=>!i||n.s||n.q||n.kind)
   a.forEach((n,i)=>{const w=a.length>1?`장면 ${i+1}의 `:'',bad=m=>{throw new Error(w+m)};if(n.s.length<5)bad('관심 있는 장면을 한 문장 이상 써 주세요.');if(!n.kind)bad('‘어떤 장면인가요?’에서 하나를 골라 주세요.');if(n.q.length<5)bad('궁금한 점을 한 문장으로 써 주세요.')})
   rec.read=await Store.save('read',{...d(),notes:a,done:true});setDraft('read');go(main)})
 }
 main()
}
