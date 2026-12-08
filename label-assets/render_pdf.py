"""Render the label to a print PDF (vector text preserved) via headless Edge."""
import pathlib
import subprocess
import sys

from render import inline, HERE, EDGE

# 210mm x 176mm expressed in CSS px (1in = 96 CSS px)
PAGE_W_MM, PAGE_H_MM = 210, 176
CSS_W = PAGE_W_MM / 25.4 * 96
LAYOUT_W = 2480
SCALE = CSS_W / LAYOUT_W

PRINT_CSS = f"""
<style>
  @page {{ size: {PAGE_W_MM}mm {PAGE_H_MM}mm; margin: 0; }}
  html, body {{ width: {PAGE_W_MM}mm; height: {PAGE_H_MM}mm; margin: 0; padding: 0; overflow: hidden; }}
  .label {{ transform: scale({SCALE:.6f}); transform-origin: top left; }}
</style>
"""


def render_pdf(src: str, out: str):
    html = inline((HERE / src).read_text(encoding="utf-8"))
    html = html.replace("</head>", PRINT_CSS + "</head>")
    tmp = HERE / "_print.html"
    tmp.write_text(html, encoding="utf-8")
    outp = HERE / out
    outp.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [EDGE, "--headless", "--disable-gpu", f"--print-to-pdf={outp}",
         "--no-pdf-header-footer", tmp.resolve().as_uri()],
        capture_output=True,
    )
    print(f"{out}: {outp.stat().st_size} bytes" if outp.exists() else f"{out}: FAILED")


if __name__ == "__main__":
    render_pdf(sys.argv[1] if len(sys.argv) > 1 else "label_template.html",
               sys.argv[2] if len(sys.argv) > 2 else "output/Blue_Bloom_Calm_label.pdf")
