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
    (R / "public/index.html").write_text(html.replace("<title>", '<link rel="icon" href="favicon.png">\n<title>', 1))
print("ok")
