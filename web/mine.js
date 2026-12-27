/* WEB-09 나의 데이터 탐구(3일차): 설계서(09차시), 분석 결과(10차시), 인사이트(11차시), 돌아보기(12차시), MY REPORT. 분석 결과는 길어질 수 있어 run10 = {ans,chk,link}에 따로 저장한다. mine의 저장 형태 = {plan:{book,scene,motive,q,h,who,rule,src,how}, five:{claim,ev,why,limit,idea}, back:{hard,change,life}}
   칸 이름과 순서는 노션 09·11차시, COLAB-10의 plan과 같다. */
const MN={
 plan:[['book','탐구 작품','제목과 작가','현진건 「운수 좋은 날」'],
  ['scene','관심 장면','작품의 어떤 장면에서 출발했나요?','비 오는 날 김 첨지가 손님을 계속 태워 평소보다 많은 돈을 버는 장면'],
  ['motive','탐구 동기','그 장면에서 무엇이 왜 궁금했나요?','하루 수입이 운행 한 번에 얼마나 달려 있었는지 궁금했다.'],
  ['q','탐구 질문','데이터로 답할 수 있는 질문 하나','김 첨지의 하루 수입은 가장 비싼 운행 한 번에 얼마나 의존했을까?'],
  ['h','가설','예상하는 답. 세우지 않았다면 비워 두세요.','가장 높은 운임이 전체 수입의 절반 이상일 것이다.'],
  ['who','탐구 대상과 변수','표의 한 행은 무엇이고, 무엇을 재나요? 단위도 쓰세요.','한 행은 운행 한 번. 목적지(범주형), 운임(수치형, 단위는 전)'],
  ['rule','분석 기준','어디까지 넣고, 무엇을 기준으로 나누나요?','작품에서 운임이 확인되는 네 차례 운행'],
  ['src','데이터 확보','어디에서 어떻게 구하나요?','현진건 「운수 좋은 날」에서 직접 추출'],
  ['how','분석 방법과 시각화','무엇을 계산하고 어떤 그래프로 그리나요?','합계와 비율, 막대그래프']],
 run:[['ans','나의 답','질문, 결과, 얻은 방법, 가설과 비교한 결과'],['chk','직접 확인한 계산','내가 계산한 값과 AI의 결과를 비교한 것'],['link','Colab 링크','']],
 five:[['claim','주장','탐구 질문에 대한 나의 답'],['ev','증거','주장을 뒷받침하는 숫자. 나의 답 표에서 가져오세요.'],['why','추론','이 증거가 주장을 뒷받침하는 이유'],['limit','한계','이번 분석으로 알 수 없는 것과 그 이유'],['idea','제안','작품 속 문제에 도움이 될 방법, 작품의 새로운 해석, 다음에 할 탐구 중 하나']],
 back:[['hard','어려움과 해결','무엇이 어려웠고 어떻게 해결했나요?','작품과 관련된 공공데이터를 찾지 못했다. 그래서 작품에 나온 운임을 직접 표로 만들었다.'],
  ['change','달라진 생각','데이터나 작품을 보는 생각이 어떻게 달라졌나요?','데이터는 찾는 것인 줄만 알았는데, 이야기 속에서 직접 만들 수도 있다는 것을 알았다.'],
  ['life','생활에서 해 볼 탐구','내 생활이나 관심 분야에서 무엇을 데이터로 확인해 보고 싶나요?','요일에 따라 급식 잔반이 정말 다른지 일주일 동안 무게를 재어 확인해 보고 싶다.']]
}
/* 09차시 2-1, 2-2 */
const MNQ=['가장 기억에 남는 장면은 무엇인가요?','등장인물은 어떤 어려움을 겪었나요?','등장인물은 어떤 선택을 해야 했나요?','여러분이라면 어떤 선택을 했을까요?','이야기 속 상황이 오늘날에도 일어날 수 있을까요?']
const MNV={불편함:'등장인물은 어떤 점에서 불편함을 겪고 있는가?',부족함:'등장인물에게 필요한 것 중 부족한 것은 무엇인가?',효율성:'시간이나 비용을 줄일 수 있는 방법이 있을까?',위험:'등장인물이 겪는 위험을 줄일 수 있을까?',격차:'사람이나 지역, 환경에 따라 어떤 차이가 있는가?',선택:'여러 선택지 중 어떤 방법이 더 합리적일까?'}
/* 탐구 작품은 한 줄(작가 「제목」)로 저장하고 화면에서는 제목과 작가로 나눈다 */
const mnBook=(t,a)=>t.trim()||a.trim()?`${a.trim()} 「${t.trim()}」`.trim():''
const mnSplit=s=>{const m=/^(.*?)\s*「(.*)」$/s.exec(s||'');return m?[m[2],m[1]]:[s||'','']}
/* 관심 장면과 탐구 동기를 한 칸에 쓰던 때의 기록(motive 없음)은 빈칸으로 세지 않는다 */
const mnEmpty=(k,v)=>MN[k].filter(([i])=>i!=='h'&&i!=='link'&&!v?.[i]&&!(i==='motive'&&v?.scene&&v.motive===undefined)).map(x=>x[1])
/* 설계서, 분석 결과, 인사이트, 돌아보기를 한데 모은다 */
const mnAll=r=>r.mine||r.run10?{...r.mine?.data,...(r.run10?{run:r.run10.data}:{})}:null
const mnDone=d=>!!d&&!mnEmpty('plan',d.plan).length&&!mnEmpty('run',d.run).length&&!mnEmpty('five',d.five).length&&!mnEmpty('back',d.back).length
const mnLines=(k,v)=>MN[k].filter(([i])=>i!=='link'&&v?.[i]).map(([i,n])=>`${n}: ${v[i]}`)
const mnUrl=s=>/^https:\/\/(colab\.research|drive)\.google\.com\/\S+$/.test(s||'')
/* 선생님 화면 */
const mnState=r=>{const d=mnAll(r);return!d?null:mnDone(d)?'3일차 완료':d.back?'돌아보기 중':d.five?'인사이트 중':d.run?'분석 결과 씀':'설계서 중'}
const mnTeacher=(r,k)=>{const d=mnAll(r)?.[k];return d?{meta:mnEmpty(k,d).length?`아직 비어 있는 칸: ${mnEmpty(k,d).join(', ')}`:'',lines:mnLines(k,d)}:null}

