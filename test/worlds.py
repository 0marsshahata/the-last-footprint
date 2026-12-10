import asyncio, sys
from playwright.async_api import async_playwright
OUT="shots/"
W = sys.argv[1] if len(sys.argv) > 1 else 'moon'
LANG = sys.argv[2] if len(sys.argv) > 2 else 'en'
VW, VH = (390, 844) if (len(sys.argv) > 3 and sys.argv[3] == 'm') else (1280, 800)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        ctx = await b.new_context(viewport={"width":VW,"height":VH}, is_mobile=VW<600, has_touch=VW<600)
        pg = await ctx.new_page(); errs=[]
        pg.on("pageerror", lambda e: errs.append("pageerror:"+str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type=="error" else None)
        await pg.goto(f"http://localhost:8777/index.html?w={W}&go=1&dtmax=0.25&lang={LANG}")
        await pg.wait_for_function("window.__tlf && window.__tlf.ready", timeout=180000)
        await pg.evaluate("if (__tlf.S.stage === 'signal') __tlf.receiveSignal()")
        await pg.wait_for_function("__tlf.S.stage==='home' && __tlf.surfaceReady", timeout=180000, polling=100)
        await pg.wait_for_timeout(2500)
        tag=f"{W}_{LANG}_{VW}"
        await pg.screenshot(path=OUT+tag+"_1home.png")
        await pg.evaluate("__tlf.enterPick()"); await pg.wait_for_timeout(2500)
        await pg.screenshot(path=OUT+tag+"_2pick.png")
        ids = await pg.evaluate("__tlf.rovers.map(r=>r.id)")
        await pg.evaluate(f"__tlf.selectSite('{ids[1]}')"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path=OUT+tag+"_3sel.png")
        await pg.evaluate(f"__tlf.startWarp('{ids[1]}')"); await pg.wait_for_timeout(1400)
        await pg.screenshot(path=OUT+tag+"_4warp.png")
        await pg.wait_for_function("__tlf.S.mode==='hall'", timeout=120000, polling=100)
        await pg.wait_for_timeout(800)
        await pg.screenshot(path=OUT+tag+"_5hall.png")
        for i in [1,0,2]:
            await pg.evaluate(f"__tlf.focusRover({i})"); await pg.wait_for_timeout(2200)
            await pg.evaluate("__tlf.wakeNow()"); await pg.wait_for_timeout(3500)
            await pg.evaluate("__tlf.showFullText?.()"); await pg.wait_for_timeout(300)
            await pg.screenshot(path=OUT+tag+f"_6awake{i}.png")
        await pg.click("#explore-btn"); await pg.wait_for_timeout(800)
        await pg.screenshot(path=OUT+tag+"_7explore.png")
        await pg.click("#ext-last"); await pg.wait_for_timeout(300)
        await pg.screenshot(path=OUT+tag+"_8last.png")
        await pg.click("#ext-play"); await pg.wait_for_timeout(300)
        await pg.click("#exp-play .fsq [data-fs=fact]"); await pg.wait_for_timeout(300)
        await pg.screenshot(path=OUT+tag+"_8play.png")
        sb = await pg.query_selector("#exp-play .fs-src:not([hidden]) button")
        if sb:
            await sb.click(); await pg.wait_for_timeout(400); await pg.screenshot(path=OUT+tag+"_8src.png"); await pg.keyboard.press("Escape"); await pg.wait_for_timeout(300)
        await pg.click("#explore .ex-close"); await pg.wait_for_timeout(500)
        await pg.evaluate("__tlf.goEnding()"); await pg.wait_for_timeout(6000)
        await pg.evaluate("__tlf.showFullText?.()"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path=OUT+tag+"_9end.png")
        print("errors:", errs[:8])
        await b.close()
asyncio.run(main())
