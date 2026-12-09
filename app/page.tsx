import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "./components/SiteShell";
import AdSlot from "./components/AdSlot";
import Icon from "./components/icons";
import Ico from "./components/xicons";
import { MARK_WHITE } from "./components/logoData";
import { sbGet, sbCount, fmtDate, type Row } from "./lib/supabase";
import type { Job } from "./jobs/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "BD Nursing Jobs | বাংলাদেশের নার্সদের চাকরি ও ক্যারিয়ার প্ল্যাটফর্ম",
  description: "সরকারি ও বেসরকারি নার্সিং চাকরির বিজ্ঞপ্তি, রেজাল্ট, নিউজ, CV তৈরি ও MCQ প্রস্তুতি এক জায়গায়।",
};

const tiles = [
  { icon: "job", href: "/jobs", t: "চাকরি", d: "সকল চাকরির বিজ্ঞপ্তি" },
  { icon: "cv", href: "/cv-service", t: "CV তৈরি", d: "প্রফেশনাল CV তৈরি করুন" },
  { icon: "news", href: "/news", t: "নিউজ", d: "নতুন খবর ও আপডেট" },
  { icon: "res", href: "/results", t: "রেজাল্ট", d: "পরীক্ষার ফলাফল দেখুন" },
  { icon: "mcq", href: "/mcq", t: "MCQ পরীক্ষা", d: "বিনামূল্যে প্রস্তুতি নিন" },
  { icon: "art", href: "/articles", t: "আর্টিকেল", d: "শিক্ষা ও পেশাগত তথ্য" },
];

const services = [
  "চাকরির বিজ্ঞপ্তি ও আবেদন সহায়তা",
  "প্রফেশনাল CV ও কভার লেটার",
  "MCQ প্রস্তুতি (শীঘ্রই আসছে)",
  "নার্সিং শিক্ষা ও ক্যারিয়ার আর্টিকেল",
];

