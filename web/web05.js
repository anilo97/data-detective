/* WEB-05 수상한 상관관계: 사건 내용(W5)과 학생 화면(web05). 선생님 화면은 w5Lines만 쓴다.
   사건 1~3의 점은 지어낸 수업용 자료, 사건 4는 수업에서 쓰는 판매 기록 120일이다. 점 = [가로, 세로, 묶음 번호]. */
const W5={
 judge:['믿을 만하다','아직 모른다','틀렸다'],
 rules:['둘 다에 영향을 주는 다른 것','원인과 결과가 반대인지','조사한 수가 충분한지','우연은 아닌지'],
 cases:[
 {id:'1',name:'신발 크기와 읽기',claim:'신발이 크면 읽기를 잘한다!',fact:'초등학생 36명을 조사했더니 신발이 큰 학생일수록 읽기 점수가 높았습니다.',
  plot:{x:['신발 크기(mm)',170,250,[180,200,220,240]],y:['읽기 점수',30,100,[40,60,80,100]],p:[[181,52,0],[182,35,0],[191,49,0],[182,51,0],[191,53,0],[187,51,0],[196,43,0],[187,38,0],[199,47,0],[179,49,0],[185,43,0],[189,49,0],[223,66,1],[210,69,1],[220,56,1],[211,61,1],[212,67,1],[210,54,1],[204,64,1],[213,56,1],[208,60,1],[218,62,1],[203,63,1],[222,63,1],[247,75,2],[235,91,2],[233,90,2],[227,80,2],[239,90,2],[240,76,2],[234,80,2],[230,75,2],[246,81,2],[238,84,2],[232,85,2],[247,88,2]]},
  clues:[['신발 상표','상표마다 읽기 점수를 비교했지만 차이가 보이지 않았습니다.'],['학년','학년을 구분해 보니 학년이 높을수록 발도 크고 읽기 점수도 높습니다. 같은 학년끼리 보면 신발 크기와 읽기 점수의 상관계수는 거의 0입니다.',['1학년','3학년','5학년']],['신발만 바꾼 학생','같은 학생에게 큰 신발을 신기고 다시 읽기 평가를 했지만 점수는 달라지지 않았습니다.'],['조사한 학생 수','36명을 조사했습니다. 학년마다 12명입니다.']],key:1,
  ends:[['신발 크기가 읽기 점수를 높인다.','함께 커진다고 해서 신발이 원인인 것은 아닙니다. 신발을 바꾸면 읽기를 잘하게 될까요?'],['신발 크기와 읽기 점수는 함께 커지지도 않는다.','그래프에서는 함께 커지는 모습이 보입니다. 함께 커지는 것과 원인인 것은 다릅니다.'],['나이가 많을수록 발도 크고 읽기도 잘한다. 신발이 원인이라고 할 수 없다.']],short:'나이가 둘 다에 영향'},
 {id:'2',name:'CCTV와 범죄',claim:'CCTV를 많이 설치하면 범죄가 늘어난다!',fact:'12개 지역을 조사했더니 CCTV가 많은 지역에서 범죄도 많았습니다.',
  plot:{x:['CCTV(대)',40,190,[50,100,150]],y:['범죄(건)',60,260,[100,150,200,250]],p:[[80,158],[159,186],[114,197],[141,230],[168,188],[175,189],[140,182],[161,201],[69,131],[158,239],[141,200],[58,88]]},
  clues:[['설치한 시기','한 지역의 기록을 보니 범죄가 늘어난 다음에 CCTV를 설치했습니다.',null,[['해','1년','2년','3년','4년','5년'],['범죄(건)',90,140,190,180,175],['CCTV(대)',30,30,30,140,140]]],['CCTV를 만든 회사','회사가 달라도 범죄 건수에는 차이가 보이지 않았습니다.'],['지역의 인구','CCTV가 많은 지역은 사는 사람도 많았습니다. 사람이 많으면 범죄 건수도 많아지기 쉽습니다.'],['CCTV 화질','화질과 범죄 건수를 견주어 보았지만 뚜렷한 관계가 없었습니다.']],key:0,
  ends:[['범죄가 많아서 CCTV를 더 설치했을 수 있다. CCTV 때문에 범죄가 늘었다고 할 수 없다.'],['CCTV를 없애면 범죄가 줄어든다.','CCTV가 원인이라고 생각한 결론입니다. 무엇이 먼저 일어났는지 확인해야 합니다.'],['CCTV가 범죄를 줄인다는 것이 밝혀졌다.','이 자료로는 그것도 밝힐 수 없습니다. 범죄는 다른 까닭으로도 줄거나 늘 수 있습니다.']],short:'원인과 결과가 반대일 수 있음'},
 {id:'3',name:'스마트폰과 성적',claim:'스마트폰을 오래 쓰면 성적이 떨어진다!',fact:'고등학생 36명을 조사했더니 스마트폰을 오래 쓰는 학생일수록 시험 점수가 낮은 편이었습니다.',
  plot:{x:['하루 스마트폰 사용(시간)',0,7,[1,3,5,7]],y:['시험 점수',20,100,[40,60,80,100]],p:[[3.3,66],[2.5,87],[1.2,46],[3.3,97],[2.0,65],[5.8,44],[4.1,64],[4.2,64],[1.2,90],[2.4,70],[6.0,58],[1.5,93],[0.7,57],[4.6,59],[2.8,72],[6.1,48],[0.6,89],[1.7,58],[0.8,94],[3.1,68],[1.0,61],[3.7,36],[2.3,85],[6.5,40],[4.7,73],[3.5,56],[5.5,72],[4.5,70],[4.1,46],[3.7,69],[0.4,79],[1.5,72],[6.5,54],[6.3,43],[2.6,80],[2.2,63]]},
  clues:[['스마트폰 색','색이 달라도 시험 점수에는 차이가 보이지 않았습니다.'],['수면 시간','스마트폰을 오래 쓰는 학생은 잠도 적게 잤습니다. 점수가 낮은 까닭이 스마트폰인지 부족한 잠인지 구별하기 어렵습니다.'],['사용한 목적','같은 4시간을 써도 강의를 듣는 학생과 게임을 하는 학생이 섞여 있었습니다. 사용 시간만으로는 무엇을 했는지 알 수 없습니다.'],['지난 시험 점수','스마트폰을 오래 쓰는 학생 가운데에는 예전부터 점수가 낮았던 학생이 많았습니다. 무엇이 먼저인지 알 수 없습니다.']],key:3,
  ends:[['스마트폰을 줄이면 누구나 성적이 오른다.','사용 시간을 줄여 본 자료가 아닙니다. 점들도 많이 흩어져 있어 모두에게 맞는 말이라고 할 수 없습니다.'],['함께 달라지는 경향은 있지만, 스마트폰이 원인인지는 이 자료만으로 정할 수 없다.'],['스마트폰은 성적에 아무 영향도 주지 않는다.','영향이 없다는 것도 이 자료로는 밝힐 수 없습니다. 아직 모르는 것과 없는 것은 다릅니다.']],short:'이 자료로는 원인을 정할 수 없음'},
 {id:'4',name:'부채와 우산',claim:'부채가 많이 팔리면 우산이 적게 팔린다!',fact:'우리 가게의 120일 판매 기록에서 부채가 많이 팔린 날에는 우산이 적게 팔리는 편이었습니다. 상관계수는 −0.47입니다.',real:true,
  plot:{x:['부채 판매량(개)',0,50,[0,10,20,30,40,50]],y:['우산 판매량(개)',0,85,[0,20,40,60,80]],p:[[0,0,0],[26,6,1],[16,5,1],[12,69,2],[0,23,2],[17,1,1],[24,0,0],[16,7,1],[4,19,2],[1,51,2],[11,6,0],[14,0,0],[0,58,2],[21,0,0],[31,13,1],[17,82,2],[4,25,2],[15,12,0],[17,7,0],[9,7,0],[13,9,0],[42,9,0],[12,40,2],[21,8,0],[24,43,2],[41,6,0],[0,52,2],[37,3,1],[15,25,2],[36,9,0],[18,3,0],[7,31,2],[48,10,0],[23,1,0],[8,63,2],[46,5,0],[25,38,2],[13,25,2],[42,0,0],[27,7,1],[36,63,2],[9,12,0],[22,54,2],[39,4,0],[18,3,0],[44,7,0],[26,47,2],[3,63,2],[5,34,2],[21,6,0],[43,3,0],[10,53,2],[42,4,0],[39,4,0],[14,57,2],[38,4,0],[23,59,2],[21,38,2],[19,3,0],[32,6,0],[44,1,0],[46,6,0],[33,0,0],[44,12,1],[14,46,2],[32,42,2],[34,4,0],[32,1,0],[13,41,2],[14,40,2],[34,7,1],[46,4,1],[22,7,0],[26,0,0],[33,7,1],[6,64,2],[35,5,1],[30,33,2],[34,13,0],[27,29,2],[9,34,2],[23,39,2],[38,0,1],[23,0,0],[14,73,2],[28,3,0],[42,3,1],[10,71,2],[27,4,0],[6,66,2],[41,0,0],[29,60,2],[33,7,0],[23,2,0],[33,2,0],[32,5,0],[0,52,2],[9,32,2],[30,7,0],[32,13,0],[20,6,0],[22,2,0],[32,11,1],[31,6,0],[10,37,2],[18,43,2],[15,71,2],[11,7,1],[22,1,0],[17,4,0],[0,4,0],[17,7,1],[34,8,0],[7,49,2],[21,5,0],[7,42,2],[0,8,0],[19,6,0],[0,35,2],[30,9,0]]},
  clues:[['평일과 주말','평일만 보면 −0.52, 주말만 보면 −0.48입니다. 요일로 나누어도 관계가 거의 그대로입니다.'],['부채의 색','판매 기록에 색은 적혀 있지 않아 확인할 수 없습니다.'],['날씨','날씨별로 나누면 상관계수가 맑은 날 0.00, 흐린 날 0.00, 비 온 날 0.06입니다. 같은 날씨끼리는 관계가 거의 없습니다.',['맑음','흐림','비']],['기록한 날수','120일의 기록입니다. 맑은 날 58일, 흐린 날 17일, 비 온 날 45일입니다.']],key:2,
  ends:[['부채가 팔려서 우산이 안 팔린 것이다.','같은 날씨끼리 보면 그런 관계가 거의 보이지 않습니다. 부채 판매가 원인이라면 비 온 날끼리 보아도 관계가 남아야 합니다.'],['날씨에 따라 잘 팔리는 물건이 달랐다. 부채가 원인이라고 할 수 없다.'],['부채를 적게 준비하면 우산이 더 팔린다.','부채가 원인이라고 생각한 결론입니다. 우산이 많이 팔린 날의 날씨를 확인해 보세요.']],short:'날씨가 둘 다에 영향'}]
}
const w5Right=c=>c.ends.findIndex(e=>!e[1]),w5Ok=(d,c)=>d?.c?.[c.id]?.ok
function w5Lines(r){
 const a=W5.cases.filter(c=>w5Ok(r?.data,c));if(!a.length)return null
 return[...a.map(c=>{const x=r.data.c[c.id];return`${c.name}: 처음 ‘${x.first}’ → ${x.clues.map(i=>c.clues[i]?.[0]).join(', ')} 확인 → ${x.end0!==w5Right(c)?`처음 결론 ‘${c.ends[x.end0]?.[0]}’을 고쳐 `:''}‘${c.short}’`}),...(r.data.done?[`나만의 기준: 가장 먼저 확인할 것은 ‘${r.data.rule}’`]:[])]
}
/* 산점도. names가 있으면 묶음마다 색과 모양을 다르게 그린다. */
function w5Plot({x,y,p},names){
 const X=v=>46+(v-x[1])/(x[2]-x[1])*300,Y=v=>214-(v-y[1])/(y[2]-y[1])*196,C=['#009485','#b74618','#4a5fc1']
 const dot=([a,b,g])=>{const u=X(a).toFixed(1),v=Y(b).toFixed(1),t=`<title>${x[0]} ${a}, ${y[0]} ${b}${names?', '+names[g]:''}</title>`
  return!names?`<circle cx="${u}" cy="${v}" r="4.5" fill="#18344a">${t}</circle>`:g===0?`<circle cx="${u}" cy="${v}" r="4.5" fill="${C[0]}">${t}</circle>`:g===1?`<rect x="${u-4}" y="${v-4}" width="8" height="8" fill="${C[1]}">${t}</rect>`:`<path d="M${u} ${v-5.5}l5.3 9.5h-10.6z" fill="${C[2]}">${t}</path>`}
 return`<figure class="plot"><svg viewBox="0 0 356 258" role="img" aria-label="${x[0]}와 ${y[0]}의 산점도"><g stroke="#e1e8eb">${y[3].map(v=>`<path d="M46 ${Y(v)}H346"/>`).join('')}</g><g font-size="13" fill="#526879">${y[3].map(v=>`<text x="40" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join('')}${x[3].map(v=>`<text x="${X(v)}" y="231" text-anchor="middle">${v}</text>`).join('')}<text x="196" y="251" text-anchor="middle">${x[0]}</text><text x="46" y="11">${y[0]}</text></g><path d="M46 214H346" stroke="#9fb0ba"/><g stroke="#fff" stroke-width=".8">${p.map(dot).join('')}</g></svg>${names?`<figcaption>${names.map((n,i)=>`<span><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">${['<circle cx="7" cy="7" r="5" fill="#009485"/>','<rect x="2.5" y="2.5" width="9" height="9" fill="#b74618"/>','<path d="M7 1.5l5.5 10h-11z" fill="#4a5fc1"/>'][i]}</svg> ${n}</span>`).join('')}</figcaption>`:''}</figure>`
}

