/* DATA LAB 모아 보기: 노션에 넣은 LAB을 그대로 불러온다. 저장하지 않는다. L = [차시, [[파일#주제, 이름, 수업에서 꼭 할 것이면 1]]] */
const LABS=[
 ['01차시 데이터 분석의 시작',[['LAB-01-01','과거 판매 기록 탐색하기',1],['LAB-01-02','PPDAC 데이터 탐구 과정'],['LAB-01-03','데이터의 구조와 변수']]],
 ['02차시 데이터 이해와 전처리',[['LAB-02-01#center','평균과 중앙값'],['LAB-02-01#freq','빈도와 최빈값'],['LAB-02-01#spread','흩어진 정도'],['LAB-02-02#type','자료형 변환'],['LAB-02-02#duplicate','중복값'],['LAB-02-02#outlier','이상값',1],['LAB-02-02#normalize','표현 통일']]],
 ['03차시 분석 방법과 시각화',[['LAB-03-01#select','행과 열 선택'],['LAB-03-01#narrow','조건 좁히기'],['LAB-03-01#group','그룹화와 집계',1],['LAB-03-02#bar','막대그래프 만들기'],['LAB-03-02#sum','합계와 평균'],['LAB-03-02#days','평균 속의 하루'],['LAB-03-03#line','선그래프 읽기'],['LAB-03-03#growth','증가량과 증가율'],['LAB-03-03#index','100으로 맞추기'],['LAB-03-04#bins','구간 개수 바꾸기'],['LAB-03-04#box','상자그림'],['LAB-03-05#per','무엇으로 나눌까'],['LAB-03-05#pie','원그래프 읽기'],['LAB-03-05#mean','비율의 평균'],['LAB-03-06#ratio','날씨별 비율'],['LAB-03-06#temp','기온별로 비교하기'],['LAB-03-06#why','기온일까 주말일까']]],
 ['04차시 관계와 의미 발견',[['LAB-04-01#dots','점 찍어 보기',1],['LAB-04-01#read','산점도 읽기'],['LAB-04-02#sign','방향과 세기'],['LAB-04-02#zero','숫자만 믿으면'],['LAB-04-02#move','하루를 바꾸면'],['LAB-04-03#axis','세로축 바꾸기'],['LAB-04-03#rate','개수와 비율'],['LAB-04-03#mean','평균에 가려진 차이']]]]
const LABALL=LABS.flatMap(([d,a])=>a.map(([k,t,m])=>[k,t,m,d]))
const labUrl=k=>'../lab/'+k.replace(/(#|$)/,'.html$1')

/* n이 없으면 목록, 있으면 n번째 LAB. 주소: #lab, #lab1 ~ #lab35 */
function lab(n){
 const must='<span class="okline">필수</span>',x=LABALL[n-1]
 if(!x){
  let i=0
  return page(`<span class="tag">DATA LAB · 1일차</span><h1>DATA LAB 모아 보기</h1><p>직접 눌러 보며 개념을 익힙니다. ${must}부터 해 보세요. 여기서 한 것은 저장되지 않습니다.</p>`+LABS.map(([d,a])=>`<section><h2>${d}</h2><div class="row">${a.map(([,t,m])=>`<a class="btn" href="#lab${++i}">${t}${m?' '+must:''}</a>`).join('')}</div></section>`).join(''))
 }
 const go=(k,t)=>LABALL[k-1]?`<a class="btn" href="#lab${k}">${t}</a>`:''
 const bar=k=>`<a class="btn" href="#lab">목록</a><b>${k}. ${LABALL[k-1][1]}</b> <small>${LABALL[k-1][3]}</small><span class="push">${go(k-1,'이전')} ${go(k+1,'다음')}</span>`
 page(`<div class="row labn" id="lb">${bar(+n)}</div><iframe id="lf" class="lab" title="${x[1]}" src="${labUrl(x[0])}"></iframe>`)
 /* LAB의 길이에 맞춰 높이를 늘려 스크롤이 두 개 생기지 않게 한다 */
 $('lf').onload=()=>{const f=$('lf'),b=f?.contentDocument?.body;if(!b)return;const fit=()=>{f.style.height=Math.ceil(b.getBoundingClientRect().height+24)+'px'};new f.contentWindow.ResizeObserver(fit).observe(b);fit()
  const o=f.contentDocument.getElementById('home');if(o)o.style.display='none' /* 안쪽 ‘목록’은 위의 ‘목록’과 겹친다 */
  /* LAB 안에서 주제를 바꾸면 위의 제목과 이전·다음도 맞춘다 */
  f.contentWindow.addEventListener('hashchange',()=>{const u=f.contentWindow.location,k=LABALL.findIndex(y=>u.href.endsWith('/'+labUrl(y[0]).slice(7)))+1;if(k){$('lb').innerHTML=bar(k);history.replaceState(null,'','#lab'+k)}})}
}
