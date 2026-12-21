import test from 'node:test'
import assert from 'node:assert/strict'
import {scenes,modules} from './public/scenes.js'
import {fresh,restore} from './public/store.js'
import {launch,lesson,answer,advance,scheduleScene,dueScenes,fits} from './public/real.js'

test('all conversations, readings, writing prompts and checkpoints',()=>{
 let s=fresh(),xp=0
 const respond=value=>{answer(s,value,()=>xp+=5,()=>{});assert.match(lesson(s),/Richtig/);advance()}
 assert.equal(scenes.length,2*modules.length)
 scenes.forEach((scene,i)=>{
  assert.deepEqual(scene.map(row=>row.length),[2,6,6,5,4])
  for(const line of scene)assert.ok(line.every(Boolean))
  for(const row of scene.slice(1,3))assert.notEqual(row[2],row[4])
  assert.notEqual(scene[3][2],scene[3][3])
  assert.ok(fits(scene[4][1].replace('___',scene[4][2]),scene))
  assert.ok(!fits(scene[4][3],scene))
  launch(s,i)
  for(let n=0;n<3;n++){
   assert.match(lesson(s),/reply:0/)
   respond(0);s=restore(JSON.parse(JSON.stringify(s)));launch(s,i)
  }
  respond(scene[4][2])
  assert.match(lesson(s),/Geschafft/)
  if(i%2){
   launch(s,(i-1)/2,true)
   respond(scenes[i-1][1][2]);respond(scene[1][2])
   assert.match(lesson(s),/Checkpoint passed/)
  }
 })
 assert.equal(xp,675)
 assert.equal(restore(s).checks.length,15)
 launch(s,0);respond(0);respond(0);respond(0);respond('heiße')
 assert.equal(xp,675)
 assert.throws(()=>restore({...s,real:{0:{step:5}}}))
})
test('misses return sooner and due list uses the scheduled time',()=>{
 const short=scheduleScene(null,true,0),long=scheduleScene(null,false,0)
 assert.equal(short.due,600000)
 assert.equal(long.due,86400000)
 assert.deepEqual(dueScenes({real:{0:long,1:short}},600000),[1])
})
