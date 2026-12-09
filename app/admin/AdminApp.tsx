"use client";
import { useEffect, useState } from "react";
import { css } from "../components/siteCss";
import { sbUrl, sbKey } from "../lib/supabase";

type Field = { k: string; l: string; t?: "date" | "area" | "select"; req?: boolean; opts?: string[] };
const TABLES: Record<string, { label: string; fields: Field[] }> = {
  jobs: {
    label: "চাকরি",
    fields: [
      { k: "title", l: "পদের নাম", req: true },
      { k: "org", l: "প্রতিষ্ঠান", req: true },
      { k: "type", l: "ধরন", t: "select", req: true, opts: ["সরকারি", "বেসরকারি", "এনজিও", "বিদেশে"] },
      { k: "district", l: "জেলা" },
      { k: "salary", l: "বেতন" },
      { k: "deadline", l: "আবেদনের শেষ তারিখ", t: "date" },
      { k: "description", l: "বিবরণ", t: "area" },
      { k: "apply_url", l: "আবেদনের লিংক" },
    ],
  },
  results: {
    label: "রেজাল্ট",
    fields: [
      { k: "title", l: "শিরোনাম", req: true },
      { k: "published_on", l: "প্রকাশের তারিখ", t: "date" },
      { k: "description", l: "বিবরণ", t: "area" },
      { k: "link", l: "মূল লিংক" },
    ],
  },
  news: {
    label: "নিউজ",
    fields: [
      { k: "title", l: "শিরোনাম", req: true },
      { k: "summary", l: "সংক্ষেপ", t: "area" },
      { k: "body", l: "পুরো লেখা", t: "area" },
      { k: "source_url", l: "সূত্রের লিংক" },
    ],
  },
  articles: {
    label: "আর্টিকেল",
    fields: [
      { k: "title", l: "শিরোনাম", req: true },
      { k: "summary", l: "সংক্ষেপ", t: "area" },
      { k: "body", l: "পুরো লেখা", t: "area" },
    ],
  },
};

type R = { id: number; title: string; is_published: boolean; created_at: string };

