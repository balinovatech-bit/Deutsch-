// Content and scoring are independent of the browser. Persist stable lesson and item keys.
export const dayMs=86400000
export const clean=x=>x.normalize('NFC').trim().replace(/[.,?!…]/g,' ').replace(/\s+/g,' ').trim().replaceAll('ß','ss')
export function questions(l){
 const [gap,g,...gs]=l.gap,[read,r,a,b,c,hint]=l.read,[chat,line,y,n,m,why]=l.chat
 const items=l.words.map(([word,en],i)=>{
  const options=[en,...[1,3].map(j=>l.words[(i+j)%l.words.length][1])]
  return i%2===0?{kind:'Meaning',prompt:word,answer:en,options,tip:word+' means “'+en+'”.',audio:word}
  :{kind:'Recall',prompt:en,answer:word,tip:'Recall the complete entry, including the article for a noun.'}
 })
 return [...items,
  {kind:'Grammar',prompt:gap,answer:g,options:[g,...gs.slice(0,2)],tip:gs[2]},
  {kind:'Listening',prompt:'Play the audio and type what you hear.',audio:l.audio[0],answer:l.audio[0],tip:l.audio[1]},
  {kind:'Reading',text:read,prompt:r,answer:a,options:[a,b,c],tip:hint},
  {kind:'Word order',prompt:l.build[0],answer:l.build[1],tokens:clean(l.build[1]).split(' '),tip:l.rule[3]},
  {kind:'Conversation',prompt:chat,text:line,audio:line,answer:y,options:[y,n,m],tip:why},
  {kind:'Writing',prompt:l.write[0],answer:l.write[1],tip:l.write[2]}
 ]
}
export function feedback(q,input){
 const want=clean(q.answer),got=clean(input)
 if(got===want)return {ok:true,tip:q.tip}
 if(got.toLowerCase()===want.toLowerCase())return {ok:false,tip:'Check capitals. German nouns and the first word of a sentence start with a capital letter.'}
 if(/^(der|die|das) /.test(want)&&got.replace(/^(der|die|das) /,'')===want.slice(4))return {ok:false,tip:'You have the noun. Use its article '+want.slice(0,3)+' as well.'}
 return {ok:false,tip:q.tip}
}
export function blank(){return {marks:[],spoken:false}}
export const score=p=>p.marks.filter(x=>x===1).length
export const completed=p=>p.marks.length===12&&p.marks.every(x=>x>0)&&p.spoken
export function validTrack(track,mod){
 const entries=(obj,limit,test)=>obj&&Object.getPrototypeOf(obj)===Object.prototype&&Object.entries(obj).every(([k,v])=>Number.isInteger(+k)&&String(+k)===k&&+k>=0&&+k<limit&&v&&test(v))
 return track&&entries(track.lessons,mod.lessons.length,p=>typeof p.spoken==='boolean'&&Array.isArray(p.marks)&&p.marks.length<=12&&p.marks.every((x,i)=>x===1||x===2||x===-1&&i===p.marks.length-1)&&(!p.spoken||completed(p)))&&
 entries(track.words,mod.lessons.length*6,w=>Number.isSafeInteger(w.due)&&w.due>0&&w.due<8640000000000000&&Number.isInteger(w.level)&&w.level>=0&&w.level<=4)
}
export function recordAnswer(track,index,k,ok,helped,now=Date.now()){
 const p=track.lessons[index]??=blank()
 if(p.marks[k]>0||k!==p.marks.filter(v=>v>0).length)return false
 const first=!p.marks[k]&&!helped
 p.marks[k]=ok?(first?1:2):-1
 if(ok&&k<6)track.words[index*6+k]={level:0,due:now+(first?dayMs:600000)}
 return ok
}
export function reviewWord(w,ok,now=Date.now()){
 const level=ok?Math.min(w.level+1,4):0
 return {level,due:now+(ok?[0,3,7,14,30][level]*dayMs:600000)}
}
export function dueWords(track,now=Date.now()){
 return Object.keys(track.words).map(Number).filter(id=>track.words[id].due<=now).sort((a,b)=>track.words[a].due-track.words[b].due)
}
