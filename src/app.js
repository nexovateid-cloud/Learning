{
/* ================= constants ================= */
const WA_NUMBER = "6282211369088";
const RO = {name:"Nur Rafiq Setiawan",pos:"Relationship Officer — Nexovate",wa:"+62 82211369088"};
const STAGES = ["Discover & Diagnose","Align & Strategize","Build Capability","Apply & Experiment","Execute & Transform","Measure & Sustain"];
const PIL = {
  innovation:{key:"innovation",name:"Innovation Transformation",id:"Transformasi Inovasi",cls:"it",col:"var(--c-it)",tint:"var(--t-it)",icon:"bulb",tag:"Build a Culture of Innovation and Turn Ideas into Impact."},
  "human-capital":{key:"human-capital",name:"Human Capital Transformation",id:"Transformasi Human Capital",cls:"hc",col:"var(--c-hc)",tint:"var(--t-hc)",icon:"users",tag:"Empower People, Strengthen Leadership, and Transform Organizations."},
  digital:{key:"digital",name:"Digital Transformation",id:"Transformasi Digital",cls:"dt",col:"var(--c-dt)",tint:"var(--t-dt)",icon:"cpu",tag:"Accelerate Digital Capabilities and Enable Future-Ready Businesses."}
};
const NEEDS = [
 ["inovasi-budaya","Budaya inovasi belum berkembang"],["ide-implementasi","Kesulitan mengembangkan ide menjadi implementasi"],
 ["produktivitas","Produktivitas kerja belum optimal"],["gap-kompetensi","Kesenjangan kompetensi SDM"],
 ["kepemimpinan","Kebutuhan pengembangan kepemimpinan"],["budaya-organisasi","Transformasi budaya organisasi"],
 ["kinerja-kpi","Pengelolaan kinerja dan KPI"],["adopsi-ai","Kesiapan adopsi AI"],["data-analitik","Pengelolaan data dan analitik"],
 ["otomasi","Otomasi proses bisnis"],["digital-governance","Digital governance"],["restrukturisasi","Organizational restructuring"]];
const TGS = [["exec","Executive / Directors"],["senior","Senior Management"],["middle","Middle Management"],["supervisor","Supervisor"],["staff","Staff / Officer"],["specialist","Specialist"],["cross","Cross-functional Team"]];
const INDS = [["bumn","BUMN"],["banking","Banking & Financial Services"],["manufacturing","Manufacturing"],["tech","Technology & Telecommunications"],["gov","Government & Public Sector"],["edu","Higher Education"],["retail","Retail & F&B"],["logistics","Logistics"],["health","Healthcare"],["agri","Agribusiness"],["other","Others"]];
const STATUSES = ["New Inquiry","Contacted","Needs Assessment","Proposal Preparation","Proposal Sent","Negotiation","Confirmed","Closed / Lost"];
const PRICE_MSG = "Investasi program akan disesuaikan dengan ruang lingkup, jumlah peserta, metode pelaksanaan, kebutuhan khusus, dan hasil diskusi bersama tim Nexovate.";
const TBC_MSG = "Durasi disesuaikan dengan kebutuhan organisasi.";
const CONSENT = "Saya menyetujui penggunaan informasi yang saya berikan oleh Nexovate untuk keperluan komunikasi, konsultasi, dan tindak lanjut penawaran program.";

/* ================= icons ================= */
const IP = {
 home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V18h6v-1.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/>',
 users:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 8M22 21a6 6 0 0 0-4-5.6"/>',
 cpu:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
 route:'<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/>',
 spark:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
 layers:'<path d="M12 2 2 7l10 5 10-5z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/>',
 cols:'<rect x="3" y="3" width="7" height="18" rx="1.5"/><rect x="14" y="3" width="7" height="18" rx="1.5"/>',
 heart:'<path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6a5 5 0 1 1 7.5 6.6z"/>',
 cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.5L21 8H6"/>',
 send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
 phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 chev:'<path d="m9 18 6-6-6-6"/>',
 down:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
 copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
 wa:'<path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.2-1.8-1-1 .8a4 4 0 0 1-2.4-2.4l.8-1-1-1.8z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
 filter:'<path d="M3 4h18l-7 9v6l-4 2v-8z"/>',
 table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 monitor:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 flag:'<path d="M4 22V4M4 4h12l-2 4 2 4H4"/>',
 chart:'<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
 lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z"/>',
 award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
 side:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>'
};
const ic = (n,c="") => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IP[n]||""}</svg>`;

/* ================= utils ================= */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const load = (k,d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } };
const save = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };
const uid = (n=8) => { const a = new Uint8Array(n); crypto.getRandomValues(a); return Array.from(a, b => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b%32]).join(""); };
const firstSentence = s => { const m = String(s).match(/^.{40,260}?[.!?](\s|$)/); return m ? m[0].trim() : String(s).slice(0,200)+"…"; };
const splitList = s => String(s||"").split(/;\s*/).map(x=>x.trim()).filter(Boolean);
const fmtDate = iso => { try { return new Date(iso).toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"}); } catch(e){ return iso; } };
/* ================= backend adapter: "claude" (artefak) atau "web" (Netlify + Supabase) ================= */
const API = { mode: window.__NX_MODE || ((window.claude && typeof window.claude.use==="function") ? "claude" : "web"), cfg:null, token:null, email:null, role:null };
try{ const t=JSON.parse(sessionStorage.getItem("nx_admin")||"null"); if(t&&t.token){ API.token=t.token; API.email=t.email; } }catch(e){}
async function apiFetch(path, body, auth){
  const r = await fetch(path,{method:body?"POST":"GET",headers:{...(body?{"content-type":"application/json"}:{}),...(auth&&API.token?{authorization:"Bearer "+API.token}:{})},body:body?JSON.stringify(body):undefined});
  let j={}; try{ j=await r.json(); }catch(e){}
  if(!r.ok){ const e=new Error(j.error||("HTTP "+r.status)); e.status=r.status; e.fields=j.fields; throw e; }
  return j;
}
const adminCall = (action, payload={}) => apiFetch("/api/admin",{action,...payload},true);
const webBackend = () => API.mode==="web" && API.cfg && API.cfg.backend;
function webDownload(name, data){
  const ext=name.split(".").pop(); const type={pdf:"application/pdf",csv:"text/csv;charset=utf-8",json:"application/json"}[ext]||"application/octet-stream";
  const url=URL.createObjectURL(new Blob([data],{type})); const a=document.createElement("a"); a.href=url; a.download=name; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
  return Promise.resolve({status:"saved"});
}
const getDownloads = async () => API.mode==="claude" ? await window.claude.use("downloads").catch(()=>null) : {save:({filename,data})=>webDownload(filename,data)};
let SID = (()=>{ try { let s=sessionStorage.getItem("nx_sid"); if(!s){ s=uid(10); sessionStorage.setItem("nx_sid",s);} return s; } catch(e){ return uid(10); } })();

/* ================= state ================= */
const S = {
  ready:false, base:[], products:[], by:{}, bundles:[], stages:[], pj:{}, ext:[], formats:[], summary:{}, forms:"",
  saved:new Set(load("nx_saved",[])), cart:load("nx_cart",[]), cmp:load("nx_cmp",[]),
  view:load("nx_view","grid"), sort:"code", f:{q:"",pillar:[],method:[],dur:[],level:[],stage:[],tg:[],need:[]}, expanded:null,
  sel:new Set(), featured:null, featuredDefault:[], officers:[RO.name], overrides:{},
  db:null, user:null, uid:null, canWrite:null, isAdmin:false, events:[], evLoaded:false,
  jview:"integrated", jstage:1, jsel:new Set(load("nx_jsel",[])),
  fd:{step:1,industry:"",ch:[],other:"",tg:[],pref:"",goals:[],goalText:""}, fres:null,
  custom:null, lastSubmit:null, admin:{tab:"overview",from:"",to:"",inq:[],leads:{},events:[],loaded:false,err:""}
};
const persist = () => { save("nx_saved",[...S.saved]); save("nx_cart",S.cart); save("nx_cmp",S.cmp); save("nx_jsel",[...S.jsel]); updateCounts(); };

/* ================= product helpers ================= */
const P = code => S.by[code];
const pub = () => S.products.filter(p => p.status === "published");
const docMethods = p => p.method === "Online / Offline" ? ["Offline","Online"] : [p.method];
const methodsOf = p => { const d=docMethods(p); return [...d, ...["Offline","Online"].filter(m=>!d.includes(m))]; };
const METHOD_LABEL = "Offline / Online";
const daysFor = (p,m) => { if (p.duration === "TBC") return null; const r = new RegExp("(\\d+) Hari "+m); const x = p.duration.match(r); return x ? +x[1] : null; };
const durFor = (p,m) => { if (p.duration === "TBC") return TBC_MSG; const d = daysFor(p,m); return d ? `${d} Hari ${m}` : `Dikonfirmasi saat konsultasi (format ${m})`; };
const durLabel = p => p.duration === "TBC" ? TBC_MSG : p.duration;
const pil = p => PIL[p.pillar] || PIL.innovation;
const stageNo = name => STAGES.indexOf(name)+1;
const mainOutput = p => splitList(p.outputPeserta)[0] || p.outputPeserta;
const relatedOf = p => {
  const score = {};
  const add = (c,w) => { if (c!==p.code && P(c) && P(c).status==="published") score[c]=(score[c]||0)+w; };
  (p.bundleWith||[]).forEach(c => add(c,5));
  S.bundles.forEach(b => { const all=[...b.core,...b.optional]; if (all.includes(p.code)) all.forEach(c=>add(c,2)); });
  pub().forEach(q => {
    if (q.stage===p.stage) add(q.code,1.5);
    if (q.pillar===p.pillar) add(q.code,1);
    const sh = (q.needs||[]).filter(n => (p.needs||[]).includes(n)).length; if (sh) add(q.code,sh*1.2);
    const tg = (q.tgroups||[]).filter(n => (p.tgroups||[]).includes(n)).length; if (tg) add(q.code,tg*.4);
  });
  return Object.entries(score).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>P(x[0]));
};
const pattern = (p) => { const n = parseInt(p.code.slice(3),10); const sh = [
 '<circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="10"/>','<path d="M8 50 32 10l24 40z"/>','<rect x="12" y="12" width="40" height="40" rx="8"/><path d="M12 32h40"/>',
 '<path d="M10 32h44M32 10v44"/><circle cx="32" cy="32" r="14"/>','<path d="M10 44c10-20 34-20 44 0"/><path d="M10 28c10-20 34-20 44 0"/>'][n%5];
 return `<svg class="pat" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">${sh}</svg>`; };

/* ================= analytics (real events only) ================= */
let evTimer = null;
function track(type, code){
  if (type==="view"){ const k="nx_v_"+code; try{ if(sessionStorage.getItem(k)) return; sessionStorage.setItem(k,"1"); }catch(e){} }
  S.events.push({type, code:code||"", t:new Date().toISOString(), sid:SID});
  if (API.mode==="web"){ if (!webBackend()) return; clearTimeout(evTimer); evTimer=setTimeout(flushEvents, 3000); return; }
  if (!S.db || !S.uid || S.canWrite===false) return;
  clearTimeout(evTimer); evTimer = setTimeout(flushEvents, 2500);
}
let evBusy=false, evRemote=[];
async function flushEvents(){
  if (API.mode==="web"){ const evs=S.events.splice(0); if(!evs.length||!webBackend()) return;
    fetch("/api/track",{method:"POST",headers:{"content-type":"application/json"},keepalive:true,body:JSON.stringify({sid:SID,events:evs.map(e=>({type:e.type,code:e.code}))})}).catch(()=>{}); return; }
  if (evBusy || !S.db || !S.uid) return; evBusy=true;
  try{
    if (!S.evLoaded){ const s = await S.db.doc("analytics/"+S.uid).get(); evRemote = s.exists ? (s.data().events||[]).slice() : []; S.evLoaded=true; }
    const fresh = S.events.splice(0);
    evRemote = evRemote.concat(fresh).slice(-500);
    await S.db.doc("analytics/"+S.uid).set({events:evRemote, updatedAt:new Date().toISOString()});
  }catch(e){ if (e && e.code==="invalid_argument") S.canWrite=false; }
  evBusy=false;
}

/* ================= tampilan: ukuran teks & mode ================= */
const PREF = { fs: load("nx_fs","m"), th: load("nx_th","light") };
const FS = { s:.9, m:1, l:1.14 };
function applyPrefs(){ const d=document.documentElement; d.setAttribute("data-theme", PREF.th==="dark"?"dark":"light"); d.style.setProperty("--fs", FS[PREF.fs]||1); const m=document.querySelector('meta[name="theme-color"]'); if(m) m.content = PREF.th==="dark"?"#0A1324":"#0B1F3A"; }
function renderPrefs(){
  const p=$("#pop"); if(!p) return;
  p.innerHTML = `<h4>Ukuran teks</h4><div class="seg" role="group" aria-label="Ukuran teks">${[["s","Kecil"],["m","Sedang"],["l","Besar"]].map(([k,t])=>`<button data-act="pfs" data-v="${k}" class="${PREF.fs===k?"on":""}" aria-pressed="${PREF.fs===k}" style="font-size:${k==="s"?12:k==="m"?14:16}px">${t}</button>`).join("")}</div>
   <h4>Mode tampilan</h4><div class="seg" role="group" aria-label="Mode tampilan">${[["light","Terang"],["dark","Gelap"]].map(([k,t])=>`<button data-act="pth" data-v="${k}" class="${PREF.th===k?"on":""}" aria-pressed="${PREF.th===k}">${t}</button>`).join("")}</div>`;
}
function togglePrefs(open){ const p=$("#pop"), b=$("#prefbtn"); if(!p) return; const o = open ?? p.hidden; p.hidden=!o; b.setAttribute("aria-expanded", String(o)); if(o){ renderPrefs(); const f=p.querySelector("button.on"); f&&f.focus(); } }
applyPrefs();

/* ================= toasts & modal ================= */
function toast(msg, kind=""){ const t=document.createElement("div"); t.className="toast "+kind; t.setAttribute("role","status"); t.innerHTML=ic(kind==="e"?"info":"check")+`<span>${esc(msg)}</span>`; $("#toasts").append(t); setTimeout(()=>t.remove(),3800); }
let lastFocus=null;
function modal(html, wide){ lastFocus=document.activeElement; closeModal(); const m=document.createElement("div"); m.className="mod"; m.id="mod"; m.innerHTML=`<div class="box ${wide?"wide":""}" role="dialog" aria-modal="true">${html}</div>`; document.body.append(m); m.addEventListener("click",e=>{ if(e.target===m) closeModal(); }); const f=m.querySelector("button,a,input,select,textarea"); f&&f.focus(); }
function closeModal(){ const m=$("#mod"); if(m){ m.remove(); lastFocus&&lastFocus.focus&&lastFocus.focus(); } }

