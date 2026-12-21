from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as w:
 b=w.chromium.launch(args=['--no-sandbox','--disable-gpu'])
 errors=[]
 p=b.new_page(viewport=dict(width=320,height=660));p.on('pageerror',lambda e: errors.append(str(e)))
 p.route('http://meister.test/**',lambda r:r.fulfill(path=str(Path(__file__).resolve().parents[1]/"public")+'/'+(r.request.url.split('/')[-1] or 'index.html')))
 p.goto('http://meister.test/');p.set_default_timeout(2000)
 def click(a):p.locator('[data-do="'+a+'"]').first.click()
 def state():return p.evaluate('JSON.parse(localStorage.getItem("meister.v1"))')
 def check(label,ok):assert ok,label
 click('mode:0');click('flip');click('rate:2')
 check('progress', '1 / 200' in p.inner_text('#foot'))
 click('page:Words');p.fill('#search','Hallo');click('word:15')
 check('return to words',p.locator('#app .link').first.inner_text().endswith('Words'))
 click('page:Practice');click('mode:4');p.locator('form input').first.fill('Ich komme aus Indien.');p.locator('form button').first.click()
 check('full sentence','Richtig' in p.inner_text('#f0'))
 click('page:Practice');click('mode:3')
 check('audio fallback',p.locator('[data-do="hint"]').count()>0)
 p.evaluate('''()=>{let s=JSON.parse(localStorage['meister.v1']);s.cards[0].due=1;localStorage['meister.v1']=JSON.stringify(s)}''')
 p.reload();click('page:Review');click('due');click('flip');click('rate:3')
 check('review scheduling',state()['cards']['0']['level']==3)
 click('page:Practice');click('mode:0')
 for i in range(19):click('flip');click('rate:2')
 click('page:Home')
 check('finished unit', 'Next unit' in p.inner_text('.hero'))
 click('page:Practice')
 p.select_option('#unit','1');click('mode:0')
 for i in range(13):
  click('flip');click('rate:2')
 check('mobile long word',p.evaluate('document.body.scrollWidth<=innerWidth'))
 click('page:Settings')
 backup=p.evaluate("localStorage['meister.v1']").encode()
 p.select_option('#goal','30')
 for action,expected in [('decline',30),('accept',10)]:
  p.set_input_files('#file',dict(name='progress.json',mimeType='application/json',buffer=backup))
  p.locator('dialog [data-'+action+']').click()
  p.wait_for_function("!document.querySelector('dialog')")
  check('backup '+action,state()['goal']==expected)
 check('errors',not errors)
 print(errors)
