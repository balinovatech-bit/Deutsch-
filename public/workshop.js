import {firstDay as mod} from './first-day.js'
import {blank,score,completed,questions,feedback,recordAnswer,dueWords,reviewWord} from './engine.js'
import {btn,icon,bar,shuffle,say,escapeText as esc} from './ui.js'
const data=s=>s[mod.id]??{lessons:{},words:{}}
const progress=(t,i)=>t.lessons[i]||blank()
const done=t=>mod.lessons.filter((l,i)=>completed(progress(t,i))).length
const word=id=>mod.lessons[Math.floor(id/6)].words[id%6]
const label=x=>'<small class="study-label">'+x+'</small>'
const action=(text,act,cls='')=>btn(text,'lab-'+act,cls)
const listen=(i,txt='Listen')=>action(icon('Sound')+txt,'sound:'+i,'link')
const exit=()=>action('← All lessons','index','link')
const next=(txt='Continue')=>action(txt+icon('Arrow'),'next','primary')
const dueButton=t=>dueWords(t).length?action('Recall '+dueWords(t).length+' due words','review','primary'):''
export function entry(s,reviewOnly=false){
 const t=data(s),n=done(t),d=dueWords(t).length
 if(reviewOnly&&!d)return ''
 return action('<i>'+icon('Course')+'</i><span>'+label('GUIDED A1 · '+n+'/10 LESSONS')+'<b>'+mod.title+'</b><small>'+(d?d+' words due for recall':'60 words and phrases · 120 exercises')+'</small></span>'+icon('Arrow'),'index','real-link studio')
}
let mode,i,k,qs,q,result,picked,options,helped,queue,reviewHits
let reviewSize=0
let replay=false,retries=new Set()
let recorder,stream,url,generation=0
export function stop(){
 generation++
 if(recorder?.state==='recording')recorder.stop()
 stream?.getTracks().forEach(t=>t.stop())
 if(url)URL.revokeObjectURL(url)
 stream=recorder=url=null
}
async function record(){
 const el=document.querySelector('#capture'),status=el.querySelector('small'),button=el.querySelector('button')
 if(recorder?.state==='recording'){recorder.stop();stream.getTracks().forEach(t=>t.stop());return}
 stop()
 const key=generation
 el.querySelector('audio').hidden=true
 button.disabled=true
 try{
  const audio=await navigator.mediaDevices.getUserMedia({audio:true})
  if(key!==generation){audio.getTracks().forEach(t=>t.stop());return}
  stream=audio
  const r=recorder=new MediaRecorder(audio),chunks=[]
  r.ondataavailable=e=>chunks.push(e.data)
  r.onstop=()=>{
   audio.getTracks().forEach(t=>t.stop())
   if(key!==generation)return
   url=URL.createObjectURL(new Blob(chunks,{type:r.mimeType}))
   el.querySelector('audio').src=url;el.querySelector('audio').hidden=false
   status.textContent='Play it back and compare with the example.'
   button.textContent='Record again'
  }
  r.start();button.disabled=false;button.textContent='Stop recording'
  status.textContent='Recording for up to 30 seconds…'
  setTimeout(()=>{if(r.state==='recording')r.stop()},30000)
 }catch{if(key===generation){stop();status.textContent='Recording unavailable. Say your answer aloud and use the checklist.'}}
}
function directory(t){
 const words=Object.values(t.words),n=done(t),d=dueWords(t).length
 const earliest=words.length?new Date(Math.min(...words.map(w=>w.due))).toLocaleString():''
 return '<h1>'+mod.title+'</h1><section class="route-head">'+label('GUIDED A1 · MODULE 01')+'<h2>'+n+' / 10 lessons complete</h2>'+bar(n*10)+
 '<p>Introduce yourself, ask questions and arrange a study session. Aim for 10 of 12 on the first try and both speaking checks in each lesson.</p><p>'+words.length+'/60 introduced · '+words.filter(w=>w.level>0).length+' recalled at review</p>'+
 (d?dueButton(t):earliest?'<small>Next recall · '+earliest+'</small>':'')+'</section>'+
 mod.lessons.map((l,j)=>{
 const p=progress(t,j),count=p.marks.filter(x=>x>0).length
 return action('<i>'+String(j+1).padStart(2,'0')+'</i><span><b>'+l.title+'</b><small>'+l.goal+'</small><small>'+(completed(p)?'✓ Complete · '+score(p)+'/12 first try':count===12?'Speaking task left':count?count+'/12 done':'6 words · 12 exercises')+'</small></span>'+icon('Arrow'),'open:'+j,'scenario')
 }).join('')
}
function intro(l,p){
 const [name,de,en,why]=l.rule
 return exit()+'<h1>'+l.title+'</h1><p>'+l.goal+'</p><article class="primer">'+label('LANGUAGE FOCUS')+'<h2>'+name+'</h2><blockquote lang="de">'+de+'</blockquote>'+listen(6)+'<p>'+en+'</p><p>'+why+'</p></article><h2>Six essentials</h2><article class="lex">'+l.words.map(([a,b],j)=>'<div class="row spread"><span><b lang="de">'+a+'</b><small>'+b+'</small></span>'+listen(j)+'</div>').join('')+'</article>'+
 action((completed(p)?'Practise again':p.marks.length?'Resume lesson':'Start exercises')+icon('Arrow'),'start','primary')
}
function prepare(){
 q=mode==='review'?{kind:'Delayed recall',prompt:word(queue[0])[1],answer:word(queue[0])[0],tip:'Say the complete German entry aloud.'}:qs[k]
 result=null;helped=false;picked=[]
 options=shuffle(q.options||q.tokens||[])
 if(q.tokens&&options.join(' ')===q.tokens.join(' '))options.push(options.shift())
}
function displayTask(){
 const review=mode==='review'
 let out=exit()+'<article class="script">'+label(review?'RECALL · '+queue.length+' LEFT':'LESSON '+(i+1)+' · '+(k+1)+' / 12')+(review?'':bar((k+Number(!!result?.ok))*100/12))+'<h2>'+q.kind+'</h2>'
 if(q.text)out+='<blockquote lang="de">'+q.text+'</blockquote>'
 out+='<p class="prompt">'+q.prompt+'</p>'
 if(q.kind==='Recall'||review)out+='<small>Write the German entry from this lesson. Include the article for nouns.</small>'
 if(q.audio)out+=listen(7)+listen(8,'Slow')
 if(result){
  const success=result.ok
  return out+'<section role="status" class="response '+(success?'right':'again')+'"><b>'+(success?'✓ Richtig!':'Check your answer')+'</b><p>Your answer · '+esc(result.input)+'</p><h3>'+q.answer+'</h3><p>'+result.tip+'</p></section>'+next(!success&&!review?'Try again':review?'Next':k===11?'Speaking task':'Continue')+'</article>'
 }
 if(q.kind==='Listening')out+=helped?'<p>Write this in German · '+q.tip+'</p>':action('No audio? Use English instead','help','link')
 if(q.options)out+=options.map((o,j)=>action(o,'pick:'+j,'option')).join('')
 else if(q.tokens)out+='<div class="assembly">'+(picked.map(n=>options[n]).join(' ')||'Tap words in order')+'</div><div class="row">'+options.map((o,j)=>picked.includes(j)?'':action(o,'tile:'+j)).join('')+'</div>'+action('Undo','undo','link')+(picked.length===options.length?action('Check','check','primary'):'')
 else out+='<form id="guided"><input required maxlength="160" aria-label="German answer" placeholder="Type in German" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="letters">'+[...'äöüßÄÖÜ'].map((letter,j)=>'<button type="button" data-do="lab-letter:'+j+'">'+letter+'</button>').join('')+'</div><small>Check capitals. Punctuation is optional. Use ss for ß if needed.</small><button class="primary">Check</button></form>'
 return out+'</article>'
}
function speaking(l){
 const [prompt,example,...checks]=l.speak
 return exit()+'<article class="script">'+label('SPEAKING · SELF-CHECK')+'<h2>Make it yours</h2><p>'+prompt+'</p><label for="draft">Write your own version, then say it without looking.</label><textarea id="draft" maxlength="500" placeholder="Your private draft (optional)" autocomplete="off"></textarea><small>Self-check only. This text disappears when you leave.</small><div id="capture">'+action('Record my voice','record')+'<small>Optional. Audio stays in this tab and is discarded when you leave this task.</small><audio controls hidden></audio></div><details><summary>Compare with an example</summary><p>'+example+'</p>'+listen(9)+'</details><form id="reflect">'+checks.map(x=>'<label><input type="checkbox" required> '+x+'</label>').join('')+'<button class="primary">Finish lesson</button></form></article>'
}
export function view(s){
 const t=data(s),p=progress(t,i)
 if(mode==='index')return directory(t)
 if(mode==='intro')return intro(mod.lessons[i],p)
 if(mode==='speak')return speaking(mod.lessons[i])
 if(mode==='summary'){
  const misses=qs.filter((_,j)=>replay?retries.has(j):p.marks[j]===2)
  const total=12-misses.length
  return exit()+'<article class="finish"><img src="cheer.svg" alt="">'+label('LESSON '+(i+1)+' COMPLETE')+'<h2>'+total+' / 12 first try</h2><p>'+(replay?'Practice round · Original score '+score(p)+'/12':'All answers corrected · Speaking self-checked')+'</p><p>'+(total>=10?'First-attempt target met.':'Practise the prompts below before moving on.')+'</p>'+misses.map(x=>'<div class="example"><small>'+x.kind+'</small><b>'+x.prompt+'</b><p>'+x.answer+' · '+x.tip+'</p></div>').join('')+'<div class="row">'+action('Repeat lesson','open:'+i)+(i+1<mod.lessons.length?action('Next lesson','open:'+(i+1),'primary'):action('Module overview','index','primary'))+'</div></article>'
 }
 if(mode==='reviewed')return exit()+'<article class="finish"><h2>'+reviewHits+' / '+reviewSize+' recalled</h2><p>Missed entries return in ten minutes. Correct answers return after a longer interval.</p></article>'
 return displayTask()
}
export function handle(act,n,s,save,award){
 const t=data(s),p=progress(t,i)
 const persist=(credit=false)=>{s[mod.id]=t;credit?award():save()}
 if(act==='letter'){
  const field=document.querySelector('#guided input')
  if(field.value.length<field.maxLength)field.setRangeText('äöüßÄÖÜ'[n],field.selectionStart,field.selectionEnd,'end')
  field.focus();return false
 }
 if(act==='sound'){
  if(recorder?.state==='recording')return false
  const l=mod.lessons[i]
  say(n===9?l.speak[1]:n>=7?q.audio:n===6?l.rule[1]:l.words[n][0],n===8 ? .55 : .85)
  return false
 }
 if(act==='record'){window.speechSynthesis?.cancel();record();return false}
 window.speechSynthesis?.cancel()
 stop()
 if(act==='index')mode='index'
 if(act==='open'){i=n;mode='intro';qs=questions(mod.lessons[i])}
 if(act==='review'){queue=dueWords(t);reviewSize=queue.length;reviewHits=0;mode=queue.length?'review':'reviewed';if(queue.length)prepare()}
 if(act==='start'){
  replay=completed(p);retries.clear()
  k=replay?0:p.marks.filter(x=>x>0).length
  mode=k===qs.length?'speak':'task'
  if(mode==='task')prepare()
 }
 if(act==='tile')picked.push(n)
 if(act==='undo')picked.pop()
 if(act==='help'){
  helped=true;retries.add(k)
  if(!completed(p)){recordAnswer(t,i,k,false,true);persist()}
 }
 if(['check','pick','write'].includes(act)&&!result){
  const input=act==='pick'?options[n]:act==='check'?picked.map(v=>options[v]).join(' '):n
  result={input,...feedback(q,input)}
  if(!result.ok)retries.add(k)
  if(mode==='review'){
   if(result.ok)reviewHits++
   const w=t.words[queue[0]]
   if(w&&w.due<=Date.now()){t.words[queue[0]]=reviewWord(w,result.ok);persist()}
  }else if(!completed(p)){const credit=recordAnswer(t,i,k,result.ok,helped);persist(credit)}
 }
 if(act==='next'){
  if(mode==='review'){queue.shift();if(!queue.length)mode='reviewed'}
  else if(result.ok&&++k===qs.length)mode='speak'
  if(mode==='review'||mode==='task')prepare()
 }
 if(act==='finish'){if(!replay){p.spoken=true;persist()}mode='summary'}
 return true
}