/* ================= WhatsApp ================= */
const waUrl = msg => "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
const lines = arr => arr.filter(x => x !== null && x !== undefined && x !== false && String(x).trim() !== "").join("\n");
const ln = (label, v) => (v && String(v).trim()) ? `${label}: ${String(v).trim()}` : null;
function tplA(){ return ["Halo Pak Rafiq,","","Perkenalkan, saya tertarik untuk mengetahui lebih lanjut mengenai layanan pelatihan dan transformasi organisasi dari Nexovate.","","Saya ingin berdiskusi mengenai kebutuhan pengembangan kompetensi dan program yang sesuai untuk perusahaan/instansi kami.","","Mohon informasi dan arahan lebih lanjut terkait program yang dapat direkomendasikan.","","Terima kasih."].join("\n"); }
const fmtMonth = v => { const m=String(v||"").match(/^(\d{4})-(\d{2})$/); if(!m) return v||""; return ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"][+m[2]-1]+" "+m[1]; };
function block(arr){ return arr.filter(x=>x!==null).join("\n"); }
function itemLine(it,i){ const p=P(it.code); if(!p) return null; const bits=[it.method, p.duration==="TBC"?"durasi TBC":daysFor(p,it.method)?durFor(p,it.method):"durasi dikonfirmasi"]; if(it.participants) bits.push(it.participants==="Belum ditentukan"?"jumlah peserta belum ditentukan":it.participants+" peserta"); if(it.date) bits.push(fmtMonth(it.date)); if(it.batch>1) bits.push("batch "+it.batch); return `${i+1}. ${p.code} — ${p.name} (${bits.join(", ")})`; }
function tplB(it, info){
  const p=P(it.code);
  const parts=["Halo Pak Rafiq,","","Saya tertarik dengan salah satu program yang tersedia pada Nexovate Transformation Hub 2027.","",
   info.inquiryNumber?`No. Inquiry: ${info.inquiryNumber}\n`:null,
   "*INFORMASI PROGRAM*", block([ln("Kode Program",p.code),ln("Nama Program",p.name),ln("Kategori",pil(p).name),ln("Metode Pelaksanaan",it.method),ln("Durasi",p.duration==="TBC"?"TBC — disesuaikan dengan kebutuhan organisasi":durFor(p,it.method))]),""];
  const need = block([ln("Nama PIC",info.name),ln("Perusahaan/Instansi",info.company),ln("Jabatan",info.position),ln("Jumlah Peserta",it.participants||info.participants),ln("Rencana Pelaksanaan",fmtMonth(it.date)||fmtMonth(info.date)),ln("Lokasi",it.location||info.location),ln("Kebutuhan Khusus",[it.notes,info.additional].filter(Boolean).join("; "))]);
  if (need) parts.push("*INFORMASI KEBUTUHAN*", need, "");
  parts.push("Kami ingin memperoleh informasi lebih lanjut mengenai ketersediaan program, ruang lingkup pelatihan, serta proposal penawaran resmi dari Nexovate.","","Mohon arahan dan tindak lanjutnya.","","Terima kasih.");
  return parts.filter(x=>x!==null).join("\n");
}
function tplC(items, info){
  const list = items.map(itemLine).filter(Boolean).join("\n");
  const parts=["Halo Pak Rafiq,","","Kami tertarik untuk mengembangkan program transformasi organisasi bersama Nexovate.","",
   info.inquiryNumber?`No. Inquiry: ${info.inquiryNumber}\n`:null,
   "Berikut daftar program yang telah kami pilih melalui Nexovate Transformation Hub:","",list,""];
  const per = items.some(i=>i.participants) ? items.filter(i=>i.participants).map(i=>`${i.code}: ${i.participants}`).join(", ") : "";
  const comp = block([ln("Nama PIC",info.name),ln("Perusahaan/Instansi",info.company),ln("Jabatan",info.position),ln("Jumlah Peserta",info.participants||per),ln("Preferensi Pelaksanaan",info.delivery),ln("Rencana Pelaksanaan",fmtMonth(info.date)),ln("Lokasi",info.location)]);
  if (comp) parts.push("*INFORMASI PERUSAHAAN*", comp, "");
  if (info.challenges) parts.push("*KEBUTUHAN ORGANISASI*", info.challenges, "");
  if (info.outcomes) parts.push("*HASIL YANG DIHARAPKAN*", info.outcomes, "");
  if (info.additional) parts.push("*KEBUTUHAN TAMBAHAN*", info.additional, "");
  parts.push("Kami ingin mendiskusikan kemungkinan penyusunan paket program yang terintegrasi, penyesuaian kurikulum, serta proposal penawaran dari Nexovate.","","Mohon informasi dan tindak lanjutnya.","","Terima kasih.");
  return parts.filter(x=>x!==null).join("\n");
}
function tplD(res, fd){
  const list = res.map((r,i)=>`${i+1}. ${r.p.code} — ${r.p.name} (skor relevansi indikatif ${r.score}%)`).join("\n");
  const ind = (INDS.find(x=>x[0]===fd.industry)||[])[1];
  const ch = fd.ch.map(k=>(NEEDS.find(n=>n[0]===k)||[])[1]).filter(Boolean); if (fd.other) ch.push(fd.other);
  const tg = fd.tg.map(k=>(TGS.find(n=>n[0]===k)||[])[1]).filter(Boolean);
  const gl = fd.goals.map(n=>S.stages[n-1]&&S.stages[n-1].objective).filter(Boolean); if (fd.goalText) gl.push(fd.goalText);
  return ["Halo Pak Rafiq,","","Saya telah menggunakan fitur Smart Program Finder pada Nexovate Transformation Hub.","","Berdasarkan kebutuhan organisasi kami, berikut program yang direkomendasikan:","",list,"",
    block([ln("Profil Perusahaan",ind),ln("Tantangan Organisasi",ch.join("; ")),ln("Target Peserta",tg.join(", ")),ln("Preferensi Pelaksanaan",fd.pref),ln("Tujuan Transformasi",gl.join("; "))]),"",
    "Kami ingin mendiskusikan kesesuaian rekomendasi tersebut dan kemungkinan pelaksanaan program bersama Nexovate.","","Mohon bantuan dan arahannya.","","Terima kasih."].join("\n").replace(/\n{3,}/g,"\n\n");
}
function tplE(stagesSel, codes, req){
  const st = stagesSel.map(n=>`${n}. ${STAGES[n-1]}`).join("\n");
  const list = codes.map((c,i)=>`${i+1}. ${c} — ${P(c).name} (${STAGES[stageNo(P(c).stage)-1]})`).join("\n");
  return ["Halo Pak Rafiq,","","Kami ingin berdiskusi mengenai pengembangan Customized Transformation Journey bersama Nexovate.","","Tahapan transformasi yang ingin kami prioritaskan:","",st,"","Program yang kami minati:","",list,"",
    req?"Kebutuhan organisasi:\n\n"+req+"\n":null,
    "Kami berharap Nexovate dapat membantu merancang solusi transformasi yang sesuai dengan kondisi, tantangan, dan tujuan strategis organisasi kami.","","Mohon informasi terkait proses konsultasi dan penyusunan proposal.","","Terima kasih."].filter(x=>x!==null).join("\n");
}
/* Preview modal: message shown before leaving; link opens only on the user's click */
function waPreview(message, opts={}){
  const ready = !!opts.post;
  modal(`
   ${ready?`<div class="chip ok" style="margin-bottom:8px">${ic("check")} Inquiry siap</div><h3>Inquiry Anda Siap Dikirim!</h3>
     <p>Terima kasih atas ketertarikan Anda terhadap program Nexovate.</p>
     <p class="mute small">Silakan lanjutkan pengiriman pesan melalui WhatsApp kepada Relationship Officer kami untuk mendiskusikan kebutuhan program dan memperoleh proposal penawaran yang sesuai.</p>
     ${opts.saveNote||""}`
   :`<h3>${esc(opts.title||"Pratinjau pesan WhatsApp")}</h3><p class="mute small">Periksa pesan di bawah. Pesan tidak terkirim otomatis — Anda yang menekan tombol kirim di WhatsApp.</p>`}
   <p class="small" style="margin:10px 0 6px"><b>Relationship Officer:</b> ${esc(RO.name)} · ${esc(RO.wa)}</p>
   <div class="msg" id="wamsg">${esc(message)}</div>
   <p class="small mute" style="margin:10px 0">${ic("info")} Melanjutkan akan membuka WhatsApp (Web atau aplikasi) — platform pesan eksternal di luar Nexovate Transformation Hub.</p>
   ${ready?`<p class="small"><b>Pengajuan inquiry belum merupakan konfirmasi pemesanan atau kesepakatan harga.</b></p>`:""}
   <div class="row" style="margin-top:12px">
     <a class="btn wa" id="waGo" href="${esc(waUrl(message))}" target="_blank" rel="noopener">${ic("wa")} ${ready?"Buka WhatsApp":"Kirim via WhatsApp"}</a>
     <button class="btn s" data-act="copymsg">${ic("copy")} ${ready?"Salin Ringkasan Inquiry":"Salin pesan"}</button>
     ${ready?`<button class="btn g" data-act="backcat">Kembali ke Katalog</button>`:`<button class="btn g" data-act="closemod">Batal</button>`}
   </div>`);
  $("#waGo").addEventListener("click",()=>{ track("wa", opts.code||""); });
  S._msg = message;
}

/* ================= data loading ================= */
async function init(){
  renderShell();
  route();
  try{
    const r = await fetch("catalog.json"); if(!r.ok) throw new Error("HTTP "+r.status);
    const d = await r.json();
    S.base = d.products.map(p => ({...p, status:"published"}));
    S.bundles = d.bundles; S.stages = d.stages; S.pj = d.pillarJourneys; S.ext = d.extensions; S.formats = d.formats; S.summary = d.pillarSummary; S.forms = d.deliveryForms; S.featuredDefault = d.featuredDefault;
    rebuild(); S.ready = true;
    S.cart = S.cart.filter(i => P(i.code)); S.cmp = S.cmp.filter(c => P(c));
    persist(); route();
  }catch(e){ S.loadErr = String(e.message||e); route(); }
  connect();
}
function rebuild(){
  const m = new Map(S.base.map(p=>[p.code,{...p}]));
  Object.values(S.overrides).forEach(o => { if(!o||!o.code) return; m.set(o.code, {...(m.get(o.code)||{journey:[],agenda:[],needs:[],tgroups:[],ind:[],bundleWith:[],approach:[],modules:[],indicators:{}}), ...o}); });
  S.products = [...m.values()].sort((a,b)=>a.code.localeCompare(b.code));
  S.by = Object.fromEntries(S.products.map(p=>[p.code,p]));
}
async function connectWeb(){
  try{ API.cfg = await apiFetch("/api/config"); }catch(e){ API.cfg=null; return; }
  if (!API.cfg.backend) return;
  S.canWrite = true;
  try{ const c=await apiFetch("/api/catalog"); S.overrides={}; (c.products||[]).forEach(p=>{ S.overrides[p.code]=p; }); if(Array.isArray(c.featured)) S.featured=c.featured; rebuild(); softRender(); }
  catch(e){ S.catNote="Data katalog dari server belum dapat dimuat; menampilkan katalog dasar."; }
  if (API.token){ try{ const me=await adminCall("me"); S.isAdmin=true; API.role=me.role; API.email=me.email; renderShell(true); if(curRoute().name==="admin") route(); }catch(e){ adminLogout(true); } }
  if (S.events.length) flushEvents();
  addEventListener("pagehide", flushEvents);
}
function adminLogout(silent){ API.token=null; API.email=null; API.role=null; try{ sessionStorage.removeItem("nx_admin"); }catch(e){} S.isAdmin=false; S.admin.loaded=false; renderShell(true); if(!silent){ toast("Anda telah keluar dari Admin Portal"); route(); } }
async function adminLogin(email, pw){
  const err=$("#alerr"); err.textContent="";
  if (!API.cfg||!API.cfg.supabaseUrl||!API.cfg.supabaseAnonKey){ err.textContent="Supabase Auth belum dikonfigurasi di server."; return; }
  try{
    const r=await fetch(API.cfg.supabaseUrl.replace(/\/$/,"")+"/auth/v1/token?grant_type=password",{method:"POST",headers:{apikey:API.cfg.supabaseAnonKey,"content-type":"application/json"},body:JSON.stringify({email,password:pw})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||!j.access_token){ err.textContent="Email atau password salah."; return; }
    API.token=j.access_token; const me=await adminCall("me");
    API.email=me.email; API.role=me.role; S.isAdmin=true; try{ sessionStorage.setItem("nx_admin",JSON.stringify({token:API.token,email:me.email})); }catch(e){}
    renderShell(true); route(); toast("Masuk sebagai "+me.email,"ok");
  }catch(e){ API.token=null; err.textContent = e.status===403 ? "Akun ini belum terdaftar sebagai admin." : "Login gagal: "+e.message; }
}
async function connect(){
  if (API.mode==="web") return connectWeb();
  if (!window.claude || !window.claude.use) return;
  try{
    const [db,user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
    S.db=db; S.user=user;
    if (user){ try{ S.uid = await user.id(); }catch(e){} try{ S.isAdmin = !!(await user.canEdit()); }catch(e){} try{ const c=await user.can("data.write"); S.canWrite = c; }catch(e){} }
    renderShell(true);
    if (db){
      let t = setTimeout(()=>{ S.catNote="Pengaturan katalog belum dapat dimuat; menampilkan data katalog dasar."; },10000);
      db.collection("catalog/main/products").onSnapshot(s=>{ clearTimeout(t); S.overrides={}; s.docs.forEach(d=>{ S.overrides[d.id]=d.data(); }); rebuild(); softRender(); },()=>clearTimeout(t));
      db.doc("catalog/settings").onSnapshot(s=>{ if(s.exists){ const d=s.data(); if(Array.isArray(d.featured)) S.featured=d.featured; if(Array.isArray(d.officers)&&d.officers.length) S.officers=d.officers; } softRender(); },()=>{});
    }
    if (S.events.length) flushEvents();
  }catch(e){}
}
function softRender(){ const r = curRoute(); if (S.ready && !$("#mod") && ["overview","programs","pillar","admin","bundles","detail"].includes(r.name)) rerender(); }

/* ================= shell ================= */
const NAV = [
 ["DISCOVER",[["overview","home","Overview"],["pillar-innovation","bulb","Innovation Transformation"],["pillar-human-capital","users","Human Capital Transformation"],["pillar-digital","cpu","Digital Transformation"]]],
 ["TRANSFORMATION SOLUTIONS",[["journey","route","Transformation Journey"],["finder","spark","Smart Program Finder"],["bundles","layers","Program Bundling"],["compare","cols","Compare Programs"]]],
 ["MY SELECTION",[["saved","heart","Saved Programs"],["cart","cart","My Inquiry Cart"],["proposal","send","Request Proposal"]]],
 ["SUPPORT",[["about","info","About Nexovate"],["faq","help","Frequently Asked Questions"],["contact","phone","Contact Relationship Officer"]]]];
function renderShell(again){
  const col = load("nx_col",false);
  const app = $("#app"); app.classList.toggle("col", !!col);
  $("#side").innerHTML = `
   <div class="brand"><img src="${LOGO}" alt="Nexovate" width="94" height="30" decoding="async"><span class="mk">${ic("spark")}</span></div>
   ${NAV.map(([h,items])=>`<div class="navh">${h}</div><nav class="nav" aria-label="${h}">${items.map(([r,i,t])=>`<button data-go="${r}" title="${t}">${ic(i)}<span>${t}</span>${r==="cart"?`<b class="badge" data-count="cart"></b>`:r==="saved"?`<b class="badge" data-count="saved"></b>`:r==="compare"?`<b class="badge" data-count="cmp"></b>`:""}</button>`).join("")}</nav>`).join("")}
   ${S.isAdmin?`<div class="navh">INTERNAL</div><nav class="nav"><button data-go="admin">${ic("lock")}<span>Admin Portal</span></button></nav>`:""}
   <div class="ro" style="margin-top:18px"><b>${RO.name}</b><small>Relationship Officer · Nexovate</small><p>Butuh bantuan memilih program yang tepat untuk organisasi Anda?</p><button class="btn wa sm" style="width:100%" data-act="consult">${ic("wa")} Konsultasikan Kebutuhan Anda</button></div>`;
  updateCounts(); markNav();
}
function updateCounts(){
  const n = {cart:S.cart.length, saved:S.saved.size, cmp:S.cmp.length};
  document.querySelectorAll("[data-count]").forEach(el=>{ const v=n[el.dataset.count]; el.textContent=v||""; el.style.display=v?"":"none"; });
}
function markNav(){ const h = location.hash.slice(1)||"overview"; document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("on", b.dataset.go===h || (h.startsWith("program-")&&P(h.slice(8).toUpperCase())&&b.dataset.go==="pillar-"+P(h.slice(8).toUpperCase()).pillar))); }

/* ================= router ================= */
function curRoute(){
  const h = location.hash.slice(1) || "overview";
  if (/^program-(it|hc|dt)-\d+/.test(h)) return {name:"detail", code:h.slice(8).toUpperCase()};
  if (h.startsWith("pillar-")) return {name:"pillar", pillar:h.slice(7)};
  return {name:h};
}
const TITLES = {overview:["Nexovate Transformation Hub","Your Gateway to Integrated Organizational Transformation."],programs:["Hasil Pencarian","Pencarian di seluruh katalog"],journey:["Transformation Journey","Enam tahap transformasi Nexovate"],finder:["Smart Program Finder","Rekomendasi program berbasis kebutuhan"],bundles:["Program Bundling","Paket program terintegrasi"],compare:["Compare Programs","Bandingkan hingga 3 program"],saved:["Saved Programs","Program yang Anda simpan"],cart:["My Inquiry Cart","Keranjang Program"],proposal:["Request Proposal","Formulir inquiry"],about:["About Nexovate","Transformation, Innovation & Implementation Partner"],faq:["Frequently Asked Questions","Pertanyaan umum"],contact:["Contact Relationship Officer","Hubungi kami"],privacy:["Privacy Policy","Kebijakan privasi inquiry"],admin:["Admin Portal","Khusus personel Nexovate"]};
function route(){
  let r = curRoute(); const main = $("#main");
  if (r.name==="programs" && !S.f.q.trim()){ history.replaceState(null,"","#overview"); r={name:"overview"}; S._toPillars=true; }
  main.classList.remove("hasbar");
  let t = TITLES[r.name] || TITLES.overview;
  if (r.name==="pillar" && PIL[r.pillar]) t=[PIL[r.pillar].name, PIL[r.pillar].tag];
  if (r.name==="detail" && P(r.code)) t=[P(r.code).code+" · "+pil(P(r.code)).name, "Detail program"];
  $("#ttl").textContent = t[0]; $("#sub").textContent = t[1];
  document.title = (r.name==="overview"?"Nexovate Transformation Hub":t[0]+" · Nexovate");
  markNav(); $("#app").classList.remove("open");
  if (!S.ready){ main.innerHTML = S.loadErr ? `<div class="card empty">${ic("info")}<h3>Katalog belum dapat dimuat</h3><p>${esc(S.loadErr)}</p><button class="btn p" data-act="reload">Coba lagi</button></div>` : skeleton(); return; }
  const fn = {overview:vOverview,programs:vCatalog,pillar:vCatalog,detail:vDetail,journey:vJourney,finder:vFinder,bundles:vBundles,compare:vCompare,saved:vSaved,cart:vCart,proposal:vProposal,about:vAbout,faq:vFaq,contact:vContact,privacy:vPrivacy,admin:vAdmin}[r.name] || vOverview;
  main.innerHTML = fn(r) + footer();
  if (r.name==="detail"){ main.classList.add("hasbar"); if (P(r.code)) track("view", r.code); }
  if (r.name==="admin") adminLoad();
  window.scrollTo({top:0});
  if (S._toPillars && S.ready && $("#pillars")){ S._toPillars=false; $("#pillars").scrollIntoView(); }
  const h1 = main.querySelector("h2"); if (h1){ h1.setAttribute("tabindex","-1"); }
}
const skeleton = () => `<div class="skel" style="height:280px;margin-bottom:18px"></div><div class="g4">${'<div class="skel" style="height:130px"></div>'.repeat(4)}</div><div class="grid sec">${'<div class="skel"></div>'.repeat(6)}</div>`;

/* ================= views: overview ================= */
function heroArt(){
  const pts=[[40,250],[120,205],[200,215],[280,150],[360,120],[440,60]];
  const cols=["#6E9BFF","#6E9BFF","#8B85FF","#8B85FF","#34C6DD","#34C6DD"];
  const path = "M"+pts.map(p=>p.join(",")).join(" L");
  return `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid meet" aria-label="Peta enam tahap transformation journey">
   <defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stop-color="#2563EB"/><stop offset=".5" stop-color="#6D5BFF"/><stop offset="1" stop-color="#22B8CF"/></linearGradient></defs>
   ${[0,1,2,3].map(i=>`<line x1="20" x2="470" y1="${70+i*60}" y2="${70+i*60}" stroke="#ffffff14"/>`).join("")}
   <path d="${path}" stroke="url(#hg)" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
   <path d="${path} L440,290 L40,290 Z" fill="url(#hg)" opacity=".10"/>
   ${pts.map((p,i)=>`<g><circle cx="${p[0]}" cy="${p[1]}" r="19" fill="#0B1F3A" stroke="${cols[i]}" stroke-width="4"/><text x="${p[0]}" y="${p[1]+5}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${i+1}</text>
     <text x="${p[0]}" y="${p[1]+(i%2?-30:38)}" text-anchor="middle" font-size="10.5" fill="#C9D5E8">${STAGES[i].split(" & ")[0]}</text></g>`).join("")}
   <path d="M18 22 L34 40 L18 58 L24 40 Z M40 22 L30 40 L40 58 L56 40 Z" fill="#E53935" transform="translate(0 180) scale(.55)"/>
  </svg>`;
}
function vOverview(){
  const ps = pub();
  const pillars = [...new Set(ps.map(p=>p.pillar))];
  const modes = [...new Set(ps.flatMap(methodsOf))];
  const feat = (S.featured ?? S.featuredDefault).map(P).filter(p=>p&&p.status==="published");
  return `
  <section class="hero">
    <div><div class="eyb">Integrated Transformation Product Catalogue 2027</div>
      <h2>Transform Your Organization. Start with the Right Solution.</h2>
      <p>Eksplorasi ${ps.length} program unggulan Nexovate yang dirancang untuk memperkuat kapabilitas individu, mendorong inovasi, dan mempercepat transformasi organisasi.</p>
      <div class="row"><button class="btn p" data-go="programs">${ic("grid")} Jelajahi Program</button><button class="btn w" data-go="finder">${ic("spark")} Temukan Program yang Tepat</button><button class="btn g" style="color:#fff" data-act="consult">${ic("wa")} Konsultasi dengan Relationship Officer</button></div>
    </div>
    <div class="fig">${heroArt()}</div>
  </section>
  <div class="g4 sec">
    ${[["grid",ps.length,"Transformation Programs","Lihat program per pilar","pillars"],["layers",pillars.length,"Transformation Pillars","Inovasi · Human Capital · Digital","pillars"],["route",S.stages.length,"Transformation Journey Stages","Discover hingga Sustain","journey"],["monitor",modes.length,"Learning Delivery Modes",modes.join(" · "),"modes"]]
      .map(([i,n,k,d,go])=>`<button class="card stat" data-act="stat" data-v="${go}"><div class="ic">${ic(i)}</div><div class="n">${n}</div><div class="k">${k}</div><div class="d">${esc(d)}</div></button>`).join("")}
  </div>
  <section class="sec" id="pillars"><div class="sech"><div><h2 class="h">Tiga pilar transformasi</h2><p class="lead">Setiap program dapat dijalankan mandiri atau dirangkai lintas pilar.</p></div></div>
   <div class="g3">${Object.values(PIL).map(pl=>{ const n=ps.filter(p=>p.pillar===pl.key).length; const ben=(S.pj[pl.key]||[]).filter((_,i)=>[2,4,5].includes(i)).map(s=>s.outcomes);
     return `<article class="card pillar" style="--pc:${pl.col};--pt:${pl.tint}"><div class="row" style="justify-content:space-between"><div class="ic">${ic(pl.icon)}</div><span class="chip ${pl.cls}">${n} program</span></div>
      <h3 style="margin:0">${pl.name}</h3><q>“${pl.tag}”</q><p class="mute small" style="margin:0">${esc(firstSentence(S.summary[pl.key]||""))}</p>
      <ul class="l small">${ben.map(b=>`<li>${esc(b)}</li>`).join("")}</ul>
      <button class="btn s" style="margin-top:auto" data-go="pillar-${pl.key}">Explore Programs ${ic("arrow")}</button></article>`; }).join("")}</div>
  </section>
  <section class="sec"><div class="sech"><div><h2 class="h">Recommended Programs</h2><p class="lead">Pilihan kurasi tim Nexovate.</p></div><button class="btn g" data-go="programs">Lihat semua ${ic("arrow")}</button></div>
    ${feat.length?`<div class="grid">${feat.map(card).join("")}</div>`:`<div class="card empty">${ic("award")}<p>Belum ada program yang ditandai sebagai Recommended Program.</p></div>`}</section>
  <section class="sec"><div class="sech"><div><h2 class="h">Transformation Journey</h2><p class="lead">Klik tahap untuk melihat program yang dipetakan.</p></div><button class="btn g" data-go="journey">Buka journey lengkap ${ic("arrow")}</button></div>
    <div class="card pad"><div class="road">${S.stages.map(s=>`<button class="stg" data-act="jgo" data-n="${s.n}"><div class="dot">${s.n}</div><b>${esc(s.name)}</b><small>${pub().filter(p=>p.stage===s.name).length} program</small></button>`).join("")}</div></div></section>
  <section class="sec"><div class="banner"><div><h3>Belum menemukan program yang sesuai?</h3><p>Ceritakan tantangan dan kebutuhan organisasi Anda. Temukan rekomendasi program yang relevan dengan tujuan transformasi Anda.</p></div><button class="btn w" data-go="finder">${ic("spark")} Find My Program</button></div></section>`;
}

/* ================= product card ================= */
function card(p){
  const pl=pil(p); const saved=S.saved.has(p.code); const inC=S.cmp.includes(p.code);
  return `<article class="card pc" style="--pcol:${pl.col}">${pattern(p)}
   <div class="tp"><div class="row" style="gap:6px"><span class="chip ${pl.cls} code">${esc(p.code)}</span><span class="chip">${esc(pl.name.replace(" Transformation",""))}</span></div>
    <button class="sv ${saved?"on":""}" data-act="save" data-c="${esc(p.code)}" aria-pressed="${saved}" aria-label="${saved?"Hapus dari":"Simpan ke"} Saved Programs">${ic("heart")}</button></div>
   <h3><a href="#program-${esc(p.slug||p.code.toLowerCase())}">${esc(p.name)}</a></h3>
   <p class="ds">${esc(firstSentence(p.description))}</p>
   <div class="meta">
    <div>${ic("award")}<span><b>Level</b><br>${esc(p.level)}</span></div><div>${ic("route")}<span><b>Stage</b><br>${esc(p.stage)}</span></div>
    <div>${ic("monitor")}<span><b>Metode</b><br>${METHOD_LABEL}</span></div><div>${ic("clock")}<span><b>Durasi</b><br>${esc(p.duration==="TBC"?"TBC — disesuaikan":p.duration)}</span></div>
    <div style="grid-column:1/-1">${ic("users")}<span><b>Target</b> ${esc((p.targets||[]).slice(0,3).join(" · "))}${(p.targets||[]).length>3?" …":""}</span></div>
   </div>
   <div class="out"><b>Output utama:</b> ${esc(mainOutput(p))}</div>
   <label class="tog"><input type="checkbox" data-act="cmp" data-c="${esc(p.code)}" ${inC?"checked":""}> Bandingkan</label>
   <div class="acts"><a class="btn p sm" href="#program-${esc(p.code.toLowerCase())}">Lihat Detail Program</a><button class="btn s sm" data-act="quote" data-c="${esc(p.code)}">Ajukan Penawaran</button><button class="btn g sm" data-act="add" data-c="${esc(p.code)}">${ic("cart")} Tambahkan ke Keranjang Inquiry</button></div>
  </article>`;
}

/* ================= catalogue ================= */
const FILTERS = [
 ["pillar","Pilar",()=>Object.values(PIL).map(p=>[p.key,p.name])],
 ["method","Metode pelaksanaan",()=>[["Online","Online"],["Offline","Offline"],["Online / Offline","Online / Offline"]]],
 ["dur","Durasi",()=>[["2 Hari Offline","2 Hari Offline"],["3 Hari Online","3 Hari Online"],["2 Hari Offline / 3 Hari Online","2 Hari Offline / 3 Hari Online"],["TBC","TBC (disesuaikan)"]]],
 ["level","Level",()=>[...new Set(pub().map(p=>p.level))].sort().map(x=>[x,x])],
 ["stage","Journey stage",()=>STAGES.map(s=>[s,s])],
 ["tg","Target peserta",()=>TGS],
 ["need","Kebutuhan bisnis",()=>NEEDS]];
function filtered(base){
  const f=S.f; const q=f.q.trim().toLowerCase();
  let list = base.filter(p => {
    if (q){ const hay=[p.code,p.name,p.description,p.painPoints,(p.modules||[]).join(" "),(p.targets||[]).join(" "),p.stage,p.level].join(" ").toLowerCase(); if (!q.split(/\s+/).every(w=>hay.includes(w))) return false; }
    if (f.pillar.length && !f.pillar.includes(p.pillar)) return false;
    if (f.method.length && !f.method.includes(p.method)) return false;
    if (f.dur.length && !f.dur.includes(p.duration)) return false;
    if (f.level.length && !f.level.includes(p.level)) return false;
    if (f.stage.length && !f.stage.includes(p.stage)) return false;
    if (f.tg.length && !f.tg.some(t=>(p.tgroups||[]).includes(t))) return false;
    if (f.need.length && !f.need.some(t=>(p.needs||[]).includes(t))) return false;
    return true; });
  const k=S.sort;
  list.sort((a,b)=> k==="name"?a.name.localeCompare(b.name): k==="name-d"?b.name.localeCompare(a.name): k==="code-d"?b.code.localeCompare(a.code): a.code.localeCompare(b.code));
  return list;
}
function vCatalog(r){
  if (r.name==="pillar"){ if (!PIL[r.pillar]) return vOverview(); S.f.pillar=[r.pillar]; }
  const base = r.name==="pillar" ? pub().filter(p=>p.pillar===r.pillar) : pub(); const list = filtered(base);
    const pl = r.name==="pillar" ? PIL[r.pillar] : null;
  return `
  ${pl?`<div class="card pad" style="border-top:5px solid ${pl.col};margin-bottom:18px"><div class="row" style="justify-content:space-between"><div><h2 class="h">${pl.name}</h2><p class="lead" style="margin:0">“${pl.tag}”</p></div><span class="chip ${pl.cls}">${base.filter(p=>p.pillar===pl.key).length} program</span></div><p class="small mute" style="margin:10px 0 0;max-width:95ch">${esc(S.summary[pl.key]||"")}</p></div>`
     :`<h2 class="h">Hasil pencarian</h2><p class="lead">Pencarian di ketiga pilar. Jelajahi per pilar: ${Object.values(PIL).map(x=>`<a href="#pillar-${x.key}">${x.name}</a>`).join(" · ")}.</p>`}
  <div class="cat">
   <div>
    <div class="tb">
     <div class="row"><b id="cnt" aria-live="polite">Menampilkan ${list.length} dari ${base.length} program.</b>${S.f.q?`<span class="chip">“${esc(S.f.q)}” <button class="btn g sm" style="min-height:24px;padding:0" data-act="clearq" aria-label="Hapus pencarian">${ic("x")}</button></span>`:""}</div>
     <div class="row">
      <select class="in" style="width:auto;min-height:38px;font-size:calc(14px * var(--fs))" data-act="sort" aria-label="Urutkan">
       ${[["code","Kode A–Z"],["code-d","Kode Z–A"],["name","Nama A–Z"],["name-d","Nama Z–A"]].map(([v,t])=>`<option value="${v}" ${S.sort===v?"selected":""}>${t}</option>`).join("")}</select>
      <div class="seg" role="group" aria-label="Tampilan"><button class="${S.view==="grid"?"on":""}" data-act="view" data-v="grid">${ic("grid")} Grid</button><button class="${S.view==="table"?"on":""}" data-act="view" data-v="table">${ic("table")} Table</button></div>
      <button class="btn s sm" data-act="pdf">${ic("down")} Export PDF${S.sel.size?` (${S.sel.size})`:""}</button>
     </div>
    </div>
    ${list.length? (S.view==="grid"?`<div class="grid">${list.map(card).join("")}</div>`:tableView(list)) : `<div class="card empty">${ic("search")}<h3>Tidak ada program yang cocok</h3><p>Coba ubah kata kunci pencarian.</p><button class="btn s" data-act="clearf">Hapus pencarian</button></div>`}
    ${S.cmp.length?`<div class="card pad sec row" style="justify-content:space-between"><span><b>${S.cmp.length}/3</b> program dipilih untuk dibandingkan: ${S.cmp.map(esc).join(", ")}</span><button class="btn p sm" data-go="compare">${ic("cols")} Bandingkan Program</button></div>`:""}
    ${ctxBanner()}
   </div>
  </div>`;
}
function tableView(list){
  const cols=["","Product Code","Nama Program","Deskripsi Program","Target Peserta","Level","Journey Stage","Metode Pelaksanaan","Hari Pelatihan","Output Peserta","Output Lembaga","Expected Outcome Lembaga","Action"];
  return `<div class="card tw"><table class="t stack"><thead><tr>${cols.map((c,i)=>i===1?`<th><button data-act="sortcol" data-v="code">${c} ${ic("chev")}</button></th>`:i===2?`<th><button data-act="sortcol" data-v="name">${c} ${ic("chev")}</button></th>`:`<th>${c||'<span class="sr">Pilih</span>'}</th>`).join("")}</tr></thead><tbody>
  ${list.map(p=>{ const x=S.expanded===p.code; return `<tr class="${x?"x":""}">
   <td><input type="checkbox" aria-label="Pilih ${esc(p.code)} untuk export" data-act="sel" data-c="${esc(p.code)}" ${S.sel.has(p.code)?"checked":""}></td>
   <td><span class="chip ${pil(p).cls} code">${esc(p.code)}</span></td><td><b>${esc(p.name)}</b></td>
   <td><div class="${x?"":"clamp"}">${esc(p.description)}</div></td><td>${esc((p.targets||[]).join("; "))}</td><td>${esc(p.level)}</td><td>${esc(p.stage)}</td><td>${METHOD_LABEL}</td>
   <td>${esc(p.duration==="TBC"?"TBC — "+TBC_MSG:p.duration)}</td><td><div class="${x?"":"clamp"}">${esc(p.outputPeserta)}</div></td><td><div class="${x?"":"clamp"}">${esc(p.outputLembaga)}</div></td><td><div class="${x?"":"clamp"}">${esc(p.expectedOutcome)}</div></td>
   <td><div class="row" style="gap:4px;flex-wrap:nowrap"><button class="btn s sm" data-act="exp" data-c="${esc(p.code)}">${x?"Tutup":"Expand"}</button><a class="btn p sm" href="#program-${esc(p.code.toLowerCase())}">Detail</a><button class="btn g sm" data-act="add" data-c="${esc(p.code)}" aria-label="Tambah ke keranjang">${ic("cart")}</button></div></td></tr>`; }).join("")}
  </tbody></table></div>`;
}
const ctxBanner = () => `<div class="banner sec"><div><h3>Every organization has a different transformation journey.</h3><p>Tidak menemukan program yang sepenuhnya sesuai dengan kebutuhan Anda? Nexovate dapat membantu merancang program pengembangan kompetensi dan transformasi yang disesuaikan dengan tantangan organisasi Anda.</p></div><button class="btn w" data-act="consult">${ic("wa")} Let's Discuss Your Needs</button></div>`;

/* ================= detail ================= */
function vDetail(r){
  const p = P(r.code);
  if (!p || p.status!=="published") return `<div class="card empty">${ic("search")}<h3>Program tidak ditemukan</h3><p>Kode ${esc(r.code)} tidak tersedia di katalog publik.</p><button class="btn p" data-go="programs">Kembali ke katalog</button></div>`;
  const pl=pil(p); const ms=methodsOf(p); const rel=relatedOf(p); const saved=S.saved.has(p.code);
  const core = (p.journey||[]).filter(j=>!j.optional), opt=(p.journey||[]).filter(j=>j.optional);
  const secs=[["a","Overview"],["b","Why This Program?"],["c","Learning Objectives"],["d","Learning Modules"],["e","Learning Journey"],["f","Delivery Architecture"],["g","Deliverables & Impact"],["h","Related Programs"]];
  return `
  <div class="row small mute" style="margin-bottom:10px"><a href="#overview">Overview</a> ${ic("chev")} <a href="#pillar-${pl.key}">${pl.name}</a> ${ic("chev")} <span>${esc(p.code)}</span></div>
  <div class="dlay"><div>
   <header class="dhead dsec" id="sa"><svg class="pat2" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 8 L30 32 L8 56 M56 8 L34 32 L56 56"/></svg>
    <div class="row"><span class="chip ${pl.cls} code">${esc(p.code)}</span><span class="chip" style="background:#ffffff1a;color:#fff;border:0">${pl.name}</span><span class="chip" style="background:#ffffff1a;color:#fff;border:0">${esc(p.stage)}</span></div>
    <h2>${esc(p.name)}</h2><p>${esc(p.description)}</p></header>
   <nav class="anav" aria-label="Bagian halaman">${secs.map(([k,t])=>`<a href="#program-${esc(p.code.toLowerCase())}" data-act="jump" data-s="s${k}">${t}</a>`).join("")}</nav>
   <section class="card pad dsec" style="margin-top:6px"><h3><span class="lt">A</span>Program Overview</h3>
    <div class="facts">${[["Product code",p.code],["Pilar",pl.name],["Program level",p.level],["Transformation stage",p.stage],["Delivery method",METHOD_LABEL],["Training duration",durLabel(p)],["Pricing","Request Quotation"]].map(([k,v])=>`<div class="fact"><small>${k}</small><b>${esc(v)}</b></div>`).join("")}</div>
    <h4 style="margin:16px 0 6px">Target participants</h4><div class="row">${(p.targets||[]).map(t=>`<span class="chip">${esc(t)}</span>`).join("")}</div></section>
   <section class="card pad dsec sec" id="sb"><h3><span class="lt">B</span>Why This Program?</h3><p class="mute small" style="margin-top:0">Business pain points yang dijawab program ini:</p>
    <ul class="l">${splitList(p.painPoints.replace(/\.$/,"")).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section>
   <section class="card pad dsec sec" id="sc"><h3><span class="lt">C</span>Learning Objectives</h3>
    <div class="g2">${core.map(j=>`<div class="fact"><small>${esc(j.stage.split(" — ")[0])}</small><b style="font-weight:600">${esc(j.objective)}</b></div>`).join("")}</div>
    <p class="small mute">Learning approach: ${esc((p.approach||[]).join(" · "))}</p></section>
   <section class="card pad dsec sec" id="sd"><h3><span class="lt">D</span>Key Learning Modules</h3>
    ${(p.modules||[]).map((m,i)=>`<details class="acc" ${i===0?"open":""}><summary><span class="num">${i+1}</span>${esc(m)}</summary><div class="bd mute">Modul ${i+1} dari ${p.modules.length} pada program ${esc(p.code)}. Detail sub-topik disesuaikan dengan konteks organisasi saat scoping.</div></details>`).join("")}</section>
   <section class="card pad dsec sec" id="se"><h3><span class="lt">E</span>Individual Big Learning Journey</h3>
    <p class="small mute" style="margin-top:0">Titik biru = pelatihan inti. Titik abu-abu = layanan opsional pre-/post-program (di luar pelatihan inti, dikontrak terpisah).</p>
    <div class="tl">${(p.journey||[]).map(j=>`<div class="tli ${j.optional?"opt":""}"><div class="card"><div class="row" style="justify-content:space-between"><b>${esc(j.stage)}</b><span class="chip ${j.optional?"warn":"ok"}">${j.optional?"Opsional":"Pelatihan inti"}</span></div>
      <dl class="kv"><dt>Learning objective</dt><dd>${esc(j.objective)}</dd><dt>Key activities</dt><dd>${esc(j.activities)}</dd><dt>Tools & frameworks</dt><dd>${esc(j.tools)}</dd><dt>Learning method</dt><dd>${esc(j.method)}</dd><dt>Deliverables</dt><dd>${esc(j.deliverables)}</dd><dt>Evaluation</dt><dd>${esc(j.evaluation)}</dd></dl></div></div>`).join("")}</div></section>
   <section class="card pad dsec sec" id="sf"><h3><span class="lt">F</span>Learning Delivery Architecture</h3>${agendaView(p)}</section>
   <section class="card pad dsec sec" id="sg"><h3><span class="lt">G</span>Program Deliverables & Impact</h3>
    <div class="g3" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
     ${[["1. Output Peserta",p.outputPeserta,"user"],["2. Output Lembaga",p.outputLembaga,"layers"],["3. Expected Outcome Lembaga",p.expectedOutcome,"target"]].map(([t,v,i])=>`<div class="fact"><div class="row" style="gap:8px;margin-bottom:6px;color:var(--blue)">${ic(i)}<b style="color:var(--ink)">${t}</b></div>${t.startsWith("3")?`<p class="small" style="margin:0">${esc(v)}</p>`:`<ul class="l small">${splitList(v).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`}</div>`).join("")}
    </div>
    ${p.indicators&&p.indicators.learning?`<h4 style="margin:16px 0 6px">Success indicators</h4><dl class="kv"><dt>Pembelajaran (L1–L2)</dt><dd>${esc(p.indicators.learning)}</dd><dt>Penerapan (L3)</dt><dd>${esc(p.indicators.application)}</dd><dt>Dampak organisasi (L4)</dt><dd>${esc(p.indicators.impact)}</dd></dl>`:""}
    <p class="note small" style="margin-top:14px">Output peserta dan output lembaga dihasilkan selama program. Hasil organisasi (expected outcome) bergantung pada implementasi, kesiapan organisasi, dan dukungan manajemen.</p></section>
   <section class="dsec sec" id="sh"><h3><span class="lt">H</span>Related Programs</h3><div class="grid">${rel.map(card).join("")||'<p class="mute">Belum ada program terkait.</p>'}</div></section>
  </div>
  <aside class="dside"><div class="card sticky" id="panel">
    <span class="chip ${pl.cls} code" style="align-self:flex-start">${esc(p.code)}</span><b style="font-size:calc(16px * var(--fs));line-height:1.3">${esc(p.name)}</b>
    <div class="fl"><label for="dm">Metode pelaksanaan</label><select class="in" id="dm">${ms.map(m=>`<option>${m}</option>`).join("")}</select>
     <p class="small mute" id="dd" style="margin:6px 0 0">${esc(durFor(p,ms[0]))}</p></div>
    <div class="fl"><label for="dp">Jumlah peserta</label><input class="in" id="dp" type="number" min="1" inputmode="numeric" placeholder="mis. 30"></div>
    <div class="fl"><label for="ds">Jadwal yang diinginkan</label><input class="in" id="ds" type="month"></div>
    <div class="price"><span>Pricing status</span><b>Request Quotation</b></div>
    <button class="btn p" data-act="dquote" data-c="${esc(p.code)}">${ic("send")} Ajukan Penawaran Program</button>
    <button class="btn wa" data-act="dconsult" data-c="${esc(p.code)}">${ic("wa")} Konsultasikan Program</button>
    <div class="row" style="gap:8px"><button class="btn s sm" style="flex:1" data-act="save" data-c="${esc(p.code)}">${ic("heart")} ${saved?"Tersimpan":"Simpan Program"}</button><button class="btn s sm" style="flex:1" data-act="dadd" data-c="${esc(p.code)}">${ic("cart")} Keranjang</button></div>
    <p class="small mute" style="margin:0">${esc(PRICE_MSG)}</p>
  </div></aside></div>
  <div class="mbar"><button class="btn s" data-act="save" data-c="${esc(p.code)}" aria-label="Simpan">${ic("heart")}</button><button class="btn wa" data-act="dconsult" data-c="${esc(p.code)}">${ic("wa")} Konsultasi</button><button class="btn p" data-act="dquote" data-c="${esc(p.code)}">Ajukan Penawaran</button></div>`;
}
function agendaView(p){
  if (!(p.agenda||[]).length) return `<p class="note">${esc(TBC_MSG)} Arsitektur pembelajaran ditetapkan setelah konsultasi.</p>`;
  const tbc = p.duration==="TBC";
  const tabs = p.agenda.map((a,i)=>({i, label: tbc?"Inti engagement":a.label.replace(/^Format /,""), note: tbc?a.label:""}));
  return `${tbc?`<p class="note small">${esc(TBC_MSG)} ${esc(p.agenda[0].label)}</p>`:""}
   <div class="tabs" role="tablist">${tabs.map(t=>`<button role="tab" class="${t.i===0?"on":""}" data-act="atab" data-i="${t.i}">${esc(t.label)}</button>`).join("")}</div>
   ${p.agenda.map((a,i)=>`<div class="ag" data-i="${i}" ${i?"hidden":""}><div class="tw" style="max-height:none"><table class="t stack"><thead><tr><th>Hari</th><th>Tema Pembelajaran</th><th>Key Learning Topics</th><th>Learning Activities</th><th>Expected Daily Output</th></tr></thead><tbody>
    ${a.days.map(d=>`<tr><td><b>${esc(d.day)}</b></td><td>${esc(d.theme)}</td><td>${esc(d.topics)}</td><td>${esc(d.activities)}</td><td>${esc(d.output)}</td></tr>`).join("")}</tbody></table></div></div>`).join("")}`;
}

/* ================= journey ================= */
function vJourney(){
  const v=S.jview; const pl=PIL[v]; const n=S.jstage;
  const info = v==="integrated" ? S.stages[n-1] : {...S.stages[n-1], ...(S.pj[v]||[])[n-1]};
  const inStage = pub().filter(p=>p.stage===STAGES[n-1] && (v==="integrated"||p.pillar===v));
  const counts = STAGES.map(s=>pub().filter(p=>p.stage===s&&(v==="integrated"||p.pillar===v)).length);
  const selCnt = STAGES.map(s=>[...S.jsel].filter(c=>P(c)&&P(c).stage===s).length);
  return `<h2 class="h">Big Transformation Journey</h2><p class="lead">Enam tahap resmi transformasi Nexovate. Pilih tahap, centang program, lalu bangun journey Anda sendiri.</p>
  <div class="tabs" role="tablist">${[["integrated","Integrated Transformation Journey"],...Object.values(PIL).map(p=>[p.key,p.name+" Journey"])].map(([k,t])=>`<button role="tab" class="${v===k?"on":""}" data-act="jview" data-v="${k}">${t}</button>`).join("")}</div>
  <div class="card pad"><div class="road">${S.stages.map((s,i)=>`<button class="stg ${n===s.n?"on":""}" data-act="jstage" data-n="${s.n}" aria-pressed="${n===s.n}"><div class="dot">${s.n}${selCnt[i]?`<span class="sc">${selCnt[i]}</span>`:""}</div><span><b>${esc(s.name)}</b><small>${counts[i]} program</small></span></button>`).join("")}</div></div>
  <div class="g2 sec" style="grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)">
   <div class="card pad"><span class="chip">Tahap ${n}${pl?" · "+pl.name:""}</span><h3 style="font-size:calc(22px * var(--fs));margin:8px 0">${esc(STAGES[n-1])}</h3>
    <dl class="kv"><dt>Stage description</dt><dd>${esc(info.focus)}</dd><dt>Organizational challenge</dt><dd>${esc(info.challenge)}</dd><dt>Transformation objective</dt><dd>${esc(info.objective)}</dd><dt>Key deliverables</dt><dd>${esc(info.deliverables)}</dd><dt>Expected outcomes</dt><dd>${esc(info.outcomes)}</dd><dt>Success indicators</dt><dd>${esc(info.indicators)}</dd></dl></div>
   <div><h3>Relevant programs (${inStage.length})</h3>
    <div style="display:grid;gap:8px">${inStage.map(p=>`<label class="pick ${S.jsel.has(p.code)?"on":""}"><input type="checkbox" data-act="jsel" data-c="${esc(p.code)}" ${S.jsel.has(p.code)?"checked":""}><span><span class="chip ${pil(p).cls} code">${esc(p.code)}</span> <b>${esc(p.name)}</b><br><span class="small mute">${esc(p.level)} · ${METHOD_LABEL} · ${esc(p.duration==="TBC"?"Durasi TBC":p.duration)}</span><br><a class="small" href="#program-${esc(p.code.toLowerCase())}">Lihat detail</a></span></label>`).join("")||'<p class="mute">Tidak ada program di tahap ini untuk pilar terpilih.</p>'}</div></div>
  </div>
  <div class="card pad sec"><div class="row" style="justify-content:space-between"><div><h3 style="margin:0">Customized journey Anda</h3><p class="small mute" style="margin:4px 0 0">${S.jsel.size?`${S.jsel.size} program dari ${new Set([...S.jsel].map(c=>P(c)&&P(c).stage)).size} tahap.`:"Belum ada program dipilih."}</p></div>
   <div class="row"><button class="btn s sm" data-act="jclear" ${S.jsel.size?"":"disabled"}>Reset</button><button class="btn p" data-act="jbuild" ${S.jsel.size?"":"disabled"}>${ic("route")} Build Your Transformation Journey</button></div></div>
   ${S.jsel.size?`<div class="row" style="margin-top:12px">${[...S.jsel].filter(P).sort((a,b)=>stageNo(P(a).stage)-stageNo(P(b).stage)).map(c=>`<span class="chip">${stageNo(P(c).stage)}. ${esc(c)} <button class="btn g sm" style="min-height:22px;padding:0" data-act="jsel-x" data-c="${esc(c)}" aria-label="Hapus ${esc(c)}">${ic("x")}</button></span>`).join("")}</div>`:""}</div>`;
}

/* ================= finder ================= */
function vFinder(){
  const fd=S.fd;
  if (S.fres) return finderResults();
  const step=fd.step; const bar=`<div class="steps" aria-label="Langkah ${step} dari 5">${[1,2,3,4,5].map(i=>`<span class="${i<=step?"on":""}"></span>`).join("")}</div>`;
  const body = {
   1:`<h3>Step 1 — Organization Profile</h3><p class="mute small">Kategori industri organisasi Anda.</p><div class="opts">${INDS.map(([k,t])=>`<label class="opt"><input type="radio" name="ind" data-act="fd" data-k="industry" value="${k}" ${fd.industry===k?"checked":""}> ${t}</label>`).join("")}</div>`,
   2:`<h3>Step 2 — Business Challenges</h3><p class="mute small">Pilih satu atau lebih.</p><div class="opts">${NEEDS.map(([k,t])=>`<label class="opt"><input type="checkbox" data-act="fdm" data-k="ch" value="${k}" ${fd.ch.includes(k)?"checked":""}> ${t}</label>`).join("")}</div>
      <div class="fl" style="margin-top:12px"><label for="fdo">Lainnya (opsional)</label><input class="in" id="fdo" data-act="fdt" data-k="other" value="${esc(fd.other)}" placeholder="Tuliskan tantangan lain…"></div>`,
   3:`<h3>Step 3 — Target Participants</h3><div class="opts">${TGS.map(([k,t])=>`<label class="opt"><input type="checkbox" data-act="fdm" data-k="tg" value="${k}" ${fd.tg.includes(k)?"checked":""}> ${t}</label>`).join("")}</div>`,
   4:`<h3>Step 4 — Learning Preferences</h3><div class="opts">${["Online","Offline","Fleksibel"].map(t=>`<label class="opt"><input type="radio" name="pref" data-act="fd" data-k="pref" value="${t}" ${fd.pref===t?"checked":""}> ${t}</label>`).join("")}</div>`,
   5:`<h3>Step 5 — Transformation Goals</h3><p class="mute small">Pilih hasil yang ingin dicapai (berdasarkan tujuan tiap tahap journey Nexovate).</p><div class="opts">${S.stages.map(s=>`<label class="opt"><input type="checkbox" data-act="fdm" data-k="goals" value="${s.n}" ${fd.goals.includes(s.n)?"checked":""}> <span>${esc(s.objective)}<br><small class="mute">${esc(s.name)}</small></span></label>`).join("")}</div>
      <div class="fl" style="margin-top:12px"><label for="fdg">Kebutuhan tambahan (opsional)</label><textarea class="in" id="fdg" data-act="fdt" data-k="goalText" placeholder="mis. ingin fokus pada unit pelayanan publik">${esc(fd.goalText)}</textarea></div>`}[step];
  const ok = step===1?!!fd.industry: step===2?(fd.ch.length||fd.other.trim()): step===3?fd.tg.length: step===4?!!fd.pref: true;
  return `<div class="card pad" style="max-width:980px"><h2 class="h">Find the Right Transformation Solution for Your Organization.</h2><p class="lead">Jawab beberapa pertanyaan singkat untuk mendapatkan rekomendasi program yang sesuai dengan kebutuhan organisasi Anda.</p>
   ${bar}${body}
   <div class="row" style="justify-content:space-between;margin-top:18px"><button class="btn s" data-act="fprev" ${step===1?"disabled":""}>Kembali</button>
    <span class="small mute">Langkah ${step} dari 5</span>
    ${step<5?`<button class="btn p" data-act="fnext" ${ok?"":"disabled"}>Lanjut ${ic("arrow")}</button>`:`<button class="btn p" data-act="frun">${ic("spark")} Lihat Rekomendasi</button>`}</div></div>`;
}
function recommend(fd){
  const W={ch:40,goal:25,tg:20,pref:10,ind:5};
  const words = (fd.other+" "+fd.goalText).toLowerCase().split(/[^a-z0-9à-ÿ]+/).filter(w=>w.length>3);
  const res=[];
  pub().forEach(p=>{
    const ms=docMethods(p);
    let sc=0, max=0; const why=[];
    // challenges
    if (fd.ch.length || words.length){ max+=W.ch;
      const hit=fd.ch.filter(c=>(p.needs||[]).includes(c));
      let s = fd.ch.length ? Math.min(1, hit.length/Math.min(fd.ch.length,2)) : 0;
      if (words.length){ const hay=(p.name+" "+p.painPoints+" "+p.description+" "+(p.modules||[]).join(" ")).toLowerCase(); const wh=words.filter(w=>hay.includes(w)); if (wh.length){ s=Math.max(s, Math.min(.6, wh.length*.2)); why.push(`Kata kunci Anda muncul di materi program: ${[...new Set(wh)].slice(0,4).join(", ")}`);} }
      sc+=W.ch*s; if (hit.length) why.push(`Menjawab tantangan: ${hit.map(h=>(NEEDS.find(n=>n[0]===h)||[])[1]).join("; ")}`); }
    if (fd.goals.length){ max+=W.goal; const sn=stageNo(p.stage); const g = fd.goals.includes(sn)?1: fd.goals.some(x=>Math.abs(x-sn)===1)?.5:0; sc+=W.goal*g; if (g===1) why.push(`Dipetakan ke tahap ${p.stage} sesuai tujuan transformasi Anda`); else if (g) why.push(`Tahap ${p.stage} berdekatan dengan tujuan Anda`); }
    if (fd.tg.length){ max+=W.tg; const hit=fd.tg.filter(t=>(p.tgroups||[]).includes(t)); sc+=W.tg*Math.min(1,hit.length/fd.tg.length); if (hit.length) why.push(`Cocok untuk peserta: ${hit.map(h=>(TGS.find(n=>n[0]===h)||[])[1]).join(", ")}`); }
    if (fd.pref){ max+=W.pref; const nat = fd.pref==="Fleksibel" || ms.includes(fd.pref); sc+=W.pref*(nat?1:.5); why.push(fd.pref==="Fleksibel"?"Tersedia Offline dan Online":nat?`Desain program mendukung pelaksanaan ${fd.pref}`:`Dapat dilaksanakan ${fd.pref} (durasi dikonfirmasi saat konsultasi)`); }
    if (fd.industry && fd.industry!=="other"){ max+=W.ind; if ((p.ind||[]).includes(fd.industry)){ sc+=W.ind; why.push(`Relevan untuk sektor ${(INDS.find(i=>i[0]===fd.industry)||[])[1]}`); } }
    const score = max? Math.round(sc/max*100):0;
    const core = (fd.ch.length||words.length)? (sc>=W.ch*.3) : true;
    if (score>0 && core) res.push({p,score,why});
  });
  res.sort((a,b)=>b.score-a.score||a.p.code.localeCompare(b.p.code));
  let out=res.slice(0,5);
  if (out.length>3) out = out.filter((r,i)=>i<3 || r.score>=out[0].score*.6);
  const codes=new Set(out.map(r=>r.p.code));
  out.forEach(r=>{ const nx=(r.p.bundleWith||[]).map(P).filter(q=>q&&q.status==="published"&&!codes.has(q.code)).sort((a,b)=>stageNo(a.stage)-stageNo(b.stage)).find(q=>stageNo(q.stage)>=stageNo(r.p.stage)) || (r.p.bundleWith||[]).map(P).find(q=>q&&!codes.has(q.code)); r.next=nx||null; });
  return out;
}
function finderResults(){
  const res=S.fres;
  if (!res.length) return `<div class="card empty">${ic("search")}<h3>Belum ada program yang cocok</h3><p>Kombinasi preferensi Anda (mis. metode ${esc(S.fd.pref)}) tidak didukung program yang relevan. Ubah jawaban atau konsultasikan langsung.</p><div class="row" style="justify-content:center"><button class="btn s" data-act="fedit">Ubah jawaban</button><button class="btn wa" data-act="consult">${ic("wa")} Konsultasi</button></div></div>`;
  return `<h2 class="h">Rekomendasi untuk organisasi Anda</h2><p class="lead">Skor adalah <b>indicative relevance score</b> berbasis kecocokan data katalog — bukan probabilitas keberhasilan program. Bobot: tantangan 40%, tujuan 25%, peserta 20%, metode 10%, industri 5% (hanya kriteria yang Anda isi yang dihitung).</p>
  <div class="row" style="margin-bottom:14px"><button class="btn p" data-act="fall">${ic("cart")} Tambahkan Semua ke Inquiry</button><button class="btn wa" data-act="fwa">${ic("wa")} Diskusikan Rekomendasi Ini</button><button class="btn s" data-act="fedit">Ubah jawaban</button><button class="btn g" data-act="freset">Mulai ulang</button></div>
  <div style="display:grid;gap:14px">${res.map((r,i)=>`<article class="card pad" style="display:grid;grid-template-columns:110px minmax(0,1fr);gap:16px">
   <div><div class="score">${r.score}%</div><div class="small mute">relevansi indikatif</div><div class="bar" style="margin-top:8px"><i style="width:${r.score}%"></i></div><div class="small mute" style="margin-top:8px">#${i+1}</div></div>
   <div><div class="row"><span class="chip ${pil(r.p).cls} code">${esc(r.p.code)}</span><span class="chip">${esc(r.p.stage)}</span><span class="chip">${METHOD_LABEL}</span></div>
    <h3 style="margin:8px 0 4px">${esc(r.p.name)}</h3>
    <b class="small">Alasan rekomendasi</b><ul class="why">${r.why.map(w=>`<li>${esc(w)}</li>`).join("")}</ul>
    <div class="g2" style="margin-top:10px"><div class="out"><b>Learning output:</b> ${esc(mainOutput(r.p))}</div><div class="out"><b>Expected outcome:</b> ${esc(firstSentence(r.p.expectedOutcome))}</div></div>
    ${r.next?`<p class="small" style="margin:10px 0 0">Suggested next program: <a href="#program-${esc(r.next.code.toLowerCase())}">${esc(r.next.code)} — ${esc(r.next.name)}</a></p>`:""}
    <div class="row" style="margin-top:10px"><a class="btn s sm" href="#program-${esc(r.p.code.toLowerCase())}">Lihat Detail Rekomendasi</a><button class="btn g sm" data-act="add" data-c="${esc(r.p.code)}">${ic("cart")} Tambah ke Inquiry</button></div></div>
  </article>`).join("")}</div>`;
}

/* ================= compare ================= */
function vCompare(){
  const ps=S.cmp.map(P).filter(Boolean);
  const opts = c => `<option value="">— ganti dengan —</option>${pub().filter(p=>!S.cmp.includes(p.code)).map(p=>`<option value="${esc(p.code)}">${esc(p.code)} · ${esc(p.name)}</option>`).join("")}`;
  if (!ps.length) return `<div class="card empty">${ic("cols")}<h3>Belum ada program untuk dibandingkan</h3><p>Centang “Bandingkan” pada kartu program (maks. 3).</p><button class="btn p" data-go="programs">Jelajahi Program</button></div>`;
  const rows=[["Program name",p=>`<b>${esc(p.name)}</b>`],["Program description",p=>esc(p.description)],["Transformation pillar",p=>pil(p).name],["Target participants",p=>esc((p.targets||[]).join("; "))],["Business pain points",p=>esc(p.painPoints)],["Program level",p=>esc(p.level)],["Learning modules",p=>`<ol style="margin:0;padding-left:18px">${(p.modules||[]).map(m=>`<li>${esc(m)}</li>`).join("")}</ol>`],["Delivery method",()=>METHOD_LABEL],["Training duration",p=>esc(durLabel(p))],["Output peserta",p=>esc(p.outputPeserta)],["Output lembaga",p=>esc(p.outputLembaga)],["Expected organizational outcomes",p=>esc(p.expectedOutcome)],["Related programs",p=>relatedOf(p).slice(0,3).map(q=>`<a href="#program-${esc(q.code.toLowerCase())}">${esc(q.code)}</a>`).join(", ")]];
  return `<h2 class="h">Compare Programs</h2><p class="lead">Bandingkan hingga 3 program berdampingan.</p>
  <div class="row" style="margin-bottom:12px">${ps.length<3?`<select class="in" style="max-width:420px" data-act="cmpadd" aria-label="Tambah program">${opts()}</select>`:""}<button class="btn p" data-act="cmpquote">${ic("send")} Ajukan Penawaran untuk Program Terpilih</button></div>
  <div class="card tw"><table class="t cmp"><thead><tr><th>Atribut</th>${ps.map(p=>`<th><span class="chip ${pil(p).cls} code">${esc(p.code)}</span>
    <div class="row" style="gap:4px;margin-top:8px"><button class="btn s sm" data-act="save" data-c="${esc(p.code)}">${ic("heart")} ${S.saved.has(p.code)?"Tersimpan":"Simpan"}</button><button class="btn g sm" data-act="cmpx" data-c="${esc(p.code)}">${ic("trash")} Hapus</button></div>
    <select class="in" style="margin-top:6px;font-size:calc(13px * var(--fs));min-height:36px" data-act="cmprep" data-c="${esc(p.code)}" aria-label="Ganti ${esc(p.code)}">${opts()}</select></th>`).join("")}</tr></thead>
  <tbody>${rows.map(([k,f])=>`<tr><th scope="row" style="position:static">${k}</th>${ps.map(p=>`<td>${f(p)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

/* ================= bundles ================= */
function bundleDays(items){
  let known=0, tbc=[];
  items.forEach(it=>{ const p=P(it.code); if(!p) return; const d=daysFor(p,it.method); if(d==null) tbc.push(p.code); else known+=d; });
  return {known,tbc};
}
function vBundles(){
  const groups=[["innovation","Innovation Transformation Bundles"],["human-capital","Human Capital Transformation Bundles"],["digital","Digital Transformation Bundles"],["cross","Cross-Pillar Transformation Bundles"]];
  const c=S.custom;
  return `<h2 class="h">Integrated Program Bundling</h2><p class="lead">Paket resmi dari katalog Nexovate. Output satu program menjadi input program berikutnya. Tidak ada diskon atau harga paket — semua melalui proposal.</p>
  ${c?customizer(c):""}
  ${groups.map(([k,t])=>{ const bs=S.bundles.filter(b=>b.kind===k); return bs.length?`<section class="sec"><h3 style="font-size:calc(19px * var(--fs))">${t}</h3><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(340px,1fr))">${bs.map(bundleCard).join("")}</div></section>`:""; }).join("")}`;
}
function bundleCard(b){
  const all=[...b.core,...b.optional].map(P).filter(Boolean);
  const formats=[...new Set(b.core.map(P).filter(Boolean).flatMap(methodsOf))];
  const col = b.kind==="cross"?"var(--red)":PIL[b.kind].col;
  return `<article class="card pc" style="--pcol:${col};border-top:5px solid ${col}">
   <span class="chip" style="align-self:flex-start">${b.kind==="cross"?"Cross-Pillar":PIL[b.kind].name.replace(" Transformation","")}</span>
   <h3>${esc(b.name)}</h3><p class="small mute" style="margin:0"><b>Target kebutuhan:</b> ${esc(b.needs)}</p>
   <div><b class="small">Program yang digabungkan</b><div class="row" style="gap:6px;margin-top:6px">${all.map(p=>`<a class="chip ${pil(p).cls}" style="text-decoration:none" href="#program-${esc(p.code.toLowerCase())}" title="${esc(p.name)}">${esc(p.code)}${b.optional.includes(p.code)?" (opsional)":""}</a>`).join("")}</div>${b.note?`<p class="small mute" style="margin:6px 0 0">${esc(b.note)}</p>`:""}</div>
   <dl class="kv" style="grid-template-columns:120px minmax(0,1fr)"><dt>Journey</dt><dd>${esc(b.journey)}</dd><dt>Estimasi durasi</dt><dd>${esc(b.duration)}</dd><dt>Format</dt><dd>${esc(formats.join(" · "))}</dd></dl>
   <details class="acc"><summary>Explore This Solution</summary><div class="bd small"><p style="margin-top:0"><b>Integrated deliverables:</b> ${esc(b.deliverables)}</p><p><b>Expected organizational impact:</b> ${esc(b.impact)}</p><ol style="padding-left:18px">${all.map(p=>`<li>${esc(p.code)} — ${esc(p.name)} <span class="mute">(${esc(p.duration==="TBC"?"durasi TBC":p.duration)})</span></li>`).join("")}</ol></div></details>
   <div class="acts"><button class="btn s sm" data-act="bcustom" data-b="${esc(b.id)}">${ic("edit")} Customize Your Package</button><button class="btn p sm" data-act="breq" data-b="${esc(b.id)}">${ic("send")} Request Bundle Proposal</button></div>
  </article>`;
}
function customizer(c){
  const d=bundleDays(c.items);
  return `<section class="card pad" id="cust" style="border:2px solid var(--blue)"><div class="row" style="justify-content:space-between"><div><span class="chip">Customize</span><h3 style="font-size:calc(20px * var(--fs));margin:6px 0 0">${esc(c.name)}</h3></div><button class="btn g sm" data-act="bclose">${ic("x")} Tutup</button></div>
   <div style="display:grid;gap:8px;margin-top:12px">${c.items.map((it,i)=>{ const p=P(it.code); return `<div class="pick" style="cursor:default;align-items:center;flex-wrap:wrap"><span class="chip ${pil(p).cls} code">${esc(p.code)}</span><b style="flex:1 1 220px">${esc(p.name)}</b>
     <select class="in" style="width:auto;min-height:38px;font-size:calc(14px * var(--fs))" data-act="bmeth" data-i="${i}" aria-label="Metode ${esc(p.code)}">${methodsOf(p).map(m=>`<option ${m===it.method?"selected":""}>${m}</option>`).join("")}</select>
     <span class="small mute" style="min-width:110px">${esc(daysFor(p,it.method)?daysFor(p,it.method)+" hari":"Durasi dikonfirmasi")}</span>
     <button class="btn g sm" data-act="bdel" data-i="${i}" aria-label="Hapus ${esc(p.code)}">${ic("trash")}</button></div>`; }).join("")||'<p class="mute">Paket kosong.</p>'}</div>
   <div class="row" style="margin-top:12px"><select class="in" style="max-width:420px" data-act="badd" aria-label="Tambah program"><option value="">+ Tambah program ke paket…</option>${pub().filter(p=>!c.items.some(i=>i.code===p.code)).map(p=>`<option value="${esc(p.code)}">${esc(p.code)} · ${esc(p.name)}</option>`).join("")}</select></div>
   <div class="note sec" style="margin-top:14px"><b>Estimasi hari pembelajaran: ${d.known} hari</b> (dari program dengan durasi baku, sesuai metode terpilih)${d.tbc.length?` + <b>Durasi tambahan akan dikonfirmasi</b> untuk ${d.tbc.map(esc).join(", ")}`:""}. Estimasi ini hanya hari pelatihan; jeda antar-program ditetapkan saat scoping.</div>
   <div class="row" style="margin-top:12px"><button class="btn p" data-act="bcreq" ${c.items.length?"":"disabled"}>${ic("send")} Request Bundle Proposal</button></div></section>`;
}

/* ================= saved / cart ================= */
function vSaved(){
  const ps=[...S.saved].map(P).filter(p=>p&&p.status==="published");
  return `<h2 class="h">Saved Programs</h2><p class="lead">Tersimpan di browser ini saja — tanpa akun.</p>
  ${ps.length?`<div class="row" style="margin-bottom:14px"><button class="btn p" data-act="savedall">${ic("cart")} Tambahkan semua ke Keranjang Inquiry</button></div><div class="grid">${ps.map(card).join("")}</div>`:`<div class="card empty">${ic("heart")}<h3>Belum ada program tersimpan</h3><p>Tekan ikon hati pada kartu program untuk menyimpannya.</p><button class="btn p" data-go="programs">Jelajahi Program</button></div>`}`;
}
function cartSummary(){
  const its=S.cart.filter(i=>P(i.code));
  const pls=[...new Set(its.map(i=>pil(P(i.code)).name))];
  const d=bundleDays(its); const ms=[...new Set(its.map(i=>i.method))];
  const known = its.filter(i=>i.participants&&!i.ptbd).reduce((s,i)=>s+(+i.participants||0),0);
  const unk = its.filter(i=>!i.participants||i.ptbd).length;
  return {its,pls,d,ms,known,unk};
}
function vCart(){
  const {its,pls,d,ms,known,unk}=cartSummary();
  if (!its.length) return `<h2 class="h">My Inquiry Cart</h2><div class="card empty">${ic("cart")}<h3>Keranjang program masih kosong</h3><p>Tambahkan program dari katalog, Smart Program Finder, journey, atau paket bundling.</p><div class="row" style="justify-content:center"><button class="btn p" data-go="programs">Jelajahi Program</button><button class="btn s" data-go="finder">Temukan Program</button></div></div>`;
  return `<h2 class="h">My Inquiry Cart</h2><p class="lead">Keranjang Program untuk permintaan penawaran — bukan pembayaran.</p>
  <div class="dlay" style="grid-template-columns:minmax(0,1fr) 330px"><div style="display:grid;gap:12px">${its.map((it)=>{ const p=P(it.code); return `<article class="card ci">
   <div class="row" style="justify-content:space-between"><div class="row"><span class="chip ${pil(p).cls} code">${esc(p.code)}</span>${it.batch>1?`<span class="chip">Batch ${it.batch}</span>`:""}${it.bundle?`<span class="chip">Paket: ${esc(it.bundle)}</span>`:""}</div>
    <div class="row" style="gap:4px"><button class="btn g sm" data-act="batch" data-id="${esc(it.id)}">${ic("plus")} Batch terpisah</button><button class="btn g sm" data-act="rm" data-id="${esc(it.id)}">${ic("trash")} Hapus</button></div></div>
   <a href="#program-${esc(p.code.toLowerCase())}"><b>${esc(p.name)}</b></a>
   <div class="flds">
    <div class="fl"><label>Metode</label><select class="in" data-act="ci" data-id="${esc(it.id)}" data-k="method">${methodsOf(p).map(m=>`<option ${m===it.method?"selected":""}>${m}</option>`).join("")}</select><small class="mute">${esc(durFor(p,it.method))}</small></div>
    <div class="fl"><label>Jumlah peserta</label><input class="in" type="number" min="1" data-act="ci" data-id="${esc(it.id)}" data-k="participants" value="${esc(it.participants)}" ${it.ptbd?"disabled":""} placeholder="mis. 25"><label class="ck small" style="margin-top:4px;font-weight:500"><input type="checkbox" data-act="cic" data-id="${esc(it.id)}" data-k="ptbd" ${it.ptbd?"checked":""}> Belum ditentukan</label></div>
    <div class="fl"><label>Jadwal</label><input class="in" type="month" data-act="ci" data-id="${esc(it.id)}" data-k="date" value="${esc(it.date)}"></div>
    <div class="fl"><label>Lokasi</label><input class="in" data-act="ci" data-id="${esc(it.id)}" data-k="location" value="${esc(it.location)}" placeholder="Kota / online"></div>
   </div>
   <div class="fl"><label>Kebutuhan khusus program</label><textarea class="in" style="min-height:60px" data-act="ci" data-id="${esc(it.id)}" data-k="notes" placeholder="mis. studi kasus sektor perbankan">${esc(it.notes)}</textarea></div>
   <label class="ck"><input type="checkbox" data-act="cic" data-id="${esc(it.id)}" data-k="custom" ${it.custom?"checked":""}> Saya ingin meminta kustomisasi modul pembelajaran</label>
  </article>`; }).join("")}</div>
  <aside><div class="card sticky sum"><h3>Inquiry summary</h3><dl>
   <dt>Total program</dt><dd>${its.length}</dd><dt>Pilar</dt><dd>${esc(pls.map(p=>p.replace(" Transformation","")).join(", "))}</dd>
   <dt>Total hari pembelajaran (diketahui)</dt><dd>${d.known} hari</dd><dt>Durasi perlu dikonfirmasi</dt><dd>${d.tbc.length?esc(d.tbc.join(", ")):"—"}</dd>
   <dt>Metode</dt><dd>${esc(ms.join(", "))}</dd><dt>Peserta</dt><dd>${known?known+" orang":"—"}${unk?` <span class="mute small">(+${unk} program belum ditentukan)</span>`:""}</dd>
   <dt>Pricing status</dt><dd>Request Quotation</dd></dl>
   <p class="small mute">${esc(PRICE_MSG)}</p>
   <button class="btn p" data-go="proposal">${ic("send")} Lanjut ke Request Proposal</button><button class="btn s" data-go="programs">Tambah program lain</button></div></aside></div>`;
}

/* ================= proposal form ================= */
function vProposal(){
  const {its}=cartSummary();
  const dlv=[...new Set(its.map(i=>i.method))].join(" & ");
  const fld=(id,label,req,html)=>`<div class="fl" id="w-${id}"><label for="${id}">${label}${req?' <span class="req">*</span>':""}</label>${html}<div class="err" id="e-${id}"></div></div>`;
  if (!its.length) return `<h2 class="h">Request Proposal</h2><div class="card empty">${ic("send")}<h3>Pilih program terlebih dahulu</h3><p>Formulir proposal otomatis terisi dari Keranjang Program. Atau mulai dengan konsultasi umum.</p><div class="row" style="justify-content:center"><button class="btn p" data-go="programs">Jelajahi Program</button><button class="btn wa" data-act="consult">${ic("wa")} Konsultasi Umum</button></div></div>`;
  return `<h2 class="h">Request Proposal</h2><p class="lead">Lengkapi data berikut. Anda dapat meninjau pesan sebelum melanjutkan ke WhatsApp. Tidak perlu membuat akun.</p>
  <form class="card pad" id="pform" novalidate>
   <h3>Program terpilih (${its.length})</h3>
   <div class="tw" style="max-height:none;margin-bottom:16px"><table class="t stack"><thead><tr><th>Kode</th><th>Nama program</th><th>Metode</th><th>Durasi</th><th>Peserta</th></tr></thead><tbody>${its.map(i=>{const p=P(i.code); return `<tr><td>${esc(p.code)}</td><td>${esc(p.name)}${i.batch>1?` (batch ${i.batch})`:""}</td><td>${esc(i.method)}</td><td>${esc(durFor(p,i.method))}</td><td>${esc(i.ptbd?"Belum ditentukan":i.participants||"—")}</td></tr>`;}).join("")}</tbody></table></div>
   <p class="small"><button type="button" class="btn g sm" data-go="cart">${ic("edit")} Ubah di keranjang</button></p>
   <h3>Contact information</h3>
   <div class="form">
    ${fld("fn","Nama PIC",1,`<input class="in" id="fn" autocomplete="name" required>`)}
    ${fld("fc","Nama perusahaan / instansi",1,`<input class="in" id="fc" autocomplete="organization" required>`)}
    ${fld("fw","Nomor WhatsApp",1,`<input class="in" id="fw" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xx / +62xx" required>`)}
    ${fld("fp","Jabatan",0,`<input class="in" id="fp" autocomplete="organization-title">`)}
    ${fld("fe","Email perusahaan",0,`<input class="in" id="fe" type="email" autocomplete="email">`)}
    ${fld("fi","Industri",0,`<select class="in" id="fi"><option value="">—</option>${INDS.map(([k,t])=>`<option>${t}</option>`).join("")}</select>`)}
    ${fld("fk","Kota / lokasi perusahaan",0,`<input class="in" id="fk" autocomplete="address-level2">`)}
   </div>
   <h3 class="sec">Program requirements</h3>
   <div class="form">
    ${fld("fd","Preferensi metode pelaksanaan",0,`<input class="in" id="fd" value="${esc(dlv)}">`)}
    ${fld("fq","Total jumlah peserta",0,`<input class="in" id="fq" type="number" min="1" placeholder="Opsional bila sudah diisi per program">`)}
    ${fld("ft","Rencana tanggal pelatihan",0,`<input class="in" id="ft" type="month">`)}
    ${fld("fl","Lokasi pelatihan",0,`<input class="in" id="fl">`)}
    ${fld("fv","Level target peserta",0,`<select class="in" id="fv"><option value="">—</option>${TGS.map(([k,t])=>`<option>${t}</option>`).join("")}</select>`)}
    <div class="full">${fld("fx","Tantangan organisasi",0,`<textarea class="in" id="fx"></textarea>`)}</div>
    <div class="full">${fld("fo","Hasil yang diharapkan",0,`<textarea class="in" id="fo"></textarea>`)}</div>
    <div class="full">${fld("fa","Kebutuhan tambahan",0,`<textarea class="in" id="fa"></textarea>`)}</div>
    <div class="full row" style="gap:16px">${[["o1","Jadwal fleksibel"],["o2","Jumlah peserta belum ditentukan"],["o3","Lokasi menyusul"],["o4","Membutuhkan konsultasi lebih lanjut"]].map(([k,t])=>`<label class="ck"><input type="checkbox" id="${k}"> ${t}</label>`).join("")}</div>
   </div>
   <input id="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">
   <div class="sec" id="w-cs"><label class="ck"><input type="checkbox" id="cs"> <span>${CONSENT} <span class="req">*</span> <a href="#privacy">Kebijakan privasi</a></span></label><div class="err" id="e-cs"></div></div>
   <p class="small mute">Kami hanya meminta data yang diperlukan untuk tindak lanjut penawaran. Data kontak tidak disimpan di browser Anda.</p>
   <div class="row" style="margin-top:12px"><button class="btn wa" type="submit" id="psub">${ic("wa")} Kirim Inquiry melalui WhatsApp</button><span class="small mute">Pesan ditampilkan untuk ditinjau sebelum WhatsApp dibuka.</span></div>
  </form>`;
}
function val(id){ const el=$("#"+id); return el? el.value.trim() : ""; }
function setErr(id,msg){ const w=$("#w-"+id); const e=$("#e-"+id); if(w) w.classList.toggle("bad",!!msg); if(e) e.textContent=msg||""; }
async function submitProposal(){
  const btn=$("#psub"); if (btn.disabled) return;
  let ok=true; const req=[["fn","Nama PIC wajib diisi (min. 2 karakter)",v=>v.length>=2],["fc","Nama perusahaan/instansi wajib diisi",v=>v.length>=2],["fw","Masukkan nomor WhatsApp yang valid (mis. 0812xxxx atau +62812xxxx)",v=>/^(\+?62|0)8\d{7,12}$/.test(v.replace(/[\s-]/g,""))],["fe","Format email tidak valid",v=>!v||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)]];
  req.forEach(([id,msg,fn])=>{ const good=fn(val(id)); setErr(id,good?"":msg); if(!good) ok=false; });
  const cs=$("#cs").checked; setErr("cs", cs?"":"Persetujuan diperlukan untuk melanjutkan."); if(!cs) ok=false;
  if (!ok){ toast("Periksa kembali kolom yang ditandai.","e"); const f=document.querySelector(".bad .in, .bad input"); f&&f.focus(); return; }
  const {its}=cartSummary();
  const fx={flex:$("#o1").checked,ptbd:$("#o2").checked,locLater:$("#o3").checked,consult:$("#o4").checked};
  const info={name:val("fn"),company:val("fc"),whatsapp:val("fw").replace(/[\s-]/g,""),position:val("fp"),email:val("fe"),industry:val("fi"),city:val("fk"),
    delivery:val("fd"),participants: fx.ptbd?"Belum ditentukan":val("fq"),date:[fmtMonth(val("ft")),fx.flex?"jadwal fleksibel":""].filter(Boolean).join(" — "),location: val("fl")||(fx.locLater?"Lokasi menyusul":""),
    level:val("fv"),challenges:val("fx"),outcomes:val("fo"),additional:[val("fa"),fx.consult?"Membutuhkan konsultasi lebih lanjut":""].filter(Boolean).join("; ")};
  const items=its.map(i=>{ const p=P(i.code); return {code:p.code,name:p.name,pillar:p.pillar,method:i.method,duration:durFor(p,i.method),participants:i.ptbd?"Belum ditentukan":(i.participants||""),date:i.date||"",location:i.location||"",notes:[i.notes,i.custom?"Meminta kustomisasi modul":""].filter(Boolean).join("; "),batch:i.batch||1,bundle:i.bundle||""}; });
  const fp = JSON.stringify([info,items]);
  if (S.lastSubmit && S.lastSubmit.fp===fp){ toast("Inquiry yang sama sudah dikirim. Menampilkan kembali pesan Anda."); showPost(S.lastSubmit); return; }
  btn.disabled=true; btn.innerHTML=ic("clock")+" Memproses…";
  const inq={inquiryNumber:"NXV-INQ-2027-"+uid(8),createdAt:new Date().toISOString(),customer:{name:info.name,company:info.company,position:info.position,email:info.email,whatsapp:info.whatsapp,industry:info.industry,city:info.city},
    items, delivery:info.delivery, participants:info.participants, preferredDate:info.date, location:info.location, level:info.level, challenges:info.challenges, outcomes:info.outcomes, additional:info.additional,
    flags:fx, consent:true, officer:RO.name, status:"New Inquiry", sessionId:SID};
  let saved=false, why="", dup=false;
  let isStatic=false;
  if (API.mode==="web"){
    if (!webBackend()){ isStatic=true; why=""; }
    else try{
      const res=await apiFetch("/api/inquiry",{customer:inq.customer,items,delivery:inq.delivery,participants:inq.participants,preferredDate:inq.preferredDate,location:inq.location,level:inq.level,challenges:inq.challenges,outcomes:inq.outcomes,additional:inq.additional,flags:fx,consent:true,sessionId:SID,website:val("hp")});
      if (res.inquiryNumber){ saved=true; inq.inquiryNumber=res.inquiryNumber; dup=!!res.duplicate; } else why="Inquiry tidak diproses.";
    }catch(e){
      why = e.status===429 ? e.message : e.status===400 ? "Data belum valid menurut server: "+e.message+"." : "Server penyimpanan tidak merespons ("+(e.status||"jaringan")+").";
      if (e.fields){ const m={name:"fn",company:"fc",whatsapp:"fw",email:"fe",consent:"cs"}; Object.entries(e.fields).forEach(([k,v])=>m[k]&&setErr(m[k],v)); }
    }
  }
  else if (!S.db || !S.uid){ why="Penyimpanan inquiry belum tersedia di tampilan ini (backend tidak terhubung atau Anda belum masuk)."; }
  else if (S.canWrite===false){ why="Akun Anda hanya memiliki akses lihat, sehingga inquiry tidak dapat disimpan ke sistem."; }
  else {
    try{ const ref=S.db.doc("inquiries/"+S.uid); const s=await ref.get(); const list=s.exists?(s.data().list||[]).slice():[]; list.push(inq); await ref.set({list:list.slice(-50),updatedAt:inq.createdAt}); saved=true; }
    catch(e){ why = e&&e.code==="invalid_argument" ? "Akses Anda tidak mengizinkan penyimpanan inquiry." : e&&e.code==="quota_exceeded" ? "Kapasitas penyimpanan penuh." : "Server penyimpanan tidak merespons ("+(e&&e.code||"error")+")."; if(e&&e.code==="invalid_argument") S.canWrite=false; }
  }
  btn.disabled=false; btn.innerHTML=ic("wa")+" Kirim Inquiry melalui WhatsApp";
  track("submit", items.map(i=>i.code).join(","));
  const msgInfo={...info, inquiryNumber: saved?inq.inquiryNumber:""};
  const msg = items.length===1 ? tplB({...its[0], participants: items[0].participants, location: its[0].location, notes: items[0].notes}, msgInfo) : tplC(its.map((i,k)=>({...i,participants:items[k].participants})), msgInfo);
  S.lastSubmit={fp,msg,saved,why,dup,isStatic,num:inq.inquiryNumber,code:items.map(i=>i.code).join(",")};
  showPost(S.lastSubmit);
}
function showPost(L){
  waPreview(L.msg,{post:true,code:L.code,saveNote: L.saved? `<p class="note small">${ic("check")} ${L.dup?"Inquiry yang sama sudah tercatat sebelumnya dengan nomor":"Inquiry tersimpan di sistem Nexovate dengan nomor"} <b>${esc(L.num)}</b> dan diteruskan ke ${esc(RO.name)}. Status: New Inquiry.</p>`
    : L.isStatic ? `<p class="note small">${ic("info")} Inquiry Anda akan diterima Relationship Officer kami setelah pesan WhatsApp di bawah ini Anda kirim.</p>`
    : `<p class="note w small">${ic("info")} <b>Inquiry belum tersimpan di sistem.</b> ${esc(L.why)} Anda tetap dapat mengirimkan inquiry langsung melalui WhatsApp di bawah ini, atau mencoba lagi nanti.</p>`});
}

/* ================= support pages ================= */
function vAbout(){
  return `<div class="hero" style="grid-template-columns:minmax(0,1fr)"><div><div class="eyb">About Nexovate</div><h2>Transformation, Innovation & Implementation Partner.</h2><p>Nexovate mendampingi organisasi melalui tiga pilar: Transformasi Inovasi, Transformasi Human Capital, dan Transformasi Digital — dari diagnosis hingga keberlanjutan.</p><div class="row"><a class="btn w" href="https://nexovate.id" target="_blank" rel="noopener">nexovate.id</a><a class="btn g" style="color:#fff" href="https://instagram.com/nexovate.id" target="_blank" rel="noopener">@nexovate.id</a></div></div></div>
  <div class="g3 sec">${Object.values(PIL).map(pl=>`<div class="card pad" style="border-top:5px solid ${pl.col}"><h3>${pl.name}</h3><p class="small mute">${esc(S.summary[pl.key]||"")}</p><button class="btn s sm" data-go="pillar-${pl.key}">Lihat program</button></div>`).join("")}</div>
  <div class="card pad sec"><h3>Bentuk layanan</h3><p>${esc(S.forms)}</p><h3>Layanan tambahan (opsional, di luar pelatihan inti)</h3><div class="g2">${S.ext.map(e=>`<div class="fact"><b>${esc(e.name)}</b><p class="small mute" style="margin:4px 0">${esc(e.description)}</p><small>${esc(e.timing)} · ${esc(e.deliverable)}</small></div>`).join("")}</div></div>`;
}
function vFaq(){
  const q=[["Berapa harga program?","Harga tidak dicantumkan karena disusun per proposal. "+PRICE_MSG],
   ["Apa saja format pelaksanaannya?","Program tersedia dalam format 2 Hari Offline, 3 Hari Online (± 3,5–4 jam sinkron per hari), kombinasi keduanya, atau TBC untuk engagement yang durasinya ditetapkan saat scoping. Setiap program dapat dipilih Offline atau Online; durasi untuk format di luar desain baku katalog dikonfirmasi saat konsultasi."],
   ["Apakah materi bisa disesuaikan?","Ya. Anda dapat meminta kustomisasi modul di Keranjang Program; studi kasus dan konteks organisasi dibahas saat scoping."],
   ["Apakah saya harus membuat akun?","Tidak. Seluruh katalog, Saved Programs, dan Keranjang Program dapat digunakan tanpa akun. Saved Programs dan keranjang disimpan di browser Anda."],
   ["Apa perbedaan pelatihan inti dan layanan opsional?","Pelatihan inti mencakup tahap Foundation hingga Integration. Pre-program (needs assessment) dan post-program (monitoring, coaching, evaluasi dampak) adalah layanan tambahan yang dikontrak terpisah."],
   ["Apakah hasil organisasi dijamin?","Output peserta dan output lembaga dihasilkan selama program. Expected outcome organisasi bergantung pada implementasi, kesiapan organisasi, dan dukungan manajemen."],
   ["Apa yang terjadi setelah saya mengirim inquiry?","Inquiry diteruskan ke Relationship Officer kami melalui WhatsApp untuk diskusi kebutuhan dan penyusunan proposal. Pengajuan inquiry belum merupakan konfirmasi pemesanan atau kesepakatan harga."],
   ["Apakah skor Smart Program Finder menjamin kecocokan?","Tidak. Skor adalah indicative relevance score berdasarkan data katalog, bukan probabilitas keberhasilan."]];
  return `<h2 class="h">Frequently Asked Questions</h2><div style="max-width:880px">${q.map(([a,b],i)=>`<details class="acc" ${i===0?"open":""}><summary><span class="num">${i+1}</span>${a}</summary><div class="bd">${esc(b)}</div></details>`).join("")}</div>`;
}
function vContact(){
  return `<div class="g2"><div class="card pad"><div class="stat" style="border:0;padding:0;cursor:default"><div class="ic">${ic("user")}</div></div><h2 class="h">${RO.name}</h2><p class="mute">${RO.pos}</p>
   <p>WhatsApp: <b>${RO.wa}</b><br>Website: <a href="https://nexovate.id" target="_blank" rel="noopener">nexovate.id</a><br>Instagram: <a href="https://instagram.com/nexovate.id" target="_blank" rel="noopener">@nexovate.id</a></p>
   <div class="row"><button class="btn wa" data-act="consult">${ic("wa")} Hubungi Relationship Officer</button><button class="btn s" data-go="finder">Temukan Solusi Anda</button></div></div>
   <div class="card pad"><h3>Sebelum menghubungi kami</h3><ul class="l"><li>Tambahkan program ke Keranjang Program agar pesan otomatis berisi kode dan nama program.</li><li>Gunakan Smart Program Finder bila belum yakin program mana yang sesuai.</li><li>Siapkan perkiraan jumlah peserta, jadwal, dan lokasi bila ada.</li></ul><p class="small mute">Seluruh pesan dibuka di WhatsApp dan hanya terkirim setelah Anda menekan tombol kirim.</p></div></div>`;
}
function vPrivacy(){
  return `<div class="card pad" style="max-width:860px"><h2 class="h">Privacy Policy — Inquiry</h2>
  <ul class="l"><li><b>Data yang dikumpulkan:</b> nama PIC, perusahaan/instansi, nomor WhatsApp (wajib); jabatan, email perusahaan, industri, kota (opsional); serta kebutuhan program yang Anda isi. Kami tidak meminta data sensitif.</li>
  <li><b>Tujuan:</b> komunikasi, konsultasi, dan tindak lanjut penawaran program.</li><li><b>Persetujuan:</b> inquiry hanya diproses setelah Anda mencentang persetujuan.</li>
  <li><b>Penyimpanan:</b> bila sistem tersedia, inquiry disimpan dengan akses terbatas untuk personel Nexovate yang berwenang. Data kontak tidak disimpan di browser Anda; Saved Programs dan keranjang disimpan lokal tanpa data kontak.</li>
  <li><b>Analitik:</b> hanya mencatat peristiwa anonim (mis. program dilihat) tanpa data kontak.</li>
  <li><b>WhatsApp:</b> melanjutkan ke WhatsApp memindahkan Anda ke platform pesan eksternal yang tunduk pada kebijakan privasi WhatsApp.</li>
  <li><b>Retensi & penghapusan:</b> data inquiry disimpan selama diperlukan untuk tindak lanjut. Anda dapat meminta penghapusan melalui Relationship Officer (${RO.wa}).</li></ul></div>`;
}
function footer(){
  return `<footer class="foot"><div class="fg"><div><b class="nx">NEXOVATE</b><p style="margin:6px 0 0">Transformation, Innovation & Implementation Partner.</p><p style="margin:4px 0 0;color:#fff">Explore Solutions. Build Capabilities. Create Sustainable Impact.</p></div>
   <div><b style="color:#fff">Quick Links</b><div style="display:grid">${[["programs","Product Catalogue"],["journey","Transformation Journey"],["finder","Program Finder"],["proposal","Request Proposal"],["about","About Nexovate"],["privacy","Privacy Policy"]].map(([r,t])=>`<button class="lk" data-go="${r}">${t}</button>`).join("")}</div></div>
   <div><b style="color:#fff">Contact</b><p style="margin:6px 0">${RO.name}<br>${RO.pos}<br>WhatsApp: ${RO.wa}<br>Website: <a href="https://nexovate.id" target="_blank" rel="noopener">nexovate.id</a><br>Instagram: <a href="https://instagram.com/nexovate.id" target="_blank" rel="noopener">@nexovate.id</a></p></div></div>
   <p class="small" style="margin:20px 0 0;border-top:1px solid #ffffff22;padding-top:14px">Copyright © 2027 Nexovate. All Rights Reserved.</p></footer>`;
}

/* ================= cart ops ================= */
function addToCart(code, o={}){
  const p=P(code); if(!p) return false;
  if (!o.batch && S.cart.some(i=>i.code===code)){ if(!o.silent) toast(`${code} sudah ada di keranjang. Gunakan “Batch terpisah” bila perlu.`); return false; }
  const m = o.method && methodsOf(p).includes(o.method) ? o.method : methodsOf(p)[0];
  const batch = o.batch ? Math.max(...S.cart.filter(i=>i.code===code).map(i=>i.batch||1))+1 : 1;
  S.cart.push({id:uid(6),code,method:m,participants:o.participants||"",ptbd:false,date:o.date||"",location:"",notes:"",custom:false,batch,bundle:o.bundle||""});
  persist(); track("cart",code); if(!o.silent) toast(`${code} ditambahkan ke Keranjang Program`,"ok"); return true;
}

/* ================= PDF export ================= */
function loadScript(src){ return new Promise((res,rej)=>{ if(document.querySelector(`script[src="${src}"]`)) return res(); const s=document.createElement("script"); s.src=src; s.onload=res; s.onerror=()=>rej(new Error("Gagal memuat "+src)); document.head.append(s); }); }
const latin = s => String(s||"").replace(/→/g,"->").replace(/[≥]/g,">=").replace(/[≤]/g,"<=").replace(/[×]/g,"x").replace(/[^\x00-\xFF–—‘’“”•…]/g,"");
async function exportPdf(){
  const list = S.sel.size ? pub().filter(p=>S.sel.has(p.code)) : filtered(pub());
  const dl = await getDownloads();
  if (!dl){ toast("Download tidak tersedia di tampilan ini. Gunakan Salin ringkasan.","e"); copyText(list.map(p=>`${p.code} — ${p.name}\n${METHOD_LABEL} · ${durLabel(p)}\n${p.description}`).join("\n\n")); return; }
  try{
    toast("Menyiapkan PDF…");
    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js");
    const doc = new window.jspdf.jsPDF({orientation:"landscape",unit:"pt",format:"a4"});
    doc.setFontSize(16); doc.text("Nexovate Transformation Hub — Integrated Transformation Product Catalogue 2027",36,40);
    doc.setFontSize(9); doc.text(latin(`${list.length} program · Harga: Request Quotation · Dicetak ${new Date().toLocaleDateString("id-ID")} · nexovate.id · WhatsApp ${RO.wa}`),36,56);
    doc.autoTable({startY:68,styles:{fontSize:7.5,cellPadding:4,valign:"top"},headStyles:{fillColor:[11,31,58]},columnStyles:{0:{cellWidth:44},1:{cellWidth:110},2:{cellWidth:190}},
      head:[["Kode","Nama Program","Deskripsi","Target Peserta","Level","Stage","Metode / Durasi","Output Peserta","Expected Outcome"]],
      body:list.map(p=>[p.code,p.name,p.description,(p.targets||[]).join("; "),p.level,p.stage,METHOD_LABEL+" / "+(p.duration==="TBC"?"TBC (disesuaikan)":p.duration),p.outputPeserta,p.expectedOutcome].map(latin))});
    await dl.save({filename:"Nexovate-Katalog-Program-2027.pdf",data:doc.output("arraybuffer")});
    toast("PDF siap diunduh","ok");
  }catch(e){ if(e&&e.code==="declined") return; toast("PDF gagal dibuat: "+(e.message||e.code),"e"); }
}
async function copyText(t){ try{ await navigator.clipboard.writeText(t); toast("Disalin ke clipboard","ok"); }catch(e){ modal(`<h3>Salin manual</h3><textarea class="in" style="min-height:260px" readonly>${esc(t)}</textarea><div class="row" style="margin-top:10px"><button class="btn s" data-act="closemod">Tutup</button></div>`); } }

/* ================= ADMIN ================= */
async function adminLoad(){
  const A=S.admin;
  if (API.mode==="web"){
    if (!S.isAdmin || A.loading) return; A.loading=true;
    try{ const d=await adminCall("data"); A.inq=d.inquiries||[]; A.leads=d.leads||{}; A.events=d.events||[]; if((d.officers||[]).length) S.officers=d.officers; S.featured=d.featured||[]; S.overrides={}; (d.products||[]).forEach(p=>{ S.overrides[p.code]=p; }); rebuild(); A.loaded=true; A.err=""; }
    catch(e){ if(e.status===401){ A.loading=false; adminLogout(true); toast("Sesi admin berakhir, silakan login kembali","e"); route(); return; } A.err="Data admin belum dapat dimuat ("+e.message+")."; }
    A.loading=false; if (curRoute().name==="admin"){ const m=$("#main"); const y=scrollY; m.innerHTML=vAdmin()+footer(); scrollTo(0,y); } return;
  }
  if (!S.db || !S.isAdmin || A.loading) return; A.loading=true;
  try{
    const [inq,leads,ev]=await Promise.all([S.db.collection("inquiries").get(),S.db.collection("leads").get(),S.db.collection("analytics").limit(1000).get()]);
    A.inq=[]; inq.docs.forEach(d=>{ (d.data().list||[]).forEach(x=>A.inq.push({...x,_owner:d.id})); });
    A.inq.sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
    A.leads={}; leads.docs.forEach(d=>A.leads[d.id]=d.data());
    A.events=[]; ev.docs.forEach(d=>(d.data().events||[]).forEach(e=>A.events.push(e)));
    A.loaded=true; A.err="";
  }catch(e){ A.err="Data admin belum dapat dimuat ("+(e&&e.code||e)+")."; }
  A.loading=false; if (curRoute().name==="admin"){ const m=$("#main"); const y=scrollY; m.innerHTML=vAdmin()+footer(); scrollTo(0,y); }
}
const inRange = iso => { const A=S.admin; const d=String(iso||"").slice(0,10); return (!A.from||d>=A.from)&&(!A.to||d<=A.to); };
const leadOf = q => ({status:"New Inquiry",officer:q.officer||RO.name,note:"",...(S.admin.leads[q.inquiryNumber]||{})});
function vAdmin(){
  if (API.mode==="web" && !S.isAdmin){
    if (!webBackend()) return `<div class="card empty">${ic("lock")}<h3>Admin Portal</h3><p>Admin Portal aktif setelah situs dipasang dengan backend (Netlify + Supabase). Lihat README.</p></div>`;
    return `<form class="card pad" id="alform" style="max-width:420px;margin:20px auto" novalidate><div class="stat" style="border:0;padding:0;cursor:default"><div class="ic">${ic("lock")}</div></div><h2 class="h">Admin Portal</h2><p class="mute small">Khusus personel Nexovate yang terdaftar.</p>
      <div class="fl"><label for="aem">Email</label><input class="in" id="aem" type="email" autocomplete="username" required></div>
      <div class="fl" style="margin-top:10px"><label for="apw">Password</label><input class="in" id="apw" type="password" autocomplete="current-password" required></div>
      <div class="err" id="alerr" style="display:block;margin-top:8px"></div><button class="btn p" type="submit" style="width:100%;margin-top:12px">Masuk</button></form>`;
  }
  if (!S.db && !S.isAdmin) return `<div class="card empty">${ic("lock")}<h3>Admin Portal</h3><p>Portal ini hanya untuk personel Nexovate yang berwenang (Owner/Editor artefak). Masuk dengan akun yang memiliki akses untuk melanjutkan.</p></div>`;
  if (!S.isAdmin) return `<div class="card empty">${ic("lock")}<h3>Akses terbatas</h3><p>Akun Anda tidak memiliki izin admin. Data inquiry tidak ditampilkan di halaman publik.</p></div>`;
  const A=S.admin;
  const tabs=[["overview","Overview"],["products","Product Management"],["inquiries","Inquiry Management"],["analytics","Analytics"]];
  return `<div class="row" style="justify-content:space-between;margin-bottom:12px"><div><h2 class="h">Admin Portal</h2><p class="lead" style="margin:0">Data nyata saja — kosong berarti belum ada peristiwa tercatat.</p></div>
   <div class="row"><label class="small">Dari <input class="in" type="date" style="width:auto;min-height:38px" data-act="arange" data-k="from" value="${esc(A.from)}"></label><label class="small">s.d. <input class="in" type="date" style="width:auto;min-height:38px" data-act="arange" data-k="to" value="${esc(A.to)}"></label><button class="btn s sm" data-act="areload">Muat ulang</button>${API.mode==="web"?`<button class="btn g sm" data-act="alogout" title="${esc(API.email||"")}">Keluar</button>`:""}</div></div>
   <div class="tabs">${tabs.map(([k,t])=>`<button class="${A.tab===k?"on":""}" data-act="atab2" data-v="${k}">${t}</button>`).join("")}</div>
   ${A.err?`<p class="note e">${esc(A.err)}</p>`:""}${!A.loaded&&!A.err?`<div class="skel" style="height:160px"></div>`:""}
   ${A.loaded?({overview:admOverview,products:admProducts,inquiries:admInquiries,analytics:admAnalytics}[A.tab])():""}
   <p class="small mute sec">Integrasi opsional (Google Sheets, CRM, email, n8n/Make, Google Analytics, WhatsApp Business API) <b>belum dikonfigurasi</b>. ${API.mode==="web"?"Data inquiry dan analitik tersimpan di database Supabase Nexovate.":"Data inquiry dan analitik di atas tersimpan di database artefak ini."}</p>`;
}
function admCounts(){
  const A=S.admin; const ev=A.events.filter(e=>inRange(e.t)); const inq=A.inq.filter(q=>inRange(q.createdAt));
  const c=t=>ev.filter(e=>e.type===t).length; const st=inq.map(q=>leadOf(q).status);
  const qualIdx=STATUSES.indexOf("Needs Assessment");
  return {ev,inq,views:c("view"),saves:c("save"),cmps:c("compare"),carts:c("cart"),wa:c("wa"),forms:inq.length,
    qualified:st.filter(s=>{const i=STATUSES.indexOf(s); return i>=qualIdx && s!=="Closed / Lost";}).length,
    proposals:st.filter(s=>["Proposal Preparation","Proposal Sent","Negotiation","Confirmed"].includes(s)).length, confirmed:st.filter(s=>s==="Confirmed").length};
}
function admOverview(){
  const c=admCounts(); const all=S.products;
  const k=[["Total published programs",all.filter(p=>p.status==="published").length],["Draft programs",all.filter(p=>p.status==="draft").length],["Archived",all.filter(p=>p.status==="archived").length],
   ...Object.values(PIL).map(pl=>[pl.name.replace(" Transformation","")+" (published)",all.filter(p=>p.pillar===pl.key&&p.status==="published").length]),
   ["Product detail views",c.views],["Saved program events",c.saves],["Comparison events",c.cmps],["Submitted inquiry forms",c.forms],["WhatsApp CTA clicks",c.wa],["Qualified leads",c.qualified],["Proposal requests",c.proposals],["Confirmed programs",c.confirmed]];
  return `<div class="g4">${k.map(([t,n])=>`<div class="card kpi"><div class="n">${n}</div><div class="k">${t}</div></div>`).join("")}</div>
  <p class="small mute sec">Qualified leads = status Needs Assessment ke atas (kecuali Closed / Lost). Proposal requests = Proposal Preparation hingga Confirmed. Klik WhatsApp tidak pernah mengubah status inquiry.</p>`;
}
function admProducts(){
  const feat=S.featured??S.featuredDefault;
  return `<div class="row" style="margin-bottom:12px"><button class="btn p sm" data-act="pnew">${ic("plus")} Create product</button><button class="btn s sm" data-act="pexport">${ic("down")} Export catalogue (JSON)</button><button class="btn s sm" data-act="pimport">Import structured data</button></div>
  <div class="card tw"><table class="t"><thead><tr><th>Kode</th><th>Nama</th><th>Pilar</th><th>Metode / Durasi</th><th>Status</th><th>Featured</th><th>Action</th></tr></thead><tbody>
  ${S.products.map(p=>`<tr><td><b>${esc(p.code)}</b></td><td>${esc(p.name)}</td><td>${esc(pil(p).name.replace(" Transformation",""))}</td><td>${esc(p.method)} · ${esc(p.duration)}</td>
   <td><select class="in" style="min-height:34px;font-size:calc(13px * var(--fs));width:auto" data-act="pstatus" data-c="${esc(p.code)}">${["published","draft","archived"].map(s=>`<option ${p.status===s?"selected":""}>${s}</option>`).join("")}</select></td>
   <td><input type="checkbox" data-act="pfeat" data-c="${esc(p.code)}" ${feat.includes(p.code)?"checked":""} aria-label="Featured ${esc(p.code)}"></td>
   <td><div class="row" style="gap:4px;flex-wrap:nowrap"><button class="btn s sm" data-act="pedit" data-c="${esc(p.code)}">${ic("edit")} Edit</button><button class="btn g sm" data-act="pdup" data-c="${esc(p.code)}">Duplicate</button></div></td></tr>`).join("")}</tbody></table></div>`;
}
function prodForm(p, isNew){
  const f=(k,l,v,ta)=>`<div class="fl ${ta?"full":""}"><label for="pe-${k}">${l}</label>${ta?`<textarea class="in" id="pe-${k}">${esc(v)}</textarea>`:`<input class="in" id="pe-${k}" value="${esc(v)}">`}</div>`;
  modal(`<h3>${isNew?"Create product (draft)":"Edit "+esc(p.code)}</h3><div class="form">
   ${f("code","Product code (unik, mis. IT-11)",p.code)}
   <div class="fl"><label for="pe-pillar">Pilar</label><select class="in" id="pe-pillar">${Object.values(PIL).map(x=>`<option value="${x.key}" ${p.pillar===x.key?"selected":""}>${x.name}</option>`).join("")}</select></div>
   ${f("name","Nama program",p.name,0)}
   <div class="fl"><label for="pe-stage">Journey stage</label><select class="in" id="pe-stage">${STAGES.map(s=>`<option ${p.stage===s?"selected":""}>${s}</option>`).join("")}</select></div>
   <div class="fl"><label for="pe-method">Metode</label><select class="in" id="pe-method">${["Online","Offline","Online / Offline"].map(s=>`<option ${p.method===s?"selected":""}>${s}</option>`).join("")}</select></div>
   <div class="fl"><label for="pe-duration">Durasi</label><select class="in" id="pe-duration">${["2 Hari Offline","3 Hari Online","2 Hari Offline / 3 Hari Online","TBC"].map(s=>`<option ${p.duration===s?"selected":""}>${s}</option>`).join("")}</select></div>
   ${f("level","Level",p.level)}${f("targets","Target peserta (satu per baris)",(p.targets||[]).join("\n"),1)}
   ${f("description","Deskripsi",p.description,1)}${f("painPoints","Business pain points (pisahkan dengan ;)",p.painPoints,1)}
   ${f("modules","Learning modules (satu per baris)",(p.modules||[]).join("\n"),1)}
   ${f("outputPeserta","Output peserta",p.outputPeserta,1)}${f("outputLembaga","Output lembaga",p.outputLembaga,1)}${f("expectedOutcome","Expected outcome lembaga",p.expectedOutcome,1)}
   ${f("bundleWith","Related programs (kode, pisahkan koma)",(p.bundleWith||[]).join(", "))}
  </div><p class="small mute">Learning journey & agenda detail dikelola melalui Import structured data (JSON).</p><div class="err" id="pe-err" style="display:block"></div>
  <div class="row" style="margin-top:12px"><button class="btn p" data-act="psave" data-new="${isNew?1:0}" data-orig="${esc(p.code)}">Simpan</button><button class="btn s" data-act="closemod">Batal</button></div>`, true);
}
async function refreshAdmin(){ if(API.mode==="web"){ S.admin.loading=false; await adminLoad(); } }
async function writeProduct(p){ if(API.mode==="web"){ await adminCall("product-save",{product:p}); await refreshAdmin(); return; } await S.db.doc("catalog/main/products/"+p.code).set(JSON.parse(JSON.stringify({...p,updatedAt:new Date().toISOString()}))); }
async function saveSettings(patch){ if(API.mode==="web"){ if(patch.featured){ const r=await adminCall("featured",{codes:patch.featured}); S.featured=r.featured; } if(patch.officers){ for(const n of patch.officers.filter(o=>!S.officers.includes(o))) await adminCall("officer-add",{name:n}); } await refreshAdmin(); return; } const ref=S.db.doc("catalog/settings"); const s=await ref.get(); const cur=s.exists?s.data():{}; await ref.set({...cur,...patch}); }
function admInquiries(){
  const inq=S.admin.inq.filter(q=>inRange(q.createdAt));
  if (!inq.length) return `<div class="card empty">${ic("send")}<h3>Belum ada inquiry tersimpan</h3><p>Inquiry muncul di sini setelah pelanggan mengirim formulir Request Proposal.</p></div>`;
  return `<div class="row" style="margin-bottom:12px"><button class="btn s sm" data-act="icsv">${ic("down")} Export CSV</button><button class="btn s sm" data-act="ro-add">${ic("plus")} Tambah Relationship Officer</button></div>
  <div class="card tw"><table class="t stack"><thead><tr><th>Inquiry ID</th><th>Date</th><th>PIC</th><th>Company</th><th>Selected Programs</th><th>Participants</th><th>Delivery Method</th><th>Preferred Date</th><th>Relationship Officer</th><th>Status</th><th>Action</th></tr></thead><tbody>
  ${inq.map(q=>{ const L=leadOf(q); return `<tr><td><b>${esc(q.inquiryNumber)}</b></td><td>${esc(fmtDate(q.createdAt))}</td><td>${esc(q.customer&&q.customer.name)}</td><td>${esc(q.customer&&q.customer.company)}</td>
   <td>${esc((q.items||[]).map(i=>i.code).join(", "))}</td><td>${esc(q.participants||(q.items||[]).map(i=>i.participants).filter(Boolean).join(", ")||"—")}</td><td>${esc([...new Set((q.items||[]).map(i=>i.method))].join(", "))}</td><td>${esc(q.preferredDate||"—")}</td>
   <td><select class="in" style="min-height:34px;font-size:calc(13px * var(--fs))" data-act="lro" data-n="${esc(q.inquiryNumber)}">${[...new Set([...S.officers,L.officer])].map(o=>`<option ${o===L.officer?"selected":""}>${esc(o)}</option>`).join("")}</select></td>
   <td><select class="in" style="min-height:34px;font-size:calc(13px * var(--fs))" data-act="lst" data-n="${esc(q.inquiryNumber)}">${STATUSES.map(s=>`<option ${s===L.status?"selected":""}>${s}</option>`).join("")}</select></td>
   <td><button class="btn s sm" data-act="iview" data-n="${esc(q.inquiryNumber)}">Detail</button></td></tr>`; }).join("")}</tbody></table></div>`;
}
function bars(rows, total){ const mx=Math.max(1,...rows.map(r=>r[1])); return rows.length?rows.map(([k,v])=>`<div class="hb"><span title="${esc(k)}" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(k)}</span><span class="tr"><i style="width:${v/mx*100}%"></i></span><span>${v}</span></div>`).join(""):`<p class="mute small">Belum ada data pada rentang ini.</p>`; }
function admAnalytics(){
  const c=admCounts(); const views=c.ev.filter(e=>e.type==="view");
  const byP=Object.values(PIL).map(pl=>[pl.name.replace(" Transformation",""),views.filter(e=>P(e.code)&&P(e.code).pillar===pl.key).length]);
  const cnt=(arr)=>{ const m={}; arr.forEach(x=>{ if(x) m[x]=(m[x]||0)+1; }); return Object.entries(m).sort((a,b)=>b[1]-a[1]); };
  const most=cnt(views.map(e=>e.code)).slice(0,10);
  const items=c.inq.flatMap(q=>q.items||[]);
  const req=cnt(items.map(i=>i.code)).slice(0,10);
  const trend=cnt(c.inq.map(q=>String(q.createdAt).slice(0,10))).sort((a,b)=>a[0].localeCompare(b[0]));
  const dlv=cnt(items.map(i=>i.method));
  const funnel=[["Detail views",c.views],["Ditambah ke keranjang",c.carts],["Inquiry terkirim",c.forms],["WhatsApp CTA clicks",c.wa],["Confirmed",c.confirmed]];
  const st=STATUSES.map(s=>[s,c.inq.filter(q=>leadOf(q).status===s).length]);
  const box=(t,b)=>`<div class="card pad"><h3>${t}</h3>${b}</div>`;
  return `<div class="row" style="margin-bottom:12px"><button class="btn s sm" data-act="ecsv">${ic("down")} Export events CSV</button></div><div class="g2">
   ${box("Product interest by pillar",bars(byP))}${box("Most viewed programs",bars(most))}${box("Most requested programs",bars(req))}${box("Inquiry trends (per hari)",bars(trend))}
   ${box("Delivery preference distribution",bars(dlv))}${box("Inquiry conversion funnel",bars(funnel))}${box("Lead status distribution",bars(st))}</div>`;
}
async function dlFile(name, data){ const dl=await getDownloads(); if(!dl){ copyText(data); return; } try{ await dl.save({filename:name,data}); toast("File disiapkan","ok"); }catch(e){ if(e.code!=="declined") toast("Gagal: "+(e.code||e.message),"e"); } }
const csv = rows => rows.map(r=>r.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(",")).join("\n");

/* ================= events ================= */
document.addEventListener("click", async e=>{
  if (!e.target.closest(".prefw") && $("#pop") && !$("#pop").hidden) togglePrefs(false);
  const go=e.target.closest("[data-go]"); if (go){ e.preventDefault(); const r=go.dataset.go; closeModal(); if(r==="programs"){ S.f.q=""; $("#gq").value=""; if(curRoute().name==="overview"&&$("#pillars")) $("#pillars").scrollIntoView({behavior:"smooth"}); else { S._toPillars=true; location.hash="overview"; } return; } if(location.hash.slice(1)===r) route(); else location.hash=r; return; }
  const a=e.target.closest("[data-act]"); if(!a) return; const act=a.dataset.act, c=a.dataset.c;
  if (a.tagName==="INPUT"||a.tagName==="SELECT"||a.tagName==="TEXTAREA") return;
  switch(act){
   case "menu": $("#app").classList.toggle("open"); break;
   case "prefs": togglePrefs(); break;
   case "pfs": PREF.fs=a.dataset.v; save("nx_fs",PREF.fs); applyPrefs(); renderPrefs(); break;
   case "pth": PREF.th=a.dataset.v; save("nx_th",PREF.th); applyPrefs(); renderPrefs(); break;
   case "scrim": $("#app").classList.remove("open"); break;
   case "collapse": { const v=!$("#app").classList.contains("col"); $("#app").classList.toggle("col",v); save("nx_col",v); break; }
   case "reload": location.reload(); break;
   case "consult": waPreview(tplA(),{title:"Konsultasi umum dengan Relationship Officer"}); break;
   case "closemod": closeModal(); break;
   case "copymsg": copyText(S._msg||""); break;
   case "backcat": closeModal(); S._toPillars=true; if(curRoute().name==="overview") route(); else location.hash="overview"; break;
   case "save": { const on=!S.saved.has(c); on?S.saved.add(c):S.saved.delete(c); persist(); if(on) track("save",c); toast(on?`${c} disimpan`:`${c} dihapus dari Saved Programs`, on?"ok":""); rerender(); break; }
   case "add": addToCart(c); break;
   case "quote": addToCart(c,{silent:true}); location.hash="proposal"; break;
   case "dadd": case "dquote": { const o={method:$("#dm").value, participants:$("#dp").value, date:$("#ds").value}; const ex=S.cart.find(i=>i.code===c&&i.batch===1); if(ex){ Object.assign(ex,{method:o.method,participants:o.participants||ex.participants,date:o.date||ex.date}); persist(); if(act==="dadd") toast(`${c} diperbarui di keranjang`,"ok"); } else addToCart(c,{...o,silent:act==="dquote"}); if(act==="dquote") location.hash="proposal"; break; }
   case "dconsult": { const it={code:c,method:$("#dm")?$("#dm").value:methodsOf(P(c))[0],participants:$("#dp")?$("#dp").value:"",date:$("#ds")?$("#ds").value:""}; waPreview(tplB(it,{}),{title:"Konsultasikan program "+c,code:c}); break; }
   case "stat": { const v=a.dataset.v; if(v==="pillars"){ $("#pillars").scrollIntoView({behavior:"smooth"}); } else if(v==="modes"){ location.hash="faq"; } else location.hash=v; break; }
   case "jgo": S.jstage=+a.dataset.n; location.hash="journey"; break;
   case "clearf": S.f={q:"",pillar:[],method:[],dur:[],level:[],stage:[],tg:[],need:[]}; $("#gq").value=""; if(curRoute().name==="programs") location.hash="overview"; else rerender(); break;
   case "clearq": S.f.q=""; $("#gq").value=""; if(curRoute().name==="programs") location.hash="overview"; else rerender(); break;
   case "view": S.view=a.dataset.v; save("nx_view",S.view); rerender(); break;
   case "sortcol": S.sort = S.sort===a.dataset.v ? a.dataset.v+"-d" : a.dataset.v; rerender(); break;
   case "exp": S.expanded = S.expanded===c?null:c; rerender(); break;
   case "pdf": exportPdf(); break;
   case "jump": e.preventDefault(); { const t=$("#"+a.dataset.s); t&&t.scrollIntoView({behavior:"smooth"}); } break;
   case "atab": { const box=a.closest("section"); box.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("on",b===a)); box.querySelectorAll(".ag").forEach(g=>g.hidden=g.dataset.i!==a.dataset.i); break; }
   case "jview": S.jview=a.dataset.v; rerender(); break;
   case "jstage": S.jstage=+a.dataset.n; rerender(); break;
   case "jsel-x": S.jsel.delete(c); persist(); rerender(); break;
   case "jclear": S.jsel.clear(); persist(); rerender(); break;
   case "jbuild": { const codes=[...S.jsel].filter(P).sort((x,y)=>stageNo(P(x).stage)-stageNo(P(y).stage)); let n=0; codes.forEach(cd=>{ if(addToCart(cd,{silent:true})) n++; }); const st=[...new Set(codes.map(cd=>stageNo(P(cd).stage)))].sort();
      toast(`${n} program baru ditambahkan ke Keranjang Program`,"ok");
      modal(`<h3>Transformation journey Anda siap</h3><p>${codes.length} program dari ${st.length} tahap sudah ada di Keranjang Program.</p><div class="fl"><label for="jreq">Kebutuhan organisasi (opsional)</label><textarea class="in" id="jreq"></textarea></div>
       <div class="row" style="margin-top:12px"><button class="btn wa" data-act="jwa">${ic("wa")} Diskusikan via WhatsApp</button><button class="btn p" data-go="proposal">Lengkapi Request Proposal</button><button class="btn s" data-go="cart">Lihat keranjang</button></div>`); break; }
   case "jwa": { const codes=[...S.jsel].filter(P).sort((x,y)=>stageNo(P(x).stage)-stageNo(P(y).stage)); const st=[...new Set(codes.map(cd=>stageNo(P(cd).stage)))].sort(); const req=$("#jreq")?$("#jreq").value.trim():""; waPreview(tplE(st,codes,req),{title:"Customized Transformation Journey"}); break; }
   case "fprev": S.fd.step=Math.max(1,S.fd.step-1); rerender(); break;
   case "fnext": S.fd.step=Math.min(5,S.fd.step+1); rerender(); break;
   case "frun": S.fres=recommend(S.fd); track("finder",S.fres.map(r=>r.p.code).join(",")); rerender(); break;
   case "fedit": S.fres=null; S.fd.step=5; rerender(); break;
   case "freset": S.fres=null; S.fd={step:1,industry:"",ch:[],other:"",tg:[],pref:"",goals:[],goalText:""}; rerender(); break;
   case "fall": { let n=0; S.fres.forEach(r=>{ const m=S.fd.pref==="Online"||S.fd.pref==="Offline"?S.fd.pref:undefined; if(addToCart(r.p.code,{silent:true,method:m})) n++; }); toast(`${n} program ditambahkan ke Keranjang Program`,"ok"); break; }
   case "fwa": waPreview(tplD(S.fres,S.fd),{title:"Diskusikan rekomendasi"}); break;
   case "cmpx": S.cmp=S.cmp.filter(x=>x!==c); persist(); rerender(); break;
   case "cmpquote": { S.cmp.forEach(cd=>addToCart(cd,{silent:true})); location.hash="proposal"; break; }
   case "bcustom": { const b=S.bundles.find(x=>x.id===a.dataset.b); S.custom={name:b.name,items:b.core.filter(P).map(cd=>({code:cd,method:methodsOf(P(cd))[0]}))}; rerender(); setTimeout(()=>$("#cust")&&$("#cust").scrollIntoView({behavior:"smooth"}),30); break; }
   case "bclose": S.custom=null; rerender(); break;
   case "bdel": S.custom.items.splice(+a.dataset.i,1); rerender(); break;
   case "breq": { const b=S.bundles.find(x=>x.id===a.dataset.b); b.core.forEach(cd=>addToCart(cd,{silent:true,bundle:b.name})); toast(`Paket “${b.name}” ditambahkan ke Keranjang Program`,"ok"); location.hash="proposal"; break; }
   case "bcreq": { S.custom.items.forEach(it=>addToCart(it.code,{silent:true,method:it.method,bundle:S.custom.name+" (custom)"})); toast("Paket kustom ditambahkan ke Keranjang Program","ok"); location.hash="proposal"; break; }
   case "savedall": { let n=0; [...S.saved].forEach(cd=>{ if(P(cd)&&addToCart(cd,{silent:true})) n++; }); toast(`${n} program ditambahkan`,"ok"); break; }
   case "rm": S.cart=S.cart.filter(i=>i.id!==a.dataset.id); persist(); rerender(); break;
   case "batch": { const it=S.cart.find(i=>i.id===a.dataset.id); addToCart(it.code,{batch:true,method:it.method}); rerender(); break; }
   case "atab2": S.admin.tab=a.dataset.v; rerender(); break;
   case "areload": S.admin.loaded=false; S.admin.loading=false; adminLoad(); rerender(); break;
   case "alogout": adminLogout(); break;
   case "pedit": prodForm(P(c),false); break;
   case "pdup": prodForm({...P(c),code:"",status:"draft"},true); break;
   case "pnew": prodForm({code:"",pillar:"innovation",name:"",stage:STAGES[0],method:"Offline",duration:"2 Hari Offline",level:"",targets:[],description:"",painPoints:"",modules:[],outputPeserta:"",outputLembaga:"",expectedOutcome:"",bundleWith:[]},true); break;
   case "psave": await saveProductForm(a); break;
   case "pexport": dlFile("nexovate-catalogue.json", JSON.stringify(S.products.map(({status,...p})=>({...p,status})),null,2)); break;
   case "pimport": modal(`<h3>Import structured product data</h3><p class="small mute">Tempel array JSON produk (format sama dengan export). Produk dengan kode yang sama akan diperbarui.</p><textarea class="in" id="pimp" style="min-height:240px"></textarea><div class="err" id="pimp-err" style="display:block"></div><div class="row" style="margin-top:10px"><button class="btn p" data-act="pimpgo">Import</button><button class="btn s" data-act="closemod">Batal</button></div>`,true); break;
   case "pimpgo": { let arr; try{ arr=JSON.parse($("#pimp").value); if(!Array.isArray(arr)) throw 0; }catch(_){ $("#pimp-err").textContent="JSON tidak valid (harus berupa array)."; break; }
      const bad=arr.find(p=>!p||!/^[A-Z]{2}-\d{2,3}$/.test(p.code||"")||!p.name||!PIL[p.pillar]); if(bad){ $("#pimp-err").textContent="Setiap produk wajib memiliki code (mis. IT-11), name, dan pillar yang valid."; break; }
      try{ if(API.mode==="web"){ await adminCall("import",{products:arr}); await refreshAdmin(); } else { for(const p of arr){ await writeProduct({status:"draft",...p}); } } closeModal(); toast(`${arr.length} produk diimpor`,"ok"); }catch(err){ $("#pimp-err").textContent="Gagal menyimpan: "+(err.message||err.code||err); } break; }
   case "iview": { const q=S.admin.inq.find(x=>x.inquiryNumber===a.dataset.n); const L=leadOf(q); const cu=q.customer||{};
      modal(`<h3>${esc(q.inquiryNumber)}</h3><p class="small mute">${esc(fmtDate(q.createdAt))} · Status: ${esc(L.status)} · RO: ${esc(L.officer)}</p>
       <dl class="kv"><dt>PIC</dt><dd>${esc(cu.name)} ${cu.position?"· "+esc(cu.position):""}</dd><dt>Perusahaan</dt><dd>${esc(cu.company)}</dd><dt>WhatsApp</dt><dd>${esc(cu.whatsapp)}</dd><dt>Email</dt><dd>${esc(cu.email||"—")}</dd><dt>Industri / kota</dt><dd>${esc([cu.industry,cu.city].filter(Boolean).join(" · ")||"—")}</dd>
       <dt>Program</dt><dd>${(q.items||[]).map(i=>`${esc(i.code)} — ${esc(i.name)} (${esc(i.method)}${i.participants?", "+esc(i.participants)+" peserta":""}${i.notes?", "+esc(i.notes):""})`).join("<br>")}</dd>
       <dt>Tantangan</dt><dd>${esc(q.challenges||"—")}</dd><dt>Hasil diharapkan</dt><dd>${esc(q.outcomes||"—")}</dd><dt>Tambahan</dt><dd>${esc(q.additional||"—")}</dd><dt>Consent</dt><dd>${q.consent?"Ya":"Tidak"}</dd></dl>
       <div class="fl sec"><label for="lnote">Catatan internal</label><textarea class="in" id="lnote">${esc(L.note)}</textarea></div>
       <div class="row" style="margin-top:10px"><button class="btn p" data-act="lnote" data-n="${esc(q.inquiryNumber)}">Simpan catatan</button><a class="btn wa" href="${esc("https://wa.me/"+String(cu.whatsapp||"").replace(/^0/,"62").replace(/\D/g,""))}" target="_blank" rel="noopener">${ic("wa")} Hubungi PIC</a><button class="btn s" data-act="closemod">Tutup</button></div>`,true); break; }
   case "lnote": await saveLead(a.dataset.n,{note:$("#lnote").value}); closeModal(); break;
   case "ro-add": modal(`<h3>Tambah Relationship Officer</h3><div class="fl"><label for="roname">Nama lengkap</label><input class="in" id="roname"></div><div class="row" style="margin-top:10px"><button class="btn p" data-act="ro-save">Simpan</button><button class="btn s" data-act="closemod">Batal</button></div>`); break;
   case "ro-save": { const n=$("#roname").value.trim(); if(n.length<3) break; try{ await saveSettings({officers:[...new Set([...S.officers,n])]}); closeModal(); toast("Relationship Officer ditambahkan","ok"); }catch(err){ toast("Gagal menyimpan: "+(err.message||err.code||err),"e"); } break; }
   case "icsv": dlFile("nexovate-inquiries.csv", csv([["Inquiry ID","Date","PIC","Position","Company","WhatsApp","Email","Industry","City","Programs","Methods","Participants","Preferred Date","Location","Challenges","Outcomes","Additional","Officer","Status"],...S.admin.inq.filter(q=>inRange(q.createdAt)).map(q=>{const cu=q.customer||{},L=leadOf(q); return [q.inquiryNumber,q.createdAt,cu.name,cu.position,cu.company,cu.whatsapp,cu.email,cu.industry,cu.city,(q.items||[]).map(i=>i.code).join(" "),(q.items||[]).map(i=>i.method).join(" "),q.participants,q.preferredDate,q.location,q.challenges,q.outcomes,q.additional,L.officer,L.status];})])); break;
   case "ecsv": dlFile("nexovate-events.csv", csv([["type","product","time","session"],...S.admin.events.filter(e=>inRange(e.t)).map(e=>[e.type,e.code,e.t,e.sid])])); break;
  }
});
async function saveLead(n, patch){ if(API.mode==="web"){ try{ await adminCall("lead",{inquiryNumber:n,...patch}); S.admin.leads[n]={...(S.admin.leads[n]||{}),...patch}; toast("Tersimpan","ok"); }catch(e){ toast("Gagal menyimpan: "+e.message,"e"); } return; } try{ const cur=S.admin.leads[n]||{}; const next={status:"New Inquiry",officer:RO.name,note:"",...cur,...patch,updatedAt:new Date().toISOString()}; await S.db.doc("leads/"+n).set(next); S.admin.leads[n]=next; toast("Tersimpan","ok"); }catch(e){ toast("Gagal menyimpan: "+(e.code||e),"e"); } }
async function saveProductForm(a){
  const g=k=>($("#pe-"+k)||{}).value||""; const isNew=a.dataset.new==="1"; const orig=a.dataset.orig;
  const code=g("code").trim().toUpperCase(); const err=$("#pe-err");
  if (!/^[A-Z]{2}-\d{2,3}$/.test(code)){ err.textContent="Kode harus berformat XX-00 (mis. IT-11)."; return; }
  if ((isNew||code!==orig) && P(code)){ err.textContent="Kode sudah digunakan — product code harus unik."; return; }
  if (g("name").trim().length<3){ err.textContent="Nama program wajib diisi."; return; }
  const method=g("method"), duration=g("duration");
  if ((method==="Online"&&/Offline/.test(duration))||(method==="Offline"&&/Online/.test(duration))){ err.textContent="Durasi tidak sesuai dengan metode yang didukung."; return; }
  const base = isNew ? {...(orig&&P(orig)?P(orig):{}),journey:orig&&P(orig)?P(orig).journey:[],agenda:orig&&P(orig)?P(orig).agenda:[],status:"draft"} : {...P(orig)};
  const p={...base,code,slug:code.toLowerCase(),pillar:g("pillar"),name:g("name").trim(),stage:g("stage"),method,methods:method==="Online / Offline"?["Offline","Online"]:[method],duration,level:g("level").trim(),
    targets:g("targets").split("\n").map(x=>x.trim()).filter(Boolean),description:g("description").trim(),painPoints:g("painPoints").trim(),modules:g("modules").split("\n").map(x=>x.trim()).filter(Boolean),
    outputPeserta:g("outputPeserta").trim(),outputLembaga:g("outputLembaga").trim(),expectedOutcome:g("expectedOutcome").trim(),bundleWith:g("bundleWith").split(/[,\s]+/).map(x=>x.trim().toUpperCase()).filter(x=>/^[A-Z]{2}-\d{2,3}$/.test(x))};
  try{ await writeProduct(p); closeModal(); toast(isNew?`${code} dibuat sebagai draft`:`${code} diperbarui`,"ok"); }catch(e){ err.textContent="Gagal menyimpan: "+(e.code||e.message||e); }
}
document.addEventListener("change", async e=>{
  if (e.target.id==="dm"){ const p=P(curRoute().code); $("#dd").textContent=durFor(p,e.target.value); return; }
  const a=e.target.closest("[data-act]"); if(!a) return; const act=a.dataset.act, c=a.dataset.c;
  switch(act){
   case "f": { const k=a.dataset.k; const v=a.value; S.f[k]=a.checked?[...S.f[k],v]:S.f[k].filter(x=>x!==v); if(curRoute().name==="pillar"&&k==="pillar"){ location.hash="programs"; return; } rerender(); break; }
   case "sort": S.sort=a.value; rerender(); break;
   case "sel": a.checked?S.sel.add(c):S.sel.delete(c); rerender(); break;
   case "cmp": { if(a.checked){ if(S.cmp.length>=3){ a.checked=false; toast("Maksimal 3 program untuk dibandingkan.","e"); return; } S.cmp.push(c); track("compare",c); } else S.cmp=S.cmp.filter(x=>x!==c); persist(); rerender(); break; }
   case "cmpadd": if(a.value&&S.cmp.length<3){ S.cmp.push(a.value); track("compare",a.value); persist(); rerender(); } break;
   case "cmprep": if(a.value){ S.cmp=S.cmp.map(x=>x===c?a.value:x); track("compare",a.value); persist(); rerender(); } break;
   case "jsel": a.checked?S.jsel.add(c):S.jsel.delete(c); persist(); rerender(); break;
   case "fd": S.fd[a.dataset.k]=a.value; rerender(); break;
   case "fdm": { const k=a.dataset.k; const v=k==="goals"?+a.value:a.value; S.fd[k]=a.checked?[...S.fd[k],v]:S.fd[k].filter(x=>x!==v); rerender(); break; }
   case "bmeth": S.custom.items[+a.dataset.i].method=a.value; rerender(); break;
   case "badd": if(a.value){ S.custom.items.push({code:a.value,method:methodsOf(P(a.value))[0]}); rerender(); } break;
   case "ci": case "cic": { const it=S.cart.find(i=>i.id===a.dataset.id); if(!it) return; it[a.dataset.k]= a.type==="checkbox"?a.checked:a.value; if(a.dataset.k==="ptbd"&&a.checked) it.participants=""; persist(); if(a.dataset.k==="method"||a.dataset.k==="ptbd"||a.dataset.k==="participants") rerender(); break; }
   case "arange": S.admin[a.dataset.k]=a.value; rerender(); break;
   case "pstatus": { try{ if(API.mode==="web"){ await adminCall("product-status",{code:c,status:a.value}); await refreshAdmin(); } else await writeProduct({...P(c),status:a.value}); toast(`${c}: ${a.value}`,"ok"); }catch(err){ toast("Gagal: "+(err.message||err.code||err),"e"); } break; }
   case "pfeat": { const cur=new Set(S.featured??S.featuredDefault); a.checked?cur.add(c):cur.delete(c); try{ await saveSettings({featured:[...cur]}); toast("Featured diperbarui","ok"); }catch(err){ toast("Gagal: "+(err.message||err.code||err),"e"); } break; }
   case "lst": await saveLead(a.dataset.n,{status:a.value}); break;
   case "lro": await saveLead(a.dataset.n,{officer:a.value}); break;
  }
});
document.addEventListener("input", e=>{
  const a=e.target;
  if (a.dataset && a.dataset.act==="fdt"){ S.fd[a.dataset.k]=a.value; const b=document.querySelector('[data-act="fnext"]'); if(b&&S.fd.step===2) b.disabled=!(S.fd.ch.length||S.fd.other.trim()); }
});
document.addEventListener("submit", e=>{ if(e.target.id==="alform"){ e.preventDefault(); adminLogin($("#aem").value.trim().toLowerCase(), $("#apw").value); return; } if(e.target.id==="pform"){ e.preventDefault(); submitProposal(); } if(e.target.id==="gsearch"){ e.preventDefault(); S.f.q=$("#gq").value; if(!["programs","pillar"].includes(curRoute().name)) location.hash="programs"; else rerender(); } });
document.addEventListener("keydown", e=>{ if(e.key==="Escape"){ if($("#pop")&&!$("#pop").hidden){ togglePrefs(false); $("#prefbtn").focus(); } closeModal(); $("#app").classList.remove("open"); } });
let qT=null; $("#gq").addEventListener("input",()=>{ clearTimeout(qT); qT=setTimeout(()=>{ S.f.q=$("#gq").value; if(["programs","pillar"].includes(curRoute().name)) rerender(); },250); });
function rerender(){ const y=scrollY; const fo=document.activeElement&&document.activeElement.id; const r=curRoute(); const m=$("#main");
  const fn={overview:vOverview,programs:vCatalog,pillar:vCatalog,detail:vDetail,journey:vJourney,finder:vFinder,bundles:vBundles,compare:vCompare,saved:vSaved,cart:vCart,proposal:vProposal,about:vAbout,faq:vFaq,contact:vContact,privacy:vPrivacy,admin:vAdmin}[r.name]||vOverview;
  if(!S.ready) return; m.innerHTML=fn(r)+footer(); scrollTo(0,y); if(fo&&$("#"+fo)) $("#"+fo).focus(); }
window.addEventListener("hashchange", route);
init();
}
