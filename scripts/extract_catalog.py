"""Ekstrak 3 dokumen 'Matriks Catalog_Transformasi *.docx' → public/catalog.json.
Pakai: pip install python-docx
       python3 scripts/extract_catalog.py Inovasi.docx HumanCapital.docx Digital.docx
Lalu: npm run seed:build  (perbarui supabase/seed.sql)  dan jalankan ulang seed di Supabase bila perlu.
Catatan: tag kebutuhan bisnis (NEEDS) dan featured default ditetapkan manual di bawah — tinjau setelah ekstraksi.
Dokumen sumber bersifat internal: JANGAN commit file .docx ke repositori publik."""
import json, re, sys, pathlib
import docx
from docx.table import Table
from docx.text.paragraph import Paragraph

PILLARS = {"IT": "innovation", "HC": "human-capital", "DT": "digital"}
NEEDS = {
 "inovasi-budaya": ["IT-01","IT-02","IT-04","IT-07","IT-10"], "ide-implementasi": ["IT-03","IT-05","IT-06","IT-07","IT-08","IT-09"],
 "produktivitas": ["DT-06","DT-05","IT-04","HC-05","DT-04"], "gap-kompetensi": ["HC-01","HC-04","HC-06","DT-01","DT-06"],
 "kepemimpinan": ["HC-03","HC-06","HC-08","IT-02"], "budaya-organisasi": ["HC-07","HC-08","IT-01","DT-01"],
 "kinerja-kpi": ["HC-05","HC-10","HC-02","DT-04"], "adopsi-ai": ["DT-01","DT-02","DT-06","DT-10","HC-01","IT-04","HC-03"],
 "data-analitik": ["DT-03","DT-04","HC-10"], "otomasi": ["DT-05","DT-02"], "digital-governance": ["DT-10","DT-09","DT-07","DT-03"],
 "restrukturisasi": ["HC-09","HC-08","HC-02","HC-01","DT-07"]}
TG = [("exec",["board","executive","cio/cto"]),("senior",["senior","business unit head","corporate strategy","corporate innovation"]),
 ("middle",["middle management"]),("supervisor",["supervisor"]),("staff",["staff","seluruh karyawan"]),
 ("specialist",["professional","human capital team","hr ","hr business","data","analyst","owner","risk","kepatuhan","quality","l&d","widyaiswara","customer service","project manager","biro sdm","pengelola","product/marketing"]),
 ("cross",["cross-functional","innovation team","transformation","culture/change","business unit team","organization development","unit pelayanan"])]
IND = [("bumn","BUMN"),("banking","Banking"),("manufacturing","Manufacturing"),("tech","Technology"),("gov","Government"),("edu","Higher Education"),("retail","Retail"),("logistics","Logistics"),("health","Healthcare"),("agri","Agribusiness")]
BUNDLE_OVERRIDES = {
 "Integrated Transformation Readiness (Diagnose-to-Roadmap)": (["IT-01","HC-01","DT-01"],["IT-02","HC-02","DT-07"],"Lanjutan dipilih salah satu sesuai prioritas: IT-02 / HC-02 / DT-07"),
 "AI-Ready Organization": (["DT-06","DT-02","DT-03","HC-08","DT-10"],["HC-03"],"HC-03 ditambahkan untuk level eksekutif"),
 "Innovation-Led Growth & Venture Program": (["IT-02","IT-03","IT-06","IT-07","HC-06"],["DT-02"],"HC-06 untuk talent intrapreneur; DT-02 opsional untuk solusi berbasis AI"),
 "Data-Driven Organization": (["DT-03","DT-04"],["HC-10"],"HC-10 opsional")}
FEATURED = ["IT-03","IT-07","HC-03","HC-08","DT-01","DT-06"]

def blocks(path):
    d = docx.Document(path); out = []
    for ch in d.element.body.iterchildren():
        tag = ch.tag.split("}")[1]
        if tag == "p":
            p = Paragraph(ch, d); t = p.text.strip()
            if t: out.append({"type": "p", "style": p.style.name, "text": t})
        elif tag == "tbl":
            out.append({"type": "t", "rows": [[c.text.strip() for c in r.cells] for r in Table(ch, d).rows]})
    return out
lines = lambda s: [x.strip() for x in s.split("\n") if x.strip()]
tables = lambda d, first: [(i, b) for i, b in enumerate(d) if b["type"] == "t" and b["rows"][0][0] == first]

