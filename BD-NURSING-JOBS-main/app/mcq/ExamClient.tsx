"use client";
import { useEffect, useRef, useState } from "react";
import { rpc, errText, bn, fmtDT } from "../lib/mcq";

type ExamInfo = { id: number; title: string; subject: string | null; description: string | null; duration_minutes: number; negative_marking: number; pass_marks: number | null; starts_at: string | null; ends_at: string | null; question_count: number; total_marks: number };
type Q = { id: number; question: string; a: string; b: string; c: string; d: string; marks: number };
type Session = { status: "in_progress"; attempt_id: string; token: string; candidate_name: string; deadline: string; server_now: string; answers: Record<string, string>; exam: { title: string; negative_marking: number }; questions: Q[] };
type Review = { id: number; question: string; a: string; b: string; c: string; d: string; correct: string; selected: string | null; explanation: string | null };
type Result = { status: "submitted"; attempt_id: string; candidate_name: string; exam_title: string; total_questions: number; correct: number; wrong: number; unanswered: number; total_marks: number; obtained_marks: number; percentage: number; passed: boolean | null; pass_marks: number | null; submitted_at: string; review_available: boolean; review: Review[] | null };
type Hist = { id: string; token: string; title: string; at: string };

const CSS = `
.mq-in{width:100%;min-height:50px;border:1px solid #E0CCD8;border-radius:12px;padding:0 14px;font:inherit;font-size:17px;background:#fff;color:#2A1E27}
.mq-in:focus{outline:2px solid #B0006D;outline-offset:1px}
.mq-lab{display:flex;flex-direction:column;gap:5px;font-weight:600;font-size:15px}
.mq-lab small{font-weight:400;color:#6B5863}
.mq-bar{position:sticky;top:72px;z-index:20;background:#fff;border:1px solid #EBDDE6;border-radius:14px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;box-shadow:0 4px 14px rgba(61,10,42,.08)}
.mq-timer{font-size:24px;font-weight:700;color:#8A0053;font-variant-numeric:tabular-nums}
.mq-timer.low{color:#B3261E}
.mq-opt{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;padding:14px 16px;border:1.5px solid #E0CCD8;border-radius:14px;background:#fff;font:inherit;font-size:17px;line-height:1.5;cursor:pointer;margin-bottom:10px;min-height:56px;color:#2A1E27}
.mq-opt.on{border-color:#B0006D;background:#FDE7F2}
.mq-opt.ok{border-color:#1B7F3B;background:#E3F5E9;cursor:default}
.mq-opt.no{border-color:#B3261E;background:#FCE8E6;cursor:default}
.mq-key{flex:0 0 30px;height:30px;border-radius:50%;border:1.5px solid #B0006D;color:#B0006D;font-weight:700;display:flex;align-items:center;justify-content:center;background:#fff}
.mq-opt.on .mq-key{background:#B0006D;color:#fff}
.mq-pal{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:8px}
.mq-n{height:44px;border-radius:10px;border:1.5px solid #E0CCD8;background:#fff;font:inherit;font-weight:600;cursor:pointer;color:#2A1E27}
.mq-n.ans{background:#B0006D;color:#fff;border-color:#B0006D}
.mq-n.cur{outline:3px solid #FFC21A;outline-offset:1px}
.mq-btn{min-height:50px;padding:0 24px;border-radius:12px;border:0;background:#B0006D;color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer}
.mq-btn:disabled{opacity:.55;cursor:default}
.mq-btn.o{background:#fff;color:#B0006D;border:1.5px solid #B0006D}
.mq-btn.d{background:#8E0058}
.mq-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}
.mq-stat{background:#FDF4F9;border-radius:14px;padding:12px;text-align:center}
.mq-stat b{display:block;font-size:26px;color:#8A0053}
.mq-err{background:#FCE8E6;color:#8C1D18;border-radius:12px;padding:12px 14px;margin:10px 0}
`;

const KEYS = ["A", "B", "C", "D"] as const;
const lsGet = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k: string, v: string | null) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };
const mmss = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const p = (n: number) => n.toLocaleString("bn-BD", { minimumIntegerDigits: 2, useGrouping: false });
  return `${p(Math.floor(s / 60))}:${p(s % 60)}`;
};

