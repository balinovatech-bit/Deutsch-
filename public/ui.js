const paths={
Home:'M3 10L12 3l9 7v11h-6v-7H9v7H3Z',
Course:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
Practice:'M3 9v6m4-9v12m10-12v12m4-9v6M7 12h10',
Words:'M5 3h14v18l-7-5-7 5Z',
Review:'M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v6l3 2',
Settings:'M4 6h6m4 0h6M4 18h10m4 0h2M4 12h2m4 0h10M10 4v4m-4 2v4m8 2v4',
Card:'M2 8h17v13H2zM6 4h16v13',
Quiz:'M8 9a4 4 0 1 1 6 3c-2 1-2 2-2 3m0 4v1M12 2a10 10 0 1 1-.1 0',
Sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
Talk:'M3 4h18v13h-9l-6 4v-4H3zM8 9h8m-8 4h4',
Pen:'M3 21l1-5L17 3l4 4L8 20ZM14 6l4 4',
Bolt:'M14 2L4 14h7l-1 8 10-12h-7Z',
Fire:'M12 22C2 22 2 11 8 8q-1 5 2 4 5-4 1-10c12 8 12 20 1 20Z',
Moon:'M20 15A9 9 0 0 1 9 3a9.5 9.5 0 1 0 11 12Z',
Arrow:'M4 12h16m-7-7 7 7-7 7'}
export const icon=(k)=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`
export const btn=(label,action,cls='')=>`<button class="${cls}" data-do="${action}">${label}</button>`
export const bar=n=>`<progress max="100" value="${n}"></progress>`
export const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export const range=(start,n)=>Array.from({length:n},(_,i)=>start+i)
export function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function normalize(s){return s.normalize('NFC').replace(/[.,?!…]/g,' ').trim().replace(/\s+/g,' ').replaceAll('ß','ss')}
let timer
export function toast(msg){let t=document.querySelector('#toast');clearTimeout(timer);t.textContent=msg;t.hidden=false;timer=setTimeout(()=>t.hidden=true,3600)}
export function say(text,rate=.85){
 const fail=()=>toast('No German audio available. Check your device’s speech settings.')
 try{speechSynthesis.cancel();let a=new SpeechSynthesisUtterance(text);a.lang='de-DE';a.rate=rate
 let v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('de'));if(v)a.voice=v
 a.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))fail()};speechSynthesis.speak(a)}catch{fail()}
}

export function matchesExercise(prompt,answer,value){
 const expected=normalize(answer)
 if(value===expected)return true
 if(!prompt.includes('___'))return false
 const parts=answer.split('…').map(x=>x.trim())
 const full=prompt.replace(/\s*\([^()]*\)\s*$/,'').replace(/___/g,()=>parts.shift())
 return normalize(full)===value
}
