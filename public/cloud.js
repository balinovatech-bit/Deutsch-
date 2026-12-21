import config from './config.js'
import {decide,btn,toast,escapeText} from './ui.js'
import {restore} from './store.js'
let signingOut=false,busy=false
let client,user,revision=0,timer,pending=false,running=false,conflict=false,status='Guest mode',read,load
export const storageKey=()=>user?'meister.v1.'+user.id:'meister.v1'
function state(message){
 status=message
 for(const el of document.querySelectorAll('.sync'))el.textContent=status
}
function cache(){
 localStorage.setItem(storageKey()+'.revision',JSON.stringify({revision,pending}))
}
export function queue(){
 if(!user||signingOut)return
 pending=true;cache();state('Changes pending')
 clearTimeout(timer);timer=setTimeout(sync,550)
}
async function fetchRow(){
 const {data,error}=await client.from('meister_progress').select('revision,data').eq('user_id',user.id).abortSignal(AbortSignal.timeout(10000)).maybeSingle()
 if(error)throw error
 return data
}
async function sync(){
 if(!user||running||conflict||signingOut)return
 running=true
 try{
  const owner=user.id
  if(pending){
   const snapshot=JSON.stringify(read())
   const row={user_id:owner,data:JSON.parse(snapshot),revision:revision+1}
   const table=client.from('meister_progress')
   const result=await (revision?table.update(row).eq('user_id',owner).eq('revision',revision):table.insert(row)).select('revision').maybeSingle()
   if(signingOut)return
   if(result.error&&result.error.code!=='23505')throw result.error
   if(!result.data){
    conflict=true;state('Sync paused · open Settings');toast('Another copy changed. Choose a version in Settings.');return
   }
   revision=result.data.revision;pending=snapshot!==JSON.stringify(read());cache()
  }else{
   const row=await fetchRow()
   if(!signingOut&&!pending&&row&&row.revision>revision){
    const data=restore(row.data)
    revision=row.revision;load(data);cache()
   }
  }
  state(pending?'Changes pending':'Synced')
 }catch{state('Offline or sync failed · retry in Settings')}
 finally{running=false}
}
export async function connect(get,replace){
 read=get;load=replace
 if(!config)return
 try{
  const {createClient}=await import('./client.js')
  client=createClient(config.url,config.key,{auth:{flowType:'pkce'}})
  const {data,error}=await client.auth.getSession()
  if(error)throw error
  user=data.session?.user
  client.auth.onAuthStateChange((event,session)=>{
   if(event==='SIGNED_OUT'&&user){
    const key=storageKey()
    if(!pending){localStorage.removeItem(key);localStorage.removeItem(key+'.revision')}
   }
   if(!signingOut&&session?.user?.id!==user?.id)location.reload()
  })
  if(!user)return
  addEventListener('storage',e=>{
   if(e.key!==storageKey()+'.revision'||!e.newValue||running)return
   const meta=JSON.parse(e.newValue)
   if(meta.revision>=revision){revision=meta.revision;pending=meta.pending}
  })
  const key=storageKey(),saved=localStorage.getItem(key),meta=JSON.parse(localStorage.getItem(key+'.revision')||'{}')
  if(saved){
   revision=meta.revision||0;pending=!!meta.pending
   replace(restore(JSON.parse(saved)))
  }else{
   const row=await fetchRow()
   if(row){revision=row.revision;replace(restore(row.data))}
   else{
    const migrate=localStorage.getItem('meister.v1')&&await decide({
     guest:get(),title:'Bring your progress along?',
     body:'Copy your guest progress, saved words and personal notes to '+(user.email||'your new account')+' so you can study on any device.',
     yes:'Copy my progress',no:'Start fresh'
    })
    replace(migrate?get():restore((await import('./store.js')).fresh()))
    pending=true
   }
   cache()
  }
  state('Syncing…');void sync();setInterval(sync,30000)
  addEventListener('online',sync)
 }catch{user=null;state('Cloud unavailable · guest mode');toast('Could not start sync. Using guest mode.')}
}
export function recovery(){
 return !!user&&new URLSearchParams(location.search).get('recover')==='1'
}
export function account(){
 return `<article class="account"><h3>Account</h3><p class="sync" role="status">${status}</p>${!config?'<p>Guest learning is active. Cloud accounts are not connected. Use a backup to move progress to another device.</p>':user?`<p>${escapeText(user.email||'Signed in')}</p><div class="row">${btn('Sync now','cloud-sync')}${btn('Sign out','cloud-out')}</div><details ${recovery()?'open':''}><summary>Change password</summary><label>New password<input required id="new-password" type="password" autocomplete="new-password" minlength="8"></label><label>Repeat password<input required id="repeat-password" type="password" autocomplete="new-password" minlength="8"></label>${btn('Update password','cloud-update','primary')}</details><details><summary>Resolve conflicting changes</summary><p>Export a backup first. Choosing a version replaces the other copy.</p>${btn('Use cloud copy','cloud-pull')}${btn('Use this device','cloud-push')}</details>`:`<p>Sign in to sync your learning.</p>${config.google?btn('Continue with Google','cloud-google','google')+'<p>Or use your email address</p>':''}<p>For email accounts, confirm your address before signing in for the first time.</p><input required type="email" autocomplete="username" placeholder="Email address" aria-label="Email address" id="email"><div class="row"><input required type="password" minlength="8" autocomplete="current-password" placeholder="Password · 8+ characters" aria-label="Password" id="password"></div><div class="row" style="margin-top:12px">${btn('Sign in','cloud-email','primary')}${btn('Create account','cloud-signup')}</div><div class="row">${btn('Forgot password?','cloud-reset','link')}${btn('Resend confirmation','cloud-resend','link')}</div>`}</article>`
}
export async function auth(action){
 if(busy)return
 const active=document.querySelector('[data-do="'+action+'"]')
 if(active){active.disabled=true;active.setAttribute('aria-busy','true')}
 busy=true
 try{
  if(!client)throw Error()
  const redirectTo=location.origin+'/'
  if(action==='cloud-reset'||action==='cloud-resend'){
   const el=document.querySelector('#email')
   if(!el.reportValidity())return
   const email=el.value.trim()
   const {error}=action==='cloud-reset'
    ?await client.auth.resetPasswordForEmail(email,{redirectTo:redirectTo+'?recover=1'})
    :await client.auth.resend({type:'signup',email,options:{emailRedirectTo:redirectTo}})
   if(error){toast(error.message);return}
   toast('If eligible, check your inbox. Open the link in this browser.')
  }else if(action==='cloud-update'){
   const first=document.querySelector('#new-password'),second=document.querySelector('#repeat-password')
   if(!first.reportValidity()||!second.reportValidity())return
   if(first.value!==second.value){toast('Passwords do not match.');return}
   const {error}=await client.auth.updateUser({password:first.value})
   first.value=second.value=''
   if(error){toast(error.message);return}
   history.replaceState(null,'','/')
   toast('Password updated.')
  }else if(action==='cloud-email'||action==='cloud-signup'){
   const el=document.querySelector('#email')
   if(!el.value.trim()||!el.reportValidity())return
   const password=document.querySelector('#password')
   if(!password.reportValidity())return
   const credentials={email:el.value.trim(),password:password.value}
   password.value=''
   const {error}=action==='cloud-signup'?await client.auth.signUp({...credentials,options:{emailRedirectTo:redirectTo}}):await client.auth.signInWithPassword(credentials)
   if(error){toast(error.message);return}
   if(action==='cloud-signup')toast('Confirm your email, then return here to sign in.')
  }else if(action==='cloud-google'){
   const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo}})
   if(error)throw error
  }else if(action==='cloud-sync')await sync()
  else if(action==='cloud-out'){
   if(pending&&!await decide({title:'Sign out before syncing?',body:'Unsent changes will stay on this device until you sign back in here.',yes:'Sign out',no:'Stay signed in'}))return
   signingOut=true;clearTimeout(timer)
   const key=storageKey()
   const {error}=await client.auth.signOut({scope:'local'})
   if(error)throw error
   if(!pending){localStorage.removeItem(key);localStorage.removeItem(key+'.revision')}
   location.replace('/')
  }else if(!running&&await decide({title:action==='cloud-pull'?'Use your cloud progress?':'Use this device’s progress?',body:action==='cloud-pull'?'This replaces the progress and notes on this device. Export a backup first if you want to keep them.':'Your local progress and notes will replace your cloud copy on every connected device.',yes:action==='cloud-pull'?'Use cloud copy':'Replace cloud copy'})){
   const row=await fetchRow()
   if(!row)return
   if(action==='cloud-pull'){load(restore(row.data));pending=false}
   else pending=true
   conflict=false;revision=row.revision;cache();await sync()
  }
 }catch{signingOut=false;toast('Account action failed. Check your connection and try again.')}finally{busy=false;if(active){active.disabled=false;active.removeAttribute('aria-busy')}}
}
