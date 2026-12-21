import * as guided from './workshop.js'
import * as real from './real.js'
import {begin,setupAction,setup,plan,path,identity,celebrate} from './journey.js'
import {avatars,profile,garden,quest,record,report,unlock,weak,recommendations,enrich} from './growth.js'
import {storageKey,connect,queue,account,auth,recovery} from './cloud.js'
import {words,units,verbs,sounds} from './course.js'
import {fresh,restore,day,streak,due,schedule} from './store.js'
import {decide,matchesExercise,icon,btn,bar,range,shuffle,normalize,escapeText,toast,say} from './ui.js'
const $=q=>document.querySelector(q),app=$('#app')
let s=fresh(),local=true
try{s=restore(JSON.parse(localStorage.getItem(storageKey())||JSON.stringify(s)))}catch{local=false;toast('Could not load saved progress. Back up before leaving.')}
function save(){try{if(local){localStorage.setItem(storageKey(),JSON.stringify(s));queue()}}catch{local=false;toast('Storage unavailable. Export your progress before leaving.')}}
const ids=()=>range(20*s.unit,20),unit=()=>units[s.unit],sample=()=>unit()[2],seen=i=>s.cards[i]?.level>=2
const learned=u=>range(20*u,20).filter(seen).length
const xp=()=>Object.values(s.days).reduce((n,x)=>n+x,0)*5
enrich(s);unlock(s)
const award=()=>{s.days[day()]=(s.days[day()]||0)+1;if(s.days[day()]===s.goal){celebrate(s);toast('Daily goal reached!')}const earned=unlock(s);save();header();if(earned.length)toast('🏅 Unlocked · '+earned.join(', '))}
const menus=['Home','Course','Practice','Words','Review','Settings']
const modes=[['Card','Flashcards','Recall and rate each word'],['Quiz','Quick quiz','Choose the English meaning'],['Pen','Spelling','Type the German word'],['Sound','Listening','Write what you hear'],['Course','Grammar','Two rules and four exercises'],['Talk','Dialogue','Listen and take a role']]
let exam=false
let search='',fromWords=false,bankScroll=0,usedHint=false
let page='Home',deck=[],pos=0,flip=false,reverse=false,mode=0,wrong=[],answered=false,choices=[],filter='All',review=false
const selector=()=>`<select aria-label="Choose unit" id="unit">${units.map(([n],i)=>`<option value="${i}" ${s.unit===i?'selected':''}>${i+1}. ${n}</option>`).join('')}</select>`
const title=(a,b='')=>`<div class="row spread"><h1>${a}</h1>${b}</div>`
const tile=([ic,n,d],i)=>btn(`<i class="tone${i}">${icon(ic)}</i><span><b>${n}</b><small>${d}</small></span>`,'mode:'+i,'tile')
function header(){
 document.body.dataset.theme=s.theme
 $('header').innerHTML=`<div class="row"><span class="flag"></span><span class="language">German</span><em>A1</em></div><div class="row"><b class="row fire">${icon('Fire')}${streak(s)} ${streak(s)===1?"day":"days"}</b><button class="row xp" data-do="page:Progress" aria-label="View progress and XP">${icon('Bolt')}${xp()} XP</button>${btn((s.avatar===0?'<img src="cat.svg" alt="">':avatars[s.avatar])+'<span class="sr">My profile</span>','page:Settings','portrait')}${btn(icon(s.dark?'Sun':'Moon')+'<span class="sr">Switch theme</span>','theme','round')}</div>`
}
function render(){
 document.body.classList.remove('boot')
 document.body.dataset.page=page
 document.body.classList.toggle('dark',s.dark);header()
 $('nav').innerHTML=[...menus.slice(0,-1),'Progress','Settings'].map(n=>btn(icon(n==='Progress'?'Bolt':n)+n+(n==='Review'&&due(s).length?'<em>'+due(s).length+'</em>':''),n==='Progress'?'stats':'page:'+n,(page===n||['Real','Lesson','Guided'].includes(page)&&n==='Course'||page==='Setup'&&n==='Home'||page==='Session'&&n===(review?'Review':'Practice'))?'active':'')).join('')
 $('#foot').innerHTML=`<small>COURSE PROGRESS</small><b>${Object.keys(s.cards).filter(seen).length} / 200 words</b>${bar(Object.keys(s.cards).filter(seen).length/2)}<small>${local?(storageKey()==='meister.v1'?'Saved on this device':'Account progress'):'Session only · export to save'}</small>`
 app.innerHTML=({Home:home,Guided:()=>guided.view(s),Real:()=>real.directory(s),Lesson:()=>real.lesson(s),Setup:setup,Progress:()=>report(s,identity(s,xp())+guided.entry(s)+real.invitation(s)),Practice:practice,Course:course,Words:bank,Review:revision,Settings:settings,Session:session})[page]()
 document.querySelector('nav .active')?.setAttribute('aria-current','page')
 if(page==='Words'){$('#search').value=search;list()}
}
function home(){
 const complete=learned(s.unit)===20
 const nextUnit=range(1,10).map(i=>(s.unit+i)%10).find(u=>learned(u)<20)
 const action=complete?(nextUnit==null?btn('Review words'+icon('Arrow'),'page:Review','primary'):btn('Next unit'+icon('Arrow'),'open:'+nextUnit,'primary')):btn((s.pos[s.unit]!=null?'Continue learning':'Start learning')+icon('Arrow'),'mode:0','primary')
 const done=s.days[day()]||0,h=new Date().getHours(),g=h<12?'Guten Morgen':h<18?'Guten Tag':'Guten Abend'
 const weekly=range(-6,7).map(d=>s.days[day(d)]||0)
 return title(g+(s.name?', '+escapeText(s.name):'')+'!',btn('My progress →','page:Progress','link'))+`<div class="dashboard"><div><div class="hero"><div class="land"><div class="mascot ${done>=s.goal?'happy':''}"><img src="${done>=s.goal?'cheer':'cat'}.svg" alt=""></div>${done>=s.goal?'<span class="cheer">Super!</span>':''}</div><div class="copy"><small>UNIT ${String(s.unit+1).padStart(2,'0')} &nbsp; / &nbsp; 10</small><h2>${unit()[0]}</h2><p>${complete?'All 20 words learned ✓':'20 words · 2 grammar rules'}</p>${action}</div></div>
 ${guided.entry(s)}${real.invitation(s)}${plan(s)}<div class="row spread"><h2>Quick practice</h2>${btn('All modes →','page:Practice','link')}</div><div class="tiles">${modes.slice(0,4).map(tile).join('')}</div>
 <div class="row spread"><h2>Learning path</h2>${btn('All units →','page:Course','link')}</div>${units.map((_,i)=>i>=Math.min(7,s.unit)&&i<Math.min(7,s.unit)+3?unitRow(i):'').join('')}</div>
 <div><article><div class="row spread"><h3>Daily goal</h3>${btn('Edit','setup','link')}</div><div class="ring" style="--p:${Math.min(100,done/s.goal*100)}%"><div><strong>${done} / ${s.goal}</strong><small>activities</small></div></div><p>${done>=s.goal?'Ziel erreicht! Goal reached.':(s.goal-done)+' more to reach your goal'}</p></article>
 ${quest(s)}${garden(s)}<article><h3>Last 7 days</h3><div class="week">${weekly.map((n,i)=>`<div><small>${n}</small><div class="track"><div style="height:${n/Math.max(s.goal,...weekly)*100}%"></div></div><small>${new Date(day(i-6)+'T12:00').toLocaleDateString('en',{weekday:'narrow'})}</small></div>`).join('')}</div></article>
 <article><h3>Review queue</h3><p>${due(s).length} words due now</p>${btn('Open review →','page:Review','link')}</article></div></div>`
}
function unitRow(i){return btn(`<i>${String(i+1).padStart(2,'0')}</i><span><b>${units[i][0]}</b>${bar(learned(i)*5)}</span><small>${learned(i)}/20</small>${icon('Arrow')}`,'open:'+i,'unitrow')}
function course(){return guided.entry(s)+btn('Real-life German · 15 modules '+icon('Arrow'),'page:Real','link')+path(s,learned)}
function practice(){return title('Practice',selector())+real.invitation(s)+`<p>Unit ${s.unit+1} · ${learned(s.unit)} of 20 words rated Good or higher</p><div class="tiles">${modes.map(tile).join('')}</div><h2>Reference</h2>`+[['Sound guide',sounds],['Verb forms',verbs]].map(([n,rows])=>`<details><summary>${n}</summary><div class="scroll"><table>${rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</table></div></details>`).join('')+'<p>Sound cues are approximate. For nouns, add der (dair), die (dee) or das (dass) before the cue. Möchte* is a polite form of mögen.</p>'}
function revision(){
 let d=due(s),next=Object.keys(s.cards).filter(i=>s.cards[i].due>Date.now()).sort((a,b)=>s.cards[a].due-s.cards[b].due)
 return title('Review')+guided.entry(s,true)+(real.dueScenes(s).length?real.invitation(s):'')+recommendations(s)+`<article><h2>${d.length} words due</h2><p>Rate your recall after revealing a card. Stronger recall means a longer wait before the next review.</p>${d.length?btn('Review now','due','primary'):btn('Study new words','page:Practice','primary')}</article><h2>Coming up</h2>`+(next.slice(0,30).map(i=>`<div class="entry"><b>${words[i][0]}</b><small>${new Date(s.cards[i].due).toLocaleString()}</small></div>`).join('')||'<p>Rate a flashcard to schedule it.</p>')
}
function bank(){return title('Word bank')+`<div class="row"><input id="search" placeholder="Search German or English" aria-label="Search words"><select id="filter" aria-label="Filter words">${['All','Saved','Learning','Learned','This unit'].map(x=>`<option ${filter===x?'selected':''}>${x}</option>`).join('')}</select></div><div id="list"></div>`}
const star=i=>btn(icon('Words')+'<span class="sr">'+(s.book.includes(i)?'Remove bookmark':'Save word')+'</span>','star:'+i,'star'+(s.book.includes(i)?' saved':''))
function list(){
 search=$('#search').value;const q=search.trim().toLowerCase()
 const found=words.map(([a,b,c],i)=>[a,c].join(' ').toLowerCase().includes(q)&&({All:true,Saved:s.book.includes(i),Learning:s.cards[i]&&!seen(i),Learned:seen(i),'This unit':ids().includes(i)})[filter]? `<div class="entry">${star(i)}${btn('<b>'+a+'</b><small>'+b+'</small>','word:'+i,'wordlink')}<span>${c}</span>${btn(icon('Sound')+'<span class="sr">Listen</span>','say:'+i,'round')}</div>`:'').join('')
 $('#list').innerHTML=found||'<article class="empty">'+icon('Words')+'<h3>'+(filter==='Saved'&&!q?'No saved words yet':'No matching words')+'</h3><p>'+(filter==='Saved'&&!q?'Tap a bookmark beside any word to keep it here.':'Try another spelling or clear your filters.')+'</p>'+btn('Show all words','clear-search','primary')+'</article>'
}
function settings(){return title('Settings')+account()+profile(s)+`<article><h3>Daily goal</h3><p>Each card rating, quiz answer, newly solved grammar exercise, new guided exercise, new situation step or first checkpoint pass earns 5 XP.</p><select id="goal" aria-label="Daily goal">${[5,10,15,20,30].map(n=>`<option value="${n}" ${s.goal===n?'selected':''}>${n} activities</option>`).join('')}</select></article><article><h3>Feedback</h3><label><input type="checkbox" id="effects" ${s.effects?'checked':''}> Chime and vibration when I reach my daily goal</label><p>On supported devices with motion enabled.</p></article><article><h3>Appearance</h3>${btn(s.dark?'Use light mode':'Use dark mode','theme')}</article><article><h3>Your progress</h3><p>Guest progress and notes stay in this browser. Export a backup before moving to another device or deployment.</p><div class="row">${btn('Export backup','export','primary')}${btn('Restore backup','import')}</div></article>`}
function start(m,items,rev=false,isExam=false){
 exam=isExam
 fromWords=page==='Words';if(fromWords)bankScroll=scrollY;mode=m;review=rev;page='Session';pos=0;wrong=[];reverse=false
 deck=items||(m===0?ids():shuffle(ids()))
 if(!items&&m===0){
 pos=s.pos[s.unit]||0
 if(pos===0&&ids().every(i=>s.cards[i])&&learned(s.unit)<20)deck=deck.filter(i=>!seen(i))
 }
 question();scrollTo(0,0)
}
function question(){
 flip=false;answered=false;usedHint=false
 if(mode===1&&pos<deck.length)choices=shuffle([deck[pos],...shuffle(range(20*Math.floor(deck[pos]/20),20).filter(i=>i!==deck[pos]&&words[i][2]!==words[deck[pos]][2])).slice(0,3)])
 render()
}
function session(){
 const parent=fromWords?'Words':review?'Review':'Practice'
 const back=btn('← '+parent,'page:'+parent,'link')
 const top=back+title(exam?'Weekly exam':modes[mode][1],mode>=4?selector():'')
 if(mode===4)return top+sample().slice(0,2).map(([name,text,de,en],i)=>`<article><small>RULE ${s.unit*2+i+1}</small><h2>${name}</h2><p>${text}</p><blockquote><b>${de}</b><p>${en}</p>${btn(icon('Sound')+' Listen','line:'+i)}</blockquote></article>`).join('')+'<h2>Exercises</h2><p>Enter the missing words or the full sentence. Check capitalization.</p>'+sample().slice(6).map(([prompt,answer],i)=>`<article><b>${prompt}</b><form data-n="${i}" class="row"><input aria-label="Answer ${i+1}" required autocomplete="off" autocapitalize="off"><button class="primary">Check</button></form>${btn('Show answer','show:'+i,'link')}<div id="f${i}" role="status">${s.solved.includes(s.unit*4+i)?'✓ Solved':''}</div></article>`).join('')
 if(mode===5)return top+'<p>Take one role, then switch and repeat.</p>'+sample().slice(2,6).map(([de,en],i)=>`<article class="bubble"><small>SPEAKER ${i%2?'B':'A'}</small><h3>${de}</h3>${btn(icon('Sound')+' Listen','line:'+(2+i))}<details><summary>Translation</summary>${en}</details></article>`).join('')+btn('Play both parts','both','primary')
 if(pos>=deck.length)return top+`<article class="finish"><img src="cheer.svg" alt=""><small>SESSION COMPLETE</small><h2>Geschafft!</h2><p>${mode===0?deck.length+(deck.length===1?' card reviewed':' cards reviewed'):(deck.length-wrong.length)+' / '+deck.length+' correct'}</p>${wrong.map(i=>'<p>'+words[i][0]+' · '+words[i][2]+'</p>').join('')}<div class="row">${wrong.length?btn('Retry mistakes','retry','primary'):''}${fromWords?btn('Return to words','page:Words','primary'):review?btn('Back to review','page:Review'):btn('Choose practice','page:Practice')}</div></article>`
 const id=deck[pos],[a,b,c]=words[id]
 const sound=btn(icon('Sound')+' Listen','say:'+id)+btn('Slow','slow:'+id)
 const prompt=mode===3?'Listen and type':mode===2||!mode&&reverse?c:a
 const card=`<div class="study"><div class="row spread"><small>${pos+1} / ${deck.length}</small>${!mode?btn(reverse?'EN → DE':'DE → EN','reverse','link'):''}${star(id)}</div>${bar(100*pos/deck.length)}<small class="study-label">${units[Math.floor(id/20)][0]}</small><h2 lang="de">${prompt}</h2>
 ${mode===0? `<p>${reverse&&!flip?'Translate to German':b}</p><div class="row center">${sound}</div>${flip?`<h3>${reverse?a:c}</h3><input id="note" maxlength="500" aria-label="Personal note" placeholder="Add a personal note…" value="${escapeText(s.notes[id]||'').replaceAll('"','&quot;')}">` :btn('Reveal answer'+icon('Arrow'),'flip','primary')}` :mode===1?`<div class="tiles">${choices.map(i=>btn(words[i][2],'pick:'+i,'choice')).join('')}</div>`:`<div class="row center">${mode===3?sound+btn('No audio? Show clue','hint','link'):''}</div><form class="row"><input required autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type in German" aria-label="German word"><button class="primary">Check</button></form><small>Include the article for nouns. Uppercase matters.</small>`}
 <div role="status" id="feedback"></div></div>`
 return top+card+(mode===0&&flip?`<div class="ratings">${['Again','Hard','Good','Easy','Mastered'].map((x,i)=>btn(x+'<small>'+(i?schedule(s.cards[id],i).interval+'d':'10 min')+'</small>','rate:'+i)).join('')}</div>`: '')
}
function grade(ok,picked){
 if(answered)return
 answered=true
 const id=deck[pos]
 if(!ok)wrong.push(id)
 if(mode===1)document.querySelectorAll('.choice').forEach((el,j)=>{
  if(choices[j]===id)el.classList.add('correct')
  else if(choices[j]===picked)el.classList.add('incorrect')
 })
 $('.study progress').value=100*(pos+1)/deck.length
 if(exam&&pos===deck.length-1){s.exams.unshift([Date.now(),deck.length-wrong.length]);s.exams=s.exams.slice(0,52)}
 record(s,mode,id,ok);award();$('.study').querySelectorAll('form button,.choice,input').forEach(e=>e.disabled=true)
 $('#feedback').innerHTML=`<p class="${ok?'ok':'bad'}">${ok?'✓ Richtig!':'Answer'} · ${words[id][0]} — ${words[id][2]}</p>${btn(pos===deck.length-1?'Results':'Next →','next','primary')}`
 $('#feedback button').focus({preventScroll:true});$('#feedback').scrollIntoView({block:'nearest'})
}
function next(){
 pos++
 if(mode===0&&!review&&deck.length===20){s.pos[s.unit]=pos%20;save()}
 question();scrollTo(0,0)
}
function toggle(a,x){if(a.includes(x))a.splice(a.indexOf(x),1);else a.push(x)}
function runWorkshop(act,value){
 if(!guided.handle(act,value,s,save,award))return
 page='Guided';render()
 if(!['tile','undo','help'].includes(act))scrollTo(0,0)
 const next=app.querySelector('[data-do="lab-next"]')
 if(next){next.focus({preventScroll:true});next.scrollIntoView({block:'nearest'})}
}
window.addEventListener('pagehide',guided.stop)
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-do]');if(!button)return
 const [act,val]=button.dataset.do.split(':'),i=Number(val),id=deck[pos]
 if(act.startsWith('lab-'))return runWorkshop(act.slice(4),i)
 if(page==='Guided'&&act!=='theme')guided.stop()
 if(['stats','setup','page','open','mode','next','rate','word','due','retry'].includes(act))window.speechSynthesis?.cancel()
 if(act.startsWith('cloud-'))return auth(act)
 switch(act){
 case 'scene':case 'checkpoint':
  window.speechSynthesis?.cancel()
  real.launch(s,i,act==='checkpoint');page='Lesson';render();scrollTo(0,0);return
 case 'example':return real.playExample(i)
 case 'ear':real.toggleAudio();render();return
 case 'listen':case 'listenSlow':return real.play(i,act==='listenSlow')
 case 'reply':real.answer(s,i,award,save);return showResponse()
 case 'forward':
  window.speechSynthesis?.cancel();real.advance();render();scrollTo(0,0);return
 case 'stats':page='Progress';render();scrollTo(0,0);return
 case 'setup':begin(s);page='Setup';render();scrollTo(0,0);return
 case 'pace':case 'assess':case 'response':case 'advance':case 'apply':{
  const result=setupAction(act,i)
  if(result){Object.assign(s,result,{planned:true});save();page='Home';toast('Your learning plan is ready')}
  render();if(act!=='pace')scrollTo(0,0)
  else document.querySelector('[data-do="pace:'+i+'"]')?.focus()
  return}
 case 'jump':{
  const el=$('#stop'+s.unit);el.open=true;el.scrollIntoView({block:'center'});el.querySelector('summary').focus({preventScroll:true});return}
 case 'rename':s.name=$('#nickname').value.trim();save();toast('Profile saved');break
 case 'avatar':s.avatar=i;s.name=$('#nickname').value.trim();save();break
 case 'skin':if(i===3&&!s.badges.includes(1))return;s.theme=i;s.name=$('#nickname').value.trim();save();break
 case 'clear-search':search='';filter='All';break
 case 'print':return window.print()
 case 'exam':return start(1,shuffle(units.flatMap((_,i)=>shuffle(range(i*20,20)).slice(0,2))),false,true)
 case 'weak':return start(0,weak(s),true)
 case 'page':{
 const returning=page==='Session'&&fromWords&&val==='Words'
 page=val;render();scrollTo(0,returning?bankScroll:0);return}
 case 'theme':s.dark=!s.dark;document.body.classList.toggle('dark',s.dark);save();header();if(page!=='Settings')return;break
 case 'open':s.unit=i;page='Practice';save();scrollTo(0,0);break
 case 'mode':return start(i)
 case 'word':return start(0,[i])
 case 'due':return start(0,due(s),true)
 case 'retry':return start(mode,wrong)
 case 'reverse':reverse=!reverse;flip=false;break
 case 'flip':flip=true;break
 case 'star':toggle(s.book,i);save();if(page==='Words')return list();button.outerHTML=star(i);toast(s.book.includes(i)?'Saved to your word bank':'Bookmark removed');return
 case 'rate':record(s,0,id,i>=2);s.cards[id]=schedule(s.cards[id],i);award();return next()
 case 'pick':return grade(i===id,i)
 case 'next':return next()
 case 'hint':{
 const [word,cue,meaning]=words[id]
 const article=/^(der|die|das) /.exec(word)
 button.replaceWith(document.createTextNode(meaning+' · '+(article?article[0]:'')+cue))
 usedHint=true;return}
 case 'say':return say(words[i][0])
 case 'slow':return say(words[i][0],.55)
 case 'line':return say(sample()[i][i<2?2:0].replace('•','. '))
 case 'both':return say(sample().slice(2,6).map(x=>x[0]).join(' '))
 case 'show':$('#f'+i).textContent='Model answer · '+sample()[i+6][1];return
 case 'export':{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));a.download='meister-'+day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);return}
 case 'import':$('#file').click();return
 }
 render()
})
function showResponse(){
 render()
 const next=app.querySelector('[data-do="forward"]')
 next?.focus({preventScroll:true});next?.scrollIntoView({block:'nearest'})
}
document.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.id==='reflect')return runWorkshop('finish')
 if(e.target.id==='guided'){
  const value=e.target.querySelector('input').value.trim()
  return value?runWorkshop('write',value):toast('Enter an answer first.')
 }
 const n=e.target.dataset.n,input=e.target.querySelector('input'),value=normalize(input.value)
 if(!value)return toast('Enter an answer first.')
 if(e.target.id==='write-real'){real.answer(s,value,award,save);return showResponse()}
 if(n==null){
 const target=normalize(words[deck[pos]][0])
 return grade(value===target||(mode===3&&!usedHint&&target.toLowerCase()==='sie'&&value.toLowerCase()==='sie'))
 }
 const id=4*s.unit+Number(n),ok=matchesExercise(...sample()[6+Number(n)],value)
 record(s,4,id,ok);if(ok&&!s.solved.includes(id)){s.solved.push(id);award()}else save()
 $('#f'+n).textContent=ok?'✓ Richtig!':'Try again or compare with the model answer. Check capitals.'
})
document.addEventListener('input',({target:t})=>{
 if(t.id==='search')list()
 if(t.id==='note'){s.notes[deck[pos]]=t.value;save()}
})
document.addEventListener('change',async({target:t})=>{
 if(t.id==='unit'){s.unit=+t.value;save();render();scrollTo(0,0)}
 if(t.id==='filter'){filter=t.value;list()}
 if(t.id==='goal'){s.goal=+t.value;save();toast('Daily goal updated')}
 if(t.id==='effects'){s.effects=t.checked;save();if(t.checked)celebrate(s)}
 if(t.dataset.day!=null){
  const opened=[...app.querySelectorAll('details[open]')].map(el=>el.id)
  toggle(s.done,+t.dataset.day);save()
  app.innerHTML=course()
  app.querySelectorAll('details').forEach(el=>el.open=opened.includes(el.id))
  app.querySelector('[data-day="'+t.dataset.day+'"]').focus({preventScroll:true})
  if(s.done.length===30){toast('All 30 steps complete!');celebrate(s)}
 }
 if(t.id==='file'&&t.files.length){
 try{
 if(t.files[0].size>2000000)throw Error()
 const data=restore(JSON.parse(await t.files[0].text()))
 if(await decide({title:'Restore your backup?',body:'This will replace your current progress and notes'+(storageKey()==='meister.v1'?' in this browser.':' on this account, including its cloud copy.'),yes:'Restore backup'})){s=data;unlock(s);local=true;save();render();toast(local?'Progress restored':'Restored for this session only')}
 }catch{toast('Invalid Meister backup. Progress unchanged.')}
 t.value=''
 }
})
document.body.classList.toggle('dark',s.dark);document.body.dataset.theme=s.theme
await connect(()=>s,data=>{
  localStorage.setItem(storageKey(),JSON.stringify(data))
  guided.stop();s=data;unlock(s);page=recovery()?'Settings':'Home';render()
})
setInterval(()=>{if((page==='Review'||page==='Home')&&!app.contains(document.activeElement))render()},30000)
render()

// A second tab may have advanced the same session or imported a backup.
window.addEventListener('storage',event=>{
 if(event.key!==storageKey()||!event.newValue||!local)return
 try{
  const updated=restore(JSON.parse(localStorage.getItem(storageKey())))
  const changed=updated.unit!==s.unit
  s=updated
  if(page==='Guided'){guided.stop();guided.handle('index',0,s,save,award);render();return}
  if(page==='Session'&&!changed){
   header()
   document.body.classList.toggle('dark',s.dark)
   if($('#note')&&document.activeElement!==$('#note'))$('#note').value=s.notes[deck[pos]]||''
   return
  }
  if(changed&&page==='Session'){page='Home';toast('Active unit changed in another tab.')}
  render()
 }catch{toast('Unable to load progress from another tab.')}
})

document.addEventListener('keydown',e=>{
 if(page!=='Session'||document.querySelector('dialog[open]')||e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.target.matches('input,textarea,select,button,[contenteditable]'))return
 let action
 if(mode===0&&!flip&&e.code==='Space')action='flip'
 if(mode===0&&flip&&/^[1-5]$/.test(e.key))action='rate:'+(Number(e.key)-1)
 if(mode===1&&!answered&&/^[1-4]$/.test(e.key))action='pick:'+choices[Number(e.key)-1]
 if(action){e.preventDefault();document.querySelector('[data-do="'+action+'"]')?.click()}
})
