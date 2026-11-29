"""Open every Streamlit demo linked in data/projects.js and wake any that are asleep.

Streamlit Community Cloud puts an app to sleep after 12 hours without visitors.
A scheduled GitHub Action runs this script so recruiters never see the sleep page.
"""

import re
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

PROJECTS = Path(__file__).resolve().parents[1] / "data" / "projects.js"
WAKE_TEXT = "get this app back up"


def streamlit_urls() -> list[str]:
    text = PROJECTS.read_text(encoding="utf-8")
    return sorted(set(re.findall(r"https://[a-z0-9-]+\.streamlit\.app/?", text)))


def main() -> int:
    urls = streamlit_urls()
    failed = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        for url in urls:
            try:
                page.goto(url, wait_until="domcontentloaded", timeout=60_000)
                page.wait_for_timeout(8_000)
                button = page.get_by_role("button", name=re.compile(WAKE_TEXT, re.I))
                if button.count():
                    button.first.click()
                    page.wait_for_timeout(45_000)
                    print(f"woke     {url}")
                else:
                    print(f"awake    {url}")
            except Exception as exc:  # report and continue with the other apps
                failed.append(url)
                print(f"failed   {url}: {exc}")
        browser.close()
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
