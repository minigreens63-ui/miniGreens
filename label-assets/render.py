"""Inline local assets as base64 and render the label to PNG via headless Edge."""
import base64
import pathlib
import re
import subprocess
import sys

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
HERE = pathlib.Path(__file__).parent
MIME = {".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg"}


def inline(html: str) -> str:
    def repl(m):
        quote, path = m.group(1), m.group(2)
        f = HERE / path
        if not f.exists():
            return m.group(0)
        b64 = base64.b64encode(f.read_bytes()).decode()
        return f"{quote}data:{MIME[f.suffix.lower()]};base64,{b64}{quote}"

    html = re.sub(r"(['\"])(images/[^'\"]+)\1", repl, html)
    html = re.sub(r"url\((['\"])(images/[^'\"]+)\1\)",
                  lambda m: "url(" + repl(m) + ")", html)
    return html


def render(src: str, out: str):
    html = inline((HERE / src).read_text(encoding="utf-8"))
    tmp = HERE / "_render.html"
    tmp.write_text(html, encoding="utf-8")
    outp = HERE / out
    outp.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [EDGE, "--headless", "--disable-gpu", f"--screenshot={outp}",
         "--window-size=2480,2079", "--hide-scrollbars",
         tmp.resolve().as_uri()],
        capture_output=True,
    )
    print(f"{out}: {outp.stat().st_size} bytes" if outp.exists() else f"{out}: FAILED")


if __name__ == "__main__":
    render(sys.argv[1] if len(sys.argv) > 1 else "label_template.html",
           sys.argv[2] if len(sys.argv) > 2 else "output/blue_bloom_calm_preview.png")
