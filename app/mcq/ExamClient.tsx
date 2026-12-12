"use client";
import { useEffect, useRef, useState } from "react";
import { rpc, errText, bn, fmtDT, fmtDur, TYPE_LABEL } from "../lib/mcq";

type ExamInfo = { id: number; title: string; subject: string | null; topic: string | null; exam_type: string; description: string | null; duration_minutes: number; negative_marking: number; pass_marks: number | null; starts_at: string | null; ends_at: string | null; question_count: number; total_marks: number };
type Q = { id: number; question: string; a: string; b: string; c: string; d: string; marks: number; subject: string | null; topic: string | null };
type Session = { status: "in_progress"; attempt_id: string; token: string; candidate_name: string; deadline: string; server_now: string; answers: Record<string, string>; marked: number[]; exam: { title: string; negative_marking: number; exam_type: string }; questions: Q[] };
type Review = { id: number; question: string; a: string; b: string; c: string; d: string; correct: string; selected: string | null; explanation: string | null; subject: string | null; topic: string | null; marks: number };
type Brk = { subject: string; total: number; correct: number; wrong: number; unanswered: number; marks: number; obtained: number };
type Result = { status: "submitted"; attempt_id: string; candidate_name: string; exam_title: string; exam_type: string; negative_marking: number; negative_deducted: number | null; total_questions: number; correct: number; wrong: number; unanswered: number; total_marks: number; obtained_marks: number; percentage: number; passed: boolean | null; pass_marks: number | null; submitted_at: string; time_taken_seconds: number | null; rank: number | null; participants: number | null; breakdown: Brk[]; review_available: boolean; review: Review[] | null };
type Local = { id: string; token: string };
type Hist = { attempt_id: string; exam_title: string; exam_type: string; status: string; started_at: string; submitted_at: string | null; obtained_marks: number | null; total_marks: number | null; percentage: number | null; passed: boolean | null };

