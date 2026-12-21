from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as w:
 b=w.chromium.launch(args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport=dict(width=1340,height=900));p.on('pageerror',lambda e: print('Error',e))
 p.route('http://meister.test/**',lambda r:r.fulfill(path='public/'+(r.request.url.split('/')[-1] or 'index.html')))
 p.goto('http://meister.test/');p.set_default_timeout(5000)
 p.wait_for_selector('.hero')

 p.set_viewport_size(dict(width=375,height=800))
 def click(a):p.locator('[data-do="'+a+'"]').first.click()
 click('mode:0');click('flip');click('star:0');p.fill('#note','Test');click('rate:2');p.reload()
 assert '5 XP' in p.locator('header').inner_text()
 for n in ['Words','Review','Course','Settings','Practice']:
  click('page:'+n)
  assert p.evaluate('document.body.scrollWidth<=innerWidth'),n
 click('page:Progress');click('exam')
 for i in range(20):
  assert len(p.locator('.choice').all())==4
  p.locator('.choice').first.click();click('next')
 assert 'Geschafft' in p.inner_text('#app')
 click('page:Progress')
 assert '/20' in p.inner_text('#app')
 click('weak');click('flip');click('rate:2')
 print('Weekly exam and retry passed')
 p.unroute_all(behavior="wait");b.close()
