import test from 'node:test'
import assert from 'node:assert/strict'
import {firstDay as mod} from './public/first-day.js'
import {blank,questions,feedback,recordAnswer,reviewWord,score,dueWords,dayMs,completed} from './public/engine.js'
import {fresh,restore} from './public/store.js'
import * as lab from './public/workshop.js'

test('guided course has 60 distinct entries, 120 graded tasks and ten speaking rubrics',()=>{
 assert.equal(mod.lessons.length,10)
 assert.equal(new Set(mod.lessons.flatMap(l=>l.words.map(w=>w[0].toLowerCase()))).size,60)
 for(const l of mod.lessons){
  assert.equal(l.speak.length,4)
  assert.equal(l.words.length,6)
  assert.equal(questions(l).length,12)
  for(const q of questions(l)){
   assert.ok(q.tip&&q.prompt&&q.answer)
   assert.ok(feedback(q,q.answer).ok)
   assert.ok(!feedback(q,'???').ok)
   if(q.options){
    assert.equal(q.options.length,3)
    assert.deepEqual(q.options.filter(o=>feedback(q,o).ok),[q.answer])
   }
   if(q.tokens)assert.ok(feedback(q,q.tokens.join(' ')).ok)
  }
 }
})
test('first try, retry, help and delayed recall stay distinct across save and restore',()=>{
 const t={lessons:{},words:{}}
 assert.equal(recordAnswer(t,0,0,false,false,1),false)
 assert.equal(recordAnswer(t,0,0,true,false,1),true)
 assert.equal(recordAnswer(t,0,0,true,false,1),false)
 recordAnswer(t,0,1,true,true,1);recordAnswer(t,0,2,true,false,1)
 assert.equal(score(t.lessons[0]),1)
 assert.deepEqual(dueWords(t,600001),[0,1])
 assert.deepEqual(dueWords(t,dayMs+1),[0,1,2])
 assert.equal(reviewWord(t.words[0],true,100).due,100+dayMs*3)
 assert.equal(reviewWord(t.words[1],false,100).due,600100)
 const s={...fresh(),[mod.id]:t}
 assert.deepEqual(restore(JSON.parse(JSON.stringify(s)))[mod.id],t)
 t.lessons[0].spoken=true;assert.throws(()=>restore(s))
 t.lessons[0]=blank();t.words[0].level=-2;assert.throws(()=>restore(s))
})
test('all ten lesson sessions can finish without duplicate credit',()=>{
 const s=fresh()
 let credits=0
 const run=(a,n)=>lab.handle(a,n,s,()=>{},()=>credits++)
 globalThis.window={}
 try{
 for(let pass=0;pass<2;pass++)mod.lessons.forEach((l,i)=>{
  run('open',i);run('start')
  for(const q of questions(l)){
   assert.ok(lab.view(s).includes(q.kind))
   run('write',q.answer)
   assert.match(lab.view(s),/Richtig/)
   run('next')
  }
  assert.match(lab.view(s),/SELF-CHECK/)
  run('finish')
  assert.ok(completed(restore(s)[mod.id].lessons[i]))
 })
 assert.equal(credits,120)
 }finally{delete globalThis.window}
})