const CSS = `
.mq-in{width:100%;min-height:50px;border:1px solid #E0CCD8;border-radius:12px;padding:0 14px;font:inherit;font-size:17px;background:#fff;color:#2A1E27}
.mq-in:focus{outline:2px solid #B0006D;outline-offset:1px}
.mq-lab{display:flex;flex-direction:column;gap:5px;font-weight:600;font-size:15px}
.mq-lab small{font-weight:400;color:#6B5863}
.mq-bar{position:sticky;top:76px;z-index:20;background:#fff;border:1px solid #EBDDE6;border-radius:14px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;box-shadow:0 4px 14px rgba(61,10,42,.08)}
.mq-timer{font-size:26px;font-weight:700;color:#8A0053;font-variant-numeric:tabular-nums;padding:2px 12px;border-radius:10px;background:#FDF4F9}
.mq-timer.low{color:#B3261E;background:#FCE8E6}
.mq-prog{height:6px;border-radius:99px;background:#F1E6ED;overflow:hidden;margin-top:8px;flex-basis:100%}
.mq-prog i{display:block;height:100%;background:#B0006D;transition:width .25s}
.mq-opt{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;padding:14px 16px;border:1.5px solid #E0CCD8;border-radius:14px;background:#fff;font:inherit;font-size:17px;line-height:1.5;cursor:pointer;margin-bottom:10px;min-height:56px;color:#2A1E27;transition:border-color .12s,background .12s}
.mq-opt:hover{border-color:#B0006D}
.mq-opt.on{border-color:#B0006D;background:#FDE7F2}
.mq-opt.ok{border-color:#1B7F3B;background:#E3F5E9;cursor:default}
.mq-opt.no{border-color:#B3261E;background:#FCE8E6;cursor:default}
.mq-key{flex:0 0 30px;height:30px;border-radius:50%;border:1.5px solid #B0006D;color:#B0006D;font-weight:700;display:flex;align-items:center;justify-content:center;background:#fff}
.mq-opt.on .mq-key{background:#B0006D;color:#fff}
.mq-pal{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:8px}
.mq-n{position:relative;height:44px;border-radius:10px;border:1.5px solid #E0CCD8;background:#fff;font:inherit;font-weight:600;cursor:pointer;color:#2A1E27}
.mq-n.ans{background:#B0006D;color:#fff;border-color:#B0006D}
.mq-n.mk{border-color:#E08A00}
.mq-n.mk::after{content:"";position:absolute;top:-5px;right:-5px;width:14px;height:14px;border-radius:50%;background:#FFC21A;border:2px solid #fff}
.mq-n.cur{outline:3px solid #FFC21A;outline-offset:1px}
.mq-leg{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;color:#6B5863;margin:0 0 12px}
.mq-leg span{display:inline-flex;align-items:center;gap:6px}
.mq-leg i{width:14px;height:14px;border-radius:4px;border:1.5px solid #E0CCD8;display:inline-block}
.mq-btn{min-height:50px;padding:0 24px;border-radius:12px;border:0;background:#B0006D;color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer}
.mq-btn:disabled{opacity:.55;cursor:default}
.mq-btn.o{background:#fff;color:#B0006D;border:1.5px solid #B0006D}
.mq-btn.d{background:#8E0058}
.mq-btn.sm{min-height:40px;padding:0 14px;font-size:15px}
.mq-btn.mkb{background:#fff;color:#8A4B00;border:1.5px solid #E08A00}
.mq-btn.mkb.on{background:#FFF3D6}
.mq-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}
.mq-stat{background:#FDF4F9;border-radius:14px;padding:12px;text-align:center;font-size:14px;color:#4B3A45}
.mq-stat b{display:block;font-size:24px;color:#8A0053}
.mq-err{background:#FCE8E6;color:#8C1D18;border-radius:12px;padding:12px 14px;margin:10px 0}
.mq-warn{background:#FFF3D6;color:#7A4300;border-radius:12px;padding:10px 14px;margin:10px 0;font-size:15px}
.mq-chips{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px}
.mq-chip{min-height:40px;padding:0 16px;border-radius:999px;border:1.5px solid #E0CCD8;background:#fff;font:inherit;font-size:15px;font-weight:600;color:#4B3A45;cursor:pointer}
.mq-chip.on{background:#B0006D;border-color:#B0006D;color:#fff}
.mq-hero{display:flex;gap:22px;align-items:center;flex-wrap:wrap}
.mq-ring{position:relative;width:132px;height:132px;flex:0 0 132px}
.mq-ring b{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:26px;color:#8A0053;line-height:1.1}
.mq-ring b small{font-size:12px;font-weight:500;color:#6B5863}
.mq-sb{margin-bottom:12px}
.mq-sb .t{display:flex;justify-content:space-between;gap:10px;font-size:15px;margin-bottom:4px}
.mq-sb .tr{display:flex;height:12px;border-radius:99px;overflow:hidden;background:#F1E6ED}
.mq-sb .tr i{display:block;height:100%}
.mq-tag{display:inline-block;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;background:#FBE4F1;color:#8A0053}
.mq-ld{display:inline-block;width:18px;height:18px;border:3px solid #F1D5E5;border-top-color:#B0006D;border-radius:50%;animation:mqs .8s linear infinite;vertical-align:-4px;margin-right:8px}
@keyframes mqs{to{transform:rotate(360deg)}}
.mq-sv{font-size:13px;color:#6B5863}
.mq-sv.bad{color:#B3261E;font-weight:600}
.mq-q{animation:mqf .18s ease-out}
@keyframes mqf{from{opacity:.4;transform:translateY(4px)}to{opacity:1;transform:none}}
@media(max-width:560px){.mq-timer{font-size:22px}.mq-btn{padding:0 16px;font-size:16px}.mq-bar{top:64px}}
@media print{.mq-btn,.mq-chips{display:none!important}}
`;

const KEYS = ["A", "B", "C", "D"] as const;
const lsGet = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k: string, v: string | null) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };
const mmss = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const p = (n: number) => n.toLocaleString("bn-BD", { minimumIntegerDigits: 2, useGrouping: false });
  const h = Math.floor(s / 3600);
  return h > 0 ? `${p(h)}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}` : `${p(Math.floor(s / 60))}:${p(s % 60)}`;
};
const readLocal = (): Local[] => { try { const v = JSON.parse(lsGet("bnj_mcq_history") || "[]"); return Array.isArray(v) ? v.filter((x) => x && x.id && x.token) : []; } catch { return []; } };

