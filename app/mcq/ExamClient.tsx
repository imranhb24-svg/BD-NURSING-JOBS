"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { sbKey, sbUrl } from "../lib/supabase";

type Exam = { id: string; title: string; description: string | null; duration_minutes: number; marks_per_question: number; negative_mark: number };
type Question = { id: string; question_text: string; options: { key: string; text: string }[] };
type Session = { attempt_id: string; title: string; duration_minutes: number; marks_per_question: number; negative_mark: number; questions: Question[] };
type Result = { score: number; correct: number; wrong: number; unanswered: number; total: number; total_marks: number };

const css = `
.mcq{max-width:900px;margin:0 auto;padding:24px 18px 60px;color:#30232c;font-family:inherit}
.mcq-card{background:#fff;border:1px solid #eadde5;border-radius:18px;padding:22px;margin:14px 0;box-shadow:0 4px 18px #4a00290a}
.mcq-title{font-size:clamp(23px,4vw,32px);font-weight:800;color:#4a0029;margin:0 0 8px}
.mcq-muted{color:#766875;line-height:1.7}
.mcq-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-top:20px}
.mcq-exam{border:1px solid #eadde5;border-radius:16px;padding:18px;background:#fff}
.mcq-btn{border:0;border-radius:11px;padding:12px 18px;background:#a00060;color:#fff;font:inherit;font-weight:700;cursor:pointer}
.mcq-btn:disabled{opacity:.5;cursor:not-allowed}
.mcq-input{display:block;width:100%;border:1px solid #d9c9d3;border-radius:10px;padding:13px;margin:7px 0 14px;font:inherit;box-sizing:border-box}
.mcq-label{font-weight:700;display:block}
.mcq-option{display:flex;gap:10px;align-items:flex-start;padding:13px;border:1px solid #e6dce2;border-radius:12px;margin:9px 0;cursor:pointer}
.mcq-option.selected{border-color:#a00060;background:#fff5fa}
.mcq-top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center}
.mcq-progress{height:7px;background:#eee4ea;border-radius:9px;overflow:hidden;margin:14px 0}
.mcq-progress>span{display:block;height:100%;background:#a00060}
.mcq-nav{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
.mcq-nav button{border:1px solid #e5d7df;background:white;border-radius:9px;padding:8px 11px;font:inherit;cursor:pointer}
.mcq-nav button.current{background:#4a0029;color:#fff}
.mcq-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.mcq-stat{background:#fff5fa;border-radius:12px;padding:14px}
@media(max-width:520px){.mcq-card{padding:16px}.mcq-nav button{padding:7px 9px}}
`;

