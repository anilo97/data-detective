/* 1일차 Colab 노트북(.ipynb)에서 ✏️ 기록 칸에 쓴 답만 뽑아 저장한다. 파일은 서버로 보내지 않는다.
   C1 = 학생용 노트북의 기록 칸. q = [칸 id, 질문, 처음 들어 있던 글, (선생님 화면에 먼저 보일 답이면) 짧은 제목]
   저장 형태: colab01~colab04 = {a:{칸 id: 답('' = 빈칸, null = 칸을 찾지 못함)}} */
const C1={
 "01": {
  "title": "데이터 분석의 시작",
  "q": [
   [
    "c01-08",
    "한 행은 무엇을 기록한 것인가요?",
    "답:"
   ],
   [
    "c01-11",
    "행과 열은 각각 몇 개인가요?",
    "행: ___ 개 / 열: ___ 개"
   ],
   [
    "c01-14",
    "“기온이 높은 날에는 부채가 더 많이 팔릴까?”를 알아보려면 어떤 열 두 개가 필요한가요?",
    "답:"
   ],
   [
    "c01-17",
    "값이 비어 있는 열은 무엇이고, 몇 개가 비어 있나요?",
    "답:"
   ],
   [
    "c01-20",
    "`head(10)`으로 바꾸니 무엇이 달라졌나요?",
    "답:"
   ]
  ]
 },
 "02": {
  "title": "데이터 이해와 전처리",
  "q": [
   [
    "c02-05",
    "우산 판매량의 평균과 중앙값은 얼마인가요? (소수 첫째 자리까지)",
    "평균: ___ 개 / 중앙값: ___ 개"
   ],
   [
    "c02-08",
    "부채 판매량의 평균과 중앙값은 얼마나 차이가 나나요? 우산과 부채 중 표준편차가 더 큰 상품은 무엇인가요?",
    "- 부채 평균: ___ 개 / 중앙값: ___ 개 / 차이: ___ 개\n- 표준편차가 더 큰 상품:"
   ],
   [
    "c02-11",
    "가장 많이 기록된 날씨는 무엇인가요? 비가 온 날의 비율은 몇 %인가요?",
    "- 가장 많은 날씨: \n- 비가 온 날의 비율: ___ %"
   ],
   [
    "c02-14",
    "숫자여야 하는데 글자로 저장된 열은 무엇인가요?",
    "답:"
   ],
   [
    "c02-19",
    "언제, 어떤 값이 비어 있나요?",
    "답:"
   ],
   [
    "c02-22",
    "비어 있는 강수량을 0으로 채우면 어떤 문제가 생기나요?",
    "답:",
    "빈 강수량을 0으로 채우면 생기는 문제"
   ],
   [
    "c02-25",
    "두 번 기록된 날짜는 언제인가요?",
    "답:"
   ],
   [
    "c02-28",
    "확인이 필요한 날짜와 우산 판매량은 무엇인가요?",
    "답:"
   ],
   [
    "c02-31",
    "날씨는 몇 종류에서 몇 종류로 줄었나요?",
    "___ 종류 → ___ 종류"
   ],
   [
    "c02-34",
    "6월 1일의 우산판매비율은 왜 비어 있나요?",
    "답:"
   ],
   [
    "c02-41",
    "전처리 전후 표를 보고 답해 봅시다.",
    "- 가장 크게 달라진 통계량: \n- 그 값을 크게 바꾼 기록: \n- 강수량이 비어 있는 기록을 지우지 않은 이유:",
    "전처리로 크게 달라진 값과 빈 기록을 지우지 않은 이유"
   ]
  ]
 },
 "03": {
  "title": "데이터 분석 방법과 시각화",
  "q": [
   [
    "c03-07",
    "바꾼 뒤 두 번째 표에는 어떤 날이 나오나요?",
    "답:"
   ],
   [
    "c03-12",
    "내일과 비슷한 날은 며칠인가요?",
    "답: ___ 일"
   ],
   [
    "c03-17",
    "비가 온 날은 며칠이고, 우산은 하루 평균 몇 개 팔렸나요? (소수 첫째 자리까지)",
    "비가 온 날: ___ 일 / 하루 평균: ___ 개"
   ],
   [
    "c03-24",
    "그래프의 숫자를 쓰고 답해 봅시다.",
    "- ① 부채 하루 평균: 맑음 ___ 개 / 비 ___ 개 / 흐림 ___ 개\n- ② 전체 판매량 하루 평균: 평일 ___ 개 / 주말 ___ 개\n- ③ 전체 판매량 합계: 평일 ___ 개 / 주말 ___ 개\n- ②와 ③에서 더 큰 쪽이 다른 이유:"
   ],
   [
    "c03-27",
    "우산이 가장 많이 팔린 날은 몇 월에 있나요?",
    "답: ___ 월"
   ],
   [
    "c03-30",
    "`bins`를 바꾸면 무엇이 달라지고, 무엇이 그대로인가요?",
    "- 달라지는 것: \n- 그대로인 것:"
   ],
   [
    "c03-33",
    "전체 판매량에서 우산이 차지하는 비율은 몇 %인가요?",
    "답: ___ %"
   ],
   [
    "c03-36",
    "비가 온 날 우산의 비율은 몇 %인가요?",
    "답: ___ %"
   ],
   [
    "c03-39",
    "비가 온 날의 부채 하루 평균은 기온에 따라 몇 개인가요?",
    "28℃ 미만: ___ 개 / 28℃ 이상: ___ 개"
   ],
   [
    "c03-40",
    "**정리** 내일은 비가 오고 최고기온은 29℃입니다. 우산과 부채를 준비할 때 참고할 결과를 하나 골라 써 봅시다.",
    "- 참고할 결과와 숫자: \n- 그 결과에 사용된 기록: ___ 일\n- 이 결과로 정한 나의 생각:",
    "내일 준비에 참고할 결과"
   ]
  ]
 },
 "04": {
  "title": "데이터의 관계와 의미 발견",
  "q": [
   [
    "c04-06",
    "오른쪽으로 갈수록(기온이 높을수록) 점들은 위로 올라가나요, 아래로 내려가나요?",
    "답:"
   ],
   [
    "c04-09",
    "온도와 만족도는 정말 아무 관계가 없나요?",
    "답:"
   ],
   [
    "c04-12",
    "가설 1의 상관계수는 얼마인가요?",
    "답:"
   ],
   [
    "c04-15",
    "상관계수를 쓰고, 양의 관계인지 음의 관계인지 써 봅시다.",
    "- 가설 2: 상관계수 ___ / ___ 의 관계\n- 가설 3: 상관계수 ___ / ___ 의 관계"
   ],
   [
    "c04-20",
    "관계가 가장 강한 두 변수를 각각 찾아 봅시다.",
    "- 가장 강한 양의 관계: ___ 와 ___\n- 가장 강한 음의 관계: ___ 와 ___"
   ],
   [
    "c04-23",
    "두 결과를 비교하고 답해 봅시다.",
    "- 상관계수: 모든 날 ___ / 비가 온 날 ___\n- \"부채가 많이 팔려서 우산이 적게 팔렸다\"고 말할 수 있나요? 그 이유는?",
    "부채가 많이 팔려서 우산이 적게 팔렸다고 말할 수 있나"
   ],
   [
    "c04-26",
    "평일과 주말 모두 기온이 높을수록 부채가 많이 팔리는 경향이 있나요?",
    "- 평일: \n- 주말:"
   ],
   [
    "c04-29",
    "비가 오고 28℃ 이상인 날의 부채 판매량을 써 봅시다.",
    "- 평일: 하루 평균 ___ 개 / 기록 ___ 일\n- 주말: 하루 평균 ___ 개 / 기록 ___ 일"
   ]
  ]
 }
}
const cKey=n=>'colab'+n,cPlain=s=>s.replace(/\*\*|`/g,''),cNorm=s=>s.replace(/[\s_*`\\]|답:/g,'')
const cCount=(n,d)=>C1[n].q.filter(q=>d.a[q[0]]).length
/* 노트북 글에서 차시와 답을 뽑는다. 이 수업의 파일이 아니면 이유를 알려 준다. */
function cRead(text){
 const no=m=>{throw new Error(m)};let nb;try{nb=JSON.parse(text)}catch{no('DATA DETECTIVE 실습 파일이 아닙니다.')}
 const cells=(Array.isArray(nb?.cells)?nb.cells:[]).filter(c=>c?.cell_type==='markdown').map(c=>({id:c.id||c.metadata?.id,t:(Array.isArray(c.source)?c.source.join(''):String(c.source||'')).replace(/\r/g,'').trim()}))
 const head=cells.find(c=>/DATA DETECTIVE · 0[1-4]\./.test(c.t));if(head&&/강사용/.test(head.t.split('\n')[0]))no('강사용 파일입니다. 학생용 파일을 골라 주세요.')
 const line=c=>c.t.split('\n')[0],hit=q=>cells.filter(c=>cNorm(line(c)).startsWith(cNorm('✏️ 기록 '+q[1])))
 const n=head?.t.match(/DATA DETECTIVE · (0[1-4])\./)[1]||Object.keys(C1).find(n=>C1[n].q.filter(q=>hit(q).length).length>=3)
 if(!n)no('DATA DETECTIVE 실습 파일이 아닙니다.')
 const a={}
 for(const q of C1[n].q){
  let found=hit(q);if(!found.length)found=cells.filter(c=>c.id===q[0]&&c.t.includes('기록'))
  const ans=found.map(c=>{
   const i=line(c).indexOf(q[1]),L=line(c),more=i>=0?L.slice(i+q[1].length).trim():cNorm(L)===cNorm('✏️ 기록 '+q[1])?'':L.replace(/^\**\s*✏️?\s*기록\s*\**\s*/,''),body=c.t.split('\n').slice(1).join('\n').trim()
   if(cNorm(more+body)===cNorm(q[2]))return''
   const keep=cNorm(body)===cNorm(q[2])?'':body.replace(/^답:\s*/,'')
   return[more.replace(/^답:\s*/,''),keep].filter(Boolean).join('\n').slice(0,500)})
  a[q[0]]=found.length?ans.find(Boolean)||'':null
 }
 return{n,a}
}
/* 질문과 답 목록. 학생 화면과 선생님 화면의 ‘모두 보기’에서 함께 쓴다. */
const cAll=(n,d)=>`<ul class="plain">${C1[n].q.map(q=>{const v=d.a[q[0]];return`<li><small>${esc(cPlain(q[1]))}</small>${v?`<p class="quote">${esc(v)}</p>`:`<br><span class="muted">${v===''?'빈칸':'칸을 찾지 못함'}</span>`}</li>`}).join('')}</ul>`
const cDone=r=>Object.keys(C1).every(n=>r[cKey(n)])
/* 답에서 처음부터 적혀 있던 질문과 쓰지 않은 줄을 뺀다. 숫자를 채우는 줄(___)은 무엇의 숫자인지 알 수 있게 그대로 둔다. */
const cOnly=(q,v)=>{const T=q[2].split('\n').map(t=>t.trim()).filter(Boolean)
 return v.split('\n').map(l=>l.trim()).filter(l=>!T.includes(l)).map(l=>{const t=T.find(t=>!t.includes('___')&&l.startsWith(t));return(t?l.slice(t.length):l).replace(/^- /,'').trim()}).filter(Boolean).join(' / ')}