def main(paths):
    products, bundles, seen, pj, summary = [], [], set(), {}, {}
    stages = formats = ext = forms = None
    for path in paths:
        d = blocks(path)
        code0 = next(b["rows"][1][0] for b in d if b["type"] == "t" and b["rows"][0][0] == "Kode")
        pf = code0[:2]; pk = PILLARS[pf]
        summary[pk] = next(b["text"] for b in d if b["type"] == "p" and b["text"].startswith("Pilar Transformasi"))
        forms = forms or next((b["text"] for b in d if b["type"] == "p" and b["text"].startswith("Assessment & Advisory")), "")
        A, B, C = (t[1]["rows"] for t in tables(d, "No.")[:3])
        comm = {r[0]: dict(zip(tables(d, "Product Code")[0][1]["rows"][0], r)) for r in tables(d, "Product Code")[0][1]["rows"][1:]}
        js = tables(d, "Transformation Stage")
        stages = stages or js[1][1]["rows"]; pj[pk] = js[2][1]["rows"]
        formats = formats or tables(d, "Format")[0][1]["rows"]; ext = ext or tables(d, "Layanan Tambahan")[0][1]["rows"]
        sec8 = next(i for i, b in enumerate(d) if b["type"] == "p" and b["style"] == "Heading 2" and b["text"].startswith("8.2"))
        journeys, agendas = {}, {}
        for i, b in enumerate(d):
            if b["type"] != "p" or b["style"] not in ("Heading 2", "Heading 3"): continue
            m = re.match(r"^((IT|HC|DT)-\d\d) — ", b["text"])
            if not m: continue
            code = m.group(1)
            if i < sec8:
                t = next(x for x in d[i+1:i+4] if x["type"] == "t")
                journeys[code] = [{"stage": lines(r[0])[0], "note": " ".join(lines(r[0])[1:]).strip("()").replace("Opsional — ", ""), "optional": any("Opsional" in x for x in lines(r[0])),
                    "objective": r[1], "activities": r[2], "tools": r[3], "method": r[4], "deliverables": r[5], "evaluation": r[6]} for r in t["rows"][1:]]
            else:
                ag, j, label = [], i + 1, ""
                while j < len(d) and not (d[j]["type"] == "p" and d[j]["style"].startswith("Heading")):
                    if d[j]["type"] == "p": label = d[j]["text"]
                    else: ag.append({"label": label, "days": [dict(zip(["day","theme","topics","activities","output"], r)) for r in d[j]["rows"][1:]]})
                    j += 1
                agendas[code] = ag
        for a, b, c in zip(A[1:], B[1:], C[1:]):
            code = a[1]; inds = {}
            for l in lines(c[5]): k, _, v = l.partition(":"); inds[k.strip()] = v.strip()
            targets = lines(a[6]); tg = set()
            for t in targets:
                for k, kws in TG:
                    if any(w in t.lower() for w in kws): tg.add(k)
            ind = {k for s in comm[code]["Target Industry"].split(";") for k, w in IND if w.lower() in s.lower()}
            products.append({"code": code, "pillar": pk, "name": a[2], "description": a[3], "painPoints": a[4], "stage": a[5], "targets": targets, "level": a[7],
                "modules": [re.sub(r"^\d+\.\s*", "", x) for x in lines(b[3])], "method": b[4], "duration": b[5], "approach": lines(b[6]),
                "outputPeserta": c[2], "outputLembaga": c[3], "expectedOutcome": c[4],
                "indicators": {"learning": inds.get("Pembelajaran", ""), "application": inds.get("Penerapan", ""), "impact": inds.get("Dampak organisasi", "")},
                "bundleWith": re.findall(r"\b(?:IT|HC|DT)-\d\d\b", comm[code]["Product Bundling Opportunity"]),
                "journey": journeys[code], "agenda": agendas.get(code, []), "needs": [k for k, v in NEEDS.items() if code in v],
                "tgroups": sorted(tg), "ind": sorted(ind), "slug": code.lower(), "methods": ["Offline", "Online"] if b[4] == "Online / Offline" else [b[4]]})
        for i, b in tables(d, "Nama Paket"):
            kind = "cross" if "lintas" in d[i-1]["text"] else pk
            for r in b["rows"][1:]:
                if r[0] in seen: continue
                seen.add(r[0])
                core, opt, note = BUNDLE_OVERRIDES.get(r[0], (re.findall(r"(?:IT|HC|DT)-\d\d", r[2]), [], ""))
                bundles.append({"name": r[0], "kind": kind, "needs": r[1], "programsText": r[2], "journey": r[3], "duration": r[4], "deliverables": r[5], "impact": r[6],
                    "core": core, "optional": opt, "note": note, "id": re.sub(r"[^a-z0-9]+", "-", r[0].lower()).strip("-")})
    out = {"products": sorted(products, key=lambda p: p["code"]), "bundles": bundles,
        "stages": [{"n": int(r[0].split(". ")[0]), "name": r[0].split(". ", 1)[1], "focus": r[1], "challenge": r[2], "objective": r[3], "programsText": r[4], "deliverables": r[5], "outcomes": r[6], "indicators": r[7]} for r in stages[1:]],
        "pillarJourneys": {k: [{"n": int(r[0].split(". ")[0]), "focus": r[1], "challenge": r[2], "objective": r[3], "programsText": r[4], "deliverables": r[5], "outcomes": r[6], "indicators": r[7]} for r in v[1:]] for k, v in pj.items()},
        "extensions": [{"name": r[0], "description": r[1], "timing": r[2], "deliverable": r[3]} for r in ext[1:]],
        "formats": [dict(zip(["format", "structure", "design", "output"], r)) for r in formats[1:]],
        "featuredDefault": FEATURED, "pillarSummary": summary, "deliveryForms": forms}
    dest = pathlib.Path(__file__).resolve().parent.parent / "public/catalog.json"
    dest.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")))
    print(f"{len(products)} produk, {len(bundles)} paket → {dest}")

if __name__ == "__main__":
    if len(sys.argv) != 4: sys.exit(__doc__)
    main(sys.argv[1:])
