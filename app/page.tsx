import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "./components/SiteShell";
import Icon from "./components/icons";
import { sbGet, fmtDate, type Row } from "./lib/supabase";
import type { Job } from "./jobs/data";

export const metadata: Metadata = {
  title: "BD Nursing Jobs",
  description: "বাংলাদেশের নার্সিং ও হেলথকেয়ার পেশাজীবীদের জন্য তথ্যভিত্তিক প্ল্যাটফর্ম।",
};

const tiles = [
  { icon: "job", href: "/jobs", t: "চাকরি", d: "সরকারি ও বেসরকারি" },
  { icon: "cv", href: "/cv-service", t: "CV তৈরি", d: "CV, কভার লেটার, আবেদন" },
  { icon: "news", href: "/news", t: "নিউজ", d: "নার্সিং ও স্বাস্থ্য" },
  { icon: "res", href: "/results", t: "রেজাল্ট", d: "ফলাফল দেখুন" },
  { icon: "mcq", href: "/mcq", t: "ফ্রি MCQ পরীক্ষা", d: "বিনামূল্যে প্রস্তুতি" },
  { icon: "art", href: "/articles", t: "আর্টিকেল", d: "শিক্ষা ও পেশাগত তথ্য" },
];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [jobs, news, results] = await Promise.all([
    sbGet<Job>("jobs", "order=created_at.desc&limit=4"),
    sbGet<Row>("news", "order=created_at.desc&limit=4"),
    sbGet<Row>("results", "order=created_at.desc&limit=4"),
  ]);
  return (
    <SiteShell>
      <section style={{ position: "relative", overflow: "hidden", background: "#4A0029", color: "#fff", padding: "72px 0 150px" }}>
        <div style={{ position: "absolute", right: -120, top: -160, width: 460, height: 460, borderRadius: "50%", background: "#650039" }} />
        <div style={{ position: "absolute", left: -100, bottom: -200, width: 380, height: 380, borderRadius: "50%", background: "#5A0033" }} />
        <div className="wrap" style={{ position: "relative", textAlign: "center" }}>
          <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: 999, background: "#6E0A44", fontSize: 15, marginBottom: 20 }}>বাংলাদেশের নার্সদের নিজস্ব প্ল্যাটফর্ম</div>
          <h1 className="h1" style={{ margin: "0 auto 16px", maxWidth: 820, fontSize: 50, lineHeight: 1.25 }}>আপনার নার্সিং ক্যারিয়ারের পরের ধাপ এখানেই</h1>
          <p style={{ margin: "0 auto 32px", maxWidth: 620, fontSize: 19, lineHeight: 1.65, color: "#F3D9E8" }}>নিয়োগ বিজ্ঞপ্তি, রেজাল্ট, প্রস্তুতি ও CV সেবা, সব এক জায়গায়।</p>
          <form action="/jobs" className="srch" style={{ display: "flex", gap: 10, maxWidth: 720, margin: "0 auto", background: "#fff", padding: 10, borderRadius: 16 }}>
            <label htmlFor="q" style={{ position: "absolute", left: -9999 }}>খুঁজুন</label>
            <input id="q" placeholder="পদ, হাসপাতাল বা জেলা লিখুন" style={{ flex: 1, minHeight: 52, padding: "0 16px", border: 0, font: "inherit", fontSize: 17, color: "#2A1E27", outline: "none", minWidth: 0 }} />
            <button type="submit" style={{ minHeight: 52, padding: "0 36px", background: "#B0006D", color: "#fff", border: 0, borderRadius: 10, font: "inherit", fontSize: 17, fontWeight: 700, cursor: "pointer" }}>খুঁজুন</button>
          </form>
        </div>
      </section>

      <section className="wrap" style={{ marginTop: -90, position: "relative" }}>
        <div className="tiles">
          {tiles.map((x) => (
            <Link key={x.href} href={x.href} className="tile">
              <span className="ico"><Icon name={x.icon} /></span>
              <span className="tt">{x.t}</span>
              <span className="td">{x.d}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 64 }}>
        <div className="sh"><h2>সর্বশেষ নিয়োগ বিজ্ঞপ্তি</h2><Link href="/jobs">সব দেখুন →</Link></div>
        {jobs.map((j) => (
          <Link key={j.id} href={`/jobs/${j.id}`} className="job">
            <span className="lg">{j.title[0]}</span>
            <span className="jm"><span className="jt">{j.title}</span><span className="jo">{j.org}{j.district ? ` · ${j.district}` : ""}</span></span>
            <span className="jr"><span className="tg">{j.type}</span><span className="dl">শেষ: {fmtDate(j.deadline)}</span></span>
          </Link>
        ))}
        {jobs.length === 0 && <div className="panel" style={{ textAlign: "center", color: "#6B5863" }}>শীঘ্রই নতুন বিজ্ঞপ্তি আসছে।</div>}
      </section>

      <section className="wrap" style={{ paddingTop: 40 }}>
        <div className="two" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div className="panel">
            <div className="sh"><h2>নিউজ</h2><Link href="/news">সব →</Link></div>
            {news.map((n) => <Link key={n.id} href={`/news/${n.id}`} className="rw"><span>{n.title}</span><span className="mu">{fmtDate(n.created_at)}</span></Link>)}
            {news.length === 0 && <p style={{ margin: 0, color: "#6B5863" }}>এখনো কিছু যোগ করা হয়নি।</p>}
          </div>
          <div className="panel">
            <div className="sh"><h2>রেজাল্ট</h2><Link href="/results">সব →</Link></div>
            {results.map((n) => <Link key={n.id} href={`/results/${n.id}`} className="rw"><span>{n.title}</span><span className="mu">{fmtDate(n.published_on ?? n.created_at)}</span></Link>)}
            {results.length === 0 && <p style={{ margin: 0, color: "#6B5863" }}>এখনো কিছু যোগ করা হয়নি।</p>}
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 56 }}>
        <div style={{ background: "#B0006D", color: "#fff", borderRadius: 24, padding: 44, display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ maxWidth: 620 }}>
            <h2 style={{ margin: "0 0 10px", fontSize: 30 }}>একটি নির্ভুল CV, ভালো সুযোগের প্রথম ধাপ</h2>
            <p style={{ margin: 0, lineHeight: 1.65, color: "#FBE4F1", fontSize: 18 }}>CV তৈরি, রিভিউ ও কভার লেটার, আমরা আপনার হয়ে করে দেব।</p>
          </div>
          <Link href="/cv-service" style={{ minHeight: 52, display: "flex", alignItems: "center", padding: "0 32px", background: "#fff", color: "#8A0053", borderRadius: 12, fontWeight: 700, fontSize: 17 }}>সার্ভিস দেখুন</Link>
        </div>
      </section>
    </SiteShell>
  );
}
