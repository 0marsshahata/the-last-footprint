# axe-core on the Moon and deep-space pages (home, pick, hall, explore, ending)
import asyncio, json
from playwright.async_api import async_playwright
AXE = open('/tmp/axe/node_modules/axe-core/axe.min.js').read()
async def axe(pg, label):
    if not AXE: print(label, 'axe missing'); return
    await pg.add_script_tag(content=AXE)
    r = await pg.evaluate("axe.run(document, {runOnly: ['wcag2a','wcag2aa','wcag21aa']}).then(r => r.violations.map(v => v.id + ':' + v.nodes.length))")
    print(f"[{label}] {len(r)} violation types", r)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        for w in ['moon', 'space']:
            pg = await b.new_page(viewport={"width":1280,"height":800})
            await pg.goto(f"http://localhost:8777/index.html?w={w}&go=1&dtmax=0.25&lang=ar")
            await pg.wait_for_function("window.__tlf && window.__tlf.surfaceReady && __tlf.S.stage==='home'", timeout=180000, polling=100)
            await pg.wait_for_timeout(1500); await axe(pg, w+" home")
            await pg.evaluate("__tlf.enterPick()"); await pg.wait_for_timeout(1500); await axe(pg, w+" pick")
            ids = await pg.evaluate("__tlf.rovers.map(r=>r.id)")
            await pg.evaluate(f"__tlf.selectSite('{ids[0]}'); __tlf.startWarp('{ids[0]}')")
            await pg.wait_for_function("__tlf.S.mode==='hall'", timeout=120000, polling=100)
            await pg.evaluate("__tlf.wakeNow()"); await pg.wait_for_timeout(3500); await axe(pg, w+" hall")
            await pg.click("#explore-btn"); await pg.wait_for_timeout(600); await axe(pg, w+" explore")
            await pg.click("#ext-play"); await pg.wait_for_timeout(200); await pg.click("[data-act=compare]"); await pg.wait_for_timeout(400); await axe(pg, w+" compare")
            await pg.close()
        await b.close()
asyncio.run(main())
