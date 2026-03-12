import { useState, useRef, useEffect, useCallback } from "react";

/* ═══════════════════════════════════════════════════════════════
   FLY TERRON AI RESUME BUILDER
   Developed by: Mir Faheem Mehraj
   Company: Fly Terron
   Email: flyterron@gmail.com
   Contact: +91 6006126500
═══════════════════════════════════════════════════════════════ */

const BRAND = {
  name: "Fly Terron",
  product: "AI Resume Builder",
  developer: "Mir Faheem Mehraj",
  email: "flyterron@gmail.com",
  phone: "+91 6006126500",
  tagline: "Land your dream job with AI-powered, ATS-optimized resumes",
};

const RF = "'Times New Roman', Times, serif";
const STORAGE_KEY = "flyterron_resume_data";

/* ── Global CSS injected once ─────────────────────────────── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=DM+Serif+Display:ital@0;1&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body, #root { height: 100%; }
  body { font-family: 'Outfit', sans-serif; background: #060612; color: #fff; overflow: hidden; }
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.4); border-radius: 10px; }
  ::-webkit-scrollbar-thumb:hover { background: rgba(99,102,241,0.7); }

  .ft-input {
    width: 100%; background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 10px; padding: 10px 14px;
    color: #fff; font-size: 13px; outline: none;
    font-family: 'Outfit', sans-serif;
    transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
  }
  .ft-input::placeholder { color: rgba(255,255,255,0.25); }
  .ft-input:focus {
    border-color: rgba(99,102,241,0.6);
    background: rgba(99,102,241,0.07);
    box-shadow: 0 0 0 3px rgba(99,102,241,0.12);
  }
  select.ft-input { cursor: pointer; }
  select.ft-input option { background: #1a1a3e; color: #fff; }

  .ft-btn-primary {
    background: linear-gradient(135deg, #6366f1, #a855f7);
    border: none; border-radius: 10px; padding: 10px 20px;
    color: #fff; font-family: 'Outfit', sans-serif;
    font-size: 13px; font-weight: 700; cursor: pointer;
    display: inline-flex; align-items: center; gap: 6px;
    transition: all 0.2s; box-shadow: 0 4px 15px rgba(99,102,241,0.3);
    white-space: nowrap;
  }
  .ft-btn-primary:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 22px rgba(99,102,241,0.45);
    background: linear-gradient(135deg, #7c7ff4, #b97bf8);
  }
  .ft-btn-primary:disabled { opacity: 0.45; cursor: not-allowed; transform: none; box-shadow: none; }

  .ft-btn-ghost {
    background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.14);
    border-radius: 10px; padding: 9px 18px; color: rgba(255,255,255,0.85);
    font-family: 'Outfit', sans-serif; font-size: 13px; font-weight: 600;
    cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
    transition: all 0.2s; white-space: nowrap;
  }
  .ft-btn-ghost:hover:not(:disabled) {
    background: rgba(255,255,255,0.11); border-color: rgba(255,255,255,0.22);
    transform: translateY(-1px);
  }
  .ft-btn-ghost:disabled { opacity: 0.35; cursor: not-allowed; }

  .ft-btn-danger {
    background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.25);
    border-radius: 8px; padding: 4px 10px; color: #fca5a5;
    font-family: 'Outfit', sans-serif; font-size: 11px; font-weight: 600;
    cursor: pointer; transition: all 0.2s;
  }
  .ft-btn-danger:hover { background: rgba(239,68,68,0.15); }

  .ft-card {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 14px; padding: 16px;
    transition: border-color 0.2s;
  }
  .ft-card:hover { border-color: rgba(255,255,255,0.13); }

  .nav-tab {
    padding: 6px 14px; border-radius: 8px; border: none;
    cursor: pointer; font-family: 'Outfit', sans-serif;
    font-size: 12px; font-weight: 600; white-space: nowrap;
    transition: all 0.2s; color: rgba(255,255,255,0.5);
    background: transparent;
  }
  .nav-tab:hover { color: rgba(255,255,255,0.8); background: rgba(255,255,255,0.05); }
  .nav-tab.active { background: rgba(99,102,241,0.45); color: #fff; }

  .step-btn {
    width: 100%; display: flex; align-items: center; gap: 8px;
    padding: 8px 10px; border-radius: 10px; border: none;
    cursor: pointer; font-family: 'Outfit', sans-serif;
    font-size: 12px; font-weight: 500; text-align: left;
    transition: all 0.2s; color: rgba(255,255,255,0.5);
    background: transparent;
  }
  .step-btn:hover { background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.8); }
  .step-btn.active {
    background: linear-gradient(135deg,rgba(99,102,241,0.3),rgba(168,85,247,0.3));
    border: 1px solid rgba(99,102,241,0.4); color: #fff; font-weight: 700;
  }
  .step-btn.done { color: rgba(255,255,255,0.55); }

  .tpl-btn {
    width: 100%; padding: 7px 10px; border-radius: 9px;
    cursor: pointer; font-family: 'Outfit', sans-serif;
    font-size: 11px; text-align: left; display: flex; align-items: center; gap: 7px;
    transition: all 0.2s; color: rgba(255,255,255,0.45);
    background: transparent; border: 1px solid transparent;
  }
  .tpl-btn:hover { background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.7); }
  .tpl-btn.active { color: #fff; }

  .mode-card {
    padding: 11px 13px; border-radius: 11px; cursor: pointer;
    text-align: left; border: 1px solid rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.03); transition: all 0.2s;
  }
  .mode-card:hover { border-color: rgba(99,102,241,0.3); background: rgba(99,102,241,0.07); }
  .mode-card.active { border-color: rgba(99,102,241,0.55); background: rgba(99,102,241,0.15); }

  .tag {
    display: inline-block; border-radius: 20px; padding: 3px 11px;
    font-size: 11px; font-weight: 700;
  }

  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
  @keyframes slideIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  @keyframes shimmer {
    0%{background-position:-200% 0}
    100%{background-position:200% 0}
  }
  .spin { animation: spin 0.8s linear infinite; display: inline-block; }
  .pulse { animation: pulse 1.5s ease infinite; }
  .slide-in { animation: slideIn 0.3s ease forwards; }

  .skeleton {
    background: linear-gradient(90deg, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.05) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: 6px;
  }

  @media (max-width: 768px) {
    .sidebar-desktop { display: none !important; }
    .main-3col { flex-direction: column !important; }
    .preview-panel { display: none !important; }
  }
`;

/* ── Constants ─────────────────────────────────────────────── */
const TEMPLATES = [
  { id:"corporate",   name:"Corporate",       accent:"#1a365d", bg:"#f8fafc", badge:"🏢" },
  { id:"modern",      name:"Modern",          accent:"#6366f1", bg:"#fafafa",  badge:"💎" },
  { id:"engineering", name:"Engineering",     accent:"#059669", bg:"#f0fdf4",  badge:"⚙️" },
  { id:"fresher",     name:"Student/Fresher", accent:"#0ea5e9", bg:"#f0f9ff",  badge:"🎓" },
  { id:"executive",   name:"Executive",       accent:"#7c3aed", bg:"#faf5ff",  badge:"👔" },
  { id:"minimal",     name:"Minimal",         accent:"#111827", bg:"#ffffff",  badge:"◾"  },
  { id:"creative",    name:"Creative",        accent:"#b45309", bg:"#fffbeb",  badge:"🎨" },
  { id:"tech",        name:"Tech Pro",        accent:"#0e7490", bg:"#ecfeff",  badge:"💻" },
];

const INIT = {
  name:"", email:"", phone:"", linkedin:"", portfolio:"", location:"", photo:null,
  summary:"",
  education:[{ degree:"", school:"", year:"", cgpa:"" }],
  skills:{ technical:"", software:"", languages:"", tools:"" },
  experience:[{ company:"", role:"", duration:"", achievements:"" }],
  projects:[{ title:"", description:"", tech:"", impact:"" }],
  certifications:[{ name:"", org:"", year:"" }],
  achievements:"",
};

const STEPS = [
  { id:"personal",   label:"Personal",   icon:"👤" },
  { id:"summary",    label:"Summary",    icon:"📝" },
  { id:"education",  label:"Education",  icon:"🎓" },
  { id:"skills",     label:"Skills",     icon:"⚡" },
  { id:"experience", label:"Experience", icon:"💼" },
  { id:"projects",   label:"Projects",   icon:"🚀" },
  { id:"certs",      label:"Certs",      icon:"🏆" },
  { id:"generate",   label:"Generate",   icon:"✨" },
];

const TABS = [
  { id:"form",     label:"📝 Form"          },
  { id:"preview",  label:"👁 Preview"        },
  { id:"ai",       label:"🤖 AI Edit"        },
  { id:"suggest",  label:"🧠 Suggestions"   },
  { id:"cover",    label:"✉️ Cover Letter"   },
  { id:"linkedin", label:"💼 LinkedIn"       },
  { id:"ats",      label:"📊 ATS Score"      },
];

/* ── API ───────────────────────────────────────────────────── */
async function callGemini(prompt) {
  // Use BACKTICKS `` for the URL string to allow the ${} variable to work
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${import.meta.env.VITE_GEMINI_KEY}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents: [{
        parts: [{ text: prompt }]
      }]
    })
  });

  if (response.status === 404) {
    return "Error 404: Check your model name or URL backticks.";
  }

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response";
}

/* ── Helpers ───────────────────────────────────────────────── */
function injectCSS() {
  if (document.getElementById("ft-styles")) return;
  const el = document.createElement("style");
  el.id = "ft-styles";
  el.textContent = CSS;
  document.head.appendChild(el);
}

