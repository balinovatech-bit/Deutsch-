import config from './config.js'
import {btn,toast,escapeText} from './ui.js'
import {restore} from './store.js'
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
 if(!user)return
 pending=true;cache();state('Changes pending')
 clearTimeout(timer);timer=setTimeout(sync,550)
}
async function fetchRow(){
 const {data,error}=await client.from('meister_progress').select('revision,data').eq('user_id',user.id).maybeSingle()
 if(error)throw error
 return data
}
async function sync(){
 if(!user||running||conflict)return
 running=true
 try{
  const owner=user.id
  if(pending){
   const snapshot=JSON.stringify(read())
   const row={user_id:owner,data:JSON.parse(snapshot),revision:revision+1}
   const table=client.from('meister_progress')
   const result=await (revision?table.update(row).eq('user_id',owner).eq('revision',revision):table.insert(row)).select('revision').maybeSingle()
   if(result.error&&result.error.code!=='23505')throw result.error
   if(!result.data){
    conflict=true;state('Sync paused · open Settings');toast('Another copy changed. Choose a version in Settings.');return
   }
   revision=result.data.revision;pending=snapshot!==JSON.stringify(read());cache()
  }else{
   const row=await fetchRow()
   if(!pending&&row&&row.revision>revision){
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
  client.auth.onAuthStateChange((_,session)=>{if(session?.user?.id!==user?.id)location.reload()})
  if(!user)return
  const key=storageKey(),saved=localStorage.getItem(key),meta=JSON.parse(localStorage.getItem(key+'.revision')||'{}')
  if(saved){
   revision=meta.revision||0;pending=!!meta.pending
   replace(restore(JSON.parse(saved)))
  }else{
   const row=await fetchRow()
   if(row){revision=row.revision;replace(restore(row.data))}
   else{
    const migrate=localStorage.getItem('meister.v1')&&confirm('Copy this device’s guest progress and personal notes to your new account? The guest copy will stay on this device.')
    replace(migrate?get():restore((await import('./store.js')).fresh()))
    pending=true
   }
   cache()
  }
  await sync();setInterval(sync,30000)
  addEventListener('online',sync)
 }catch{user=null;state('Cloud unavailable · guest mode');toast('Could not start sync. Using guest mode.')}
}
export function account(){
 return `<article><h3>Account</h3><p class="sync">${status}</p>${!config?'<p>Guest learning is active. Cloud accounts are not connected. Use a backup to move progress to another device.</p>':user?`<p>${escapeText(user.email||'Signed in')}</p><div class="row">${btn('Sync now','cloud-sync')}${btn('Sign out','cloud-out')}</div><details><summary>Resolve conflicting changes</summary><p>Export a backup first. Choosing a version replaces the other copy.</p>${btn('Use cloud copy','cloud-pull')}${btn('Use this device','cloud-push')}</details>`:`<input type="email" placeholder="Email address" aria-label="Email address" id="email">${btn('Email sign-in link','cloud-email')}${config.google?btn('Continue with Google','cloud-google'):''}<p>Open your email link in this browser.</p>`}</article>`
}
export async function auth(action){
 try{
  if(!client)throw Error()
  const redirectTo=location.origin+'/'
  if(action==='cloud-email'){
   const el=document.querySelector('#email')
   if(!el.value.trim()||!el.reportValidity())return
   const {error}=await client.auth.signInWithOtp({email:el.value.trim(),options:{emailRedirectTo:redirectTo}})
   if(error)throw error
   toast('Check your email for a sign-in link.')
  }else if(action==='cloud-google'){
   const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo}})
   if(error)throw error
  }else if(action==='cloud-sync')await sync()
  else if(action==='cloud-out'){
   if(pending||running){toast('Finish syncing before signing out.');return}
   const key=storageKey()
   const {error}=await client.auth.signOut({scope:'local'})
   if(error)throw error
   localStorage.removeItem(key);localStorage.removeItem(key+'.revision');location.reload()
  }else if(!running&&confirm('Replace the other version with your selection?')){
   const row=await fetchRow()
   if(!row)return
   if(action==='cloud-pull'){load(restore(row.data));pending=false}
   else pending=true
   conflict=false;revision=row.revision;cache();await sync()
  }
 }catch{toast('Account action failed. Check your connection and try again.')}
}
