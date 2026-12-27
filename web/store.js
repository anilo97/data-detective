/* 저장 부분. config.js가 비어 있으면 이 브라우저에만(시안), 채워져 있으면 서버(Supabase)에 저장한다.
   두 저장소의 함수 이름은 같고, 화면 코드는 Store의 함수만 부른다. */
const LocalStore=(()=>{
 const DB='dd-demo-v1',ME='dd-demo-me'
 const load=()=>JSON.parse(localStorage.getItem(DB)||'{"users":{},"records":{}}')
 const put=d=>localStorage.setItem(DB,JSON.stringify(d))
 const hash=async(sid,pw)=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(sid+':'+pw)))].map(x=>x.toString(16).padStart(2,'0')).join('')
 const fail=m=>{throw new Error(m)}
 return{
  async signUp(sid,name,pw){
   const h=await hash(sid,pw),d=load()
   if(d.users[sid])fail('이미 가입한 학번입니다. 로그인을 눌러 주세요. 가입한 적이 없다면 선생님께 말해 주세요.')
   d.users[sid]={sid,name,h,at:new Date().toISOString()};put(d);sessionStorage.setItem(ME,sid)
  },
  async signIn(sid,pw){
   const h=await hash(sid,pw),u=load().users[sid]
   if(!u||u.h!==h)fail('학번 또는 비밀번호가 맞지 않습니다.')
   sessionStorage.setItem(ME,sid)
  },
  async signOut(){sessionStorage.removeItem(ME)},
  async me(){const u=load().users[sessionStorage.getItem(ME)];return u?{sid:u.sid,name:u.name,role:'student'}:null},
  async records(){return load().records[sessionStorage.getItem(ME)]||{}},
  /* 고쳐 저장해도 앞의 내용은 history에 남긴다 */
  async save(key,data){
   const d=load(),sid=sessionStorage.getItem(ME);if(!d.users[sid])fail('로그인이 끝났습니다. 다시 로그인해 주세요.')
   const all=d.records[sid]||={},old=all[key]
   all[key]={data,at:new Date().toISOString(),history:old?[...old.history,{data:old.data,at:old.at}]:[]};put(d);return all[key]
  },
  async everyone(){const d=load();return Object.values(d.users).map(u=>({sid:u.sid,name:u.name,records:d.records[u.sid]||{}}))}
 }
})()
const ServerStore=(()=>{
 const ME='dd-session',DOMAIN='@anilo97.github.io'
 const fail=m=>{throw new Error(m)}
 const get=()=>JSON.parse(sessionStorage.getItem(ME)||'null'),set=v=>v?sessionStorage.setItem(ME,JSON.stringify(v)):sessionStorage.removeItem(ME)
 const MSG={user_already_exists:'이미 가입한 학번입니다. 로그인을 눌러 주세요. 가입한 적이 없다면 선생님께 말해 주세요.',invalid_credentials:'학번 또는 비밀번호가 맞지 않습니다.',weak_password:'비밀번호를 더 길고 어렵게 정해 주세요.',
  web01_locked:'판매 기록을 연 뒤에는 첫 번째 결정을 고칠 수 없습니다.',too_many_edits:'너무 여러 번 고쳤습니다. 선생님께 말해 주세요.',not_teacher:'선생님 계정만 할 수 있습니다.',no_student:'학생을 찾지 못했습니다.'}
 async function call(path,{token,...o}={}){
  const r=await fetch(CONFIG.url+path,{signal:AbortSignal.timeout(15000),...o,headers:{apikey:CONFIG.key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...o.headers}})
  const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch{}
  if(r.ok)return j
  if(r.status===429)fail('한꺼번에 많이 접속했습니다. 쓴 내용은 그대로 있습니다. 1분 뒤에 다시 눌러 주세요.')
  const e=new Error(MSG[j?.error_code]||MSG[j?.message]||'처리하지 못했습니다. 쓴 내용은 그대로 있습니다. 다시 눌러 주세요. ('+(j?.error_code||j?.code||r.status)+')');e.status=r.status;throw e
 }
 const keep=(t,who)=>({token:t.access_token,refresh:t.refresh_token,until:Date.now()+t.expires_in*1000,id:t.user.id,...who})
 let renewing
 async function token(){
  const s=get();if(!s)fail('로그인이 끝났습니다. 다시 로그인해 주세요.')
  if(s.until-Date.now()>60000)return s.token
  renewing||=call('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:s.refresh})}).then(t=>{const n=keep(t,{sid:s.sid,name:s.name,role:s.role});set(n);return n.token},e=>{if(e.status===400||e.status===401||e.status===403){set(null);fail('로그인이 끝났습니다. 다시 로그인해 주세요.')}throw e}).finally(()=>renewing=null)
  return renewing
 }
 /* 서버가 로그인을 인정하지 않으면(401) 로그인 화면으로 돌아가게 한다. 쓰던 글은 임시 저장에 남는다. */
 const rest=async(p,o)=>{const t=await token();try{return await call('/rest/v1/'+p,{...o,token:t})}catch(e){if(e.status===401){set(null);fail('로그인이 끝났습니다. 다시 로그인해 주세요.')}throw e}}
 async function enter(t){
  if(!t?.access_token)fail('가입 설정이 끝나지 않았습니다. 선생님께 말해 주세요.')
  const [u]=await call('/rest/v1/dd_profiles?select=sid,name,role&id=eq.'+t.user.id,{token:t.access_token})
  if(!u)fail('학생 정보를 찾지 못했습니다. 선생님께 말해 주세요.')
  set(keep(t,u))
 }
 const rows=async p=>{const a=[];for(;;){const b=await rest(p+'&limit=500&offset='+a.length);a.push(...b);if(b.length<500)return a}}
 const shape=r=>({data:r.data,at:r.updated_at,history:r.history})
 return{
  async signUp(sid,name,pw){await enter(await call('/auth/v1/signup',{method:'POST',body:JSON.stringify({email:sid+DOMAIN,password:pw,data:{name}})}))},
  async signIn(sid,pw){await enter(await call('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email:sid+DOMAIN,password:pw})}))},
  async signOut(){const s=get();set(null);if(s)call('/auth/v1/logout?scope=local',{method:'POST',token:s.token}).catch(()=>{})},
  async me(){const s=get();return s?{sid:s.sid,name:s.name,role:s.role}:null},
  async records(){return Object.fromEntries((await rest('dd_records?select=key,data,history,updated_at&user_id=eq.'+get()?.id)).map(r=>[r.key,shape(r)]))},
  async save(key,data){const s=get();if(!s)fail('로그인이 끝났습니다. 다시 로그인해 주세요.')
   const [r]=await rest('dd_records?on_conflict=user_id,key&select=key,data,history,updated_at',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=representation'},body:JSON.stringify({user_id:s.id,key,data})});return shape(r)},
  async everyone(){
   const [p,r]=await Promise.all([rows('dd_profiles?select=id,sid,name&role=eq.student&order=sid'),rows('dd_records?select=user_id,key,data,history,updated_at&key=not.like.graph*&order=user_id,key')])
   const by=Object.fromEntries(p.map(u=>[u.id,{sid:u.sid,name:u.name,records:{}}]));for(const x of r)if(by[x.user_id])by[x.user_id].records[x.key]=shape(x);return Object.values(by)},
  async resetPassword(sid,pw){await rest('rpc/dd_reset_password',{method:'POST',body:JSON.stringify({p_sid:sid,p_new:pw})})}
 }
})()
const LIVE=!!(CONFIG.url&&CONFIG.key),Store=LIVE?ServerStore:LocalStore
if(LIVE)document.querySelector('.demo')?.remove()
const DAYS=[['7/1','월','맑음',25,0,3,18],['7/2','화','비',24,5,31,7],['7/6','토','맑음',32,0,5,46],['7/7','일','비',30,7,38,25],['7/10','수','흐림',29,null,7,27],['7/13','토','비',28,10,54,22],['7/14','일','맑음',30,0,4,39],['7/18','목','비',22,15,63,3]]
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const bar=(n,u)=>`<span>${n}</span><div class="bar" role="img" aria-label="우산 ${u}개, 부채 ${100-u}개">${u?`<i style="flex:${u}">${u<14?'':'우산 '}${u}</i>`:''}${u<100?`<i style="flex:${100-u}">${u>86?'':'부채 '}${100-u}</i>`:''}</div>`
const diff=(a,b)=>a===b?'수량을 그대로 유지':`우산을 ${Math.abs(b-a)}개 ${b>a?'늘림':'줄임'}`
