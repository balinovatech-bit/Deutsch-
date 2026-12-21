import {units} from './course.js'
import {icon,btn,bar,escapeText,shuffle} from './ui.js'
import {day,due,streak} from './store.js'
import {weak,avatars} from './growth.js'

const check=[
 ['Ich ___ Mia.','heiße','heißt','heißen','With ich, heißen becomes heiße.'],
 ['___ wohnst du? — In Berlin.','Wo','Wer','Wie','Wo asks where someone lives.'],
 ['Das ist ___ Bruder.','mein','meine','meinen','Bruder is masculine and is in the nominative here.'],
 ['Ich möchte ___ Kaffee.','einen','ein','eine','Kaffee is masculine. The direct object takes einen.'],
 ['Morgen ___ wir ins Kino.','gehen','gehe','geht','The verb comes second, after Morgen.'],
 ['Ich ___ um sieben Uhr auf.','stehe','aufstehe','steht','In a main clause, aufstehen splits into stehe … auf.'],
 ['Ich fahre mit ___ Bus.','dem','den','der','Mit takes the dative. Der Bus becomes dem Bus.'],
 ['Wie viel ___ die Schuhe?','kosten','kostet','koste','Schuhe is plural, so use kosten.'],
 ['Ich bleibe zu Hause, weil ich müde ___.','bin','ist','bist','After weil, put the verb at the end. Ich takes bin.']
]
let answers=[],order=[],goal,unit
export function begin(s){
 answers=[];order=[];goal=s.goal;unit=s.unit
}
export function setupAction(act,i){
 if(act==='pace')goal=i
 if(act==='assess'){answers=[];order=shuffle([1,2,3])}
 if(act==='response'&&answers.length<check.length&&order?.length){
  answers.push(i);order=[]
  if(answers.length===check.length){
   const first=answers.findIndex(a=>a!==1)
   unit=first<0?9:first
  }
 }
 if(act==='advance')order=answers.length===check.length?null:shuffle([1,2,3])
 if(act==='apply')return {goal,unit}
}
export function setup(){
 const back=btn('← Home','page:Home','link')
 const n=answers.length,asking=order?.length>0
 if(asking||n>0&&order){
  const k=asking?n:n-1,q=check[k]
  return back+'<article class="welcome-plan"><small class="study-label">A1 CHECK · '+(k+1)+' / 9</small>'+bar(n/9*100)+'<h2 lang="de">'+q[0]+'</h2>'+
   (asking?order.map(i=>btn(q[i],'response:'+i,'option')).join('')+btn('I’m not sure','response:0','link'):
   '<div role="status"><b>'+(answers[k]===1?'Richtig!':'Answer · '+q[1])+'</b><p>'+q[4]+'</p></div>'+btn('Next '+icon('Arrow'),'advance','primary'))+'</article>'
 }
 return back+'<article class="welcome-plan"><img src="cat.svg" alt=""><small class="study-label">YOUR LEARNING PLAN</small><h2>'+(n?'Your starting point':'Find your pace')+'</h2>'+
 (n?'<p>'+answers.filter(x=>x===1).length+' of 9 correct. '+(unit===9?'Try the last unit.':'Start with the first topic to review. '+check[unit][4])+'</p><b>Unit '+(unit+1)+' · '+units[unit][0]+'</b>':
 '<p>Start in Unit '+(unit+1)+' or take a short grammar check to find a starting point. Your saved work stays intact.</p>'+btn('Take the 9-question check','assess'))+
 '<h3>Daily goal</h3><div class="pace">'+[5,10,15,20,30].map(x=>'<button data-do="pace:'+x+'" aria-pressed="'+(x===goal)+'" class="'+(x===goal?'active':'')+'">'+x+'</button>').join('')+'</div><p>'+goal+' activities a day · '+goal*5+' XP</p>'+btn('Save plan '+icon('Arrow'),'apply','primary')+'</article>'
}
export function plan(s){
 const left=Math.max(0,s.goal-(s.days[day()]||0)),reviews=due(s).length,missed=weak(s).length
 const solved=s.solved.filter(x=>Math.floor(x/4)===s.unit).length
 const row=(ic,name,detail,action,tone)=>btn('<i class="tone'+tone+'">'+icon(ic)+'</i><span><b>'+name+'</b><small>'+detail+'</small></span>'+icon('Arrow'),action,'task')
 return '<section class="plan"><div class="row spread"><h2>Today’s plan</h2>'+btn(s.planned?'Edit plan':'Personalize','setup','link')+'</div>'+
 '<small>'+(left?left+' activities left · '+s.goal+' daily target':'✓ Daily goal reached. Extra practice is optional.')+'</small>'+bar((1-left/s.goal)*100)+
 (reviews?row('Review','Recall due words',reviews+' ready for review','due',2):missed?row('Review','Revisit mistakes',missed+' to try again','weak',2):'')+
 (solved<4?row('Course',units[s.unit][2][0][0],solved+' of 4 grammar exercises solved','mode:4',1):row('Quiz','Check your recall','Take the unit quiz','mode:1',1))+
 row('Talk','Speak out loud','Listen and take a role','mode:5',3)+'</section>'
}
export function path(s,learned){
 const steps=['Cards 1–10 and rule one','Cards 11–20, rule two and dialogue','Quiz and grammar exercises']
 return '<h1>Learning path</h1><section class="route-head"><small class="study-label">GERMAN · A1</small><h2>'+s.done.length+' of 30 steps complete</h2>'+bar(s.done.length/30*100)+'<p>Open any unit. Tick each step when you finish it.</p>'+btn('Jump to Unit '+(s.unit+1),'jump','link')+'</section><div class="trail">'+units.map(([name,,content],i)=>{
 const count=steps.filter((_,j)=>s.done.includes(3*i+j)).length
 return '<details id="stop'+i+'" class="'+(count===3?'passed ':'')+(s.unit===i?'current':'')+'" '+(i===s.unit?'open':'')+'><summary><i>'+(count===3?'✓':i+1)+'</i><span><small>UNIT '+(i+1)+(s.unit===i?' · CURRENT':'')+' · '+count+'/3 steps</small><b>'+name+'</b></span>'+icon('Arrow')+'</summary><div class="stage"><small>'+learned(i)+'/20 words learned · '+escapeText(content[0][0])+' &amp; '+escapeText(content[1][0])+'</small>'+steps.map((x,j)=>'<label><input type="checkbox" data-day="'+(3*i+j)+'" '+(s.done.includes(3*i+j)?'checked':'')+'>'+x+'</label>').join('')+btn('Practice this unit '+icon('Arrow'),'open:'+i,'primary')+'</div></details>'
 }).join('')+'</div>'
}
export function identity(s,xp){
 return '<section class="identity"><div class="row"><i>'+(s.avatar?avatars[s.avatar]:'<img src="cat.svg" alt="">')+'</i><div><small class="study-label">GERMAN · A1</small><h2>'+escapeText(s.name||'Learner')+'</h2></div></div><div class="stats">'+[[xp,'Total XP'],[streak(s),'Day streak'],[s.badges.length+'/8','Badges']].map(([n,l])=>'<div><strong>'+n+'</strong><small>'+l+'</small></div>').join('')+'</div>'+btn('Personalize plan','setup','link')+'</section>'
}
export function celebrate(s){
 if(!s.effects||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 navigator.vibrate?.(25)
 try{
  const c=new AudioContext(),g=c.createGain()
  g.gain.value=.035;g.connect(c.destination)
  ;[523,659,784].forEach((f,i)=>{
   const tone=c.createOscillator()
   tone.frequency.value=f;tone.connect(g)
   tone.start(c.currentTime+i*.1);tone.stop(c.currentTime+i*.1+.12)
  })
  setTimeout(()=>c.close(),600)
 }catch{}
}
