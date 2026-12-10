import asyncio, sys
from playwright.async_api import async_playwright
OUT="/home/claude/p1/shots/"
W, LANG, M = sys.argv[1], sys.argv[2], (len(sys.argv) > 3)
VW, VH = (390, 844) if M else (1280, 800)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        ctx = await b.new_context(viewport={"width":VW,"height":VH}, is_mobile=M, has_touch=M)
        pg = await ctx.new_page(); errs=[]
        pg.on("pageerror", lambda e: errs.append("pageerror:"+str(e)))
        await pg.goto(f"http://localhost:8777/index.html?w={W}&go=1&dtmax=0.25&lang={LANG}")
        await pg.wait_for_function("window.__tlf && window.__tlf.ready", timeout=180000)
        await pg.evaluate("if (__tlf.S.stage === 'signal') __tlf.receiveSignal()")
        await pg.wait_for_function("__tlf.S.stage==='home' && __tlf.surfaceReady", timeout=180000, polling=100)
        await pg.wait_for_timeout(1500); tag=f"s_{W}_{LANG}_{VW}"
        await pg.screenshot(path=OUT+tag+"_home.png")
        await pg.evaluate("__tlf.enterPick()"); await pg.wait_for_timeout(1500)
        ids = await pg.evaluate("__tlf.rovers.map(r=>r.id)")
        await pg.evaluate(f"__tlf.startWarp('{ids[0]}')")
        await pg.wait_for_function("__tlf.S.mode==='hall'", timeout=120000, polling=100)
        await pg.evaluate("__tlf.wakeNow()"); await pg.wait_for_timeout(2500)
        await pg.evaluate("__tlf.showFullText?.()"); await pg.wait_for_timeout(300)
        # rover bubble source
        sb = await pg.query_selector("#bubble-src button")
        for k in range(5):
            if sb and await sb.is_visible(): break
            await pg.click("#bubble-next"); await pg.wait_for_timeout(1500); await pg.evaluate("__tlf.showFullText?.()"); sb = await pg.query_selector("#bubble-src button")
        if sb and await sb.is_visible():
            await sb.click(); await pg.wait_for_timeout(400); await pg.screenshot(path=OUT+tag+"_bubblesrc.png"); await pg.keyboard.press("Escape"); await pg.wait_for_timeout(300)
        await pg.click("#explore-btn"); await pg.wait_for_timeout(800)
        await pg.click("#ext-play"); await pg.wait_for_timeout(300)
        qs = await pg.query_selector_all("#exp-play .fsq")
        for q in qs:
            await (await q.query_selector("[data-fs=fact]")).click(); await pg.wait_for_timeout(150)
        btn = await pg.query_selector("#exp-play .fs-src:not([hidden]) button")
        await btn.scroll_into_view_if_needed(); await btn.click(); await pg.wait_for_timeout(400)
        await pg.screenshot(path=OUT+tag+"_playsrc.png")
        print("errors:", errs[:8])
        await b.close()
asyncio.run(main())
