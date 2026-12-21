import {day,streak,due} from './store.js'
import {words,units} from './course.js'
import {escapeText,btn,bar,range,icon} from './ui.js'

export const avatars=['🐱','🦊','🐼','🐸','🦉','🐻']
export const themes=['Forest','Ocean','Plum','Amber']
export function enrich(s){
 s.name??='';s.avatar??=0;s.theme??=0;s.log??=[];s.misses??={};s.badges??=[];s.exams??=[]
 const index=(n,max)=>Number.isInteger(n)&&n>=0&&n<max
 if(!Array.isArray(s.exams)||s.exams.length>52||s.exams.some(e=>!Array.isArray(e)||e.length!==2||!index(e[0],8640000000000000)||!index(e[1],21))||typeof s.name!=='string'||s.name.length>26||!index(s.avatar,6)||!index(s.theme,4)||
 !Array.isArray(s.log)||s.log.length>1200||s.log.some(e=>!Array.isArray(e)||e.length!==4||!index(e[0],8640000000000000)||!index(e[1],5)||!index(e[2],e[1]===4?40:200)||typeof e[3]!=='boolean')||
 !Array.isArray(s.badges)||s.badges.length>8||s.badges.some(n=>!index(n,8))||
 Object.getPrototypeOf(s.misses)!==Object.prototype||Object.entries(s.misses).some(([k,v])=>String(+k)!==k||!index(+k,200)||!index(v,1000000)))throw Error('Invalid learning history')
 return s
}
const labels=['Recall','Quiz','Spelling','Listening','Grammar']
export function record(s,m,id,ok){
 s.log.unshift([Date.now(),m,id,ok]);s.log.length=Math.min(1200,s.log.length)
 if(m!==4){
  if(!ok)s.misses[id]=(s.misses[id]||0)+1
  else if(s.misses[id])delete s.misses[id]
 }
}
export function weak(s){return Object.keys(s.misses).map(Number).sort((a,b)=>s.misses[b]-s.misses[a])}
export const total=s=>Object.values(s.days).reduce((a,b)=>a+b,0)
export function badges(s){
 const learned=Object.values(s.cards).filter(x=>x.level>=2).length
 return [['🌱','First steps',total(s),1,'activity'],['📚','Word collector',learned,20,'words learned'],['🔥','On a roll',streak(s),3,'days in a row'],['🎧','All ears',s.log.filter(e=>e[1]===3&&e[3]).length,10,'listening wins'],['✍️','Grammar guide',s.solved.length,40,'exercises'],['🌳','Growing strong',learned,100,'words learned'],['🏆','Full course',learned,200,'words learned'],['⭐','Seven sunrises',streak(s),7,'days in a row']]
}
export function unlock(s){
 const earned=[]
 badges(s).forEach(([,name,n,target],i)=>{if(n>=target&&!s.badges.includes(i)){s.badges.push(i);earned.push(name)}})
 return earned
}
export function quest(s){
 const m=1+Math.floor(Date.parse(day())/86400000)%3
 const n=new Set(s.log.filter(([t,k,,ok])=>t>=new Date(day()+'T00:00').getTime()&&m===k&&ok).map(e=>e[2])).size
 return `<article class="quest"><small>DAILY CHALLENGE</small><h3>${labels[m]} · ${Math.min(n,5)}/5</h3>${bar(n*20)}<p>${n>=5?'Complete! Come back tomorrow.':'Get five different words right today.'}</p>${btn(n>=5?'View rewards →':'Start challenge →',n>=5?'page:Progress':'mode:'+m,'link')}</article>`
}
export function garden(s){
 const level=Math.floor(total(s)/20)+1
 return btn(`<span class="garden-art">${['🌱','🌿','🌷','🌻','🌳'][Math.min(4,level-1)]}</span><span><b>Level ${level} · My garden</b>${bar(total(s)%20*5)}<small>${100-total(s)%20*5} XP to level ${level+1}</small></span><strong>🏅 ${s.badges.length}/8</strong>${icon('Arrow')}`,'page:Progress','garden')
}
export function recommendations(s){
 const w=weak(s),d=due(s)
 return `<article><h3>Suggested practice</h3><p>${d.length} due for review · ${w.length} words to revisit</p><div class="row">${d.length?btn('Review due cards','due','primary'):''}${w.length?btn('Retry mistakes','weak','primary'):''}${!w.length&&!d.length?btn('Continue this unit','page:Practice','link'):''}</div>${w.slice(0,6).map(i=>btn(escapeText(words[i][0])+' × '+s.misses[i],'word:'+i,'chip')).join('')}</article>`
}
export function report(s,profileCard=""){
 const dates=range(-6,7).map(i=>day(i)),events=s.log.filter(e=>e[0]>=new Date(dates[0]+'T00:00').getTime()),attempts=events.filter(e=>e[1]!==0)
 const accuracy=a=>a.length?Math.round(a.filter(e=>e[3]).length/a.length*100)+'%':'—'
 const count=dates.reduce((n,k)=>n+(s.days[k]||0),0)
 const mastered=Object.values(s.cards).filter(c=>c.level===4).length
 return `<h1>My progress</h1>${profileCard}${garden(s)}<article><h3>Last seven days</h3><div class="stats">${[[count,'Activities'],[count*5,'XP'],[accuracy(attempts),'Accuracy']].map(([a,b])=>'<div><strong>'+a+'</strong><small>'+b+'</small></div>').join('')}</div>
 ${labels.slice(1).map((label,i)=>{const a=attempts.filter(e=>e[1]===i+1);return '<div class="row spread metric">'+label+'<small>'+a.length+' attempts · '+accuracy(a)+'</small></div>'}).join('')}
 <small>Accuracy uses graded answers since tracking began. History keeps the latest 1,200 attempts.</small></article>
 ${recommendations(s)}
 <article><h3>Vocabulary mastery</h3>${['Again','Hard','Good','Easy','Mastered'].map((l,i)=>{const n=Object.values(s.cards).filter(c=>c.level===i).length;return '<div class="row spread">'+l+'<b>'+n+'</b></div>'+bar(n/2)}).join('')}<small>${200-Object.keys(s.cards).length} unseen · ${mastered} self-rated mastered</small></article>
 <article><h3>Weekly exam</h3><p>20 words across all ten units. Try once a week and compare scores.</p>${btn('Start exam','exam','primary')}${s.exams.slice(0,4).map(([time,score])=>'<p>'+new Date(time).toLocaleDateString()+' · '+score+'/20</p>').join('')}</article>
 <h2>Achievements</h2><section class="tiles">${badges(s).map(([emoji,name,n,goal,label],i)=>`<article class="badge ${s.badges.includes(i)?'earned':''}"><span>${emoji}</span><b>${name}</b><small>${s.badges.includes(i)?'Unlocked ✓':Math.min(n,goal)+' / '+goal+' '+label}</small></article>`).join('')}</section>
 ${s.badges.includes(6)&&s.badges.includes(4)?btn('Print achievement certificate','print','primary')+'<section class="certificate"><h1>Deutsch Meister</h1><h2>'+escapeText(s.name||'Learner')+'</h2><p>Personal achievement · 200 words learned and 40 grammar exercises solved</p><small>Self-study record · '+day()+'</small></section>':'<p>Learn 200 words and solve all 40 exercises to unlock a printable self-study certificate.</p>'}
 <h2>Recent activity</h2>${s.log.slice(0,20).map(([t,m,id,ok])=>`<div class="entry"><b>${ok?'✓':'↻'} ${m===4?units[Math.floor(id/4)][0]:words[id][0]}</b><small>${labels[m]} · ${new Date(t).toLocaleString()}</small></div>`).join('')||'<p>Your next study session will appear here.</p>'}`
}
export function profile(s){
 return `<article><h3>My profile</h3><div class="row"><input id="nickname" aria-label="Display name" maxlength="26" placeholder="Display name" value="${escapeText(s.name).replaceAll('"','&quot;')}">${btn('Save name','rename','primary')}</div><div class="row avatars">${avatars.map((x,i)=>btn(x,'avatar:'+i,i===s.avatar?'active':'')).join('')}</div><h3>Colour theme</h3><div class="row">${themes.map((x,i)=>i===3&&!s.badges.includes(1)?'<small>Amber unlocks at 20 learned words.</small>':btn(x,'skin:'+i,i===s.theme?'active':'')).join('')}</div></article>`
}