export default async function HomePage() {
  const [jobs, news, nJobs, nRes, nNews, nArt] = await Promise.all([
    sbGet<Job>("jobs", "order=created_at.desc&limit=3"),
    sbGet<Row>("news", "order=created_at.desc&limit=5"),
    sbCount("jobs"), sbCount("results"), sbCount("news"), sbCount("articles"),
  ]);
  const bn = (n: number) => n.toLocaleString("bn-BD");
  const stats = [
    { n: nJobs, l: "চাকরির বিজ্ঞপ্তি" },
    { n: nRes, l: "রেজাল্ট" },
    { n: nNews, l: "নিউজ" },
    { n: nArt, l: "আর্টিকেল" },
  ];
  const top = news[0];

  return (
    <SiteShell ad={false}>
      <section className="xhero">
        <div className="c1" /><div className="c2" />
        <div className="wrap xhgrid">
          <div>
            <span className="xpill">বাংলাদেশের নার্সদের জন্য নির্ভরযোগ্য প্ল্যাটফর্ম</span>
            <h1>আপনার নার্সিং ক্যারিয়ারের সঠিক পথচলার সঙ্গী <span className="gold">BD Nursing Jobs</span></h1>
            <p className="xsub">চাকরি খুঁজুন &nbsp;|&nbsp; CV তৈরি করুন &nbsp;|&nbsp; সর্বশেষ খবর জানুন</p>
            <form action="/jobs" method="get" className="xhs">
              <label htmlFor="hq" style={{ position: "absolute", left: -9999 }}>খুঁজুন</label>
              <input id="hq" name="q" placeholder="যেমন: স্টাফ নার্স, সরকারি চাকরি..." />
              <button type="submit">খুঁজুন</button>
            </form>
          </div>
          <div className="xart">
            <div className="ring"><img src={MARK_WHITE} alt="" /></div>
            <p>স্বপ্ন দেখুন...<br />সফল হোন...</p>
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="xfeat">
          {tiles.map((x) => (
            <Link key={x.href} href={x.href} className="xf">
              <span className="ic"><Icon name={x.icon} /></span>
              <span className="t">{x.t}</span>
              <span className="d">{x.d}</span>
              <span className="go"><Ico name="arrow" size={16} /></span>
            </Link>
          ))}
        </div>
      </section>

      <div className="wrap" style={{ padding: "28px 24px 0" }}><AdSlot /></div>

      <section className="wrap" style={{ paddingTop: 28 }}>
        <div className="xg2">
          <div>
            <div className="xph"><span style={{ display: "flex", gap: 10, alignItems: "center" }}><Ico name="star" size={22} />সর্বশেষ চাকরি</span><Link href="/jobs">সকল চাকরি দেখুন →</Link></div>
            <div className="xpb">
              {jobs.map((j) => (
                <Link key={j.id} href={`/jobs/${j.id}`} className="job">
                  <span className="lg">{j.title[0]}</span>
                  <span className="jm"><span className="jt">{j.title}</span><span className="jo">{j.org}{j.district ? ` · ${j.district}` : ""}</span></span>
                  <span className="jr"><span className="xdl">আবেদনের শেষ তারিখ:<br /><b>{fmtDate(j.deadline)}</b></span></span>
                </Link>
              ))}
              {jobs.length === 0 && <p style={{ textAlign: "center", color: "#6B5863" }}>শীঘ্রই নতুন বিজ্ঞপ্তি আসছে।</p>}
              <div style={{ textAlign: "center", marginTop: 8 }}><Link href="/jobs" className="xmore">আরও চাকরি দেখুন <Ico name="arrow" size={18} /></Link></div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div className="xcard">
              <h3><Ico name="mega" size={22} />নতুন আপডেট</h3>
              {news.map((n) => (
                <Link key={n.id} href={`/news/${n.id}`} className="xli"><i /><span>{n.title}</span></Link>
              ))}
              {news.length === 0 && <p style={{ margin: 0, color: "#6B5863" }}>শীঘ্রই নতুন আপডেট আসছে।</p>}
            </div>
            <div className="xcv">
              <span style={{ flex: "0 0 52px", height: 52, borderRadius: 14, background: "rgba(255,255,255,.18)", display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name="doc" size={28} /></span>
              <div style={{ flex: 1, minWidth: 180 }}>
                <div className="big">প্রফেশনাল CV তৈরি করুন</div>
                <Link href="/cv-service" className="xgold">এখনই করুন →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {nJobs + nRes + nNews + nArt > 0 && (
        <section className="wrap" style={{ paddingTop: 28 }}>
          <div className="xstats">
            {stats.map((s) => (<div key={s.l}><b>{bn(s.n)}</b><span>{s.l}</span></div>))}
          </div>
        </section>
      )}

      <section className="wrap" style={{ paddingTop: 28 }}>
        <div className="xg2">
          <div>
            <div className="xph"><span style={{ display: "flex", gap: 10, alignItems: "center" }}><Ico name="doc" size={22} />সর্বশেষ নিউজ</span><Link href="/news">সকল নিউজ দেখুন →</Link></div>
            <div className="xpb">
              {top ? (
                <>
                  <Link href={`/news/${top.id}`} style={{ display: "block", padding: "6px 0 14px", borderBottom: "1px solid #F1E6ED" }}>
                    <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.45 }}>{top.title}</div>
                    <div className="mu" style={{ margin: "6px 0" }}>{fmtDate(top.created_at)}</div>
                    {top.summary && <p style={{ margin: 0, color: "#4B3A45", lineHeight: 1.7 }}>{top.summary}</p>}
                  </Link>
                  {news.slice(1, 4).map((n) => (
                    <Link key={n.id} href={`/news/${n.id}`} className="rw"><span>{n.title}</span><span className="mu">{fmtDate(n.created_at)}</span></Link>
                  ))}
                </>
              ) : <p style={{ textAlign: "center", color: "#6B5863" }}>শীঘ্রই নিউজ যোগ হবে।</p>}
            </div>
          </div>
          <div className="xcard" style={{ background: "#FCEFF7" }}>
            <h3>আমাদের সেবা সমূহ</h3>
            {services.map((s) => (
              <div key={s} className="xchk"><span className="ck"><Ico name="check" size={14} stroke={3} /></span><span>{s}</span></div>
            ))}
            <p style={{ margin: "14px 0 0", color: "#8A0053", fontWeight: 600 }}>একসাথে গড়ি সফলতার পথচলা...</p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
