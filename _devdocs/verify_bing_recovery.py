import json
from pathlib import Path

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parent
PAGES = [
    ("oxygen-home", "https://oxygenai.top/", 1440, 1000),
    ("oxygen-article", "https://oxygenai.top/news/prima-beta-8/", 1440, 1000),
    ("prima-home", "https://prima.oxygenai.top/", 1440, 1000),
    ("prima-pricing", "https://prima.oxygenai.top/pricing/", 1440, 1000),
    ("prima-changelog", "https://prima.oxygenai.top/changelog/", 390, 844),
]


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    results = []
    try:
        for name, url, width, height in PAGES:
            context = browser.new_context(
                viewport={"width": width, "height": height},
                locale="zh-CN",
            )
            page = context.new_page()
            console_errors = []
            page.on(
                "console",
                lambda message: console_errors.append(message.text)
                if message.type == "error"
                else None,
            )
            page.on("pageerror", lambda error: console_errors.append(str(error)))
            response = page.goto(url, wait_until="networkidle", timeout=60_000)
            page.wait_for_selector("h1", state="visible", timeout=30_000)
            raw = context.request.get(url, fail_on_status_code=False)
            raw_html = raw.text()
            screenshot = ROOT / f"bing-recovery-{name}.png"
            page.screenshot(path=str(screenshot), full_page=True)
            results.append({
                "name": name,
                "url": url,
                "status": response.status if response else None,
                "title": page.title(),
                "visibleH1": page.locator("h1:visible").all_inner_texts(),
                "rawH1": raw_html.count("<h1"),
                "rawHasStaticMarkup": "data-static-render" in raw_html,
                "overflow": page.evaluate(
                    "document.documentElement.scrollWidth > window.innerWidth"
                ),
                "consoleErrors": console_errors,
                "screenshot": str(screenshot),
            })
            context.close()
    finally:
        browser.close()

print(json.dumps(results, ensure_ascii=False, indent=2))