async function api(path: string, token: string, init: RequestInit = {}) {
  const r = await fetch(`${sbUrl}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: sbKey, Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...(init.headers || {}) },
  });
  const t = await r.text();
  if (!r.ok) throw new Error(t || String(r.status));
  return t ? JSON.parse(t) : null;
}

const fontLink = "https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap";

export default function AdminApp() {
  const [token, setToken] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [tab, setTab] = useState("jobs");
  const [rows, setRows] = useState<R[]>([]);
  const [form, setForm] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try { setToken(localStorage.getItem("bnj_token") || ""); } catch {}
  }, []);

  function logout(m = "") {
    setToken(""); setMsg(m);
    try { localStorage.removeItem("bnj_token"); } catch {}
  }

  async function load() {
    if (!token) return;
    try {
      setRows(await api(`${tab}?select=id,title,is_published,created_at&order=created_at.desc`, token));
    } catch {
      logout("আবার লগইন করুন।");
    }
  }
  useEffect(() => { setForm({}); load(); }, [token, tab]);

  async function login() {
    setBusy(true); setMsg("");
    try {
      const r = await fetch(`${sbUrl}/auth/v1/token?grant_type=password`, {
        method: "POST",
        headers: { apikey: sbKey, "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: pw }),
      });
      const d = await r.json();
      if (!r.ok || !d.access_token) throw new Error();
      try { localStorage.setItem("bnj_token", d.access_token); } catch {}
      setToken(d.access_token); setPw("");
    } catch { setMsg("ইমেইল বা পাসওয়ার্ড ভুল।"); }
    setBusy(false);
  }

  async function save() {
    const cfg = TABLES[tab];
    for (const f of cfg.fields) if (f.req && !(form[f.k] || "").trim()) { setMsg(`"${f.l}" লিখুন।`); return; }
    const body: Record<string, string | null> = {};
    for (const f of cfg.fields) body[f.k] = (form[f.k] || "").trim() || null;
    setBusy(true); setMsg("");
    try {
      await api(tab, token, { method: "POST", body: JSON.stringify(body), headers: { Prefer: "return=minimal" } });
      setForm({}); setMsg("যোগ হয়েছে।"); await load();
    } catch { setMsg("যোগ করা যায়নি। আবার চেষ্টা করুন।"); }
    setBusy(false);
  }

  async function toggle(r: R) {
    try {
      await api(`${tab}?id=eq.${r.id}`, token, { method: "PATCH", body: JSON.stringify({ is_published: !r.is_published }), headers: { Prefer: "return=minimal" } });
      await load();
    } catch { setMsg("বদলানো যায়নি।"); }
  }
  async function del(r: R) {
    if (!window.confirm(`"${r.title}" মুছে ফেলবেন?`)) return;
    try { await api(`${tab}?id=eq.${r.id}`, token, { method: "DELETE" }); await load(); } catch { setMsg("মুছা যায়নি।"); }
  }

  const cfg = TABLES[tab];
  const wrapStyle = { fontFamily: "'Hind Siliguri',sans-serif", background: "#FBF7FA", minHeight: "100vh", color: "#2A1E27", padding: "24px 0 60px" } as const;
  const btn = { border: 0, cursor: "pointer", font: "inherit", fontWeight: 700 } as const;

  if (!token) {
    return (
      <div style={wrapStyle}>
        <link href={fontLink} rel="stylesheet" />
        <style>{css}</style>
        <div className="wrap" style={{ maxWidth: 440 }}>
          <div className="panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h1 style={{ margin: 0, fontSize: 26 }}>অ্যাডমিন লগইন</h1>
            <input className="fi" type="email" placeholder="ইমেইল" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className="fi" type="password" placeholder="পাসওয়ার্ড" value={pw} onChange={(e) => setPw(e.target.value)} onKeyDown={(e) => e.key === "Enter" && login()} />
            <button className="btnp" style={btn} disabled={busy} onClick={login}>{busy ? "অপেক্ষা করুন..." : "লগইন"}</button>
            {msg && <p style={{ margin: 0, color: "#B3261E" }}>{msg}</p>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={wrapStyle}>
      <link href={fontLink} rel="stylesheet" />
      <style>{css}</style>
      <div className="wrap">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h1 style={{ margin: 0, fontSize: 26 }}>অ্যাডমিন প্যানেল</h1>
          <button className="pill" onClick={() => logout()}>লগআউট</button>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
          {Object.entries(TABLES).map(([k, v]) => (
            <button key={k} className={k === tab ? "pill on" : "pill"} onClick={() => { setTab(k); setMsg(""); }}>{v.label}</button>
          ))}
        </div>

        <div className="panel" style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 21 }}>নতুন {cfg.label} যোগ করুন</h2>
          {cfg.fields.map((f) => (
            <label key={f.k} style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 15 }}>
              <span>{f.l}{f.req ? " *" : ""}</span>
              {f.t === "area" ? (
                <textarea className="fi" style={{ minHeight: 110, padding: 12 }} value={form[f.k] || ""} onChange={(e) => setForm({ ...form, [f.k]: e.target.value })} />
              ) : f.t === "select" ? (
                <select className="fi" value={form[f.k] || ""} onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}>
                  <option value="">বেছে নিন</option>
                  {f.opts!.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input className="fi" type={f.t === "date" ? "date" : "text"} value={form[f.k] || ""} onChange={(e) => setForm({ ...form, [f.k]: e.target.value })} />
              )}
            </label>
          ))}
          <button className="btnp" style={btn} disabled={busy} onClick={save}>{busy ? "অপেক্ষা করুন..." : "যোগ করুন"}</button>
          {msg && <p style={{ margin: 0, color: msg === "যোগ হয়েছে।" ? "#1B7F3B" : "#B3261E" }}>{msg}</p>}
        </div>

        <div className="panel">
          <h2 style={{ margin: "0 0 8px", fontSize: 21 }}>সব {cfg.label} ({rows.length.toLocaleString("bn-BD")})</h2>
          {rows.map((r) => (
            <div key={r.id} className="rw" style={{ alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ flex: "1 1 220px", minWidth: 0 }}>{r.title}{!r.is_published && <span className="soon" style={{ marginLeft: 8 }}>লুকানো</span>}</span>
              <span style={{ display: "flex", gap: 8 }}>
                <button className="pill" onClick={() => toggle(r)}>{r.is_published ? "লুকান" : "প্রকাশ করুন"}</button>
                <button className="pill" style={{ color: "#B3261E" }} onClick={() => del(r)}>মুছুন</button>
              </span>
            </div>
          ))}
          {rows.length === 0 && <p style={{ margin: 0, color: "#6B5863" }}>এখনো কিছু নেই।</p>}
        </div>
      </div>
    </div>
  );
}
