import {PGlite} from '@electric-sql/pglite'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
test('progress belongs to one authenticated user',async()=>{
 const db=new PGlite()
 const a='00000000-0000-0000-0000-000000000001',b='00000000-0000-0000-0000-000000000002'
 try{
 await db.exec(`create role anon;create role authenticated;create schema auth;
 create table auth.users(id uuid primary key);insert into auth.users values ('${a}'),('${b}');
 create function auth.uid() returns uuid language sql as $$select current_setting('app.uid')::uuid$$;
 grant usage on schema auth to authenticated;`)
 await db.exec(readFileSync('supabase/progress.sql','utf8'))
 await db.exec(`set role authenticated; set app.uid='${a}';insert into meister_progress values ('${a}',1,'{}')`)
 assert.equal((await db.query('select * from meister_progress')).rows.length,1)
 await db.exec(`set app.uid='${b}'`)
 assert.equal((await db.query('select * from meister_progress')).rows.length,0)
 assert.equal((await db.query('update meister_progress set revision=2 returning *')).rows.length,0)
 await db.exec('reset role;set role anon')
 await assert.rejects(db.query('select * from meister_progress'),/permission denied/)
 }finally{await db.close()}
})