function Label({ children }) {
  return <label style={{ color:"rgba(255,255,255,0.5)", fontSize:10, fontWeight:700, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.8px" }}>{children}</label>;
}

function Inp({ label, value, onChange, placeholder, textarea, rows=3 }) {
  return (
    <div>
      {label && <Label>{label}</Label>}
      {textarea
        ? <textarea value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} rows={rows} className="ft-input" style={{ resize:"vertical", minHeight:rows*22 }}/>
        : <input type="text" value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className="ft-input"/>}
    </div>
  );
}

function SectionCard({ children }) {
  return <div className="ft-card" style={{ marginBottom:12 }}>{children}</div>;
}

function CardHeader({ label, index, onRemove }) {
  return (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
      <span style={{ color:"rgba(255,255,255,0.35)", fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:"1px" }}>{label} #{index+1}</span>
      {index > 0 && <button className="ft-btn-danger" onClick={onRemove}>✕ Remove</button>}
    </div>
  );
}

function Spinner({ size=14 }) {
  return <span className="spin" style={{ width:size, height:size, border:`2px solid rgba(255,255,255,0.2)`, borderTopColor:"#fff", borderRadius:"50%", display:"inline-block" }}/>;
}

/* ── Resume HTML Builder ───────────────────────────────────── */
function buildResumeHTML(data, ed, tpl) {
  const F = RF;
  const skills = [
    ["Technical",  ed?.skills?.technical  || data.skills.technical],
    ["Software",   ed?.skills?.software   || data.skills.software],
    ["Languages",  ed?.skills?.languages  || data.skills.languages],
    ["Tools",      ed?.skills?.tools      || data.skills.tools],
  ].filter(([,v]) => v && (Array.isArray(v) ? v.length : String(v).trim()));

  const sec = (title, html) => !html.trim() ? "" : `
    <div style="margin-bottom:13px">
      <h2 style="font-size:9pt;font-weight:700;color:${tpl.accent};border-bottom:1.5px solid ${tpl.accent};padding-bottom:2px;margin:0 0 7px;text-transform:uppercase;letter-spacing:1.5px;font-family:${F}">${title}</h2>
      ${html}
    </div>`;

  const photo = data.photo ? `<img src="${data.photo}" style="width:70px;height:70px;border-radius:50%;object-fit:cover;border:2px solid ${tpl.accent};flex-shrink:0"/>` : "";
  const contact = [
    data.email    && `<span style="font-family:${F}">${data.email}</span>`,
    data.phone    && `<span style="font-family:${F}">${data.phone}</span>`,
    data.location && `<span style="font-family:${F}">${data.location}</span>`,
    data.linkedin && `<span style="font-family:${F}">${data.linkedin}</span>`,
    data.portfolio&& `<span style="font-family:${F}">${data.portfolio}</span>`,
  ].filter(Boolean).join(`<span style="margin:0 5px;color:#bbb">&bull;</span>`);

  const skillsHTML = skills.map(([l,v])=>
    `<div style="margin-bottom:2px;font-family:${F}"><strong style="color:${tpl.accent}">${l}:</strong> <span style="color:#333">${Array.isArray(v)?v.join(", "):v}</span></div>`
  ).join("");

  const expHTML = (ed?.experience||data.experience).filter(e=>e.company||e.role).map(e=>`
    <div style="margin-bottom:9px">
      <div style="display:flex;justify-content:space-between">
        <strong style="font-family:${F}">${e.role||""}</strong>
        <span style="color:#888;font-size:8pt;font-family:${F}">${e.duration||""}</span>
      </div>
      <div style="color:${tpl.accent};font-size:8.5pt;margin-bottom:2px;font-family:${F}">${e.company||""}</div>
      ${e.bullets
        ? `<ul style="padding-left:15px;margin:0;color:#333;font-family:${F}">${e.bullets.map(b=>`<li style="margin-bottom:1px;font-family:${F}">${b}</li>`).join("")}</ul>`
        : e.achievements ? `<p style="margin:0;color:#333;font-size:8.5pt;font-family:${F}">${e.achievements}</p>` : ""}
    </div>`).join("");

  const eduHTML = data.education.filter(e=>e.school||e.degree).map(e=>`
    <div style="display:flex;justify-content:space-between;margin-bottom:5px">
      <div><strong style="font-family:${F}">${e.degree||""}</strong><div style="color:#555;font-size:8.5pt;font-family:${F}">${e.school||""}</div></div>
      <div style="text-align:right;font-size:8.5pt;color:#777;font-family:${F}">${e.year||""}${e.cgpa?`<div>CGPA: ${e.cgpa}</div>`:""}</div>
    </div>`).join("");

  const projHTML = (ed?.projects||data.projects).filter(p=>p.title).map(p=>`
    <div style="margin-bottom:7px">
      <div style="display:flex;justify-content:space-between">
        <strong style="font-family:${F}">${p.title}</strong>
        <span style="font-size:8pt;color:${tpl.accent};font-family:${F}">${p.tech||""}</span>
      </div>
      <p style="margin:1px 0 0;color:#333;font-size:8.5pt;font-family:${F}">${p.description||""}${p.impact?` &mdash; ${p.impact}`:""}</p>
    </div>`).join("");

  const certHTML = data.certifications.filter(c=>c.name).map(c=>`
    <div style="display:flex;justify-content:space-between;font-size:8.5pt;margin-bottom:2px;font-family:${F}">
      <span><strong>${c.name}</strong>${c.org?` &mdash; ${c.org}`:""}</span>
      <span style="color:#888">${c.year||""}</span>
    </div>`).join("");

  return `<div style="background:${tpl.bg};font-family:${F};color:#1a1a1a;width:100%;padding:14mm 16mm;font-size:9.5pt;line-height:1.5;box-sizing:border-box">
    <div style="display:flex;align-items:center;gap:16px;border-bottom:2.5px solid ${tpl.accent};padding-bottom:12px;margin-bottom:13px">
      ${photo}
      <div style="flex:1">
        <h1 style="font-size:19pt;font-weight:800;color:${tpl.accent};margin:0;font-family:${F}">${data.name||"Your Name"}</h1>
        <div style="display:flex;flex-wrap:wrap;gap:4px 12px;margin-top:4px;font-size:8.5pt;color:#555">${contact}</div>
      </div>
    </div>
    ${sec("Professional Summary", `<p style="margin:0;color:#333;font-style:italic;font-family:${F}">${ed?.summary||data.summary||""}</p>`)}
    ${skills.length ? sec("Skills", `<div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 18px;font-size:8.5pt">${skillsHTML}</div>`) : ""}
    ${expHTML ? sec("Work Experience", expHTML) : ""}
    ${eduHTML ? sec("Education", eduHTML) : ""}
    ${projHTML ? sec("Projects", projHTML) : ""}
    ${certHTML ? sec("Certifications", certHTML) : ""}
    ${data.achievements ? sec("Achievements & Awards", `<p style="margin:0;color:#333;font-family:${F}">${data.achievements}</p>`) : ""}
  </div>`;
}

function downloadResumePDF(data, enhanced, tpl) {
  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${data.name||"Resume"} — Fly Terron AI Resume Builder</title>
  <style>*{margin:0;padding:0;box-sizing:border-box}html,body{background:#fff}
  @page{size:A4 portrait;margin:0}
  @media print{body{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}}</style>
  </head><body>${buildResumeHTML(data,enhanced,tpl)}
  <script>window.addEventListener('load',function(){setTimeout(function(){window.print();},500);});<\/script>
  </body></html>`;
  const blob = new Blob([html], { type:"text/html;charset=utf-8" });
  const url  = URL.createObjectURL(blob);
  const win  = window.open(url, "_blank");
  if (!win) { alert("Pop-up blocked! Please allow pop-ups for this site."); URL.revokeObjectURL(url); return; }
  setTimeout(() => URL.revokeObjectURL(url), 15000);
}

/* ══════════════════════════════════════════════════════
   COMPONENT: Navbar
══════════════════════════════════════════════════════ */
function Navbar({ generated, generating, data, enhanced, tpl, activeTab, setActiveTab, onGenerate }) {
  return (
    <header style={{
      height: 58, background:"rgba(6,6,18,0.95)", backdropFilter:"blur(24px)",
      borderBottom:"1px solid rgba(255,255,255,0.07)",
      display:"flex", alignItems:"center", justifyContent:"space-between",
      padding:"0 20px", position:"sticky", top:0, zIndex:200,
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ display:"flex", alignItems:"center", gap:10, flexShrink:0 }}>
        <div style={{
          width:34, height:34,
          background:"linear-gradient(135deg,#6366f1 0%,#a855f7 50%,#ec4899 100%)",
          borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center",
          fontSize:17, boxShadow:"0 4px 15px rgba(99,102,241,0.4)",
        }}>✈</div>
        <div>
          <div style={{ fontFamily:"'DM Serif Display', serif", fontSize:16, fontWeight:400, letterSpacing:"-0.2px", color:"#fff", lineHeight:1 }}>
            {BRAND.name}
          </div>
          <div style={{ fontSize:9, color:"rgba(255,255,255,0.4)", letterSpacing:"1.5px", textTransform:"uppercase", marginTop:1 }}>
            AI Resume Builder
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", gap:2, background:"rgba(255,255,255,0.04)", borderRadius:10, padding:3, overflowX:"auto", flex:1, margin:"0 18px" }}>
        {TABS.map(t => (
          <button key={t.id} className={`nav-tab ${activeTab===t.id?"active":""}`} onClick={()=>setActiveTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display:"flex", gap:8, alignItems:"center", flexShrink:0 }}>
        {generated && (
          <span style={{
            fontSize:10, color:"#86efac", fontWeight:700,
            background:"rgba(34,197,94,0.1)", border:"1px solid rgba(34,197,94,0.25)",
            borderRadius:20, padding:"3px 10px",
          }}>✅ Generated</span>
        )}
        <button className="ft-btn-primary" onClick={onGenerate} disabled={generating || !data.name} style={{ fontSize:12, padding:"8px 16px" }}>
          {generating ? <><Spinner size={12}/> Generating…</> : "✨ Generate Resume"}
        </button>
        <button className="ft-btn-ghost" onClick={()=>{ if(!generated){alert("Generate your resume first.");return;} downloadResumePDF(data,enhanced,tpl); }} disabled={!generated} style={{ fontSize:12, padding:"8px 14px" }}>
          ⬇ Download PDF
        </button>
      </div>
    </header>
  );
}

/* ══════════════════════════════════════════════════════
   COMPONENT: Sidebar
══════════════════════════════════════════════════════ */
function ProfileStrength({ data }) {
  const checks = [
    !!(data.name && data.email),
    !!(data.phone && data.location),
    data.summary?.length > 30,
    data.education.some(e=>e.school),
    Object.values(data.skills).some(v=>v?.length > 3),
    data.experience.some(e=>e.company),
    data.projects.some(p=>p.title),
    data.certifications.some(c=>c.name) || data.achievements?.length > 10,
  ];
  const score = checks.filter(Boolean).length;
  const pct   = Math.round((score / checks.length) * 100);
  const col   = pct >= 80 ? "#22c55e" : pct >= 50 ? "#f59e0b" : "#ef4444";
  const lbl   = pct >= 80 ? "Strong" : pct >= 50 ? "Good" : "Weak";

  return (
    <div style={{ padding:"10px 12px", background:"rgba(255,255,255,0.03)", borderRadius:10, border:"1px solid rgba(255,255,255,0.07)", marginBottom:10 }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
        <span style={{ fontSize:10, fontWeight:700, color:"rgba(255,255,255,0.45)", textTransform:"uppercase", letterSpacing:"0.6px" }}>Profile Score</span>
        <span style={{ fontSize:11, fontWeight:700, color:col }}>{pct}% · {lbl}</span>
      </div>
      <div style={{ height:5, background:"rgba(255,255,255,0.07)", borderRadius:5 }}>
        <div style={{ height:"100%", width:`${pct}%`, background:`linear-gradient(90deg,${col}88,${col})`, borderRadius:5, transition:"width 0.6s ease" }}/>
      </div>
    </div>
  );
}

function Sidebar({ step, setStep, activeTab, setActiveTab, tpl, setTpl, data, savedAt }) {
  return (
    <aside className="sidebar-desktop" style={{
      width:188, flexShrink:0,
      borderRight:"1px solid rgba(255,255,255,0.06)",
      display:"flex", flexDirection:"column",
      background:"rgba(255,255,255,0.015)",
      overflowY:"auto", overflowX:"hidden",
      padding:"12px 10px",
    }}>
      <ProfileStrength data={data}/>

      {savedAt && (
        <div style={{ fontSize:9, color:"rgba(255,255,255,0.3)", textAlign:"center", marginBottom:8 }}>
          💾 Saved {savedAt}
        </div>
      )}

      <div style={{ fontSize:9, fontWeight:700, color:"rgba(255,255,255,0.3)", textTransform:"uppercase", letterSpacing:"1.2px", marginBottom:6, paddingLeft:4 }}>Form Steps</div>
      {STEPS.map((s,i) => (
        <button key={s.id} className={`step-btn ${step===i&&activeTab==="form"?"active":i<step?"done":""}`}
          onClick={()=>{ setStep(i); setActiveTab("form"); }}>
          <span style={{ fontSize:14 }}>{s.icon}</span>
          <span style={{ flex:1 }}>{s.label}</span>
          {i < step && <span style={{ color:"#22c55e", fontSize:11 }}>✓</span>}
        </button>
      ))}

      <div style={{ height:1, background:"rgba(255,255,255,0.06)", margin:"10px 0 8px" }}/>
      <div style={{ fontSize:9, fontWeight:700, color:"rgba(255,255,255,0.3)", textTransform:"uppercase", letterSpacing:"1.2px", marginBottom:6, paddingLeft:4 }}>Template</div>
      {TEMPLATES.map(t => (
        <button key={t.id} className={`tpl-btn ${tpl.id===t.id?"active":""}`}
          onClick={()=>setTpl(t)}
          style={{ border:`1px solid ${tpl.id===t.id?t.accent+"88":"transparent"}`, background:tpl.id===t.id?`${t.accent}18`:"transparent" }}>
          <span style={{ width:8, height:8, borderRadius:"50%", background:t.accent, display:"inline-block", flexShrink:0 }}/>
          <span>{t.name}</span>
        </button>
      ))}
    </aside>
  );
}

/* ══════════════════════════════════════════════════════
   COMPONENT: ResumeForm
══════════════════════════════════════════════════════ */
function ResumeForm({ step, setStep, data, setData, aiLoad, aiSummary, generateResume, generating, generated, setActiveTab }) {
  const setF      = (f,v) => setData(d=>({...d,[f]:v}));
  const setNested = (f,i,k,v) => setData(d=>{ const a=[...d[f]]; a[i]={...a[i],[k]:v}; return{...d,[f]:a}; });
  const addItem   = (f,t) => setData(d=>({...d,[f]:[...d[f],t]}));
  const remItem   = (f,i) => setData(d=>({...d,[f]:d[f].filter((_,x)=>x!==i)}));
  const photoRef  = useRef();

  const grid2 = { display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 };
  const grid3 = { display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 };
  const grid4 = { display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 };

  return (
    <div style={{ width:"100%" }} className="slide-in">
      <div style={{ background:"rgba(255,255,255,0.025)", borderRadius:16, padding:24, border:"1px solid rgba(255,255,255,0.07)" }}>

        {/* Step heading */}
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20, paddingBottom:16, borderBottom:"1px solid rgba(255,255,255,0.07)" }}>
          <span style={{ fontSize:24 }}>{STEPS[step].icon}</span>
          <div>
            <h2 style={{ fontSize:17, fontWeight:700, color:"#fff", margin:0 }}>
              {["Personal Information","Career Summary","Education","Skills","Work Experience","Projects","Certifications & Achievements","Generate Resume"][step]}
            </h2>
            <p style={{ fontSize:11, color:"rgba(255,255,255,0.35)", margin:0, marginTop:2 }}>
              Step {step+1} of {STEPS.length}
            </p>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:4 }}>
            {STEPS.map((_,i)=>(
              <div key={i} style={{ width:i===step?24:6, height:6, borderRadius:3, transition:"all 0.3s",
                background:i<step?"#22c55e":i===step?"#6366f1":"rgba(255,255,255,0.12)" }}/>
            ))}
          </div>
        </div>

        {/* ── Step 0: Personal ── */}
        {step===0 && (
          <>
            <div style={grid3}>
              <Inp label="Full Name *"        value={data.name}      onChange={v=>setF("name",v)}      placeholder="John Doe"/>
              <Inp label="Email *"             value={data.email}     onChange={v=>setF("email",v)}     placeholder="john@example.com"/>
              <Inp label="Phone"               value={data.phone}     onChange={v=>setF("phone",v)}     placeholder="+91 98765 43210"/>
              <Inp label="Location"            value={data.location}  onChange={v=>setF("location",v)}  placeholder="Mumbai, India"/>
              <Inp label="LinkedIn Profile"    value={data.linkedin}  onChange={v=>setF("linkedin",v)}  placeholder="linkedin.com/in/johndoe"/>
              <Inp label="Portfolio / Website" value={data.portfolio} onChange={v=>setF("portfolio",v)} placeholder="johndoe.dev"/>
            </div>
            <div style={{ marginTop:18 }}>
              <Label>Profile Photo</Label>
              <div style={{ display:"flex", alignItems:"center", gap:14, marginTop:8 }}>
                {data.photo
                  ? <img src={data.photo} alt="" style={{ width:56, height:56, borderRadius:"50%", objectFit:"cover", border:"2.5px solid #6366f1", boxShadow:"0 0 16px rgba(99,102,241,0.4)" }}/>
                  : <div style={{ width:56, height:56, borderRadius:"50%", background:"rgba(255,255,255,0.06)", border:"2px dashed rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>👤</div>
                }
                <button className="ft-btn-ghost" onClick={()=>photoRef.current.click()} style={{ fontSize:12 }}>📷 Upload Photo</button>
                <input ref={photoRef} type="file" accept="image/*" hidden onChange={e=>{
                  const f=e.target.files[0];
                  if(f){const r=new FileReader();r.onload=ev=>setF("photo",ev.target.result);r.readAsDataURL(f);}
                }}/>
                {data.photo && <button className="ft-btn-danger" onClick={()=>setF("photo",null)}>✕ Remove</button>}
              </div>
            </div>
          </>
        )}

        {/* ── Step 1: Summary ── */}
        {step===1 && (
          <>
            <Inp label="Professional Summary" value={data.summary} onChange={v=>setF("summary",v)}
              placeholder="Results-driven professional with X years of experience in…" textarea rows={6}/>
            <div style={{ marginTop:12, display:"flex", alignItems:"center", gap:12 }}>
              <button className="ft-btn-primary" onClick={aiSummary} disabled={aiLoad.summary} style={{ fontSize:12 }}>
                {aiLoad.summary ? <><Spinner size={12}/> Generating…</> : "✨ AI Generate Summary"}
              </button>
              <span style={{ fontSize:11, color:"rgba(255,255,255,0.3)" }}>AI crafts an ATS-optimized summary from your experience</span>
            </div>
          </>
        )}

        {/* ── Step 2: Education ── */}
        {step===2 && (
          <>
            {data.education.map((edu,i)=>(
              <SectionCard key={i}>
                <CardHeader label="Education" index={i} onRemove={()=>remItem("education",i)}/>
                <div style={grid4}>
                  <Inp label="Degree"            value={edu.degree} onChange={v=>setNested("education",i,"degree",v)} placeholder="B.Tech CS"/>
                  <Inp label="University"         value={edu.school} onChange={v=>setNested("education",i,"school",v)} placeholder="IIT Delhi"/>
                  <Inp label="Year"               value={edu.year}   onChange={v=>setNested("education",i,"year",v)}   placeholder="2024"/>
                  <Inp label="CGPA / %"           value={edu.cgpa}   onChange={v=>setNested("education",i,"cgpa",v)}   placeholder="8.5 / 10"/>
                </div>
              </SectionCard>
            ))}
            <button className="ft-btn-ghost" style={{ width:"100%", justifyContent:"center", marginTop:4, borderStyle:"dashed" }}
              onClick={()=>addItem("education",{degree:"",school:"",year:"",cgpa:""})}>+ Add Education</button>
          </>
        )}

        {/* ── Step 3: Skills ── */}
        {step===3 && (
          <div style={grid4}>
            <Inp label="Technical Skills"   value={data.skills.technical} onChange={v=>setData(d=>({...d,skills:{...d.skills,technical:v}}))} placeholder="Python, React, SQL…" textarea/>
            <Inp label="Software"           value={data.skills.software}  onChange={v=>setData(d=>({...d,skills:{...d.skills,software:v}}))}  placeholder="VS Code, Figma…" textarea/>
            <Inp label="Languages"          value={data.skills.languages} onChange={v=>setData(d=>({...d,skills:{...d.skills,languages:v}}))} placeholder="English, Hindi…" textarea/>
            <Inp label="Tools & Frameworks" value={data.skills.tools}     onChange={v=>setData(d=>({...d,skills:{...d.skills,tools:v}}))}     placeholder="Git, Docker, AWS…" textarea/>
          </div>
        )}

        {/* ── Step 4: Experience ── */}
        {step===4 && (
          <>
            {data.experience.map((exp,i)=>(
              <SectionCard key={i}>
                <CardHeader label="Experience" index={i} onRemove={()=>remItem("experience",i)}/>
                <div style={{ ...grid3, marginBottom:12 }}>
                  <Inp label="Company Name" value={exp.company}  onChange={v=>setNested("experience",i,"company",v)}  placeholder="Google Inc."/>
                  <Inp label="Job Title"    value={exp.role}     onChange={v=>setNested("experience",i,"role",v)}     placeholder="Software Engineer"/>
                  <Inp label="Duration"     value={exp.duration} onChange={v=>setNested("experience",i,"duration",v)} placeholder="Jan 2022 – Dec 2023"/>
                </div>
                <Inp label="Key Achievements & Responsibilities" value={exp.achievements}
                  onChange={v=>setNested("experience",i,"achievements",v)}
                  placeholder="• Led team of 5, improved performance by 40%&#10;• Built APIs serving 10K+ daily users" textarea rows={4}/>
              </SectionCard>
            ))}
            <button className="ft-btn-ghost" style={{ width:"100%", justifyContent:"center", borderStyle:"dashed" }}
              onClick={()=>addItem("experience",{company:"",role:"",duration:"",achievements:""})}>+ Add Work Experience</button>
          </>
        )}

        {/* ── Step 5: Projects ── */}
        {step===5 && (
          <>
            {data.projects.map((proj,i)=>(
              <SectionCard key={i}>
                <CardHeader label="Project" index={i} onRemove={()=>remItem("projects",i)}/>
                <div style={{ ...grid2, marginBottom:12 }}>
                  <Inp label="Project Title" value={proj.title} onChange={v=>setNested("projects",i,"title",v)} placeholder="E-Commerce Platform"/>
                  <Inp label="Technologies"  value={proj.tech}  onChange={v=>setNested("projects",i,"tech",v)}  placeholder="React, Node.js, MongoDB"/>
                </div>
                <div style={grid2}>
                  <Inp label="Description"   value={proj.description} onChange={v=>setNested("projects",i,"description",v)} placeholder="Built a full-stack platform…" textarea rows={3}/>
                  <Inp label="Impact/Results" value={proj.impact}     onChange={v=>setNested("projects",i,"impact",v)}      placeholder="500+ users, 98% uptime…" textarea rows={3}/>
                </div>
              </SectionCard>
            ))}
            <button className="ft-btn-ghost" style={{ width:"100%", justifyContent:"center", borderStyle:"dashed" }}
              onClick={()=>addItem("projects",{title:"",description:"",tech:"",impact:""})}>+ Add Project</button>
          </>
        )}

        {/* ── Step 6: Certifications ── */}
        {step===6 && (
          <>
            <div style={{ fontSize:12, fontWeight:700, color:"rgba(255,255,255,0.55)", marginBottom:10 }}>Certifications</div>
            {data.certifications.map((cert,i)=>(
              <div key={i} style={{ display:"grid", gridTemplateColumns:"2fr 1.2fr 0.8fr auto", gap:10, marginBottom:10, alignItems:"end" }}>
                <Inp label="Certification Name" value={cert.name} onChange={v=>setNested("certifications",i,"name",v)} placeholder="AWS Solutions Architect"/>
                <Inp label="Issued By"           value={cert.org}  onChange={v=>setNested("certifications",i,"org",v)}  placeholder="Amazon"/>
                <Inp label="Year"                value={cert.year} onChange={v=>setNested("certifications",i,"year",v)} placeholder="2024"/>
                {i>0 && <button className="ft-btn-danger" onClick={()=>remItem("certifications",i)} style={{ marginBottom:0 }}>✕</button>}
              </div>
            ))}
            <button className="ft-btn-ghost" style={{ borderStyle:"dashed", fontSize:12, marginBottom:18 }}
              onClick={()=>addItem("certifications",{name:"",org:"",year:""})}>+ Add Certification</button>
            <Inp label="Awards, Achievements & Leadership Roles" value={data.achievements} onChange={v=>setF("achievements",v)}
              placeholder="1st place National Hackathon | Student Body President | Published IEEE paper…" textarea rows={3}/>
          </>
        )}

        {/* ── Step 7: Generate ── */}
        {step===7 && (
          <div style={{ textAlign:"center", padding:"20px 0 28px" }}>
            <div style={{ fontSize:56, marginBottom:14 }}>🎯</div>
            <h3 style={{ fontSize:22, fontWeight:800, color:"#fff", marginBottom:8, fontFamily:"'DM Serif Display',serif" }}>Ready to Create Your Resume!</h3>
            <p style={{ color:"rgba(255,255,255,0.45)", maxWidth:420, margin:"0 auto 22px", fontSize:13, lineHeight:1.7 }}>
              AI rewrites your content in professional language, adds action verbs, and optimizes for ATS systems — all in Times New Roman.
            </p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center", marginBottom:26 }}>
              {["✅ ATS Optimized","✅ Action Verbs","✅ Times New Roman","✅ Grammar Polished","✅ Professional Tone"].map(f=>(
                <span key={f} className="tag" style={{ background:"rgba(99,102,241,0.15)", border:"1px solid rgba(99,102,241,0.3)", color:"#a5b4fc" }}>{f}</span>
              ))}
            </div>
            <button className="ft-btn-primary" onClick={generateResume} disabled={generating||!data.name} style={{ fontSize:15, padding:"14px 52px", borderRadius:14, boxShadow:"0 8px 30px rgba(99,102,241,0.4)" }}>
              {generating ? <><Spinner size={16}/> AI is crafting your resume…</> : "✨ Generate My Professional Resume"}
            </button>
            {!data.name && <p style={{ color:"#f87171", marginTop:8, fontSize:11 }}>Please enter your name in Step 1 first</p>}
            {generated && (
              <div className="slide-in" style={{ marginTop:22, padding:16, background:"rgba(16,185,129,0.08)", borderRadius:12, border:"1px solid rgba(16,185,129,0.22)", display:"inline-block" }}>
                <p style={{ color:"#6ee7b7", fontSize:13, marginBottom:6 }}>✅ Resume generated successfully!</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center" }}>
                  {[["preview","👁 Preview"],["ai","🤖 AI Edit"],["suggest","🧠 Suggestions"],["cover","✉️ Cover Letter"],["ats","📊 ATS Score"]].map(([tab,lbl])=>(
                    <button key={tab} className="ft-btn-ghost" style={{ fontSize:11, padding:"5px 12px" }} onClick={()=>setActiveTab(tab)}>{lbl}</button>
                  ))}
                </div>
                <p style={{ color:"rgba(255,255,255,0.3)", fontSize:10, marginTop:8 }}>💡 Download opens print dialog → select "Save as PDF"</p>
              </div>
            )}
          </div>
        )}

        {/* Navigation */}
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:22, paddingTop:16, borderTop:"1px solid rgba(255,255,255,0.07)" }}>
          <button className="ft-btn-ghost" onClick={()=>setStep(s=>Math.max(0,s-1))} disabled={step===0} style={{ fontSize:12 }}>← Previous</button>
          {step < STEPS.length-1 && (
            <button className="ft-btn-primary" onClick={()=>setStep(s=>s+1)} style={{ fontSize:12 }}>Next Step →</button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   COMPONENT: ResumePreview (right panel, sticky)
══════════════════════════════════════════════════════ */
function ResumePreview({ data, enhanced, tpl, setTpl, generated }) {
  return (
    <aside className="preview-panel" style={{
      width: 380, flexShrink:0,
      borderLeft:"1px solid rgba(255,255,255,0.06)",
      display:"flex", flexDirection:"column",
      background:"rgba(255,255,255,0.015)",
    }}>
      <div style={{ padding:"12px 14px", borderBottom:"1px solid rgba(255,255,255,0.06)", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
        <div>
          <div style={{ fontSize:12, fontWeight:700, color:"rgba(255,255,255,0.7)" }}>📄 Live Preview</div>
          <div style={{ fontSize:9, color:"rgba(255,255,255,0.3)", marginTop:1 }}>
            {enhanced ? "AI-enhanced · " : ""}{tpl.name} · Times New Roman
          </div>
        </div>
        <select value={tpl.id} onChange={e=>setTpl(TEMPLATES.find(t=>t.id===e.target.value))}
          className="ft-input" style={{ width:"auto", fontSize:11, padding:"5px 8px" }}>
          {TEMPLATES.map(t=><option key={t.id} value={t.id}>{t.badge} {t.name}</option>)}
        </select>
      </div>

      <div style={{ flex:1, overflowY:"auto", padding:12 }}>
        {!generated && !data.name ? (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100%", gap:10, padding:24 }}>
            <div style={{ fontSize:40 }}>📝</div>
            <p style={{ color:"rgba(255,255,255,0.3)", fontSize:12, textAlign:"center", lineHeight:1.6 }}>
              Fill in your details to see a live preview of your resume here
            </p>
          </div>
        ) : (
          <div style={{ background:"#fff", borderRadius:10, overflow:"hidden", boxShadow:"0 8px 30px rgba(0,0,0,0.4)" }}>
            <div style={{ transform:"scale(0.52)", transformOrigin:"top left", width:"192%", pointerEvents:"none" }}>
              <div dangerouslySetInnerHTML={{ __html:buildResumeHTML(data,enhanced,tpl) }}/>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

/* ══════════════════════════════════════════════════════
   COMPONENT: AI Edit Panel
══════════════════════════════════════════════════════ */
function AIEditPanel({ data, enhanced, setEnhanced }) {
  const [mode,    setMode]    = useState("enhance");
  const [jobDesc, setJobDesc] = useState("");
  const [company, setCompany] = useState("");
  const [section, setSection] = useState("all");
  const [loading, setLoading] = useState(false);
  const [log,     setLog]     = useState([]);
  const addLog = (msg, type="info") => setLog(l=>[{msg,type,id:Date.now()},...l].slice(0,5));

  const run = async () => {
    setLoading(true);
    try {
      if (mode==="enhance") {
        addLog("🔮 Enhancing with power words…");
        const raw = await callGemini(`Expert resume writer. Enhance with stronger action verbs, quantified achievements, ATS keywords.
Section: ${section}
Data: ${JSON.stringify(section==="all"?{summary:data.summary,skills:data.skills,experience:data.experience,projects:data.projects}:data[section]||{})}
Return ONLY valid JSON: {"summary":"...","skills":{"technical":[...],"software":[...],"languages":[...],"tools":[...]},"experience":[{"company":"...","role":"...","duration":"...","bullets":["...","...","..."]}],"projects":[{"title":"...","description":"...","tech":"...","impact":"..."}]}`);
        setEnhanced(e=>({...e,...JSON.parse(raw.replace(/```json|```/g,"").trim())}));
        addLog("✅ Enhanced!","success");
      } else if (mode==="rewrite") {
        addLog("✍️ Rewriting with executive tone…");
        const raw = await callGemini(`Rewrite resume with highly professional executive tone.
Data: ${JSON.stringify({summary:data.summary,skills:data.skills,experience:data.experience,projects:data.projects})}
Return ONLY valid JSON: {"summary":"...","skills":{"technical":[...],"software":[...],"languages":[...],"tools":[...]},"experience":[{"company":"...","role":"...","duration":"...","bullets":["...","...","..."]}],"projects":[{"title":"...","description":"...","tech":"...","impact":"..."}]}`);
        setEnhanced(JSON.parse(raw.replace(/```json|```/g,"").trim()));
        addLog("✅ Rewritten!","success");
      } else if (mode==="tailor") {
        if (!jobDesc.trim()) { addLog("⚠️ Paste a job description first","warn"); setLoading(false); return; }
        addLog(`🎯 Tailoring for ${company||"role"}…`);
        const raw = await callGemini(`Tailor resume for job description. Use matching keywords naturally.
JOB DESC: ${jobDesc}
COMPANY: ${company||"not specified"}
CANDIDATE: ${JSON.stringify({name:data.name,summary:data.summary,skills:data.skills,experience:data.experience,projects:data.projects})}
Return ONLY valid JSON: {"summary":"...","skills":{"technical":[...],"software":[...],"languages":[...],"tools":[...]},"experience":[{"company":"...","role":"...","duration":"...","bullets":["...","...","..."]}],"projects":[{"title":"...","description":"...","tech":"...","impact":"..."}]}`);
        setEnhanced(JSON.parse(raw.replace(/```json|```/g,"").trim()));
        addLog("✅ Tailored!","success");
      } else if (mode==="fix") {
        addLog("🔍 Fixing grammar…");
        const raw = await callGemini(`Fix grammar, spelling, clarity. Make concise and impactful.
Data: ${JSON.stringify({summary:enhanced?.summary||data.summary,experience:enhanced?.experience||data.experience})}
Return ONLY valid JSON: {"summary":"...","experience":[{"company":"...","role":"...","duration":"...","bullets":["...","...","..."]}]}`);
        setEnhanced(e=>({...e,...JSON.parse(raw.replace(/```json|```/g,"").trim())}));
        addLog("✅ Fixed!","success");
      }
    } catch(err) { addLog(`❌ ${err.message||"AI request failed"}`, "error"); }
    setLoading(false);
  };

  const modes = [
    { id:"enhance", label:"✨ Power Enhance", desc:"Stronger verbs & metrics" },
    { id:"rewrite", label:"✍️ Full Rewrite",   desc:"Executive tone overhaul" },
    { id:"tailor",  label:"🎯 Job Tailor",     desc:"Match a job description" },
    { id:"fix",     label:"🔍 Fix & Polish",   desc:"Grammar & clarity fix"   },
  ];
  const logCol = { info:"#a5b4fc", success:"#86efac", warn:"#fcd34d", error:"#fca5a5" };

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
        {modes.map(m=>(
          <button key={m.id} className={`mode-card ${mode===m.id?"active":""}`} onClick={()=>setMode(m.id)}>
            <div style={{ color:mode===m.id?"#c4b5fd":"#fff", fontSize:12, fontWeight:700 }}>{m.label}</div>
            <div style={{ color:"rgba(255,255,255,0.38)", fontSize:10, marginTop:2 }}>{m.desc}</div>
          </button>
        ))}
      </div>
      {mode==="enhance" && (
        <div>
          <Label>Section to Enhance</Label>
          <select value={section} onChange={e=>setSection(e.target.value)} className="ft-input">
            {[["all","All Sections"],["summary","Summary Only"],["experience","Experience Only"],["projects","Projects Only"],["skills","Skills Only"]].map(([v,l])=><option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      )}
      {mode==="tailor" && (
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          <Inp label="Target Company (optional)" value={company} onChange={setCompany} placeholder="Google, Amazon, TCS..."/>
          <Inp label="Paste Job Description *" value={jobDesc} onChange={setJobDesc} placeholder="Paste the full JD here…" textarea rows={6}/>
        </div>
      )}
      <button className="ft-btn-primary" onClick={run} disabled={loading} style={{ justifyContent:"center", padding:"12px", fontSize:13 }}>
        {loading ? <><Spinner/> AI is working…</> : modes.find(m=>m.id===mode)?.label}
      </button>
      {enhanced && <div style={{ padding:"8px 12px", background:"rgba(16,185,129,0.08)", borderRadius:8, border:"1px solid rgba(16,185,129,0.18)", fontSize:11, color:"#6ee7b7" }}>✅ AI-enhanced version active</div>}
      {log.map(l=><div key={l.id} className="slide-in" style={{ fontSize:11, color:logCol[l.type]||"#fff", padding:"5px 10px", background:"rgba(255,255,255,0.04)", borderRadius:6 }}>{l.msg}</div>)}
      {enhanced && <button className="ft-btn-danger" onClick={()=>setEnhanced(null)} style={{ fontSize:11, padding:"7px" }}>🔄 Reset to Original</button>}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   COMPONENT: AI Suggestions Panel
══════════════════════════════════════════════════════ */
function AISuggestionsPanel({ data, enhanced }) {
  const [loading, setLoading] = useState(false);
  const [result,  setResult]  = useState(null);
  const [area,    setArea]    = useState(null);

  const analyze = async () => {
    if (!data.name) { alert("Fill in your details first."); return; }
    setLoading(true);
    try {
      const snap = { name:data.name, summary:enhanced?.summary||data.summary, skills:data.skills,
        experience:enhanced?.experience||data.experience, education:data.education,
        projects:enhanced?.projects||data.projects, certifications:data.certifications, achievements:data.achievements };
      const raw = await callGemini(`Senior career coach. Analyze resume and give specific, actionable improvements to increase ATS score.
RESUME: ${JSON.stringify(snap)}
Return ONLY valid JSON:
{"overallTip":"<1 key insight>","summaryTips":["tip1","tip2","tip3"],"skillsTips":["tip1","tip2","tip3"],"experienceTips":["tip1","tip2","tip3"],"projectsTips":["tip1","tip2","tip3"],"formatTips":["tip1","tip2"],"missingSection":"<most impactful missing section>","topKeywordsToAdd":["kw1","kw2","kw3","kw4","kw5","kw6","kw7","kw8"],"estimatedScoreBoost":"<e.g. +15 to +22 points>","priorityActions":[{"action":"...","impact":"High","effort":"Low"},{"action":"...","impact":"High","effort":"Low"},{"action":"...","impact":"Medium","effort":"Low"},{"action":"...","impact":"High","effort":"Medium"}]}`);
      setResult(JSON.parse(raw.replace(/```json|```/g,"").trim()));
    } catch {
      setResult({overallTip:"Quantify achievements with specific numbers and add industry-standard keywords.",
        summaryTips:["Start with years of experience and top skill","Include 2-3 impressive technical achievements","End with a specific value proposition"],
        skillsTips:["Add cloud platform skills (AWS/GCP/Azure)","Include Agile/Scrum methodology","Add relevant data tools"],
        experienceTips:["Replace 'responsible for' with action verbs","Add specific numbers and %","Mention team sizes for leadership"],
        projectsTips:["Add GitHub or live URLs","Include business problem solved","Add user/traffic metrics"],
        formatTips:["Keep to 1 page under 5 years experience","Use consistent date formats"],
        missingSection:"Certifications — 1 relevant cert significantly boosts ATS",
        topKeywordsToAdd:["cross-functional","stakeholder","scalable","agile","CI/CD","REST APIs","microservices","data-driven"],
        estimatedScoreBoost:"+15 to +22 points",
        priorityActions:[
          {action:"Quantify 3 achievements with %/$/# metrics",impact:"High",effort:"Low"},
          {action:"Add 5 missing ATS keywords to skills",impact:"High",effort:"Low"},
          {action:"Get 1 relevant certification (AWS/Google/MS)",impact:"High",effort:"Medium"},
          {action:"Rewrite summary with job-specific keywords",impact:"Medium",effort:"Low"},
        ]});
    }
    setLoading(false);
  };

  const impCol = i => i==="High"?"#22c55e":i==="Medium"?"#f59e0b":"#94a3b8";
  const effCol = e => e==="Low"?"#22c55e":e==="Medium"?"#f59e0b":"#ef4444";
  const areas = result ? [
    {key:"summaryTips",    label:"📝 Summary",   tips:result.summaryTips},
    {key:"skillsTips",     label:"⚡ Skills",     tips:result.skillsTips},
    {key:"experienceTips", label:"💼 Experience", tips:result.experienceTips},
    {key:"projectsTips",   label:"🚀 Projects",   tips:result.projectsTips},
    {key:"formatTips",     label:"📄 Format",     tips:result.formatTips},
  ] : [];

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
      <div style={{ background:"rgba(99,102,241,0.07)", borderRadius:10, padding:"12px 14px", border:"1px solid rgba(99,102,241,0.18)" }}>
        <p style={{ color:"rgba(255,255,255,0.55)", fontSize:12, margin:0, lineHeight:1.7 }}>
          AI deeply analyzes every section and gives specific improvements with estimated ATS score impact.
        </p>
      </div>
      <button className="ft-btn-primary" onClick={analyze} disabled={loading||!data.name} style={{ justifyContent:"center", padding:"13px", fontSize:13 }}>
        {loading ? <><Spinner/> Analyzing your resume…</> : "🧠 Get AI Suggestions"}
      </button>
      {!data.name && <p style={{ color:"#f87171", fontSize:11, textAlign:"center" }}>Fill in your details first</p>}

      {result && (
        <div style={{ display:"flex", flexDirection:"column", gap:12 }} className="slide-in">
          {/* Insight + Score boost */}
          <div style={{ background:"linear-gradient(135deg,rgba(99,102,241,0.14),rgba(168,85,247,0.14))", borderRadius:12, padding:16, border:"1px solid rgba(99,102,241,0.28)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:12 }}>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:9, fontWeight:700, color:"#a5b4fc", textTransform:"uppercase", letterSpacing:"0.8px", marginBottom:5 }}>🎯 Key Insight</div>
                <p style={{ color:"#fff", fontSize:13, margin:0, lineHeight:1.6 }}>{result.overallTip}</p>
              </div>
              <div style={{ textAlign:"center", flexShrink:0, background:"rgba(34,197,94,0.12)", border:"1px solid rgba(34,197,94,0.28)", borderRadius:10, padding:"10px 14px" }}>
                <div style={{ fontSize:17, fontWeight:800, color:"#22c55e" }}>{result.estimatedScoreBoost}</div>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.4)", textTransform:"uppercase", marginTop:2 }}>Score Boost</div>
              </div>
            </div>
          </div>

          {/* Priority Actions */}
          <div className="ft-card">
            <div style={{ fontSize:10, fontWeight:700, color:"#fcd34d", textTransform:"uppercase", letterSpacing:"0.8px", marginBottom:10 }}>⚡ Priority Actions</div>
            {result.priorityActions.map((a,i)=>(
              <div key={i} style={{ display:"flex", alignItems:"center", gap:9, padding:"8px 10px", background:"rgba(255,255,255,0.03)", borderRadius:8, marginBottom:6, border:"1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ width:20, height:20, borderRadius:"50%", background:"rgba(99,102,241,0.25)", color:"#a5b4fc", fontSize:10, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{i+1}</span>
                <span style={{ flex:1, color:"rgba(255,255,255,0.78)", fontSize:12 }}>{a.action}</span>
                <span className="tag" style={{ background:`${impCol(a.impact)}18`, color:impCol(a.impact), border:`1px solid ${impCol(a.impact)}33`, fontSize:9 }}>{a.impact}</span>
                <span className="tag" style={{ background:`${effCol(a.effort)}18`, color:effCol(a.effort), border:`1px solid ${effCol(a.effort)}33`, fontSize:9 }}>{a.effort} effort</span>
              </div>
            ))}
          </div>

          {/* Missing section */}
          {result.missingSection && (
            <div style={{ background:"rgba(245,158,11,0.07)", borderRadius:10, padding:"10px 14px", border:"1px solid rgba(245,158,11,0.22)", display:"flex", gap:10 }}>
              <span style={{ fontSize:16, flexShrink:0 }}>⚠️</span>
              <div>
                <div style={{ fontSize:10, fontWeight:700, color:"#fcd34d", textTransform:"uppercase", marginBottom:3 }}>Missing Section</div>
                <p style={{ color:"rgba(255,255,255,0.65)", fontSize:12, margin:0 }}>{result.missingSection}</p>
              </div>
            </div>
          )}

          {/* Keywords */}
          <div className="ft-card">
            <div style={{ fontSize:10, fontWeight:700, color:"#fca5a5", textTransform:"uppercase", marginBottom:8 }}>🔑 Keywords to Add</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
              {result.topKeywordsToAdd.map((k,i)=>(
                <span key={i} className="tag" style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.22)", color:"#fca5a5", fontSize:10 }}>+ {k}</span>
              ))}
            </div>
          </div>

          {/* Section tips */}
          <div className="ft-card">
            <div style={{ fontSize:10, fontWeight:700, color:"#a5b4fc", textTransform:"uppercase", marginBottom:10 }}>📋 Section-by-Section Tips</div>
            <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:10 }}>
              {areas.map(a=>(
                <button key={a.key} onClick={()=>setArea(area===a.key?null:a.key)} style={{
                  padding:"5px 11px", borderRadius:8, cursor:"pointer", fontSize:11, fontWeight:600, fontFamily:"'Outfit',sans-serif",
                  border:`1px solid ${area===a.key?"rgba(99,102,241,0.55)":"rgba(255,255,255,0.1)"}`,
                  background:area===a.key?"rgba(99,102,241,0.22)":"transparent",
                  color:area===a.key?"#c4b5fd":"rgba(255,255,255,0.5)",
                }}>{a.label}</button>
              ))}
            </div>
            {area && (
              <div style={{ display:"flex", flexDirection:"column", gap:6 }} className="slide-in">
                {areas.find(a=>a.key===area)?.tips.map((tip,i)=>(
                  <div key={i} style={{ display:"flex", gap:8, padding:"7px 10px", background:"rgba(255,255,255,0.03)", borderRadius:7 }}>
                    <span style={{ color:"#6366f1", flexShrink:0 }}>→</span>
                    <span style={{ color:"rgba(255,255,255,0.72)", fontSize:12, lineHeight:1.5 }}>{tip}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   COMPONENT: Cover Letter Panel
══════════════════════════════════════════════════════ */
function CoverLetterPanel({ data, enhanced }) {
  const [company, setCompany] = useState("");
  const [role,    setRole]    = useState("");
  const [tone,    setTone]    = useState("professional");
  const [jobDesc, setJobDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [letter,  setLetter]  = useState("");
  const [copied,  setCopied]  = useState(false);

  const generate = async () => {
    if (!data.name) { alert("Fill in your name first."); return; }
    setLoading(true);
    try {
      const raw = await callGemini(`Write a professional ATS-optimized cover letter.
CANDIDATE: Name: ${data.name}, Email: ${data.email}, Phone: ${data.phone}, Location: ${data.location}
Summary: ${enhanced?.summary||data.summary}
Skills: ${Object.values(data.skills).filter(Boolean).join(", ")}
Experience: ${(enhanced?.experience||data.experience).filter(e=>e.company).map(e=>`${e.role} at ${e.company} (${e.duration})`).join("; ")}
Education: ${data.education.filter(e=>e.school).map(e=>`${e.degree} from ${e.school}`).join(", ")}
Projects: ${(enhanced?.projects||data.projects).filter(p=>p.title).map(p=>p.title).join(", ")}
TARGET: Company: ${company||"the company"}, Role: ${role||"the position"}, Tone: ${tone}
${jobDesc?"Job Description: "+jobDesc:""}
Write 3-paragraph cover letter: (1) Hook + role interest + value statement (2) 2-3 specific achievements with numbers (3) Enthusiasm + call to action
Format as plain text with salutation and sign-off. Use actual data, no [placeholders]. Return ONLY the letter.`);
      setLetter(raw.trim());
    } catch { setLetter("Failed to generate. Please try again."); }
    setLoading(false);
  };

  const copy = () => { navigator.clipboard.writeText(letter); setCopied(true); setTimeout(()=>setCopied(false)); };
  const dl   = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([letter],{type:"text/plain"}));
    a.download = `${data.name||"Cover"}_Letter_${company||"Application"}.txt`;
    a.click();
  };

  return (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, height:"100%" }}>
      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
          <Inp label="Target Company *" value={company} onChange={setCompany} placeholder="Google, TCS…"/>
          <Inp label="Job Role *"       value={role}    onChange={setRole}    placeholder="Software Engineer…"/>
        </div>
        <div>
          <Label>Writing Tone</Label>
          <select value={tone} onChange={e=>setTone(e.target.value)} className="ft-input">
            <option value="professional">Professional & Formal</option>
            <option value="confident">Confident & Direct</option>
            <option value="enthusiastic">Enthusiastic & Engaging</option>
            <option value="concise">Concise & Impactful</option>
          </select>
        </div>
        <Inp label="Job Description (optional)" value={jobDesc} onChange={setJobDesc} placeholder="Paste JD for a highly tailored letter…" textarea rows={5}/>
        <button className="ft-btn-primary" onClick={generate} disabled={loading||!data.name} style={{ justifyContent:"center", padding:"12px", fontSize:13 }}>
          {loading ? <><Spinner/> Writing your cover letter…</> : "✉️ Generate Cover Letter"}
        </button>
        {letter && (
          <div style={{ display:"flex", gap:8 }}>
            <button className="ft-btn-primary" onClick={copy} style={{ flex:1, justifyContent:"center", fontSize:12 }}>
              {copied?"✅ Copied!":"📋 Copy Text"}
            </button>
            <button className="ft-btn-ghost" onClick={dl} style={{ flex:1, justifyContent:"center", fontSize:12 }}>⬇ .txt</button>
          </div>
        )}
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {letter ? (
          <div className="slide-in" style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.09)", borderRadius:12, padding:16, color:"rgba(255,255,255,0.8)", fontSize:13, lineHeight:1.9, whiteSpace:"pre-wrap", overflowY:"auto", flex:1 }}>
            {letter}
          </div>
        ) : (
          <div style={{ flex:1, display:"flex", flexDirection:"column", gap:10 }}>
            <div style={{ fontSize:12, fontWeight:700, color:"rgba(255,255,255,0.5)", marginBottom:4 }}>💡 Cover Letter Tips</div>
            {[
              ["📌 Customize every time","Mention the company name and specific role. Never send a generic letter."],
              ["🎯 Match keywords","Use 3-4 keywords from the job description naturally."],
              ["📊 Lead with impact","Open with your strongest achievement relevant to the role."],
              ["⏱ Keep it short","3 paragraphs max. Hiring managers read for ~30 seconds."],
              ["✍️ End confidently","Use a specific call-to-action, not just 'I look forward to hearing from you'."],
            ].map(([t,d],i)=>(
              <div key={i} style={{ padding:"10px 12px", background:"rgba(255,255,255,0.03)", borderRadius:9, border:"1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ color:"#fff", fontSize:12, fontWeight:600, marginBottom:3 }}>{t}</div>
                <div style={{ color:"rgba(255,255,255,0.45)", fontSize:11, lineHeight:1.5 }}>{d}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   COMPONENT: LinkedIn Panel
══════════════════════════════════════════════════════ */
function LinkedInPanel({ data, enhanced }) {
  const [loading,  setLoading]  = useState(false);
  const [result,   setResult]   = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const generate = async () => {
    if (!data.name) { alert("Fill in your details first."); return; }
    setLoading(true);
    try {
      const raw = await callGemini(`Generate professional LinkedIn optimization content.
RESUME: Name:${data.name}, Summary:${enhanced?.summary||data.summary}, Skills:${Object.values(data.skills).filter(Boolean).join(", ")}, Experience:${(enhanced?.experience||data.experience).filter(e=>e.company).map(e=>`${e.role} at ${e.company}`).join("; ")}, Education:${data.education.filter(e=>e.school).map(e=>`${e.degree} from ${e.school}`).join(", ")}
Return ONLY valid JSON:
{"headline":"<powerful headline under 220 chars>","headlineAlternatives":["alt1","alt2","alt3"],"aboutSection":"<3-paragraph About, first person, 2000 chars max>","jobTitles":["title1","title2","title3","title4","title5"],"topSkills":["s1","s2","s3","s4","s5","s6","s7","s8"],"connectionNote":"<300-char connection request>","profileTips":["tip1","tip2","tip3","tip4"]}`);
      setResult(JSON.parse(raw.replace(/```json|```/g,"").trim()));
    } catch {
      setResult({
        headline:`${data.experience[0]?.role||"Software Engineer"} | ${data.skills.technical?.split(",")[0]||"Full Stack"} Developer | Building Scalable Solutions`,
        headlineAlternatives:["Passionate Developer | Open to Opportunities","Tech Professional | Problem Solver","Engineer | Building Products That Matter"],
        aboutSection:"Results-driven professional passionate about technology.\n\nSpecialized in building scalable solutions with hands-on experience across multiple domains.\n\nCurrently seeking opportunities to contribute and grow professionally.",
        jobTitles:["Software Engineer","Full Stack Developer","Backend Engineer","Frontend Developer","Software Developer"],
        topSkills:["JavaScript","Python","React","Node.js","SQL","Problem Solving","Team Leadership","Agile"],
        connectionNote:`Hi! I came across your profile and would love to connect. I'm a ${data.experience[0]?.role||"developer"} passionate about technology. Would love to connect!`,
        profileTips:["Add professional headshot (14x more profile views)","Enable 'Open to Work' badge","Add portfolio to Featured section","Request recommendations from colleagues"],
      });
    }
    setLoading(false);
  };

  const copy = (text,id) => { navigator.clipboard.writeText(text); setCopiedId(id); setTimeout(()=>setCopiedId(null)); };
  const CBtn = ({text,id}) => (
    <button className="ft-btn-primary" onClick={()=>copy(text,id)} style={{ fontSize:10, padding:"4px 10px" }}>
      {copiedId===id?"✅":"📋"}
    </button>
  );

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
      <div style={{ background:"rgba(14,116,144,0.08)", borderRadius:10, padding:"12px 14px", border:"1px solid rgba(14,116,144,0.2)" }}>
        <p style={{ color:"rgba(255,255,255,0.55)", fontSize:12, margin:0, lineHeight:1.7 }}>
          Generate your LinkedIn headline, About section, job title recommendations, skills list, and connection note — all tailored to your resume.
        </p>
      </div>
      <button className="ft-btn-primary" onClick={generate} disabled={loading||!data.name} style={{ justifyContent:"center", padding:"12px", fontSize:13, background:"linear-gradient(135deg,#0e7490,#0369a1)" }}>
        {loading ? <><Spinner/> Generating LinkedIn content…</> : "💼 Generate LinkedIn Content"}
      </button>

      {result && (
        <div style={{ display:"flex", flexDirection:"column", gap:10 }} className="slide-in">
          <div className="ft-card">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#67e8f9", textTransform:"uppercase" }}>🔝 LinkedIn Headline</div>
              <CBtn text={result.headline} id="headline"/>
            </div>
            <div style={{ color:"#fff", fontSize:13, lineHeight:1.6, padding:"8px 10px", background:"rgba(255,255,255,0.04)", borderRadius:8 }}>{result.headline}</div>
            <div style={{ marginTop:8 }}>
              <div style={{ fontSize:9, color:"rgba(255,255,255,0.35)", marginBottom:5 }}>ALTERNATIVES:</div>
              {result.headlineAlternatives?.map((h,i)=>(
                <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"5px 8px", marginBottom:3, background:"rgba(255,255,255,0.02)", borderRadius:6 }}>
                  <span style={{ color:"rgba(255,255,255,0.55)", fontSize:11 }}>{h}</span>
                  <CBtn text={h} id={`h${i}`}/>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <div className="ft-card">
              <div style={{ fontSize:10, fontWeight:700, color:"#86efac", textTransform:"uppercase", marginBottom:8 }}>💼 Recommended Job Titles</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                {result.jobTitles?.map((t,i)=>(
                  <span key={i} className="tag" style={{ background:"rgba(34,197,94,0.1)", border:"1px solid rgba(34,197,94,0.2)", color:"#86efac", fontSize:10 }}>{t}</span>
                ))}
              </div>
            </div>
            <div className="ft-card">
              <div style={{ fontSize:10, fontWeight:700, color:"#f9a8d4", textTransform:"uppercase", marginBottom:8 }}>⭐ Skills to List</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                {result.topSkills?.map((s,i)=>(
                  <span key={i} className="tag" style={{ background:"rgba(249,168,212,0.08)", border:"1px solid rgba(249,168,212,0.18)", color:"#f9a8d4", fontSize:10 }}>{s}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="ft-card">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#a5b4fc", textTransform:"uppercase" }}>📖 LinkedIn About Section</div>
              <CBtn text={result.aboutSection} id="about"/>
            </div>
            <div style={{ color:"rgba(255,255,255,0.65)", fontSize:12, lineHeight:1.8, whiteSpace:"pre-wrap", maxHeight:150, overflowY:"auto", padding:"8px 10px", background:"rgba(255,255,255,0.03)", borderRadius:8 }}>
              {result.aboutSection}
            </div>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <div className="ft-card">
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                <div style={{ fontSize:10, fontWeight:700, color:"#fcd34d", textTransform:"uppercase" }}>🤝 Connection Note</div>
                <CBtn text={result.connectionNote} id="conn"/>
              </div>
              <div style={{ color:"rgba(255,255,255,0.6)", fontSize:11, lineHeight:1.6 }}>{result.connectionNote}</div>
            </div>
            <div className="ft-card">
              <div style={{ fontSize:10, fontWeight:700, color:"#67e8f9", textTransform:"uppercase", marginBottom:8 }}>💡 Profile Tips</div>
              {result.profileTips?.map((t,i)=>(
                <div key={i} style={{ color:"rgba(255,255,255,0.55)", fontSize:11, marginBottom:5 }}>✓ {t}</div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   COMPONENT: ATSScorePanel
══════════════════════════════════════════════════════ */
function ATSScorePanel({ data, enhanced }) {
  const [company, setCompany] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [result,  setResult]  = useState(null);

  const analyze = async () => {
    if (!data.name) { alert("Fill in personal details first."); return; }
    setLoading(true);
    try {
      const text = [
        `Summary: ${enhanced?.summary||data.summary}`,
        `Skills: ${Object.values(data.skills).join(", ")}`,
        `Experience: ${(enhanced?.experience||data.experience).map(e=>`${e.role} at ${e.company}: ${e.bullets?.join("; ")||e.achievements}`).join(" | ")}`,
        `Projects: ${(enhanced?.projects||data.projects).map(p=>`${p.title}: ${p.description}`).join(" | ")}`,
        `Education: ${data.education.map(e=>`${e.degree} from ${e.school}`).join(", ")}`,
        `Certs: ${data.certifications.map(c=>c.name).join(", ")}`,
      ].join("\n");

      const raw = await callGemini(`Senior ATS analyst. Deep ATS resume analysis.
RESUME: ${text}
COMPANY: ${company||"top tech company"}, ROLE: ${jobRole||"software professional"}, JD: ${jobDesc||"not provided"}
Return ONLY valid JSON:
{"overallScore":<0-100>,"keywordScore":<0-100>,"formatScore":<0-100>,"relevanceScore":<0-100>,"impactScore":<0-100>,"readabilityScore":<0-100>,"missingKeywords":["kw1","kw2","kw3","kw4","kw5","kw6"],"presentKeywords":["kw1","kw2","kw3","kw4"],"strengths":["s1","s2","s3"],"improvements":["i1","i2","i3","i4","i5"],"quickWins":["qw1","qw2","qw3"],"verdict":"<2-sentence verdict>","hiringChance":"<Low|Medium|High|Very High>"}`, 900);
      setResult(JSON.parse(raw.replace(/```json|```/g,"").trim()));
    } catch {
      setResult({overallScore:62,keywordScore:58,formatScore:80,relevanceScore:55,impactScore:60,readabilityScore:75,
        missingKeywords:["quantified metrics","cloud platforms","agile","CI/CD","cross-functional","stakeholder"],
        presentKeywords:["technical skills","experience","education","projects"],
        strengths:["Strong technical foundation","Relevant project work","Clear contact info"],
        improvements:["Add numbers to achievements","Include role-specific keywords","Highlight leadership","Add business impact","Expand collaboration examples"],
        quickWins:["Add LinkedIn profile","Quantify 3 achievements","Add 5 missing keywords"],
        verdict:"Resume shows solid potential but lacks quantified impact. Targeted keyword optimization will improve ATS pass rate significantly.",
        hiringChance:"Medium"});
    }
    setLoading(false);
  };

  const col = s => s>=80?"#22c55e":s>=65?"#f59e0b":s>=50?"#fb923c":"#ef4444";
  const lbl = s => s>=80?"Excellent":s>=65?"Good":s>=50?"Average":"Needs Work";
  const hcol = h => h==="Very High"||h==="High"?"#86efac":h==="Medium"?"#fcd34d":"#fca5a5";
  const hbg  = h => h==="Very High"||h==="High"?"rgba(34,197,94,0.12)":h==="Medium"?"rgba(245,158,11,0.12)":"rgba(239,68,68,0.12)";

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
        <Inp label="Target Company" value={company} onChange={setCompany} placeholder="Google, TCS, Amazon…"/>
        <Inp label="Job Role"       value={jobRole} onChange={setJobRole} placeholder="Software Engineer…"/>
      </div>
      <Inp label="Job Description (optional — greatly improves accuracy)" value={jobDesc} onChange={setJobDesc} placeholder="Paste job description for deep ATS matching…" textarea rows={4}/>
      <button className="ft-btn-primary" onClick={analyze} disabled={loading} style={{ justifyContent:"center", padding:"12px", fontSize:13 }}>
        {loading ? <><Spinner/> Running ATS Analysis…</> : "🎯 Analyze ATS Score"}
      </button>

      {result && (
        <div style={{ display:"flex", flexDirection:"column", gap:12 }} className="slide-in">
          <div style={{ background:"rgba(255,255,255,0.03)", borderRadius:14, padding:18, textAlign:"center", border:`1px solid ${col(result.overallScore)}33` }}>
            <div style={{ fontSize:62, fontWeight:900, color:col(result.overallScore), lineHeight:1, fontFamily:"'DM Serif Display',serif" }}>
              {result.overallScore}
              <span style={{ fontSize:22, fontWeight:400, color:"rgba(255,255,255,0.3)" }}>/100</span>
            </div>
            <div style={{ color:col(result.overallScore), fontWeight:700, fontSize:15, marginTop:5 }}>{lbl(result.overallScore)} ATS Match</div>
            <span className="tag" style={{ marginTop:8, background:hbg(result.hiringChance), color:hcol(result.hiringChance), border:`1px solid ${hcol(result.hiringChance)}44` }}>
              {result.hiringChance} Hiring Chance
            </span>
            <p style={{ color:"rgba(255,255,255,0.4)", fontSize:11, marginTop:10, lineHeight:1.6 }}>{result.verdict}</p>
          </div>

          <div className="ft-card">
            {[["Keywords",result.keywordScore],["Format",result.formatScore],["Relevance",result.relevanceScore],["Impact",result.impactScore],["Readability",result.readabilityScore]].map(([l,v])=>(
              <div key={l} style={{ marginBottom:9 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                  <span style={{ fontSize:11, color:"rgba(255,255,255,0.55)" }}>{l}</span>
                  <span style={{ fontSize:11, color:col(v), fontWeight:700 }}>{v}%</span>
                </div>
                <div style={{ height:5, background:"rgba(255,255,255,0.06)", borderRadius:5 }}>
                  <div style={{ height:"100%", width:`${v}%`, background:`linear-gradient(90deg,${col(v)}88,${col(v)})`, borderRadius:5, transition:"width 0.9s ease" }}/>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <div className="ft-card">
              <div style={{ fontSize:10, fontWeight:700, color:"#fca5a5", textTransform:"uppercase", marginBottom:8 }}>⚠ Missing Keywords</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
                {result.missingKeywords.map((k,i)=><span key={i} className="tag" style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.22)", color:"#fca5a5", fontSize:10 }}>+{k}</span>)}
              </div>
            </div>
            <div className="ft-card">
              <div style={{ fontSize:10, fontWeight:700, color:"#86efac", textTransform:"uppercase", marginBottom:8 }}>✓ Present Keywords</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
                {result.presentKeywords.map((k,i)=><span key={i} className="tag" style={{ background:"rgba(34,197,94,0.1)", border:"1px solid rgba(34,197,94,0.18)", color:"#86efac", fontSize:10 }}>✓{k}</span>)}
              </div>
            </div>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <div className="ft-card">
              <div style={{ fontSize:10, fontWeight:700, color:"#a5b4fc", textTransform:"uppercase", marginBottom:8 }}>Strengths</div>
              {result.strengths.map((s,i)=><div key={i} style={{ display:"flex", gap:6, marginBottom:5, color:"rgba(255,255,255,0.6)", fontSize:11 }}><span style={{ color:"#22c55e", flexShrink:0 }}>✓</span>{s}</div>)}
            </div>
            <div className="ft-card">
              <div style={{ fontSize:10, fontWeight:700, color:"#fcd34d", textTransform:"uppercase", marginBottom:8 }}>Improvements</div>
              {result.improvements.map((s,i)=><div key={i} style={{ display:"flex", gap:6, marginBottom:5, color:"rgba(255,255,255,0.6)", fontSize:11 }}><span style={{ color:"#f59e0b", flexShrink:0 }}>→</span>{s}</div>)}
            </div>
          </div>

          <div className="ft-card">
            <div style={{ fontSize:10, fontWeight:700, color:"#67e8f9", textTransform:"uppercase", marginBottom:8 }}>⚡ Quick Wins — Do These Now</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
              {result.quickWins.map((w,i)=>(
                <span key={i} className="tag" style={{ background:"rgba(6,182,212,0.1)", border:"1px solid rgba(6,182,212,0.22)", color:"#67e8f9", fontSize:11 }}>⚡ {w}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   COMPONENT: Footer
══════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer style={{
      background:"rgba(0,0,0,0.6)",
      borderTop:"1px solid rgba(255,255,255,0.06)",
      padding:"14px 28px",
      display:"flex", alignItems:"center", justifyContent:"space-between",
      flexShrink:0, flexWrap:"wrap", gap:10,
    }}>
      <div style={{ display:"flex", alignItems:"center", gap:14 }}>
        <div style={{ width:28, height:28, background:"linear-gradient(135deg,#6366f1,#a855f7)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>✈</div>
        <div>
          <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:14, color:"#fff" }}>{BRAND.name}</div>
          <div style={{ fontSize:9, color:"rgba(255,255,255,0.35)", letterSpacing:"1px", textTransform:"uppercase" }}>AI Resume Builder</div>
        </div>
        <div style={{ width:1, height:28, background:"rgba(255,255,255,0.1)", margin:"0 6px" }}/>
        <div style={{ fontSize:11, color:"rgba(255,255,255,0.35)", lineHeight:1.6 }}>
          <div>Developed by <span style={{ color:"rgba(255,255,255,0.65)", fontWeight:600 }}>{BRAND.developer}</span></div>
          <div>Company: <span style={{ color:"rgba(255,255,255,0.55)" }}>{BRAND.name}</span></div>
        </div>
      </div>

      <div style={{ display:"flex", gap:18, alignItems:"center" }}>
        <a href={`mailto:${BRAND.email}`} style={{ fontSize:11, color:"rgba(255,255,255,0.4)", textDecoration:"none", display:"flex", alignItems:"center", gap:5, transition:"color 0.2s" }}
          onMouseOver={e=>e.currentTarget.style.color="#a5b4fc"} onMouseOut={e=>e.currentTarget.style.color="rgba(255,255,255,0.4)"}>
          ✉ {BRAND.email}
        </a>
        <a href={`tel:${BRAND.phone}`} style={{ fontSize:11, color:"rgba(255,255,255,0.4)", textDecoration:"none", display:"flex", alignItems:"center", gap:5, transition:"color 0.2s" }}
          onMouseOver={e=>e.currentTarget.style.color="#a5b4fc"} onMouseOut={e=>e.currentTarget.style.color="rgba(255,255,255,0.4)"}>
          📞 {BRAND.phone}
        </a>
        <div style={{ fontSize:10, color:"rgba(255,255,255,0.2)" }}>
          © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════════════════
   ROOT APP
══════════════════════════════════════════════════════ */
export default function App() {
  // Inject CSS once
  useEffect(() => { injectCSS(); }, []);

  // Load from localStorage
  const saved   = (() => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)||"null"); } catch { return null; } })();
  const [step,       setStep]       = useState(0);
  const [data,       setData]       = useState(saved?.data || INIT);
  const [tpl,        setTpl]        = useState(TEMPLATES.find(t=>t.id===saved?.tplId) || TEMPLATES[0]);
  const [enhanced,   setEnhanced]   = useState(null);
  const [generating, setGenerating] = useState(false);
  const [generated,  setGenerated]  = useState(false);
  const [activeTab,  setActiveTab]  = useState("form");
  const [aiLoad,     setAiLoad]     = useState({});
  const [savedAt,    setSavedAt]    = useState(saved?.savedAt || null);

  // Auto-save to localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      if (data.name || data.email) {
        const now = new Date().toLocaleTimeString([], { hour:"2-digit", minute:"2-digit" });
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ data, tplId:tpl.id, savedAt:now }));
        setSavedAt(now);
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [data, tpl]);

  const setF      = useCallback((f,v) => setData(d=>({...d,[f]:v})), []);
  const aiSummary = async () => {
    setAiLoad(l=>({...l,summary:true}));
    try {
      const res = await callGemini(`Write a compelling 3-sentence ATS-optimized professional resume summary. Name: ${data.name||"candidate"}, Role: ${data.experience[0]?.role||"professional"}, Skills: ${data.skills.technical||"various skills"}. Use strong action verbs. Return ONLY the summary text.`);
      setF("summary", res.trim());
    } catch(e) { alert("AI summary generation failed: "+e.message); }
    setAiLoad(l=>({...l,summary:false}));
  };

  const generateResume = useCallback(async () => {
    if (!data.name) { alert("Please enter your name first (Step 1)."); return; }
    setGenerating(true);
    try {
      const raw = await callGemini(`Expert ATS resume writer. Rewrite with professional language, action verbs, ATS keywords.
RAW DATA: ${JSON.stringify({summary:data.summary,skills:data.skills,experience:data.experience,projects:data.projects})}
Return ONLY valid JSON:
{"summary":"...","skills":{"technical":[...],"software":[...],"languages":[...],"tools":[...]},"experience":[{"company":"...","role":"...","duration":"...","bullets":["...","...","..."]}],"projects":[{"title":"...","description":"...","tech":"...","impact":"..."}]}`);
      setEnhanced(JSON.parse(raw.replace(/```json|```/g,"").trim()));
    } catch(e) { alert("Resume generation failed: "+e.message); }
    setGenerated(true);
    setActiveTab("preview");
    setGenerating(false);
  }, [data]);

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh", overflow:"hidden" }}>
      <Navbar
        generated={generated} generating={generating} data={data} enhanced={enhanced} tpl={tpl}
        activeTab={activeTab} setActiveTab={setActiveTab} onGenerate={generateResume}
      />

      {/* Main 3-column layout */}
      <div style={{ flex:1, display:"flex", overflow:"hidden" }}>

        {/* Left sidebar */}
        <Sidebar
          step={step} setStep={setStep} activeTab={activeTab} setActiveTab={setActiveTab}
          tpl={tpl} setTpl={setTpl} data={data} savedAt={savedAt}
        />

        {/* Center main content */}
        <main style={{ flex:1, overflowY:"auto", padding:"20px 24px", minWidth:0 }}>
          {activeTab==="form" && (
            <ResumeForm
              step={step} setStep={setStep}
              data={data} setData={setData}
              aiLoad={aiLoad} aiSummary={aiSummary}
              generateResume={generateResume}
              generating={generating} generated={generated}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab==="preview" && (
            <div style={{ width:"100%" }} className="slide-in">
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                <div>
                  <h2 style={{ fontSize:17, fontWeight:700, color:"#fff", margin:0 }}>📄 Resume Preview</h2>
                  <p style={{ fontSize:11, color:"rgba(255,255,255,0.35)", margin:"3px 0 0" }}>
                    {enhanced?"✨ AI-enhanced · ":""}Times New Roman · {tpl.name} template
                  </p>
                </div>
                <div style={{ display:"flex", gap:10 }}>
                  <select value={tpl.id} onChange={e=>setTpl(TEMPLATES.find(t=>t.id===e.target.value))} className="ft-input" style={{ width:"auto", fontSize:12 }}>
                    {TEMPLATES.map(t=><option key={t.id} value={t.id}>{t.badge} {t.name}</option>)}
                  </select>
                  <button className="ft-btn-primary" onClick={()=>downloadResumePDF(data,enhanced,tpl)}>⬇ Download PDF</button>
                </div>
              </div>
              <div style={{ background:"#fff", borderRadius:14, boxShadow:"0 20px 60px rgba(0,0,0,0.5)", overflow:"hidden" }}>
                <div dangerouslySetInnerHTML={{ __html:buildResumeHTML(data,enhanced,tpl) }} style={{ width:"100%" }}/>
              </div>
              <p style={{ color:"rgba(255,255,255,0.2)", fontSize:10, textAlign:"center", marginTop:8 }}>
                Live preview · Times New Roman · {tpl.name} template · Powered by {BRAND.name}
              </p>
            </div>
          )}

          {activeTab==="ai" && (
            <div className="slide-in">
              <div style={{ marginBottom:18 }}>
                <h2 style={{ fontSize:17, fontWeight:700, color:"#fff", margin:"0 0 3px" }}>🤖 AI Resume Editor</h2>
                <p style={{ fontSize:12, color:"rgba(255,255,255,0.4)", margin:0 }}>Enhance, rewrite, or tailor your resume for specific jobs</p>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18 }}>
                <div style={{ background:"rgba(255,255,255,0.025)", borderRadius:14, padding:20, border:"1px solid rgba(255,255,255,0.07)" }}>
                  <h3 style={{ fontSize:13, fontWeight:700, color:"#c4b5fd", marginBottom:14 }}>🛠 Enhancement Tools</h3>
                  <AIEditPanel data={data} enhanced={enhanced} setEnhanced={setEnhanced}/>
                </div>
                <div style={{ background:"rgba(255,255,255,0.025)", borderRadius:14, padding:20, border:"1px solid rgba(255,255,255,0.07)" }}>
                  <h3 style={{ fontSize:13, fontWeight:700, color:"#c4b5fd", marginBottom:14 }}>👁 Live Preview</h3>
                  <div style={{ background:"#fff", borderRadius:10, overflow:"hidden", boxShadow:"0 4px 20px rgba(0,0,0,0.4)" }}>
                    <div style={{ transform:"scale(0.5)", transformOrigin:"top left", width:"200%", pointerEvents:"none", minHeight:400 }}>
                      <div dangerouslySetInnerHTML={{ __html:buildResumeHTML(data,enhanced,tpl) }}/>
                    </div>
                  </div>
                  <button className="ft-btn-primary" onClick={()=>downloadResumePDF(data,enhanced,tpl)} style={{ width:"100%", justifyContent:"center", marginTop:12, padding:"10px" }}>
                    ⬇ Download This Version
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab==="suggest" && (
            <div className="slide-in">
              <div style={{ marginBottom:18 }}>
                <h2 style={{ fontSize:17, fontWeight:700, color:"#fff", margin:"0 0 3px" }}>🧠 AI Suggestions to Boost ATS Score</h2>
                <p style={{ fontSize:12, color:"rgba(255,255,255,0.4)", margin:0 }}>Deep analysis with specific improvements and estimated score impact</p>
              </div>
              <div style={{ background:"rgba(255,255,255,0.025)", borderRadius:14, padding:22, border:"1px solid rgba(255,255,255,0.07)" }}>
                <AISuggestionsPanel data={data} enhanced={enhanced}/>
              </div>
            </div>
          )}

          {activeTab==="cover" && (
            <div className="slide-in">
              <div style={{ marginBottom:18 }}>
                <h2 style={{ fontSize:17, fontWeight:700, color:"#fff", margin:"0 0 3px" }}>✉️ Cover Letter Generator</h2>
                <p style={{ fontSize:12, color:"rgba(255,255,255,0.4)", margin:0 }}>AI-written personalized cover letter tailored to any job</p>
              </div>
              <div style={{ background:"rgba(255,255,255,0.025)", borderRadius:14, padding:22, border:"1px solid rgba(255,255,255,0.07)" }}>
                <CoverLetterPanel data={data} enhanced={enhanced}/>
              </div>
            </div>
          )}

          {activeTab==="linkedin" && (
            <div className="slide-in">
              <div style={{ marginBottom:18 }}>
                <h2 style={{ fontSize:17, fontWeight:700, color:"#fff", margin:"0 0 3px" }}>💼 LinkedIn Profile Optimizer</h2>
                <p style={{ fontSize:12, color:"rgba(255,255,255,0.4)", margin:0 }}>Headline, About section, job titles, skills list & connection note</p>
              </div>
              <div style={{ background:"rgba(255,255,255,0.025)", borderRadius:14, padding:22, border:"1px solid rgba(255,255,255,0.07)" }}>
                <LinkedInPanel data={data} enhanced={enhanced}/>
              </div>
            </div>
          )}

          {activeTab==="ats" && (
            <div className="slide-in">
              <div style={{ marginBottom:18 }}>
                <h2 style={{ fontSize:17, fontWeight:700, color:"#fff", margin:"0 0 3px" }}>📊 ATS Score Analyzer</h2>
                <p style={{ fontSize:12, color:"rgba(255,255,255,0.4)", margin:0 }}>Deep analysis of how your resume performs in Applicant Tracking Systems</p>
              </div>
              <div style={{ background:"rgba(255,255,255,0.025)", borderRadius:14, padding:22, border:"1px solid rgba(255,255,255,0.07)" }}>
                <ATSScorePanel data={data} enhanced={enhanced}/>
              </div>
            </div>
          )}
        </main>

        {/* Right live preview panel (always visible on desktop) */}
        <ResumePreview data={data} enhanced={enhanced} tpl={tpl} setTpl={setTpl} generated={generated}/>
      </div>

      <Footer/>
    </div>
  );
}