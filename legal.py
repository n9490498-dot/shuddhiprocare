import asyncio
from playwright.async_api import async_playwright
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch(headless=True);pg=await b.new_page(viewport={'width':1280,'height':1800})
  await pg.goto('http://localhost:8080');await pg.wait_for_timeout(2000)
  for n in ['Privacy Policy','Terms & Conditions','Cookie Policy']:
   await pg.get_by_role('button',name=n).click();d=pg.get_by_role('dialog');print(n,len(await d.inner_text()));await d.screenshot(path=f'l-{n[:4]}.png');await pg.get_by_role('button',name='Close',exact=True).click()
  await b.close()
asyncio.run(m())
