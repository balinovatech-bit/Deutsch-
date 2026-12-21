from playwright.sync_api import sync_playwright
from pathlib import Path
import json,time,sys
root=Path(__file__).resolve().parents[1]/'public'
assert "https://test.supabase.co" in (root/"config.js").read_text(), "Build with the dummy project before running this test"
with sync_playwright() as w:
 b=w.chromium.launch(args=['--no-sandbox','--disable-gpu'])
 errors=[]
 user=dict(id="aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",email="demo@example.test",aud="authenticated",role="authenticated")
 row=[];requests=[]
 def api(route):
  req=route.request
  if req.method=='OPTIONS':return route.fulfill(status=204,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'GET,POST,PATCH,PUT,OPTIONS'})
  requests.append(req.url)
  if '/auth/v1/token' in req.url: data=dict(user=user,expires_at=int(time.time())+3600,expires_in=3600,access_token='test-access',refresh_token='test-refresh',token_type='bearer')
  elif '/rest/v1/meister_progress' in req.url:
   if req.method in ['POST','PATCH']:
    r=req.post_data_json
    assert r['user_id']==user['id']
    if not row or r['revision']==row[0]['revision']+1: row[:]=[r];data=[dict(revision=r['revision'])]
    else:data=[]
   else:data=row
  else:data=user
  route.fulfill(json=data,headers={'Access-Control-Allow-Origin':'*'})
 def page():
  p=b.new_page(viewport=dict(width=375,height=800))
  p.route('https://meister.test/**',lambda r:r.fulfill(path=root/(r.request.url.split('?')[0].split('/')[-1] or 'index.html')))
  p.route('https://test.supabase.co/**',api)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('dialog',lambda d:(errors.append(d.message),d.dismiss()))
  p.set_default_timeout(5000)
  p.goto('https://meister.test/')
  return p
 def click(p,a):p.locator('[data-do="'+a+'"]').first.click()
 def login(p,choice=None):
  click(p,'page:Settings')
  p.fill('#email',user['email']);p.fill('#password','test-pass-123')
  click(p,'cloud-email')
  if choice:
   modal=p.locator('dialog.welcome')
   modal.wait_for()
   assert modal.evaluate('(d)=>d.scrollWidth<=d.clientWidth')
   modal.locator('[data-'+choice+']').click()
  p.wait_for_function('document.querySelector("#foot").innerText.includes("Account progress")')
 p=page();click(p,'page:Settings');p.fill('#nickname','Hallo');click(p,'rename');click(p,'avatar:2');click(p,'skin:2')
 p.fill('#email',user['email'])
 for action,endpoint in [('cloud-reset','recover'),('cloud-resend','resend')]:
  with p.expect_response(lambda r:'/auth/v1/'+endpoint in r.url and r.request.method=='POST'):
   click(p,action)
  p.wait_for_function("document.querySelector('#toast').innerText.includes('inbox')")
 login(p,'accept')
 assert 'Hallo' in p.inner_text('h1')
 click(p,'lab-index');click(p,'lab-open:0');click(p,'lab-start')
 p.get_by_role('button',name='hello',exact=True).click();click(p,'page:Home')
 click(p,'page:Real');click(p,'scene:0');click(p,'reply:0');click(p,'forward');click(p,'page:Home')
 click(p,'mode:0');click(p,'flip');click(p,'rate:2')
 p.wait_for_timeout(1200)
 assert row[0]['data']['cards']['0']['level']==2
 p2=page();login(p2)
 assert 'Hallo' in p2.inner_text('h1')
 assert p2.evaluate("JSON.parse(localStorage['meister.v1.'+'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa']).real[0].step")==1
 assert p2.evaluate("JSON.parse(localStorage['meister.v1.'+'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'])['first-day'].lessons[0].marks[0]")==1
 click(p2,'page:Progress')
 assert 'Unlocked' in p2.inner_text('#app')
 assert p2.evaluate('document.body.scrollWidth<=innerWidth')
 click(p2,'page:Settings');p2.select_option('#goal','30');p2.wait_for_timeout(1200)
 click(p,'page:Settings');click(p,'cloud-sync')
 p.wait_for_function("document.querySelector('.ring strong')?.innerText.includes('30')")
 assert not errors,errors
 print('Simulated login, guest migration, upload, second browser, rewards, download passed')

 p.goto('https://meister.test/?recover=1')
 p.fill('#new-password','new-long-password')
 p.fill('#repeat-password','new-long-password')
 click(p,'cloud-update')
 p.wait_for_function("document.querySelector('#toast').innerText.includes('Password updated')")
 assert any('/auth/v1/user' in url for url in requests)
 assert '?' not in p.url
 p.select_option('#goal','15')
 click(p,'cloud-out')
 p.locator('dialog [data-accept]').click()
 p.wait_for_function("document.querySelector('#foot').innerText.includes('Saved on this device')")
 assert p.evaluate("JSON.parse(localStorage['meister.v1.'+'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa.revision']).pending")
 login(p)
 p.wait_for_timeout(900)
 assert row[0]['data']['goal']==15
 assert not errors,errors
 print('Recovery, resend and pending sign-out passed')

 p.close();p2.close();row.clear()
 fresh=page()
 click(fresh,'page:Settings');fresh.fill('#nickname','Guest');click(fresh,'rename')
 login(fresh,'decline')
 fresh.wait_for_timeout(1100)
 assert row[0]['data']['name']==''
 assert fresh.evaluate("JSON.parse(localStorage['meister.v1']).name")=='Guest'
 assert not errors,errors
 print('Start fresh preserves guest profile')
 from urllib.parse import urlparse,parse_qs
 guest=page()
 click(guest,'page:Settings')
 google=guest.locator('[data-do="cloud-google"]')
 enabled='"google":true' in (root/'config.js').read_text()
 assert google.count()==int(enabled)
 if enabled:
  with guest.expect_request('https://test.supabase.co/auth/v1/authorize*') as out:
   google.click()
  query=parse_qs(urlparse(out.value.url).query)
  assert query['provider']==['google'] and query['redirect_to']==['https://meister.test/']
  assert query['code_challenge_method'][0].lower()=='s256'
  print('Google sign-in redirect passed')