function web05(){
 const s=draft('web05')||structuredClone(rec.web05?.data||{c:{},rule:'',done:false}),keep=()=>setDraft('web05',s),A=W5.cases
 const top=`<span class="tag">WEB-05 · 04차시</span><h1>수상한 상관관계의 진실을 밝혀라!</h1>${flow(3)}`,go=f=>{f();scrollTo(0,0)}
 async function store(){const snap=JSON.stringify(s),r=await Store.save('web05',JSON.parse(snap));rec.web05=r;if(JSON.stringify(s)===snap)setDraft('web05')}
 function list(){
  const n=A.filter(c=>w5Ok(s,c)).length
  page(top+`<section><h2>사건을 차례로 풀어 보세요</h2><p>함께 변한다고 해서 원인일까요? 단서를 확인하고 결론을 고르세요.</p><p><b>${n}/4 사건 해결</b></p>${A.map((c,i)=>`<button type="button" class="pickm" data-c="${i}"><b>${w5Ok(s,c)?'✓':'0'+c.id}</b> ${c.claim}</button>`).join('')}</section>
  <section${n===4?'':' class="wait"'}><h2>나만의 기준 정하기</h2>${n===4?`<p>앞으로 <b>“A 때문에 B가 달라졌다”</b>는 말을 들으면 가장 먼저 무엇을 확인할까요? 하나를 고르세요. 정답은 없습니다.</p><div class="chips" id="ru">${W5.rules.map(r=>`<button type="button">${r}</button>`).join('')}</div><p class="err" id="err" role="alert"></p><button class="main" id="sv" style="margin-top:8px">저장하고 마치기</button>`:'<p>사건 4개를 모두 풀면 시작할 수 있습니다.</p>'}</section>`)
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>go(()=>kase(+b.dataset.c)))
  if(n<4)return
  const paint=()=>$('ru').childNodes.forEach(b=>b.setAttribute('aria-pressed',b.textContent===s.rule));paint()
  $('ru').childNodes.forEach(b=>b.onclick=()=>{s.rule=b.textContent;keep();paint()})
  $('sv').onclick=()=>busy($('sv'),'err',async()=>{if(!s.rule)throw new Error('가장 먼저 확인할 것을 하나 골라 주세요.');const was=s.done;s.done=true;try{await store()}catch(e){s.done=was;throw e}go(done)})
 }
 function kase(i){
  const c=A[i],x=s.c[c.id]||={first:'',clues:[],max:2,end0:null,end:null,ok:false},ok=x.ok,right=w5Right(c)
  const shown=x.clues.map(k=>c.clues[k]).find(k=>k[2])||(ok?c.clues.find(k=>k[2]):null)
  const table=t=>t?`<table class="mini"><tbody>${t.map(r=>`<tr><th scope="row">${r[0]}</th>${r.slice(1).map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>`:''
  const say=k=>`<div class="clue"><b>${c.clues[k][0]}</b><br>${c.clues[k][1]}${table(c.clues[k][3])}</div>`
  page(top+`<button type="button" id="bk">← 사건 목록</button><section style="margin-top:12px"><span class="tag">사건 0${c.id}</span><h2 class="big">“${c.claim}”</h2><p>${c.fact}</p>${w5Plot(c.plot,shown?.[2])}<small>${c.real?'수업에서 쓰는 판매 기록 120일입니다.':'수업용 가상 자료입니다.'} 점 하나는 ${c.id==='2'?'한 지역':c.id==='4'?'하루':'학생 한 명'}입니다.</small></section>
  <section><h2>1. 이 주장을 어떻게 생각하나요?</h2><div class="chips" data-k="first">${W5.judge.map(j=>`<button type="button" aria-pressed="${x.first===j}"${x.clues.length?' disabled':''}>${j}</button>`).join('')}</div>${x.first?'<p class="muted">첫 생각을 적어 두었습니다. 단서를 확인해 보세요.</p>':''}</section>
  ${x.first?`<section id="s2"><h2>2. 무엇을 더 확인할까요?</h2><p class="muted">${ok?'확인한 단서입니다.':x.max===2?'네 가지 중에서 2개를 고르세요.':'단서를 더 열어 볼 수 있습니다.'} <b>${x.clues.length}개 확인함</b></p><div class="chips" data-k="clue">${c.clues.map((k,j)=>`<button type="button" aria-pressed="${x.clues.includes(j)}"${x.clues.includes(j)||x.clues.length>=x.max||ok?' disabled':''}>${k[0]}</button>`).join('')}</div>${x.clues.map(say).join('')}${!ok&&x.clues.length>=x.max&&x.max<4?'<button type="button" id="mr" style="margin-top:9px">단서 하나 더 열기</button>':''}</section>`:''}
  ${x.clues.length>=2?`<section id="s3"><h2>3. 이 자료로 말할 수 있는 결론을 고르세요</h2>${c.ends.map((e,j)=>`<button type="button" class="pickm end" data-e="${j}" aria-pressed="${x.end===j}"${ok?' disabled':''}>${e[0]}</button>`).join('')}<div role="status">${x.end==null?'':ok?`<p class="okline">✓ 알맞은 결론입니다.</p>${x.clues.includes(c.key)?'':'<p>이 사건에서는 이 단서도 중요했습니다.</p>'+say(c.key)}`:`<p class="err">${c.ends[x.end][1]} 다시 골라 보세요.</p>`}</div></section>`:''}
  ${ok?`<button class="main" id="nx">${A.every(c=>w5Ok(s,c))?'나만의 기준 정하기':'다음 사건으로'}</button>`:''}`)
  const redo=(q,to)=>{keep();const y=scrollY;kase(i);scrollTo(0,y);const e=app.querySelector(q);e?.focus({preventScroll:true});if(to)app.querySelector(to)?.scrollIntoView({block:'nearest'})}
  $('bk').onclick=()=>go(list)
  app.querySelectorAll('[data-k=first] button').forEach((b,j)=>b.onclick=()=>{x.first=W5.judge[j];redo(`[data-k=first] button:nth-child(${j+1})`)})
  app.querySelectorAll('[data-k=clue] button').forEach((b,j)=>b.onclick=()=>{x.clues.push(j);redo('[data-k=clue] button:not(:disabled)',c.clues[j][2]?'.plot':'.clue:last-of-type')})
  if($('mr'))$('mr').onclick=()=>{x.max++;redo('[data-k=clue] button:not(:disabled)')}
  app.querySelectorAll('[data-e]').forEach((b,j)=>b.onclick=()=>{x.end0??=j;x.end=j;x.ok=j===right;redo(x.ok?'#nx':`[data-e="${j}"]`);if(x.ok)store().catch(()=>{})})
  if(ok)$('nx').onclick=()=>{const n=A.findIndex(c=>!w5Ok(s,c));go(()=>n<0?list():kase(n))}
 }
 function done(){
  page(top+`<div class="ok"><b>사건 4개를 모두 해결했습니다.</b> 함께 변한다고 해서 원인이라고 바로 말할 수는 없습니다.</div>
  <section><h2>나의 추리</h2><ul class="plain">${A.map((c,i)=>{const x=s.c[c.id];return`<li><b>${c.name}</b><br>처음 ‘${esc(x.first)}’ → ${esc(x.clues.map(k=>c.clues[k]?.[0]).join(', '))} 확인 → <b>${c.short}</b></li>`}).join('')}</ul></section>
  <section><h2>나만의 기준</h2><p>“A 때문에 B가 달라졌다”는 말을 들으면 가장 먼저 확인할 것:</p><p class="quote"><b>${esc(s.rule)}</b></p><div class="row"><button id="ed">기준 바꾸기</button><small>WEB-06에서 최종 결정을 할 때 다시 보여 줍니다.</small></div></section><a class="btn main" href="#home">나의 활동으로 가기</a>`)
  $('ed').onclick=()=>go(list)
 }
 s.done&&!draft('web05')?done():list()
}