/* 선생님 화면: 등록한 차시, 먼저 보일 답, 모두 보기 */
function cTeacher(r){
 const a=Object.keys(C1).filter(n=>r[cKey(n)]);if(!a.length)return null
 const lines=a.flatMap(n=>C1[n].q.filter(q=>q[3]).map(q=>[q[3],cOnly(q,r[cKey(n)].data.a[q[0]]||'')]).filter(x=>x[1]).map(x=>x.join(': ')))
 return{meta:a.map(n=>`${n}차시 ${C1[n].q.length}칸 중 ${cCount(n,r[cKey(n)].data)}칸 씀`).join(' · '),lines:lines.length?lines:['생각을 쓰는 칸이 비어 있습니다.'],all:a.map(n=>`<h3>${n}차시 ${esc(C1[n].title)}</h3>${cAll(n,r[cKey(n)].data)}`).join('')}
}

function colab(){
 const wait={};let notes=[]
 const draw=()=>{
  const keys=Object.keys(wait)
  page(`<span class="tag">COLAB · 1일차</span><h1>Colab 실습 기록 등록</h1><p>Colab의 <b>✏️ 기록</b> 칸에 쓴 답을 워크북으로 옮깁니다. 다시 쓰지 않아도 됩니다.</p>
  ${cDone(rec)&&!keys.length?'<div class="ok"><b>네 차시의 답을 모두 저장했습니다.</b> Colab에서 답을 고쳤다면 파일을 다시 골라 주세요.</div>':''}
  <section><h2>1. Colab에서 파일을 내려받으세요</h2><p>01~04차시 노트북마다 <b>파일 → 다운로드 → .ipynb 다운로드</b>를 누릅니다. 파일 이름은 바꾸지 않아도 됩니다.</p></section>
  <section><h2>2. 내려받은 파일을 고르세요</h2><p class="muted">Ctrl 키를 누른 채 고르면 여러 개를 한 번에 고를 수 있습니다. 하나씩 골라도 됩니다.</p><input type="file" id="fi" multiple aria-label="Colab 파일 고르기"><div role="status">${notes.map(t=>`<p class="err">${esc(t)}</p>`).join('')}</div></section>
  <section><h2>3. 답을 확인하고 저장하세요</h2>${Object.keys(C1).map(n=>{const d=wait[n]||rec[cKey(n)]?.data,all=C1[n].q.length,c=d&&cCount(n,d);return`<div class="nb"><b>${n}차시</b> ${C1[n].title}<br>${d?`<span class="${c<all?'hint':'okline'}">${all}칸 중 ${c}칸을 썼습니다.</span> <small>${wait[n]?'아직 저장하지 않았습니다.':'저장했습니다.'}</small><details><summary>내가 쓴 답 보기</summary>${cAll(n,d)}</details>`:'<small>아직 고르지 않았습니다.</small>'}</div>`}).join('')}
  ${keys.some(n=>cCount(n,wait[n])<C1[n].q.length)?'<p class="muted">빈칸이 있어도 저장할 수 있습니다. Colab에서 더 쓰고 저장한 뒤 다시 내려받아 고르면 새 답으로 바뀝니다.</p>':''}<p class="err" id="err" role="alert"></p>${keys.length?`<button class="main" id="sv" style="margin-top:9px">${keys.sort().join(', ')}차시 답 저장하기</button>`:''}</section>
  <a class="btn${cDone(rec)&&!keys.length?' main':''}" href="#home">나의 활동으로 가기</a>`)
  $('fi').onchange=async e=>{
   notes=[]
   for(const f of e.target.files){
    try{if(f.size>3e7)throw new Error('파일이 너무 큽니다.');const r=cRead(await f.text()),was=wait[r.n]
     if(was?.pick===e.target){notes.push(`${r.n}차시 파일이 두 개입니다. 답을 더 많이 쓴 파일을 골랐습니다.`);if(cCount(r.n,was)>=cCount(r.n,r))continue}
     wait[r.n]={a:r.a,pick:e.target}}
    catch(x){notes.push(`${f.name}: ${x.name==='Error'?x.message:'파일을 읽지 못했습니다. 다시 골라 주세요.'}`)}
   }
   draw()
  }
  if(keys.length)$('sv').onclick=()=>busy($('sv'),'err',async()=>{for(const n of keys){rec[cKey(n)]=await Store.save(cKey(n),{a:wait[n].a});delete wait[n]}notes=[];draw();scrollTo(0,0)})
 }
 draw()
}