function Ring({ pct }: { pct: number }) {
  const r = 56, c = 2 * Math.PI * r, p = Math.max(0, Math.min(100, pct || 0));
  return (
    <div className="mq-ring">
      <svg width="132" height="132" viewBox="0 0 132 132" aria-hidden="true">
        <circle cx="66" cy="66" r={r} fill="none" stroke="#F1E6ED" strokeWidth="12" />
        <circle cx="66" cy="66" r={r} fill="none" stroke="#B0006D" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${(c * p) / 100} ${c}`} transform="rotate(-90 66 66)" />
      </svg>
      <b>{bn(p)}%<small>শতকরা</small></b>
    </div>
  );
}

export default function ExamClient() {
  const [view, setView] = useState<"loading" | "list" | "register" | "exam" | "result">("loading");
  const [exams, setExams] = useState<ExamInfo[]>([]);
  const [filter, setFilter] = useState("all");
  const [sel, setSel] = useState<ExamInfo | null>(null);
  const [form, setForm] = useState({ name: "", mobile: "", email: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [ses, setSes] = useState<Session | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [marked, setMarked] = useState<number[]>([]);
  const [idx, setIdx] = useState(0);
  const [left, setLeft] = useState(0);
  const [confirm, setConfirm] = useState(false);
  const [saveSt, setSaveSt] = useState<"saved" | "saving" | "error">("saved");
  const [result, setResult] = useState<Result | null>(null);
  const [rvFilter, setRvFilter] = useState<"all" | "wrong" | "none" | "ok">("all");
  const [hist, setHist] = useState<Hist[]>([]);
  const offset = useRef(0);
  const deadlineMs = useRef(0);
  const submitting = useRef(false);
  const lastTry = useRef(0);
  const ansRef = useRef<Record<string, string>>({});
  const markRef = useRef<number[]>([]);
  const saveTimer = useRef<any>(null);
  const sesRef = useRef<Session | null>(null);

  async function loadHist() {
    const items = readLocal();
    if (!items.length) { setHist([]); return; }
    try { setHist((await rpc<Hist[]>("get_mcq_history", { p_items: items.slice(0, 50) })) || []); } catch { setHist([]); }
  }

  async function loadList() {
    setErr(""); setView("loading");
    try {
      setExams((await rpc<ExamInfo[]>("list_published_exams", {})) || []);
    } catch (e) { setErr(errText(e)); }
    setView("list");
  }

  function begin(d: Session) {
    offset.current = new Date(d.server_now).getTime() - Date.now();
    deadlineMs.current = new Date(d.deadline).getTime();
    submitting.current = false;
    sesRef.current = d;
    ansRef.current = d.answers || {};
    markRef.current = Array.isArray(d.marked) ? d.marked : [];
    setSes(d); setAnswers(d.answers || {}); setMarked(markRef.current); setIdx(0); setConfirm(false); setErr(""); setSaveSt("saved");
    setLeft(Math.max(0, deadlineMs.current - (Date.now() + offset.current)));
    lsSet("bnj_mcq_active", JSON.stringify({ id: d.attempt_id, token: d.token }));
    setView("exam");
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  }

  function remember(id: string, token: string) {
    const h = readLocal();
    if (!h.find((x) => x.id === id)) { h.unshift({ id, token }); lsSet("bnj_mcq_history", JSON.stringify(h.slice(0, 50))); }
  }

  function finish(r: Result, token?: string) {
    lsSet("bnj_mcq_active", null);
    if (token) remember(r.attempt_id, token);
    setRvFilter("all");
    setResult(r); setView("result");
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  }

  useEffect(() => {
    try { const f = JSON.parse(lsGet("bnj_mcq_profile") || "null"); if (f) setForm((o) => ({ ...o, name: f.name || "", mobile: f.mobile || "", email: f.email || "" })); } catch {}
    const a = lsGet("bnj_mcq_active");
    if (a) {
      try {
        const { id, token } = JSON.parse(a);
        rpc<any>("resume_mcq_exam", { p_attempt: id, p_token: token })
          .then((d) => (d.status === "submitted" ? finish(d as Result, token) : begin(d as Session)))
          .catch(() => { lsSet("bnj_mcq_active", null); loadList(); });
        return;
      } catch { lsSet("bnj_mcq_active", null); }
    }
    loadList();
    // eslint-disable-next-line
  }, []);

  useEffect(() => { if (view === "list") loadHist(); }, [view]);

  async function start() {
    if (!sel) return;
    setErr("");
    if (form.name.trim().length < 2) return setErr("আপনার পুরো নাম লিখুন।");
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(form.mobile.replace(/[\s-]/g, "").replace(/[০-৯]/g, (c) => String("০১২৩৪৫৬৭৮৯".indexOf(c))))) return setErr("সঠিক মোবাইল নম্বর দিন (যেমন 01XXXXXXXXX)।");
    setBusy(true);
    try {
      const d = await rpc<Session>("start_mcq_exam", { p_exam_id: sel.id, p_name: form.name, p_mobile: form.mobile, p_email: form.email || null });
      lsSet("bnj_mcq_profile", JSON.stringify(form));
      remember(d.attempt_id, d.token);
      begin(d);
    } catch (e) { setErr(errText(e)); }
    setBusy(false);
  }

  function flush(now = false) {
    clearTimeout(saveTimer.current);
    const run = () => {
      const s = sesRef.current;
      if (!s || submitting.current) return;
      setSaveSt("saving");
      rpc("save_mcq_answers", { p_attempt: s.attempt_id, p_token: s.token, p_answers: ansRef.current, p_marked: markRef.current })
        .then(() => setSaveSt("saved"))
        .catch(() => { setSaveSt("error"); saveTimer.current = setTimeout(run, 5000); });
    };
    if (now) run(); else saveTimer.current = setTimeout(run, 600);
  }

  function pick(qid: number, key: string) {
    const k = String(qid);
    const next = { ...ansRef.current };
    if (next[k] === key) delete next[k]; else next[k] = key;
    ansRef.current = next;
    setAnswers(next); flush();
  }
  function clearAns(qid: number) {
    const next = { ...ansRef.current }; delete next[String(qid)];
    ansRef.current = next; setAnswers(next); flush();
  }
  function toggleMark(qid: number) {
    const m = markRef.current.includes(qid) ? markRef.current.filter((x) => x !== qid) : [...markRef.current, qid];
    markRef.current = m; setMarked(m); flush();
  }

  async function submit() {
    const s = sesRef.current;
    if (!s || submitting.current) return;
    submitting.current = true;
    setBusy(true);
    clearTimeout(saveTimer.current);
    try {
      const r = await rpc<Result>("submit_mcq_exam", { p_attempt: s.attempt_id, p_token: s.token, p_answers: ansRef.current });
      finish(r, s.token);
    } catch (e) {
      submitting.current = false;
      setErr(errText(e));
    }
    setBusy(false); setConfirm(false);
  }

  useEffect(() => {
    if (view !== "exam") return;
    const t = setInterval(() => {
      const rem = deadlineMs.current - (Date.now() + offset.current);
      setLeft(Math.max(0, rem));
      if (rem <= 0 && !submitting.current && Date.now() - lastTry.current > 3000) {
        lastTry.current = Date.now();
        submit();
      }
    }, 500);
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => { clearInterval(t); window.removeEventListener("beforeunload", warn); };
    // eslint-disable-next-line
  }, [view]);

  useEffect(() => {
    if (view !== "exam" || !ses) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (confirm || (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName))) return;
      const q = ses.questions[idx];
      if (e.key === "ArrowRight") setIdx((i) => Math.min(ses.questions.length - 1, i + 1));
      else if (e.key === "ArrowLeft") setIdx((i) => Math.max(0, i - 1));
      else if (/^[1-4]$/.test(e.key)) pick(q.id, KEYS[Number(e.key) - 1]);
      else if (/^[a-dA-D]$/.test(e.key)) pick(q.id, e.key.toUpperCase());
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line
  }, [view, ses, idx, confirm]);

  async function openHist(h: Hist) {
    const it = readLocal().find((x) => x.id === h.attempt_id);
    if (!it) return;
    setErr(""); setBusy(true);
    try {
      if (h.status === "in_progress") {
        const d = await rpc<any>("resume_mcq_exam", { p_attempt: it.id, p_token: it.token });
        if (d.status === "submitted") finish(d as Result, it.token); else begin(d as Session);
      } else {
        const r = await rpc<Result>("get_mcq_result", { p_attempt: it.id, p_token: it.token });
        setRvFilter("all"); setResult(r); setView("result"); window.scrollTo({ top: 0 });
      }
    } catch (e) { setErr(errText(e)); }
    setBusy(false);
  }

  const wrap = (c: React.ReactNode) => (<><style>{CSS}</style>{c}</>);

  if (view === "loading") return wrap(<div className="panel" style={{ textAlign: "center", color: "#6B5863" }}><span className="mq-ld" />লোড হচ্ছে...</div>);

  if (view === "list") {
    const shown = exams.filter((e) => filter === "all" || e.exam_type === filter);
    const types = ["all", "subject", "topic", "model"].filter((t) => t === "all" || exams.some((e) => e.exam_type === t));
    return wrap(
      <>
        {err && <div className="mq-err">{err} <button className="mq-btn o sm" style={{ marginLeft: 8 }} onClick={loadList}>আবার চেষ্টা</button></div>}
        {types.length > 2 && (
          <div className="mq-chips" role="tablist">
            {types.map((t) => <button key={t} role="tab" aria-selected={filter === t} className={filter === t ? "mq-chip on" : "mq-chip"} onClick={() => setFilter(t)}>{t === "all" ? "সব পরীক্ষা" : TYPE_LABEL[t]}</button>)}
          </div>
        )}
        {exams.length === 0 && !err && <div className="panel" style={{ textAlign: "center", color: "#6B5863" }}>এখন কোনো পরীক্ষা চালু নেই। শীঘ্রই নতুন পরীক্ষা আসছে।</div>}
        {exams.length > 0 && shown.length === 0 && <div className="panel" style={{ textAlign: "center", color: "#6B5863" }}>এই ধরনের কোনো পরীক্ষা এখন নেই।</div>}
        <div className="cgrid">
          {shown.map((e) => {
            const upcoming = e.starts_at && new Date(e.starts_at).getTime() > Date.now();
            return (
              <div key={e.id} className="scard">
                <span className="mq-tag">{TYPE_LABEL[e.exam_type] || "পরীক্ষা"}</span>
                <h3>{e.title}</h3>
                {(e.subject || e.topic) && <span className="tg">{[e.subject, e.topic].filter(Boolean).join(" › ")}</span>}
                {e.description && <p>{e.description}</p>}
                <p style={{ fontSize: 15 }}>{bn(e.question_count)}টি প্রশ্ন · {bn(e.total_marks)} নম্বর · {bn(e.duration_minutes)} মিনিট{e.negative_marking > 0 ? ` · ভুল উত্তরে ${bn(e.negative_marking)} অংশ নম্বর কাটা` : ""}</p>
                {e.ends_at && <p style={{ fontSize: 14, color: "#8A4B00" }}>শেষ সময়: {fmtDT(e.ends_at)}</p>}
                {upcoming ? <span className="soon">শুরু হবে {fmtDT(e.starts_at)}</span> :
                  <button className="mq-btn" style={{ marginTop: "auto" }} onClick={() => { setSel(e); setErr(""); setView("register"); }}>পরীক্ষা দিন</button>}
              </div>
            );
          })}
        </div>
        {hist.length > 0 && (
          <div className="panel" style={{ marginTop: 20 }}>
            <h2 style={{ margin: "0 0 6px", fontSize: 21 }}>আমার আগের পরীক্ষা</h2>
            <p style={{ margin: "0 0 8px", color: "#6B5863", fontSize: 14 }}>এই ডিভাইসে দেওয়া পরীক্ষাগুলোর ফলাফল। অন্য ডিভাইসে দেখা যাবে না।</p>
            {hist.map((h) => (
              <button key={h.attempt_id} disabled={busy} className="rw" style={{ width: "100%", background: "none", border: 0, borderBottom: "1px solid #F1E6ED", font: "inherit", textAlign: "left", cursor: "pointer", alignItems: "center" }} onClick={() => openHist(h)}>
                <span><b>{h.exam_title}</b><br /><span className="mu" style={{ fontSize: 13 }}>{fmtDT(h.submitted_at || h.started_at)}</span></span>
                <span style={{ textAlign: "right" }}>
                  {h.status === "submitted" ? <><b style={{ color: "#8A0053" }}>{bn(h.obtained_marks)}/{bn(h.total_marks)}</b><br /><span className="mu" style={{ fontSize: 13 }}>{bn(h.percentage)}%{h.passed === null ? "" : h.passed ? " · উত্তীর্ণ" : " · অনুত্তীর্ণ"}</span></> : <span className="mq-tag">চলছে — চালিয়ে যান</span>}
                </span>
              </button>
            ))}
          </div>
        )}
      </>
    );
  }

  if (view === "register" && sel) {
    return wrap(
      <div className="panel" style={{ maxWidth: 560, margin: "0 auto" }}>
        <span className="mq-tag">{TYPE_LABEL[sel.exam_type] || "পরীক্ষা"}</span>
        <h2 style={{ margin: "8px 0 4px", fontSize: 22 }}>{sel.title}</h2>
        <p style={{ margin: "0 0 14px", color: "#4B3A45" }}>{bn(sel.question_count)}টি প্রশ্ন · {bn(sel.total_marks)} নম্বর · {bn(sel.duration_minutes)} মিনিট{sel.negative_marking > 0 ? ` · প্রতি ভুল উত্তরে প্রশ্নের নম্বরের ${bn(sel.negative_marking)} অংশ কাটা যাবে` : ""}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <label className="mq-lab">পুরো নাম *<input className="mq-in" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" /></label>
          <label className="mq-lab">মোবাইল নম্বর *<input className="mq-in" inputMode="tel" placeholder="01XXXXXXXXX" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} autoComplete="tel" /></label>
          <label className="mq-lab">ইমেইল (ঐচ্ছিক)<input className="mq-in" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" /></label>
        </div>
        <p style={{ fontSize: 14, color: "#6B5863", lineHeight: 1.6 }}>আপনার তথ্য শুধু পরীক্ষার ফল ও মেধা তালিকার জন্য ব্যবহার হবে, প্রকাশ্যে দেখানো হবে না। শুরু করলেই সময় গণনা শুরু হবে। পাতা রিফ্রেশ করলেও সময় থামবে না এবং সময় শেষ হলে উত্তর নিজে থেকে জমা হবে।</p>
        {err && <div className="mq-err">{err}</div>}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="mq-btn" disabled={busy} onClick={start}>{busy ? "অপেক্ষা করুন..." : "পরীক্ষা শুরু করুন"}</button>
          <button className="mq-btn o" disabled={busy} onClick={() => setView("list")}>ফিরে যান</button>
        </div>
      </div>
    );
  }

  if (view === "exam" && ses) {
    const q = ses.questions[idx];
    const total = ses.questions.length;
    const done = ses.questions.filter((x) => answers[String(x.id)]).length;
    const mkN = ses.questions.filter((x) => marked.includes(x.id)).length;
    const cur = answers[String(q.id)];
    const isMk = marked.includes(q.id);
    return wrap(
      <>
        <div className="mq-bar">
          <div style={{ fontSize: 14, lineHeight: 1.4 }}><b>{ses.exam.title}</b><br />উত্তর দিয়েছেন {bn(done)} · বাকি {bn(total - done)}{mkN > 0 ? ` · চিহ্নিত ${bn(mkN)}` : ""}</div>
          <div className={left < 60000 ? "mq-timer low" : "mq-timer"} role="timer" aria-label="বাকি সময়">{mmss(left)}</div>
          <div className="mq-prog"><i style={{ width: `${(done / total) * 100}%` }} /></div>
        </div>
        {left < 300000 && left > 0 && <div className="mq-warn">সময় প্রায় শেষ! সময় শেষ হলে আপনার উত্তর নিজে থেকে জমা হয়ে যাবে।</div>}
        <div className="panel mq-q" key={q.id} style={{ marginTop: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", alignItems: "center", marginBottom: 6 }}>
            <p style={{ margin: 0, color: "#6B5863", fontSize: 14 }}>প্রশ্ন {bn(idx + 1)} / {bn(total)} · {bn(q.marks)} নম্বর{q.subject ? ` · ${q.subject}` : ""}</p>
            <span className={saveSt === "error" ? "mq-sv bad" : "mq-sv"}>{saveSt === "saving" ? "সংরক্ষণ হচ্ছে..." : saveSt === "error" ? "সংরক্ষণ হয়নি, আবার চেষ্টা করছি" : "✓ সংরক্ষিত"}</span>
          </div>
          <p style={{ margin: "0 0 16px", fontSize: 20, lineHeight: 1.6, fontWeight: 600, whiteSpace: "pre-wrap" }}>{q.question}</p>
          {KEYS.map((k) => (
            <button key={k} aria-pressed={cur === k} className={cur === k ? "mq-opt on" : "mq-opt"} onClick={() => pick(q.id, k)}>
              <span className="mq-key">{cur === k ? "✓" : k}</span><span style={{ flex: 1 }}>{(q as any)[k.toLowerCase()]}</span>
            </button>
          ))}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
            <button className={isMk ? "mq-btn sm mkb on" : "mq-btn sm mkb"} onClick={() => toggleMark(q.id)}>{isMk ? "★ চিহ্ন তুলুন" : "☆ পরে দেখব"}</button>
            {cur && <button className="mq-btn sm o" onClick={() => clearAns(q.id)}>উত্তর মুছুন</button>}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginTop: 8 }}>
            <button className="mq-btn o" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>← আগের</button>
            {idx < total - 1 ? <button className="mq-btn" onClick={() => setIdx(idx + 1)}>পরের →</button> : <button className="mq-btn d" onClick={() => setConfirm(true)}>জমা দিন</button>}
          </div>
        </div>
        <div className="panel" style={{ marginTop: 14 }}>
          <p style={{ margin: "0 0 10px", fontWeight: 600 }}>প্রশ্নের তালিকা</p>
          <div className="mq-leg"><span><i style={{ background: "#B0006D", borderColor: "#B0006D" }} />উত্তর দেওয়া</span><span><i />বাকি</span><span><i style={{ borderColor: "#E08A00", background: "#FFC21A" }} />পরে দেখব</span></div>
          <div className="mq-pal">
            {ses.questions.map((x, i) => (
              <button key={x.id} aria-label={`প্রশ্ন ${i + 1}`} className={`mq-n${answers[String(x.id)] ? " ans" : ""}${marked.includes(x.id) ? " mk" : ""}${i === idx ? " cur" : ""}`} onClick={() => { setIdx(i); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{bn(i + 1)}</button>
            ))}
          </div>
          <button className="mq-btn d" style={{ marginTop: 16, width: "100%" }} onClick={() => setConfirm(true)}>পরীক্ষা জমা দিন</button>
        </div>
        {err && <div className="mq-err">{err}</div>}
        {confirm && (
          <div role="dialog" aria-modal="true" style={{ position: "fixed", inset: 0, background: "rgba(42,30,39,.55)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <div className="panel" style={{ maxWidth: 440, width: "100%", maxHeight: "90vh", overflow: "auto" }}>
              <h3 style={{ margin: "0 0 10px", fontSize: 21 }}>জমা দিতে চান?</h3>
              <div className="mq-grid" style={{ marginBottom: 12 }}>
                <div className="mq-stat"><b>{bn(done)}</b>উত্তর দিয়েছেন</div>
                <div className="mq-stat"><b style={{ color: total - done > 0 ? "#B3261E" : undefined }}>{bn(total - done)}</b>বাকি</div>
                <div className="mq-stat"><b>{bn(mkN)}</b>চিহ্নিত</div>
              </div>
              {total - done > 0 && <div className="mq-warn">{bn(total - done)}টি প্রশ্নের উত্তর দেওয়া হয়নি।</div>}
              {mkN > 0 && <div className="mq-warn">{bn(mkN)}টি প্রশ্নে "পরে দেখব" চিহ্ন আছে।</div>}
              <p style={{ margin: "0 0 14px", lineHeight: 1.7 }}>বাকি সময়: <b>{mmss(left)}</b>। জমা দেওয়ার পর আর বদলানো যাবে না।</p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button className="mq-btn d" disabled={busy} onClick={submit}>{busy ? "জমা হচ্ছে..." : "হ্যাঁ, জমা দিন"}</button>
                <button className="mq-btn o" disabled={busy} onClick={() => setConfirm(false)}>না, ফিরে যান</button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  if (view === "result" && result) {
    const r = result;
    const rv = (r.review || []).filter((x) => rvFilter === "all" || (rvFilter === "ok" && x.selected === x.correct) || (rvFilter === "wrong" && x.selected && x.selected !== x.correct) || (rvFilter === "none" && !x.selected));
    return wrap(
      <>
        <div className="panel">
          <div className="mq-hero">
            <Ring pct={r.percentage} />
            <div style={{ flex: 1, minWidth: 220 }}>
              <span className="mq-tag">{TYPE_LABEL[r.exam_type] || "পরীক্ষা"}</span>
              <h2 style={{ margin: "6px 0 2px", fontSize: 22 }}>{r.exam_title}</h2>
              <p style={{ margin: "0 0 10px", color: "#6B5863" }}>{r.candidate_name} · জমা: {fmtDT(r.submitted_at)}</p>
              <div style={{ fontSize: 30, fontWeight: 700, color: "#8A0053", lineHeight: 1.1 }}>{bn(r.obtained_marks)} <span style={{ fontSize: 18, color: "#6B5863", fontWeight: 500 }}>/ {bn(r.total_marks)} নম্বর</span></div>
              {r.passed !== null && <div style={{ display: "inline-block", marginTop: 10, padding: "6px 14px", borderRadius: 999, fontWeight: 700, background: r.passed ? "#E3F5E9" : "#FCE8E6", color: r.passed ? "#1B7F3B" : "#8C1D18" }}>{r.passed ? "উত্তীর্ণ" : "অনুত্তীর্ণ"}{r.pass_marks !== null ? ` (পাস নম্বর ${bn(r.pass_marks)})` : ""}</div>}
            </div>
          </div>
          <div className="mq-grid" style={{ marginTop: 18 }}>
            <div className="mq-stat"><b style={{ color: "#1B7F3B" }}>{bn(r.correct)}</b>সঠিক</div>
            <div className="mq-stat"><b style={{ color: "#B3261E" }}>{bn(r.wrong)}</b>ভুল</div>
            <div className="mq-stat"><b>{bn(r.unanswered)}</b>উত্তর দেননি</div>
            <div className="mq-stat"><b>{bn(r.total_questions)}</b>মোট প্রশ্ন</div>
            {r.negative_marking > 0 && <div className="mq-stat"><b>{bn(r.negative_deducted ?? 0)}</b>নেগেটিভে কাটা</div>}
            <div className="mq-stat"><b style={{ fontSize: 17 }}>{fmtDur(r.time_taken_seconds)}</b>সময় লেগেছে</div>
            {r.rank && r.participants ? <div className="mq-stat"><b>{bn(r.rank)}/{bn(r.participants)}</b>অবস্থান</div> : null}
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
            <button className="mq-btn" onClick={() => { setResult(null); loadList(); }}>আরও পরীক্ষা দিন</button>
            <button className="mq-btn o" onClick={() => window.print()}>প্রিন্ট / PDF</button>
          </div>
        </div>
        {err && <div className="mq-err">{err}</div>}

        {r.breakdown && r.breakdown.length > 0 && (
          <div className="panel" style={{ marginTop: 14 }}>
            <h3 style={{ margin: "0 0 12px", fontSize: 21 }}>বিষয়ভিত্তিক বিশ্লেষণ</h3>
            {r.breakdown.map((b) => {
              const t = b.total || 1;
              const pc = Math.round((b.correct / t) * 100);
              return (
                <div key={b.subject} className="mq-sb">
                  <div className="t"><b>{b.subject}</b><span>{bn(b.correct)}/{bn(b.total)} সঠিক · <b style={{ color: pc >= 60 ? "#1B7F3B" : pc >= 40 ? "#8A4B00" : "#B3261E" }}>{bn(pc)}%</b></span></div>
                  <div className="tr" aria-hidden="true"><i style={{ width: `${(b.correct / t) * 100}%`, background: "#1B7F3B" }} /><i style={{ width: `${(b.wrong / t) * 100}%`, background: "#B3261E" }} /><i style={{ width: `${(b.unanswered / t) * 100}%`, background: "#D9C9D3" }} /></div>
                </div>
              );
            })}
            <p style={{ margin: "6px 0 0", fontSize: 13, color: "#6B5863" }}>সবুজ = সঠিক · লাল = ভুল · ধূসর = উত্তর দেননি। যে বিষয়ে শতকরা কম, সেখানে আরও অনুশীলন করুন।</p>
          </div>
        )}

        {r.review_available && r.review && (
          <div className="panel" style={{ marginTop: 14 }}>
            <h3 style={{ margin: "0 0 12px", fontSize: 21 }}>উত্তর ও ব্যাখ্যা</h3>
            <div className="mq-chips">
              {([["all", "সব"], ["wrong", "ভুল"], ["none", "উত্তর দেননি"], ["ok", "সঠিক"]] as const).map(([k, l]) => <button key={k} className={rvFilter === k ? "mq-chip on" : "mq-chip"} onClick={() => setRvFilter(k)}>{l}</button>)}
            </div>
            {rv.length === 0 && <p style={{ color: "#6B5863" }}>এই ধরনের কোনো প্রশ্ন নেই।</p>}
            {rv.map((x) => {
              const i = (r.review || []).indexOf(x);
              return (
                <div key={x.id} style={{ marginBottom: 20 }}>
                  <p style={{ margin: "0 0 8px", fontWeight: 600, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{bn(i + 1)}. {x.question}</p>
                  {KEYS.map((k) => {
                    const isC = x.correct === k, isS = x.selected === k;
                    return <div key={k} className={isC ? "mq-opt ok" : isS ? "mq-opt no" : "mq-opt"} style={{ cursor: "default", minHeight: 0, padding: "10px 14px" }}><span className="mq-key">{k}</span><span style={{ flex: 1 }}>{(x as any)[k.toLowerCase()]}</span>{isC && <b style={{ color: "#1B7F3B" }}>সঠিক</b>}{isS && !isC && <b style={{ color: "#B3261E" }}>আপনার উত্তর</b>}</div>;
                  })}
                  {!x.selected && <p style={{ margin: "2px 0 0", fontSize: 14, color: "#6B5863" }}>আপনি এই প্রশ্নের উত্তর দেননি।</p>}
                  {x.explanation && <p style={{ margin: "4px 0 0", color: "#4B3A45", lineHeight: 1.7, background: "#FDF4F9", padding: "10px 12px", borderRadius: 10 }}>ব্যাখ্যা: {x.explanation}</p>}
                </div>
              );
            })}
          </div>
        )}
        {!r.review_available && <p style={{ color: "#6B5863", marginTop: 14 }}>এই পরীক্ষায় সঠিক উত্তর ও ব্যাখ্যা এখন দেখানো হচ্ছে না। নির্ধারিত সময়ের পর দেখা যেতে পারে।</p>}
      </>
    );
  }
  return null;
}
