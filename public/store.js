import {validTrack} from './engine.js'
import {firstDay} from './first-day.js'
import {enrich} from './growth.js'
export function day(offset=0){
 const d=new Date();d.setDate(d.getDate()+offset)
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
export function fresh(){return enrich({version:1,unit:0,goal:10,dark:false,book:[],cards:{},days:{},done:[],solved:[],notes:{},pos:{}})}
export function schedule(old,level,now=Date.now()){
 const days=[0,1,3,7,30][level],factor=level>=2?Math.max(1,(old?.interval||0)*2/days):1
 const interval=Math.min(180,Math.round(days*factor))
 return {level,interval,due:now+(interval*86400000||600000)}
}
export function due(s,now=Date.now()){
 return Object.keys(s.cards).map(Number).filter(i=>s.cards[i].due<=now).sort((a,b)=>s.cards[a].due-s.cards[b].due)
}
export function streak(s){
 let n=0,i=s.days[day()]?0:-1
 while(s.days[day(i--)])n++
 return n
}
export function restore(s){
 const id=(x,n=200)=>Number.isInteger(x)&&x>=0&&x<n
 const validKey=(k,n)=>String(+k)===k&&id(+k,n)
 const map=(obj,fn)=>obj&&Object.getPrototypeOf(obj)===Object.prototype&&Object.entries(obj).every(([k,v])=>fn(k,v))
 if(s?.version!==1||(firstDay.id in s&&!validTrack(s[firstDay.id],firstDay))||
 ('real' in s&&!map(s.real,(k,v)=>validKey(k,30)&&v&&id(v.step,5)&&id(v.level,5)&&Number.isSafeInteger(v.due)&&(v.step===4?v.due>0&&v.due<8640000000000000:v.due===0)))||
 ('checks' in s&&(!Array.isArray(s.checks)||!s.checks.every(n=>id(n,15)&&s.real?.[2*n]?.step===4&&s.real?.[2*n+1]?.step===4)||new Set(s.checks).size!==s.checks.length))||
 ['planned','effects'].some(k=>k in s&&typeof s[k]!=='boolean')||!id(s.unit,10)||![5,10,15,20,30].includes(s.goal)||typeof s.dark!=='boolean'||
 !['book','done','solved'].every((k,i)=>Array.isArray(s[k])&&s[k].every(x=>id(x,[200,30,40][i]))&&new Set(s[k]).size===s[k].length)||
 !map(s.cards,(k,v)=>validKey(k)&&id(v.level,5)&&id(v.interval,181)&&Number.isFinite(v.due)&&v.due>0&&v.due<8640000000000000)||
 !map(s.pos,(k,v)=>validKey(k,10)&&id(v,20))||!map(s.notes,(k,v)=>validKey(k)&&typeof v==='string'&&v.length<=500)||
 !map(s.days,(k,v)=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&id(v,1000000)&&v>0))throw Error('Invalid progress file')
 return enrich(s)
}
