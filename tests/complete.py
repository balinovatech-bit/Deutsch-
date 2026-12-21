from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as w:
 b=w.chromium.launch(args=['--no-sandbox','--disable-gpu'])
 errors=[]
 context=b.new_context(viewport=dict(width=360,height=740))
 context.route('http://meister.test/**',lambda r:r.fulfill(path=str(Path(__file__).resolve().parents[1]/"public")+'/'+(r.request.url.split('/')[-1] or 'index.html')))
 p=context.new_page()
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto('http://meister.test/')
 p.set_default_timeout(2500)
 p.locator('nav [data-do="page:Practice"]').click()
 p.locator('[data-do="mode:4"]').click()
 print(p.evaluate('''async()=>{
 const {units}=await import('./course.js')
 let count=0
 for(let i=0;i<10;i++){
 const select=document.querySelector('#unit')
 select.value=i;select.dispatchEvent(new Event('change',{bubbles:true}))
 document.querySelectorAll('form').forEach((f,j)=>{
 f.querySelector('input').value=units[i][2][6+j][1]
 f.requestSubmit()
 if(!document.querySelector('#f'+j).textContent.includes('Richtig'))throw Error('answer '+i+j)
 count++
 })
 }
 return count
 }'''),'exercises passed')
 p2=context.new_page();p2.goto('http://meister.test/')
 p.locator('nav [data-do="page:Settings"]').click();p.select_option('#goal','30')
 p2.wait_for_function("document.querySelector('.ring strong').textContent.includes('30')")
 p2.locator('[data-do="theme"]').click()
 p.wait_for_selector('body.dark')
 p.reload()
 assert p.evaluate("JSON.parse(localStorage['meister.v1']).solved.length")==40
 assert p.evaluate("JSON.parse(localStorage['meister.v1']).goal")==30
 print('Two-tab sync and reload passed')
 def click(a):p.locator('[data-do="'+a+'"]').first.click()
 click('page:Home');click('setup');click('assess')
 for n in range(9):
  click('response:1' if n!=3 else 'response:0')
  click('advance')
 click('pace:15');click('apply')
 assert 'At the café' in p.inner_text('.hero')
 click('page:Course');p.locator('[data-day="9"]').check()
 assert '1 of 30' in p.inner_text('.route-head')
 p.reload();click('page:Course');assert p.locator('[data-day="9"]').is_checked()
 assert p.evaluate("JSON.parse(localStorage['meister.v1']).solved.length")==40
 assert p.evaluate("JSON.parse(localStorage['meister.v1']).goal")==15
 print('Placement, saved plan and course steps passed')
 assert not errors,errors
