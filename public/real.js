import {modules,scenes,focus} from './scenes.js'
import {icon,btn,bar,normalize,say,shuffle} from './ui.js'

const complete=(s,n)=>s.real?.[n]?.step===4
const passed=(s,n)=>s.checks?.includes(n)
const ready=(s,n)=>complete(s,n*2)&&complete(s,n*2+1)
const count=s=>scenes.filter((_,i)=>complete(s,i)).length
const active=s=>modules.findIndex((_,i)=>!passed(s,i))
export function dueScenes(s,now=Date.now()){
 return scenes.map((_,i)=>i).filter(i=>complete(s,i)&&s.real[i].due<=now).sort((a,b)=>s.real[a].due-s.real[b].due)
}
export function scheduleScene(previous,missed,now=Date.now()){
 const level=missed?0:Math.min(4,(previous?.level??0)+1)
 return {step:4,level,due:now+[10/1440,1,3,7,21][level]*86400000}
}
export function invitation(s){
 const n=active(s),due=dueScenes(s),next=n<0?0:n*2+Number(complete(s,n*2))
 const label=due.length?'Review · '+scenes[due[0]][0][0]:n<0?'All checkpoints passed':ready(s,n)?modules[n]+' checkpoint':scenes[next][0][0]
 return btn('<i>'+icon('Talk')+'</i><span><small>REAL-LIFE GERMAN · '+count(s)+'/30</small><b>'+label+'</b></span>'+icon('Arrow'),due.length?'scene:'+due[0]:'page:Real','real-link')
}
function example(i){
 const [name,explanation,de,en]=focus[i]
 return '<div class="example"><small>LANGUAGE FOCUS</small><h3>'+name+'</h3><p>'+explanation+'</p><b lang="de">'+de+'</b><p>'+en+'</p>'+btn(icon('Sound')+' Listen','example:'+i,'link')+'</div>'
}
export function playExample(i){say(focus[i][2])}
export function directory(s){
 const n=active(s),due=dueScenes(s)
 return btn('← Course','page:Course','link')+'<h1>Real-life German</h1><section class="route-head"><small class="study-label">A1 · SPEAK, READ & WRITE</small><h2>'+count(s)+' of 30 situations</h2>'+bar(count(s)/30*100)+'<p>'+(s.checks?.length||0)+' of 15 checkpoints passed. Try saying each reply before you choose it.</p>'+
 (due.length?btn('Review '+due.length+' due · Start now','scene:'+due[0],'primary'):'')+'</section>'+
 modules.map((name,i)=>'<details class="chapter" '+(n===i?'open':'')+'><summary><small>'+(passed(s,i)?'✓ PASSED':'MODULE '+String(i+1).padStart(2,'0'))+'</small><b>'+name+'</b></summary>'+example(i)+
 [2*i,2*i+1].map(j=>btn('<span><b>'+scenes[j][0][0]+'</b><small>'+scenes[j][0][1]+'</small></span><strong>'+(complete(s,j)?due.includes(j)?'Review':'✓':(s.real?.[j]?.step||0)+'/4')+'</strong>','scene:'+j,'scenario')).join('')+
 (ready(s,i)?btn(passed(s,i)?'Repeat checkpoint':'Take checkpoint','checkpoint:'+i,'primary'):'<small>Finish both situations to unlock the checkpoint.</small>')+'</details>').join('')
}
let id,step,exam,feedback,missed,choices,finished,ear=false
export function toggleAudio(){ear=!ear}
const sound=(line,slow=false)=>btn(icon('Sound')+(slow?'Slow':'Listen'),(slow?'listenSlow:':'listen:')+line,'link')
const full=(sentence,word)=>sentence.replace('___',word)
const equal=(a,b)=>normalize(a)===normalize(b)
export function fits(text,scene){
 const [,sentence,answer]=scene[4]
 return equal(text,answer)||equal(text,full(sentence,answer))
}
function choose(){choices=shuffle([0,1]);feedback=null}
export function launch(s,n,isExam=false){
 exam=isExam;id=n;finished=false
 const last=s.real?.[id]
 step=exam||complete(s,id)?0:last?.step||0
 missed=!exam&&step>0&&last.level===0
 choose()
}
function sceneId(){return exam?id*2+step:id}
export function play(line,slow){
 const scene=scenes[sceneId()]
 say(line===0?scene[3][0]:line===5?full(scene[4][1],scene[4][2]):scene[Math.ceil(line/2)][line%2?0:2],slow ? .58 : .86)
}
export function answer(s,value,award,save){
 if(feedback||finished)return
 const scene=scenes[sceneId()],turn=scene[step+1],ok=exam?equal(value,scene[1][2]):step===3?fits(value,scene):value===0
 const model=exam?scene[1][2]:step===3?full(scene[4][1],scene[4][2]):turn[2]
 feedback={ok,model,hint:exam?scene[1][5]:step===3?'Compare the spelling and capital letters. Say the complete sentence aloud.':step===2?turn[4]:turn[5]}
 if(!ok){
  missed=true
  if(!exam&&!complete(s,id)&&!(s.real?.[id]?.step>step)){
   s.real??={};s.real[id]={step,level:0,due:0};save()
  }
  return
 }
 if(exam){
  if(step===1&&!passed(s,id)){s.checks??=[];s.checks.push(id);award()}
  return
 }
 s.real??={}
 const old=s.real[id],first=!complete(s,id),due=old?.due<=Date.now()
 if(first&&old?.step>step)return
 if(first||step===3&&(due||missed)){
  s.real[id]=step===3?scheduleScene(old,missed):{step:step+1,level:missed?0:1,due:0}
  if(first)award()
  else save()
 }
}
export function advance(){
 if(!feedback)return
 if(feedback.ok)step++
 finished=step===(exam?2:4)
 choose()
}
function writing(label){
 return '<form id="write-real"><input aria-label="German answer" required autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="'+label+'"><button class="primary">Check</button></form>'
}
function result(s){
 const m=exam?id:Math.floor(id/2)
 const next=dueScenes(s).find(x=>x!==id)
 const action=exam?(m<14?btn('Next module','scene:'+(m*2+2),'primary'):''):next!=null?btn('Review another','scene:'+next,'primary'):ready(s,m)?btn('Take checkpoint','checkpoint:'+m,'primary'):btn('Next situation','scene:'+(id%2?id-1:id+1),'primary')
 return '<article class="finish"><img src="cheer.svg" alt=""><small>'+modules[m]+'</small><h2>'+(exam?'Checkpoint passed!':'Geschafft!')+'</h2><p>'+(exam?'You wrote both replies.':scenes[id][0][0]+' · Review '+new Date(s.real[id].due).toLocaleString())+'</p>'+(exam?'<div class="example"><b>Now try it without a script</b><p>'+focus[m][4]+'</p></div>':'')+'<div class="row">'+action+btn('All modules','page:Real')+'</div></article>'
}
export function lesson(s){
 const back=btn('← All modules','page:Real','link')
 if(finished)return back+result(s)
 const scene=scenes[sceneId()],turn=scene[step+1],kind=exam?'Checkpoint':step<2?'Conversation':step===2?'Reading':'Writing'
 const head=back+'<article class="script"><small class="study-label">'+kind+' · '+(step+1)+' / '+(exam?2:4)+'</small>'+bar(step*100/(exam?2:4))+'<h2>'+scene[0][0]+'</h2>'
 let task=''
 if(exam)task='<p>Write the exact German reply from the conversation. Use the recording if needed.</p><blockquote>'+scene[1][3]+'</blockquote>'+sound(2)+sound(2,true)
 else if(step<2)task='<p>'+scene[0][1]+'</p><div class="cue"><div class="row spread"><small>YOUR PARTNER</small>'+btn(ear?'Show German':'Listen first','ear','link')+'</div>'+(ear?'':'<h3 lang="de">'+turn[0]+'</h3>')+sound(step*2+1)+sound(step*2+1,true)+'<details><summary>Translation</summary>'+(ear?turn[0]+' · ':'')+turn[1]+'</details></div><p>Say your reply, then choose it.</p>'
 else if(step===2)task='<blockquote lang="de">'+turn[0]+'</blockquote>'+sound(0)+'<p>'+turn[1]+'</p>'
 else task='<p>'+turn[0]+'. Write the missing word or the whole sentence.</p><blockquote lang="de">'+turn[1]+'</blockquote>'
 if(feedback){
  const {ok,model,hint}=feedback
  task+='<section role="status" class="response '+(ok?'right':'again')+'"><b>'+(ok?'✓ Richtig!':'Try again')+'</b><h3>'+model+'</h3>'+
  (!exam&&step<2?turn[3]+sound(2*step+2):exam?sound(2):step===3?sound(5):'')+'<p>'+hint+'</p></section>'+btn(!ok?'Try again':step===(exam?1:3)?'Finish':'Continue '+icon('Arrow'),'forward','primary')
 }else if(exam||step===3)task+=writing(exam?'Write the reply':'Missing word or sentence')
 else task+=choices.map(x=>btn(turn[x===0?2:step===2?3:4],'reply:'+x,'option')).join('')
 return head+task+'</article>'
}
