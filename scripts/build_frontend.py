"""Rakit public/index.html dari src/ (style.css + app.js + shell.html + logo).
Pakai: python3 scripts/build_frontend.py   (opsi --artifact untuk versi artefak claude.ai)"""
import pathlib, shutil, sys
R = pathlib.Path(__file__).resolve().parent.parent
S = R / "src"
html = (S / "shell.html").read_text().replace("/*CSS*/", (S / "style.css").read_text()) \
    .replace("/*LOGO*/", (S / "logo.b64").read_text().strip()).replace("/*JS*/", (S / "app.js").read_text())
if "--artifact" in sys.argv:
    out = R / "dist-artifact"; out.mkdir(exist_ok=True)
    (out / "index.html").write_text(html.replace("<script>const LOGO=", '<script>window.__NX_MODE="claude";</script>\n<script>const LOGO=', 1))
    shutil.copy(R / "public/catalog.json", out / "catalog.json")
else:
    import os
    base = os.environ.get("SITE_URL", "https://nexovateid-cloud.github.io/Learning/").rstrip("/") + "/"
    head = ('<link rel="icon" type="image/png" href="favicon.png">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n'
            f'<meta property="og:url" content="{base}">\n<meta property="og:image" content="{base}og-image.png">\n'
            '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
            '<meta name="twitter:card" content="summary_large_image">\n<title>')
    (R / "public/index.html").write_text(html.replace("<title>", head, 1))
print("ok")