/* MY REPORT의 묶음: 이름, 단계, 칸, 복사할 때 칸 이름을 붙일지. 학교 서식이 정해지면 이름과 순서를 여기서 맞춘다. */
const MNG=[['탐구 동기','plan',['book','scene','motive'],true],['탐구 방법','plan',['q','h','who','rule','src','how'],true],['분석 결과','run',['ans','chk'],false],['결론','five',['claim','ev','why','limit','idea'],false],['느낀 점','back',['hard','change','life'],false]]
/* 그래프는 기록 하나의 한도(20,000바이트)에 맞게 줄여 graph1~3에 하나씩 저장한다. 없어진 그래프는 빈 글자로 바꾼다. */
const MNP=['graph1','graph2','graph3']
const mnPics=r=>MNP.map(k=>r[k]?.data.img).filter(s=>/^data:image\/(webp|jpeg);base64,[\w+/=]+$/.test(s||''))
const mnPicHtml=(a,b)=>a.map((s,i)=>`<div class="st"><h3>그래프${a.length>1?' '+(i+1):''}</h3><img src="${s}" alt="Colab에서 가져온 그래프 ${i+1}" style="max-width:100%;display:block">${b?`<div class="row" style="margin-top:8px"><button data-pc="${i}">그림 복사</button><button data-ps="${i}">그림 저장</button></div>`:''}</div>`).join('')+(a.length&&b?'<p class="muted">더 선명한 그림이 필요하면 Colab에서 그래프를 오른쪽 클릭하고 이미지 복사를 누르세요.</p>':'')
const mnDraw=async(src,w)=>{const m=new Image();m.src=src;await m.decode();const c=document.createElement('canvas'),k=Math.min(1,(w||m.width)/m.width);c.width=Math.round(m.width*k);c.height=Math.round(m.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality='high';x.drawImage(m,0,0,c.width,c.height);return c}
const mnPng=async s=>{const c=await mnDraw(s);return new Promise(r=>c.toBlob(r,'image/png'))}
async function mnShrink(src){
 for(const w of [1000,800,640,480,360]){const c=await mnDraw(src,w);for(const q of [.9,.8,.7,.6,.5,.4,.3]){let s=c.toDataURL('image/webp',q);if(!s.startsWith('data:image/webp'))s=c.toDataURL('image/jpeg',q);if(s.length<19500)return s}}
 return''
}

/* COLAB-10 노트북에서 STEP 05의 나의 답, STEP 04의 검증 결과, 마지막 그래프 세 개까지만 뽑는다. 파일은 서버로 보내지 않는다. */
function mnRead(text){
 const no=m=>{throw new Error(m)},str=s=>(Array.isArray(s)?s.join(''):String(s||'')).replace(/\r/g,'')
 let nb;try{nb=JSON.parse(text.normalize('NFC'))}catch{no('Colab에서 내려받은 .ipynb 파일을 골라 주세요.')}
 const cells=(Array.isArray(nb?.cells)?nb.cells:[]).filter(c=>c?.cell_type==='code').map(c=>({s:str(c.source),o:(Array.isArray(c.outputs)?c.outputs:[]).map(o=>str(o?.text)).join('')}))
 const get=(s,k)=>{const m=new RegExp('^'+k+'[ \\t]*=[ \\t]*("(?:[^"\\\\\\n]|\\\\.)*"|\'(?:[^\'\\\\\\n]|\\\\.)*\')','m').exec(s);return m?m[1].slice(1,-1).replace(/\\(.)/g,(_,c)=>c==='n'?' ':c).trim():''}
 const all=cells.filter(c=>/^질문1[ \t]*=/m.test(c.s)&&/^가설과_비교하면[ \t]*=/m.test(c.s))
 if(!all.length)no('10차시 노트북이 아닙니다. 10_나의분석_학번_이름 파일을 골라 주세요.')
 const rows=c=>[1,2,3].map(i=>['질문','결과','얻은방법'].map(k=>get(c.s,k+i))).filter(r=>r.some(Boolean))
 const cell=all.findLast(c=>rows(c).length);if(!cell)no('노트북 STEP 05의 나의 답이 비어 있습니다. Colab에서 쓰고 저장한 뒤 다시 내려받아 주세요.')
 const h=get(cell.s,'가설과_비교하면')
 const ans=rows(cell).map((r,i)=>`${i+1}. 질문: ${r[0]}\n결과: ${r[1]}\n얻은 방법: ${r[2]}`).join('\n\n')+(h&&h!=='아직 고르지 않음'?`\n\n가설과 비교하면: ${h}`:'')
 const t=cells.findLast(c=>/^내가_계산한_값[ \t]*=/m.test(c.s)&&/내가 계산한 값 \S+ \/ AI의 결과 \S+/.test(c.o))
 let chk='';if(t){const [,a,b]=/내가 계산한 값 (\S+) \/ AI의 결과 (\S+)/.exec(t.o),e=/^내가_계산한_값[ \t]*=(.*)$/m.exec(t.s)[1].split('#')[0].trim();chk=`직접 계산: ${e}\n내가 계산한 값 ${a}, AI의 결과 ${b}. 두 값이 ${t.o.includes('✅')?'같았다':'달랐다'}.`}
 const pics=nb.cells.flatMap(c=>Array.isArray(c?.outputs)?c.outputs:[]).map(o=>str(o?.data?.['image/png']).replace(/\s/g,'')).filter(Boolean).slice(-3)
 return{ans:ans.slice(0,1500),chk:chk.slice(0,500),pics}
}

/* 1·2일차에 이미 쓴 글에서 MY REPORT에 넣을 것만 뽑는다. 학생이 다시 쓰지 않는다. */
function mnPast(r){
 const a=r.web01?.data,b=r.web02?.data.umbrella!=null?r.web02.data:null,z=r.web06?.data,q=r.web04?.data.done?r.web04.data.mine:null,i=w8Lines(r.insight08),out=[]
 const n=[a,b,z].filter(Boolean),last=z||b
 if(n.length>1)out.push(['데이터를 보며 바뀐 결정 (1일차)',`우산 ${n.map(d=>d.umbrella+'개').join(' → ')}\n처음 이유: ${a.reason}\n마지막 이유: ${last.reason}`])
 if(q)out.push(['내 생활에서 찾은 질문 (1일차)',`${q.q}\n${q.why}`])
 if(i)out.push(['「소나기」 공동 탐구의 인사이트 (2일차)',i.filter(([k])=>k!=='중요하게 본 기준').map(x=>x.join(': ')).join('\n')])
 return out
}

function mine(tab){
 const saved=mnAll(rec)||{},rd=rec.read?.data,un=draft('mine')||{}
 /* 쓰던 단계를 연다. 다 썼으면 처음(설계서)부터 보여 준다 */
 tab||=mnDone(saved)&&!Object.keys(un).length?'plan':saved.back||un.back?'back':saved.five||un.five?'five':saved.run||un.run?'run':'plan'
 const val=k=>un[k]||saved[k]||{}
 const go=t=>{mine(t);scrollTo(0,0)}
 const tabs=[['plan','① 설계서'],['run','② 분석 결과'],['five','③ 인사이트'],['back','④ 돌아보기'],['report','⑤ MY REPORT']]
 const nx=tabs[tabs.findIndex(t=>t[0]===tab)+1]
 const show=html=>{
  page(`<div class="noprint"><span class="tag">WEB-09 · 09~12차시</span><h1>나의 데이터 탐구</h1><p>이제 <b>내가 고른 책</b>으로 탐구합니다. 「소나기」에서 함께 한 과정을 내 주제로 처음부터 해 봅시다.</p><div class="chips" id="tb">${tabs.map(([k,n])=>`<button type="button" aria-pressed="${k===tab}">${n}</button>`).join('')}</div></div>`+html+(nx?`<button type="button" class="noprint" id="nx" style="margin-top:14px">다음: ${nx[1]} →</button>`:''))
  if(nx)$('nx').onclick=()=>go(nx[0])
  $('tb').childNodes.forEach((b,i)=>b.onclick=()=>go(tabs[i][0]))
 }
 /* 복사가 막힌 브라우저에서는 글을 펼쳐 직접 복사하게 한다 */
 const copy=async(btn,text)=>{const t=btn.textContent;try{await navigator.clipboard.writeText(text);btn.textContent='복사했습니다';setTimeout(()=>btn.textContent=t,2000)}catch{$('raw').hidden=false;$('raw').value=text;$('raw').select()}}
 const RAW='<textarea id="raw" readonly hidden aria-label="복사할 내용" style="min-height:200px;margin-top:10px"></textarea>'
 const one=s=>s.replace(/\s+/g,' ').trim()

 if(tab==='report'){
  const past=mnPast(rec),link=saved.run?.link,pics=mnPics(rec)
  if(!saved.plan&&!saved.run&&!saved.five&&!saved.back&&!past.length)return show('<section><p>아직 저장한 내용이 없습니다. 설계서부터 써 주세요.</p></section>')
  const miss=['plan','run','five','back'].flatMap(k=>mnEmpty(k,saved[k]))
  const G=[...MNG.map(([n,k,ids,label])=>[n,MN[k].filter(([i])=>ids.includes(i)&&saved[k]?.[i]).map(([i,t])=>[t,saved[k][i]]),label]),['여기까지 온 과정 (1·2일차)',past,true]].filter(g=>g[1].length||(g[0]==='분석 결과'&&pics.length))
  const all=([,items,label])=>items.map(([t,x])=>label?`${t}: ${x}`:x).join('\n')
  show(`${un.plan||un.run||un.five||un.back?'<p class="hint">저장하지 않은 내용이 있습니다. 저장해야 여기에 나옵니다.</p>':''}${miss.length?`<p class="hint">아직 비어 있는 칸: ${miss.join(', ')}</p>`:''}
  <section><small>MY REPORT · ${esc(me.sid)} ${esc(me.name)}</small><h2 class="big">${esc(saved.plan?.q||'나의 데이터 탐구')}</h2><p>학교 서식의 칸에 맞는 묶음을 복사해 붙여 넣으세요. 한 칸만 필요하면 그 칸의 <b>복사</b>를 누릅니다.</p>${mnUrl(link)?`<a class="btn" href="${esc(link)}" target="_blank" rel="noopener">내 Colab 노트북 열기</a>`:'<p class="muted">② 분석 결과에 Colab 주소를 붙여 두면 여기에서 바로 열 수 있습니다.</p>'}</section>
  ${G.map((g,i)=>`<section><div class="row" style="justify-content:space-between"><h2>${g[0]}</h2>${g[1].length?`<button class="main" data-g="${i}">묶음 복사</button>`:''}</div>${g[1].map(([t,x],j)=>`<div class="st"><div class="row" style="justify-content:space-between"><h3>${t}</h3><button data-g="${i}" data-i="${j}" aria-label="${t} 복사">복사</button></div><p style="white-space:pre-wrap">${esc(x)}</p></div>`).join('')}${g[0]==='분석 결과'?mnPicHtml(pics,true):''}</section>`).join('')}
  <div class="row"><button id="cp">전체 복사</button></div><p class="err" id="err" role="alert"></p>${RAW}`)
  /* 어디까지 옮겼는지 알 수 있게 복사한 단추에 표시를 남긴다 */
  const did=(b,t='✓ 복사함')=>b.textContent=t
  const put=async(b,text)=>{try{await navigator.clipboard.writeText(text);did(b)}catch{$('raw').hidden=false;$('raw').value=text;$('raw').select()}}
  app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>put(b,b.dataset.i?G[b.dataset.g][1][b.dataset.i][1]:all(G[b.dataset.g])))
  app.querySelectorAll('[data-pc]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.write([new ClipboardItem({'image/png':mnPng(pics[b.dataset.pc])})]);did(b)}catch{$('err').textContent='이 브라우저에서는 그림을 복사할 수 없습니다. 그림 저장을 눌러 주세요.'}})
  app.querySelectorAll('[data-ps]').forEach(b=>b.onclick=async()=>{const u=URL.createObjectURL(await mnPng(pics[b.dataset.ps])),l=document.createElement('a');l.href=u;l.download=`그래프${+b.dataset.ps+1}.png`;l.click();setTimeout(()=>URL.revokeObjectURL(u),5000);did(b,'✓ 저장함')})
  $('cp').onclick=e=>put(e.target,G.filter(g=>g[1].length).map(g=>`[${g[0]}]\n${all([g[0],g[1],true])}`).join('\n\n'));return
 }

 const isPlan=tab==='plan',isRun=tab==='run',isBack=tab==='back',v={...val(tab)},keep=()=>{un[tab]=v;setDraft('mine',un)}
 const left=()=>mnEmpty(tab,v)
 const notes=isPlan&&rd?.done?rd.notes:[]
 /* 독서 미션에서 고른 책과 쓴 글로 빈칸을 채운다. 장면이 여러 개면 첫 번째를 넣고 고르게 한다 */
 if(isPlan&&!un.plan){if(!v.book&&rd)v.book=mnBook(rd.book.t,rd.book.a);if(!v.scene&&!v.motive&&notes.length){v.scene=notes[0].s;v.motive=notes[0].q}}
 const p=val('plan'),life=rec.web04?.data.done?rec.web04.data.mine.q:''
 const r=val('run'),before=tab!=='five'?'':`<section><h2>나의 탐구 질문</h2>${p.q?`<p class="quote">${esc(p.q)}</p>${p.h?`<small>가설</small><p class="quote">${esc(p.h)}</p>`:''}`:'<p class="hint">설계서에 탐구 질문을 먼저 써 주세요.</p>'}${r.ans?`<small>② 분석 결과에서 가져온 나의 답</small><p class="quote" style="white-space:pre-wrap">${esc(r.ans)}</p>`:'<p class="muted">② 분석 결과를 먼저 넣으면 여기에서 보면서 쓸 수 있습니다.</p>'}</section>`
 const field=([i,n,hint,ex])=>`<div class="nb"><label for="m_${i}"><b>${n}</b> <span class="muted">${hint}</span></label>
  ${i==='life'&&life?`<div class="askbox"><small>1일차에 찾은 내 생활의 질문</small><p>${esc(life)}</p><small>지금 다시 본다면 무엇을, 어떻게 확인해 보고 싶나요?</small></div>`:''}
  <textarea id="m_${i}" maxlength="${i==='ans'?1500:i==='chk'?500:isBack?300:400}" style="min-height:${i==='ans'?200:72}px;margin-top:5px">${esc(v[i])}</textarea>${ex?`<small>예: ${ex}</small>`:''}</div>`
 const runTop=()=>`<section><h2>10차시 Colab 파일 고르기</h2><p>1. Colab에서 <b>파일 → 다운로드 → .ipynb 다운로드</b>를 누릅니다.<br>2. 아래에서 그 파일을 고릅니다. <b>바로 채워지고 저장됩니다.</b></p><input type="file" id="fi" aria-label="10차시 Colab 파일 고르기"><p class="err" id="er1" role="alert"></p><p class="okline" id="ok1" role="status"></p><div id="pv">${mnPicHtml(mnPics(rec))}</div></section>`
 const runLink=()=>`<div class="nb"><label for="m_link"><b>내 노트북 주소</b> <span class="muted">(선택) 나중에 찾기 쉽게 Colab 주소창의 주소를 붙여 두세요.</span></label><input id="m_link" maxlength="300" value="${esc(v.link)}" placeholder="https://colab.research.google.com/drive/…" style="margin-top:5px"><small>공유 설정은 바꾸지 않아도 됩니다. MY REPORT에서 바로 열 수 있습니다.</small></div>`
 const [bt,ba]=isPlan?mnSplit(v.book):[]
 const planTop=()=>`<section><h2>탐구 작품</h2><p class="muted">${rd?'독서 미션에서 정한 책입니다.':'아직 독서 미션에서 책을 정하지 않았습니다. 여기에 바로 써도 됩니다.'}</p><label class="f">제목<input id="m_bt" maxlength="60" value="${esc(bt)}"></label><label class="f">작가<input id="m_ba" maxlength="40" value="${esc(ba)}"></label></section>
 <section><h2>STEP 01. 작품에서 탐구할 문제 발견하기</h2><p class="muted">${notes.length?'독서 미션에 쓴 글을 가져왔습니다. 다시 쓰지 않아도 됩니다. 달라진 것이 있으면 고치세요.':'독서 미션에 쓴 장면이 아직 없습니다. 아래 도움말을 보면서 여기에 쓰세요.'}</p>
  ${notes.length>1?`<p><b>어느 장면으로 탐구할까요?</b></p><div class="nb">${notes.map((x,j)=>`<button type="button" class="pickm end" data-n="${j}">${esc(x.s)}<br><small>${esc(x.q)}</small></button>`).join('')}</div><p class="err" id="er1" role="alert"></p>`:''}
  <details${notes.length?'':' open'}><summary>장면을 찾는 데 도움이 필요하다면</summary><ul>${MNQ.map(x=>`<li>${x}</li>`).join('')}</ul><p><b>여섯 가지 관점</b> <span class="muted">누르면 생각해 볼 질문이 나옵니다. 하나만 써도 됩니다.</span></p><div class="chips" id="vw">${Object.keys(MNV).map(x=>`<button type="button">${x}</button>`).join('')}</div><p class="okline" id="vq" role="status"></p></details>
  ${MN.plan.slice(1,3).map(field).join('')}</section>`
 show(before+(isPlan?planTop():isRun?runTop():'')+`<section><h2>${isPlan?'탐구 질문과 분석 계획':isRun?'가져온 내용':isBack?'돌아보기':'나의 인사이트 다섯 칸'}</h2><p class="muted">${isPlan?'다 쓰지 못해도 저장할 수 있습니다. 분석하다가 계획이 바뀌면 고쳐서 다시 저장하세요.':isRun?'틀린 곳이 없는지 확인하세요. 새로 쓸 것은 없습니다. 파일을 고를 수 없다면 직접 써도 됩니다.':isBack?'분석 결과를 다시 쓰지 말고, 내가 겪고 배운 것을 한 칸에 한두 문장으로 쓰세요.':'한 칸에 한두 문장이면 충분합니다. 12차시 발표에 그대로 사용합니다.'}</p>${MN[tab].slice(isPlan?3:0).filter(([i])=>i!=='link').map(field).join('')}${isRun?runLink():''}</section>
 <p class="err" id="err" role="alert"></p><p class="okline" id="ok" role="status"></p>
 <div class="row"><button class="main" id="sv">저장하기</button>${isBack||isRun?'':`<button id="cp">${isPlan?'Colab용으로 복사':'AI 검토용으로 복사'}</button>`}</div>
 <p class="muted">${isBack||isRun?'':isPlan?'복사한 글은 COLAB-10에서 <b>plan</b>의 따옴표 세 개(""") 사이에 있는 예시를 지우고 붙여 넣으세요.':'복사한 글을 AI에게 보내고, 받은 의견을 보고 고칠 칸만 고치세요.'}</p>${RAW}`)
 MN[tab].forEach(([i])=>{if(i!=='book')$('m_'+i).oninput=e=>{v[i]=e.target.value;$('ok').textContent='';keep();if(i==='scene'||i==='motive')mark()}})
 const mark=()=>app.querySelectorAll('[data-n]').forEach(b=>b.setAttribute('aria-pressed',v.scene===notes[b.dataset.n].s&&v.motive===notes[b.dataset.n].q))
 if(isPlan){
  $('m_bt').oninput=$('m_ba').oninput=()=>{v.book=mnBook($('m_bt').value,$('m_ba').value);$('ok').textContent='';keep()}
  $('vw').childNodes.forEach(b=>b.onclick=()=>{$('vw').childNodes.forEach(c=>c.setAttribute('aria-pressed',c===b));$('vq').textContent=MNV[b.textContent]});mark()
 }
 app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=notes[b.dataset.n]
  /* 직접 고쳐 쓴 글은 한 번 더 물어보고 바꾼다 */
  if((v.scene||v.motive)&&!notes.some(x=>x.s===v.scene&&x.q===v.motive)&&b.dataset.sure!=='1'){b.dataset.sure='1';return $('er1').textContent='관심 장면과 탐구 동기에 쓴 글이 독서 미션의 글로 바뀝니다. 바꾸려면 한 번 더 누르세요.'}
  $('er1').textContent='';for(const [i,x] of [['scene',n.s],['motive',n.q]]){$('m_'+i).value=x;v[i]=x}$('ok').textContent='';keep();mark()})
 const save=async()=>{
  $('ok').textContent=''
  const d=Object.fromEntries(MN[tab].map(([i])=>[i,(v[i]||'').trim()]))
  if(!Object.values(d).some(Boolean))throw new Error('한 칸 이상 쓴 뒤에 저장해 주세요.')
  if(d.link&&!mnUrl(d.link))throw new Error('내 노트북 주소는 https://colab.research.google.com/ 으로 시작합니다. 주소창에서 다시 복사해 주세요.')
  if(/\/github\//.test(d.link))throw new Error('이 주소는 선생님이 준 원본입니다. 드라이브에 저장한 내 사본의 주소를 붙여 넣어 주세요.')
  if(isRun)rec.run10=await Store.save('run10',d);else rec.mine=await Store.save('mine',{...rec.mine?.data,[tab]:d})
  Object.assign(saved,mnAll(rec));Object.assign(v,d)
  delete un[tab];setDraft('mine',Object.keys(un).length?un:null)
  const m=left();$('ok').textContent='저장했습니다.'+(m.length?` 아직 비어 있는 칸: ${m.join(', ')}`:isPlan||isRun?'':' MY REPORT에서 서식에 맞게 복사할 수 있습니다.')}
 $('sv').onclick=()=>busy($('sv'),'err',save)
 if(isRun)$('m_link').onchange=()=>busy($('sv'),'err',save)
 if(isRun)$('fi').onchange=e=>{const f=e.target.files[0];if(f)busy(e.target,'er1',async()=>{
  $('ok1').textContent='';if(f.size>3e7)throw new Error('파일이 너무 큽니다.')
  const x=mnRead(await f.text());e.target.value=''
  if((v.ans||v.chk)&&(v.ans!==x.ans||v.chk!==x.chk)&&!confirm('지금 있는 글을 파일의 내용으로 바꿀까요?'))return
  for(const i of ['ans','chk']){v[i]=x[i];$('m_'+i).value=x[i]}keep();await save()
  let bad=0
  for(const [i,k] of MNP.entries()){
   let img='';if(x.pics[i])try{img=await mnShrink('data:image/png;base64,'+x.pics[i]);if(!img)bad++}catch{bad++}
   if(img!==(rec[k]?.data.img||''))rec[k]=await Store.save(k,{img})
  }
  const n=mnPics(rec).length;$('pv').innerHTML=mnPicHtml(mnPics(rec))
  $('ok1').textContent=`파일에서 답${n?`과 그래프 ${n}개`:''}를 가져와 저장했습니다. 내용을 확인하세요.`+(bad?` 그래프 ${bad}개는 가져오지 못했습니다.`:n?'':' 그래프는 찾지 못했습니다. Colab에서 그래프를 실행하고 저장한 뒤 다시 내려받아 주세요.')+(x.chk?'':' STEP 04에서 계산을 비교한 결과는 찾지 못했습니다.')})}
 if(!isBack&&!isRun)$('cp').onclick=e=>{
  $('err').textContent=''
  if(isPlan){
   if(!v.q?.trim())return $('err').textContent='탐구 질문을 쓴 뒤에 복사해 주세요.'
   /* 파이썬의 따옴표 세 개 안에 들어가므로 줄바꿈, 역슬래시, 큰따옴표를 정리한다 */
   return copy(e.target,MN.plan.slice(3).map(([i,n])=>`${n}: ${one(v[i]||'')||(i==='h'?'세우지 않음':'')}`.replace(/\\/g,'/').replace(/"/g,"'")).join('\n'))
  }
  if(!p.q?.trim())return $('err').textContent='설계서에 탐구 질문을 쓴 뒤에 복사해 주세요.'
  if(left().length)return $('err').textContent='아직 비어 있는 칸: '+left().join(', ')
  copy(e.target,`나는 문학 작품에서 발견한 문제를 데이터로 분석하는 프로젝트를 수행했어.

## 탐구 질문
${p.q.trim()}

## 나의 인사이트
${MN.five.map(([i,n])=>`${n}: ${one(v[i])}`).join('\n')}

## 요청 사항
위 내용을 검토하고 다음 질문에 답해 줘.
1. 나의 주장은 처음 탐구 질문에 답하고 있는가?
2. 제시한 증거가 주장을 충분히 뒷받침하는가?
3. 데이터를 지나치게 확대하여 해석한 부분이 있는가?
4. 내가 고려하지 못한 다른 해석이 있는가?
5. 추가로 확인하면 좋은 데이터는 무엇인가?
새로운 분석 수치나 근거를 임의로 만들지 마.
내 글을 대신 써 주지 말고 보완할 부분을 구체적인 질문으로 제시해 줘.`)
 }
}