export default function ExamClient() {
  const [view, setView] = useState<"loading" | "list" | "register" | "exam" | "result">("loading");
  const [exams, setExams] = useState<ExamInfo[]>([]);
  const [sel, setSel] = useState<ExamInfo | null>(null);
  const [form, setForm] = useState({ name: "", mobile: "", email: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [ses, setSes] = useState<Session | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [idx, setIdx] = useState(0);
  const [left, setLeft] = useState(0);
  const [confirm, setConfirm] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [hist, setHist] = useState<Hist[]>([]);
  const offset = useRef(0);
  const deadlineMs = useRef(0);
  const submitting = useRef(false);
  const lastTry = useRef(0);
  const ansRef = useRef<Record<string, string>>({});
  const saveTimer = useRef<any>(null);
  const sesRef = useRef<Session | null>(null);

  function loadHist() {
    try { setHist(JSON.parse(lsGet("bnj_mcq_history") || "[]")); } catch { setHist([]); }
  }

  async function loadList() {
    setErr("");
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
    setSes(d); setAnswers(d.answers || {}); setIdx(0); setConfirm(false); setErr("");
    lsSet("bnj_mcq_active", JSON.stringify({ id: d.attempt_id, token: d.token }));
    setView("exam");
  }

  function finish(r: Result, token?: string) {
    lsSet("bnj_mcq_active", null);
    if (token) {
      let h: Hist[] = [];
      try { h = JSON.parse(lsGet("bnj_mcq_history") || "[]"); } catch {}
      if (!h.find((x) => x.id === r.attempt_id)) {
        h.unshift({ id: r.attempt_id, token, title: r.exam_title, at: r.submitted_at });
        lsSet("bnj_mcq_history", JSON.stringify(h.slice(0, 30)));
      }
    }
    loadHist();
    setResult(r); setView("result");
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  }

  useEffect(() => {
    loadHist();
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

  async function start() {
    if (!sel) return;
    setErr("");
    if (form.name.trim().length < 2) return setErr("আপনার পুরো নাম লিখুন।");
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(form.mobile.replace(/[\s-]/g, "").replace(/[০-৯]/g, (c) => String("০১২৩৪৫৬৭৮৯".indexOf(c))))) return setErr("সঠিক মোবাইল নম্বর দিন (যেমন 01XXXXXXXXX)।");
    setBusy(true);
    try {
      const d = await rpc<Session>("start_mcq_exam", { p_exam_id: sel.id, p_name: form.name, p_mobile: form.mobile, p_email: form.email || null });
      begin(d);
    } catch (e) { setErr(errText(e)); }
    setBusy(false);
  }

  function pick(qid: number, key: string) {
    const next = { ...ansRef.current, [String(qid)]: key };
    ansRef.current = next;
    setAnswers(next);
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      const s = sesRef.current;
      if (s) rpc("save_mcq_answers", { p_attempt: s.attempt_id, p_token: s.token, p_answers: ansRef.current }).catch(() => {});
    }, 600);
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
    return () => clearInterval(t);
    // eslint-disable-next-line
  }, [view]);

  async function openHist(h: Hist) {
    setErr(""); setBusy(true);
    try {
      const r = await rpc<Result>("get_mcq_result", { p_attempt: h.id, p_token: h.token });
      setResult(r); setView("result"); window.scrollTo({ top: 0 });
    } catch (e) { setErr(errText(e)); }
    setBusy(false);
  }

  const wrap = (c: React.ReactNode) => (<><style>{CSS}</style>{c}</>);

  if (view === "loading") return wrap(<div className="panel" style={{ textAlign: "center", color: "#6B5863" }}>লোড হচ্ছে...</div>);

  if (view === "list") {
    return wrap(
      <>
        {err && <div className="mq-err">{err}</div>}
        {exams.length === 0 && !err && <div className="panel" style={{ textAlign: "center", color: "#6B5863" }}>এখন কোনো পরীক্ষা চালু নেই। শীঘ্রই নতুন পরীক্ষা আসছে।</div>}
        <div className="cgrid">
          {exams.map((e) => {
            const upcoming = e.starts_at && new Date(e.starts_at).getTime() > Date.now();
            return (
              <div key={e.id} className="scard">
                <h3>{e.title}</h3>
                {e.subject && <span className="tg">{e.subject}</span>}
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
            <p style={{ margin: "0 0 8px", color: "#6B5863", fontSize: 14 }}>এই ফোনে দেওয়া পরীক্ষাগুলোর ফলাফল। অন্য ডিভাইসে দেখা যাবে না।</p>
            {hist.map((h) => (
              <button key={h.id} className="rw" style={{ width: "100%", background: "none", border: 0, borderBottom: "1px solid #F1E6ED", font: "inherit", textAlign: "left", cursor: "pointer" }} onClick={() => openHist(h)}>
                <span>{h.title}</span><span className="mu">{fmtDT(h.at)}</span>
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
        <h2 style={{ margin: "0 0 4px", fontSize: 22 }}>{sel.title}</h2>
        <p style={{ margin: "0 0 14px", color: "#4B3A45" }}>{bn(sel.question_count)}টি প্রশ্ন · {bn(sel.total_marks)} নম্বর · {bn(sel.duration_minutes)} মিনিট{sel.negative_marking > 0 ? ` · প্রতি ভুল উত্তরে প্রশ্নের নম্বরের ${bn(sel.negative_marking)} অংশ কাটা যাবে` : ""}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <label className="mq-lab">পুরো নাম *<input className="mq-in" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" /></label>
          <label className="mq-lab">মোবাইল নম্বর *<input className="mq-in" inputMode="tel" placeholder="01XXXXXXXXX" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} autoComplete="tel" /></label>
          <label className="mq-lab">ইমেইল (ঐচ্ছিক)<input className="mq-in" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" /></label>
        </div>
        <p style={{ fontSize: 14, color: "#6B5863", lineHeight: 1.6 }}>আপনার তথ্য শুধু পরীক্ষার ফল ও মেধা তালিকার জন্য ব্যবহার হবে, প্রকাশ্যে দেখানো হবে না। শুরু করলেই সময় গণনা শুরু হবে। পাতা রিফ্রেশ করলেও সময় থামবে না।</p>
        {err && <div className="mq-err">{err}</div>}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="mq-btn" disabled={busy} onClick={start}>{busy ? "অপেক্ষা করুন..." : "পরীক্ষা শুরু করুন"}</button>
          <button className="mq-btn o" onClick={() => setView("list")}>ফিরে যান</button>
        </div>
      </div>
    );
  }

  if (view === "exam" && ses) {
    const q = ses.questions[idx];
    const total = ses.questions.length;
    const done = ses.questions.filter((x) => answers[String(x.id)]).length;
    const cur = answers[String(q.id)];
    return wrap(
      <>
        <div className="mq-bar">
          <div style={{ fontSize: 14, lineHeight: 1.4 }}><b>{ses.exam.title}</b><br />উত্তর দিয়েছেন {bn(done)} · বাকি {bn(total - done)} · মোট {bn(total)}</div>
          <div className={left < 60000 ? "mq-timer low" : "mq-timer"}>{mmss(left)}</div>
        </div>
        <div className="panel" style={{ marginTop: 14 }}>
          <p style={{ margin: "0 0 4px", color: "#6B5863", fontSize: 14 }}>প্রশ্ন {bn(idx + 1)} / {bn(total)} · {bn(q.marks)} নম্বর</p>
          <p style={{ margin: "0 0 16px", fontSize: 20, lineHeight: 1.6, fontWeight: 600, whiteSpace: "pre-wrap" }}>{q.question}</p>
          {KEYS.map((k) => (
            <button key={k} className={cur === k ? "mq-opt on" : "mq-opt"} onClick={() => pick(q.id, k)}>
              <span className="mq-key">{k}</span><span style={{ flex: 1 }}>{(q as any)[k.toLowerCase()]}</span>
            </button>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginTop: 8 }}>
            <button className="mq-btn o" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>← আগের</button>
            {idx < total - 1 ? <button className="mq-btn" onClick={() => setIdx(idx + 1)}>পরের →</button> : <button className="mq-btn d" onClick={() => setConfirm(true)}>জমা দিন</button>}
          </div>
        </div>
        <div className="panel" style={{ marginTop: 14 }}>
          <p style={{ margin: "0 0 10px", fontWeight: 600 }}>প্রশ্নের তালিকা <span style={{ fontWeight: 400, color: "#6B5863", fontSize: 14 }}>(গোলাপি = উত্তর দেওয়া)</span></p>
          <div className="mq-pal">
            {ses.questions.map((x, i) => (
              <button key={x.id} className={`mq-n${answers[String(x.id)] ? " ans" : ""}${i === idx ? " cur" : ""}`} onClick={() => setIdx(i)}>{bn(i + 1)}</button>
            ))}
          </div>
          <button className="mq-btn d" style={{ marginTop: 16, width: "100%" }} onClick={() => setConfirm(true)}>পরীক্ষা জমা দিন</button>
        </div>
        {err && <div className="mq-err">{err}</div>}
        {confirm && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(42,30,39,.55)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <div className="panel" style={{ maxWidth: 420, width: "100%" }}>
              <h3 style={{ margin: "0 0 8px", fontSize: 21 }}>জমা দিতে চান?</h3>
              <p style={{ margin: "0 0 14px", lineHeight: 1.7 }}>আপনি {bn(done)}টি প্রশ্নের উত্তর দিয়েছেন{total - done > 0 ? `, ${bn(total - done)}টি বাকি আছে` : ""}। জমা দেওয়ার পর আর বদলানো যাবে না।</p>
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
    return wrap(
      <>
        <div className="panel">
          <h2 style={{ margin: "0 0 2px", fontSize: 22 }}>{r.exam_title}</h2>
          <p style={{ margin: "0 0 14px", color: "#6B5863" }}>{r.candidate_name} · জমা: {fmtDT(r.submitted_at)}</p>
          {r.passed !== null && <div style={{ padding: "10px 14px", borderRadius: 12, marginBottom: 14, fontWeight: 700, background: r.passed ? "#E3F5E9" : "#FCE8E6", color: r.passed ? "#1B7F3B" : "#8C1D18" }}>{r.passed ? "উত্তীর্ণ" : "অনুত্তীর্ণ"}{r.pass_marks !== null ? ` (পাস নম্বর ${bn(r.pass_marks)})` : ""}</div>}
          <div className="mq-grid">
            <div className="mq-stat"><b>{bn(r.obtained_marks)} / {bn(r.total_marks)}</b>প্রাপ্ত নম্বর</div>
            <div className="mq-stat"><b>{bn(r.percentage)}%</b>শতকরা</div>
            <div className="mq-stat"><b>{bn(r.correct)}</b>সঠিক</div>
            <div className="mq-stat"><b>{bn(r.wrong)}</b>ভুল</div>
            <div className="mq-stat"><b>{bn(r.unanswered)}</b>উত্তর দেননি</div>
            <div className="mq-stat"><b>{bn(r.total_questions)}</b>মোট প্রশ্ন</div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
            <button className="mq-btn" onClick={() => { setResult(null); loadList(); }}>আরও পরীক্ষা দিন</button>
          </div>
        </div>
        {err && <div className="mq-err">{err}</div>}
        {r.review_available && r.review && (
          <div className="panel" style={{ marginTop: 14 }}>
            <h3 style={{ margin: "0 0 12px", fontSize: 21 }}>উত্তর ও ব্যাখ্যা</h3>
            {r.review.map((x, i) => (
              <div key={x.id} style={{ marginBottom: 20 }}>
                <p style={{ margin: "0 0 8px", fontWeight: 600, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{bn(i + 1)}. {x.question}</p>
                {KEYS.map((k) => {
                  const isC = x.correct === k, isS = x.selected === k;
                  return <div key={k} className={isC ? "mq-opt ok" : isS ? "mq-opt no" : "mq-opt"} style={{ cursor: "default", minHeight: 0, padding: "10px 14px" }}><span className="mq-key">{k}</span><span style={{ flex: 1 }}>{(x as any)[k.toLowerCase()]}</span>{isC && <b style={{ color: "#1B7F3B" }}>সঠিক</b>}{isS && !isC && <b style={{ color: "#B3261E" }}>আপনার উত্তর</b>}</div>;
                })}
                {x.explanation && <p style={{ margin: "4px 0 0", color: "#4B3A45", lineHeight: 1.7, background: "#FDF4F9", padding: "10px 12px", borderRadius: 10 }}>ব্যাখ্যা: {x.explanation}</p>}
              </div>
            ))}
          </div>
        )}
        {!r.review_available && <p style={{ color: "#6B5863", marginTop: 14 }}>সঠিক উত্তর ও ব্যাখ্যা পরীক্ষার সময় শেষ হওয়ার পর দেখা যাবে।</p>}
      </>
    );
  }
  return null;
}
