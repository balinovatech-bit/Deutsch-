from playwright.sync_api import sync_playwright
from pathlib import Path

with sync_playwright() as w:
 b=w.chromium.launch(args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport=dict(width=360,height=760))
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://meister.test/**',lambda r:r.fulfill(path=Path('public')/(r.request.url.split('/')[-1] or 'index.html')))
 p.goto('https://meister.test/');p.set_default_timeout(3000)
 def click(a):p.locator('[data-do="'+a+'"]').first.click()
 def submit(a):
  p.fill('#write-real input',a)
  p.locator('#write-real button').click()
  assert 'Richtig' in p.inner_text('.response')
  click('forward')
 click('page:Real')
 assert p.locator('.chapter').count()==15
 click('scene:0')
 click('ear');assert not p.locator('.cue h3').count()
 click('ear');assert p.locator('.cue h3').count()==1
 click('reply:1');assert 'Try again' in p.inner_text('.response')
 click('forward');click('reply:0');click('forward')
 p.reload();click('page:Real');click('scene:0')
 assert 'Mit einem G?' in p.inner_text('.script')
 for i in range(2):click('reply:0');click('forward')
 submit('Ich heiße Klein.')
 click('scene:1')
 for i in range(3):click('reply:0');click('forward')
 submit('einmal')
 click('checkpoint:0');submit('Ich heiße Klein.');submit('Noch einmal, bitte.')
 assert 'Checkpoint passed' in p.inner_text('.finish')
 p.reload();click('page:Real')
 assert '1 of 15' in p.inner_text('.route-head')
 click('theme')
 for width in [320,375,1024]:
  p.set_viewport_size(dict(width=width,height=730))
  p.locator('.chapter').nth(14).locator('summary').click()
  click('scene:29')
  assert p.evaluate('document.body.scrollWidth<=innerWidth')
  click('page:Real')
 assert not errors,errors
 p.unroute_all(behavior="wait");b.close()
 print('Real-world lessons, retries, checkpoints and resume passed')