async function rpc<T>(name: string, body: Record<string, unknown>): Promise<T> {
  if (!sbUrl || !sbKey) throw new Error("ওয়েবসাইটের Supabase সংযোগ এখনো সেটআপ করা হয়নি।");
  const r = await fetch(`${sbUrl}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { apikey: sbKey, Authorization: `Bearer ${sbKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => null);
  if (!r.ok) throw new Error(data?.message || data?.hint || "অনুরোধ সম্পন্ন হয়নি।");
  return data as T;
}

export default function ExamClient() {
  const [exams,setExams]=useState<Exam[]>([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  const [selected,setSelected]=useState<Exam|null>(null);
  const [name,setName]=useState("");
  const [phone,setPhone]=useState("");
  const [session,setSession]=useState<Session|null>(null);
  const [answers,setAnswers]=useState<Record<string,string>>({});
  const [index,setIndex]=useState(0);
  const [seconds,setSeconds]=useState(0);
  const [result,setResult]=useState<Result|null>(null);
  const [busy,setBusy]=useState(false);
  const [startedAt,setStartedAt]=useState(0);

  useEffect(()=>{
    let active=true;
    async function load(){
      try{
        if(!sbUrl||!sbKey) throw new Error("পরীক্ষার ডেটাবেজ এখনো সংযুক্ত করা হয়নি।");
        const r=await fetch(`${sbUrl}/rest/v1/exams?select=id,title,description,duration_minutes,marks_per_question,negative_mark&is_published=eq.true&order=created_at.desc`,{headers:{apikey:sbKey,Authorization:`Bearer ${sbKey}`}});
        if(!r.ok) throw new Error("পরীক্ষার তালিকা লোড করা যায়নি।");
        const data=await r.json(); if(active)setExams(data);
      }catch(e){if(active)setError(e instanceof Error?e.message:"সমস্যা হয়েছে।");}
      finally{if(active)setLoading(false);}
    }
    load();return()=>{active=false;};
  },[]);

  useEffect(()=>{
    if(!session||result)return;
    const timer=window.setInterval(()=>setSeconds(s=>Math.max(0,s-1)),1000);
    return()=>window.clearInterval(timer);
  },[session,result]);

  useEffect(()=>{
    if(session&&seconds===0&&!result&&!busy) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[seconds,session,result,busy]);

  const current=session?.questions[index];
  const answered=useMemo(()=>Object.keys(answers).length,[answers]);
  const clock=`${Math.floor(seconds/60).toString().padStart(2,"0")}:${(seconds%60).toString().padStart(2,"0")}`;

  async function begin(){
    if(!selected)return;
    setBusy(true);setError("");
    try{
      const s=await rpc<Session>("start_mcq_exam",{p_exam_id:selected.id,p_candidate_name:name,p_candidate_phone:phone});
      setSession(s);setAnswers({});setIndex(0);setSeconds(s.duration_minutes*60);setStartedAt(Date.now());setResult(null);
    }catch(e){setError(e instanceof Error?e.message:"পরীক্ষা শুরু করা যায়নি।");}
    finally{setBusy(false);}
  }
  async function finish(){
    if(!session||busy||result)return;
    setBusy(true);
    try{
      const payload=Object.entries(answers).map(([question_id,selected_option])=>({question_id,selected_option}));
      const r=await rpc<Result>("submit_mcq_exam",{p_attempt_id:session.attempt_id,p_answers:payload,p_time_taken_seconds:Math.floor((Date.now()-startedAt)/1000)});
      setResult(r);
    }catch(e){setError(e instanceof Error?e.message:"উত্তর জমা দেওয়া যায়নি।");}
    finally{setBusy(false);}
  }
  function reset(){setSelected(null);setSession(null);setResult(null);setAnswers({});setError("");setSeconds(0);}

  return <><style>{css}</style><main className="mcq">
    <div className="mcq-top"><div><h1 className="mcq-title">অনলাইন MCQ পরীক্ষা</h1><p className="mcq-muted">BD Nursing Jobs-এর অনলাইন মডেল টেস্ট</p></div><Link href="/" style={{color:"#8d0054"}}>হোম পেজ</Link></div>
    {error&&<div className="mcq-card" role="alert" style={{borderColor:"#d66",color:"#9b2424"}}>{error}</div>}
    {loading?<p className="mcq-card">পরীক্ষার তালিকা লোড হচ্ছে...</p>:null}
    {!loading&&!session&&!result&&<>
      {selected? <section className="mcq-card">
        <button className="mcq-btn" style={{background:"#6e5b67"}} onClick={()=>setSelected(null)}>← পরীক্ষার তালিকা</button>
        <h2>{selected.title}</h2><p className="mcq-muted">{selected.description||"পরীক্ষা শুরু করার আগে নিজের তথ্য দিন।"}</p>
        <p>সময়: {selected.duration_minutes} মিনিট · প্রতি প্রশ্ন: {selected.marks_per_question} নম্বর · নেগেটিভ মার্কিং: {selected.negative_mark}</p>
        <label className="mcq-label">আপনার নাম<input className="mcq-input" value={name} onChange={e=>setName(e.target.value)} placeholder="সম্পূর্ণ নাম" /></label>
        <label className="mcq-label">মোবাইল নম্বর<input className="mcq-input" value={phone} onChange={e=>setPhone(e.target.value)} inputMode="tel" placeholder="01XXXXXXXXX" /></label>
        <button className="mcq-btn" disabled={busy||name.trim().length<2||phone.replace(/\D/g,"").length<10} onClick={begin}>{busy?"প্রস্তুত হচ্ছে...":"পরীক্ষা শুরু করুন"}</button>
      </section>:<><div className="mcq-grid">{exams.map(ex=><article className="mcq-exam" key={ex.id}><h2>{ex.title}</h2><p className="mcq-muted">{ex.description||"নার্সিং নিয়োগ পরীক্ষার প্রস্তুতি"}</p><p>সময় {ex.duration_minutes} মিনিট · {ex.marks_per_question} নম্বর/প্রশ্ন</p><button className="mcq-btn" onClick={()=>setSelected(ex)}>পরীক্ষা দিন</button></article>)}</div>{exams.length===0&&!error&&<div className="mcq-card"><h3>এখনো কোনো পরীক্ষা প্রকাশ করা হয়নি</h3><p className="mcq-muted">নতুন পরীক্ষা প্রকাশিত হলে এখানে দেখা যাবে।</p></div>}</>}
    </>}
    {session&&!result&&current&&<section className="mcq-card">
      <div className="mcq-top"><strong>{session.title}</strong><strong style={{color:seconds<60?"#b3261e":"#4a0029",fontSize:22}}>সময়: {clock}</strong></div>
      <div className="mcq-progress"><span style={{width:`${(answered/session.questions.length)*100}%`}}/></div>
      <p className="mcq-muted">প্রশ্ন {index+1} / {session.questions.length} · উত্তর দিয়েছেন {answered}টি</p>
      <h2 style={{fontSize:21,lineHeight:1.6}}>{current.question_text}</h2>
      {current.options.map(o=><label key={o.key} className={`mcq-option ${answers[current.id]===o.key?"selected":""}`}><input type="radio" name={current.id} checked={answers[current.id]===o.key} onChange={()=>setAnswers(a=>({...a,[current.id]:o.key}))}/><span><b>{o.key.toUpperCase()}.</b> {o.text}</span></label>)}
      <div className="mcq-top" style={{marginTop:18}}><button className="mcq-btn" style={{background:"#6e5b67"}} disabled={index===0} onClick={()=>setIndex(i=>i-1)}>আগের প্রশ্ন</button><span>{index+1} / {session.questions.length}</span>{index<session.questions.length-1?<button className="mcq-btn" onClick={()=>setIndex(i=>i+1)}>পরের প্রশ্ন</button>:<button className="mcq-btn" disabled={busy} onClick={()=>{if(window.confirm("আপনি কি পরীক্ষা জমা দিতে চান?"))finish();}}>পরীক্ষা জমা দিন</button>}</div>
      <div className="mcq-nav">{session.questions.map((q,i)=><button key={q.id} className={i===index?"current":""} onClick={()=>setIndex(i)} aria-label={`প্রশ্ন ${i+1}`}>{i+1}{answers[q.id]?" ✓":""}</button>)}</div>
    </section>}
    {result&&<section className="mcq-card"><h2 className="mcq-title">পরীক্ষার ফলাফল</h2><div className="mcq-stat"><small>আপনার প্রাপ্ত নম্বর</small><div style={{fontSize:36,fontWeight:800,color:"#a00060"}}>{result.score} / {result.total_marks}</div></div><div className="mcq-stats" style={{marginTop:12}}><div className="mcq-stat">সঠিক উত্তর <b>{result.correct}</b></div><div className="mcq-stat">ভুল উত্তর <b>{result.wrong}</b></div><div className="mcq-stat">উত্তর দেননি <b>{result.unanswered}</b></div><div className="mcq-stat">মোট প্রশ্ন <b>{result.total}</b></div></div><p className="mcq-muted">আপনার ফলাফল সংরক্ষণ করা হয়েছে।</p><button className="mcq-btn" onClick={reset}>অন্য পরীক্ষা দিন</button></section>}
  </main></>;
}
