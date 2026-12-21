import test from 'node:test'
import assert from 'node:assert/strict'
import {units,words} from './public/course.js'
import {fresh,restore,day,streak,due,schedule} from './public/store.js'
test('course complete',()=>{
 assert.equal(units.length,10)
 assert.equal(new Set(words.map(w=>w[0])).size,200)
 for(const [,w,l] of units){
 assert.equal(w.length,20)
 assert.equal(l.length,10)
 for(const row of [...w,...l])assert(row.every(Boolean))
 }
})
test('ratings and review order',()=>{
 const s=fresh()
 s.cards[1]=schedule(null,0,0)
 s.cards[2]=schedule(null,2,0)
 assert.deepEqual(due(s,599999),[])
 assert.deepEqual(due(s,600000),[1])
 assert.deepEqual(due(s,3*86400000),[1,2])
 assert.equal(schedule(s.cards[2],2).interval,6)
 assert.equal(schedule(s.cards[2],0).interval,0)
})
test('streak across yesterday and gap',()=>{
 const s=fresh()
 s.days[day(-1)]=3;s.days[day(-3)]=1
 assert.equal(streak(s),1)
 s.days[day()]=1
 assert.equal(streak(s),2)
})
test('backup roundtrip and damaged backup rejection',()=>{
 let s=fresh();s.cards[0]=schedule(null,3);s.notes[0]='practice'
 assert.deepEqual(restore(JSON.parse(JSON.stringify(s))),s)
 assert.throws(()=>restore({...s,unit:12}))
 assert.throws(()=>restore({...s,cards:{1:{due:'invalid'}}}))
})
import {matchesExercise,normalize} from './public/ui.js'
test('all 40 model answers, full sentences, capitalization and split verbs',()=>{
 for(const [,,lesson] of units)for(const [q,a] of lesson.slice(6)){
 assert(matchesExercise(q,a,normalize(a)))
 assert(!matchesExercise(q,a,''))
 }
 assert(matchesExercise('Ich ___ aus Indien. (kommen)','komme',normalize('Ich komme aus Indien!')))
 assert(matchesExercise('Ich ___ früh ___. (aufstehen)','stehe … auf',normalize('Ich stehe früh auf.')))
 assert(!matchesExercise('Ich ___ aus Indien. (kommen)','komme','Ich kommst aus Indien'))
})
test('malformed card keys cannot create broken review queues',()=>{
 const s=fresh()
 s.cards['00']=schedule(null,1)
 assert.throws(()=>restore(s))
})
import {record,unlock,weak} from './public/growth.js'
test('existing backups, mistakes and permanent achievements',()=>{
 const old=fresh();delete old.log;delete old.badges
 old.days[day()]=10
 const s=restore(old)
 record(s,1,2,false);assert.deepEqual(weak(s),[2])
 record(s,2,2,true);assert.deepEqual(weak(s),[])
 assert.deepEqual(unlock(s),['First steps']);assert.deepEqual(unlock(s),[])
 assert.throws(()=>restore({...s,log:[[1,1,202,true]]}))
})
