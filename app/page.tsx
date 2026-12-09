import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BD Nursing Jobs",
  description: "বাংলাদেশের নার্সিং ও হেলথকেয়ার পেশাজীবীদের জন্য তথ্যভিত্তিক প্ল্যাটফর্ম।",
};

const css = `body{margin:0}
a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px;box-sizing:border-box}
.nav{display:flex;gap:28px;font-weight:500;font-size:17px}
.burger{display:none}
@media (max-width:800px){.nav{display:none}.burger{display:flex!important}.h1{font-size:32px!important}.srch{flex-direction:column}.two{grid-template-columns:1fr!important}}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:16px}
.tile{display:flex;flex-direction:column;gap:6px;background:#fff;border-radius:18px;padding:22px;box-shadow:0 10px 30px rgba(61,10,42,.12);transition:transform .2s}
.tile:hover{transform:translateY(-4px)}
.ico{width:52px;height:52px;border-radius:14px;background:#FBE4F1;color:#B0006D;display:flex;align-items:center;justify-content:center;margin-bottom:6px}
.tt{font-size:19px;font-weight:700;color:#2A1E27}
.td{font-size:14px;color:#6B5863}
.job{display:flex;align-items:center;gap:16px;background:#fff;border:1px solid #EBDDE6;border-radius:16px;padding:18px 20px;margin-bottom:12px}
.job:hover{border-color:#B0006D}
.lg{flex:0 0 52px;height:52px;border-radius:14px;background:#B0006D;color:#fff;font-weight:700;font-size:22px;display:flex;align-items:center;justify-content:center;overflow:hidden}
.jm{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}
.jt{font-size:19px;font-weight:700}
.jo{font-size:15px;color:#6B5863}
.jr{display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.tg{font-size:13px;font-weight:600;padding:3px 12px;border-radius:999px;background:#FBE4F1;color:#8A0053}
.dl{font-size:13px;color:#8A4B00}
.panel{background:#fff;border:1px solid #EBDDE6;border-radius:18px;padding:24px}
.rw{display:flex;justify-content:space-between;gap:12px;padding:14px 0;border-bottom:1px solid #F1E6ED}
.rw:last-child{border-bottom:0}
.mu{color:#6B5863;font-size:14px;white-space:nowrap}
.sh{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:16px}
.sh h2{margin:0;font-size:26px}
.sh a{color:#B0006D;font-weight:600}
.fl{display:flex;flex-direction:column;gap:12px;color:#F3D9E8}
.fh{font-weight:700;color:#fff;font-size:18px;margin-bottom:6px}`;

export default function HomePage() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <style>{css}</style>
      <div style={{fontFamily:"'Hind Siliguri',sans-serif",background:"#FBF7FA",color:"#2A1E27",minHeight:"100vh"}}>

<header style={{background:"#fff",borderBottom:"1px solid #EBDDE6"}}>
<div className="wrap" style={{display:"flex",alignItems:"center",justifyContent:"space-between",height:"84px"}}>
<a href="#" style={{display:"flex",alignItems:"center",gap:"12px"}} aria-label="BDNursingJobs হোম">
<svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="20" fill="none" stroke="#B0006D" strokeWidth="4"/><circle cx="23" cy="13" r="5" fill="#B0006D"/><path d="M13 33c0-6 4-10 10-10s10 4 10 10z" fill="#B0006D"/></svg>
<span style={{fontSize:"26px",fontWeight:"700",letterSpacing:"-0.5px",color:"#B0006D"}}>BDNURSINGJOBS</span>
</a>
<nav className="nav"><a href="#">চাকরি</a><a href="#">রেজাল্ট</a><a href="#">MCQ</a><a href="#">নিউজ</a><a href="#">আর্টিকেল</a><a href="#">CV সার্ভিস</a></nav>
<button className="burger" aria-label="মেনু খুলুন" style={{width:"52px",height:"52px",border:"1px solid #EBDDE6",borderRadius:"12px",background:"#fff",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M3 6h20M3 13h20M3 20h20" stroke="#B0006D" strokeWidth="2.5" strokeLinecap="round"/></svg>
</button>
</div>
</header>

<div className="wrap" style={{padding:"16px 24px"}}>
<div style={{minHeight:"90px",border:"1.5px dashed #D9B8CB",borderRadius:"12px",background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",color:"#6B5863",fontSize:"14px",textAlign:"center"}}>বিজ্ঞাপন · Google AdSense স্থান (৭২৮×৯০ / রেসপন্সিভ)</div>
</div>

<section style={{position:"relative",overflow:"hidden",background:"#4A0029",color:"#fff",padding:"72px 0 150px"}}>
<div style={{position:"absolute",right:"-120px",top:"-160px",width:"460px",height:"460px",borderRadius:"50%",background:"#650039"}}></div>
<div style={{position:"absolute",left:"-100px",bottom:"-200px",width:"380px",height:"380px",borderRadius:"50%",background:"#5A0033"}}></div>
<div className="wrap" style={{position:"relative",textAlign:"center"}}>
<div style={{display:"inline-block",padding:"6px 16px",borderRadius:"999px",background:"#6E0A44",fontSize:"15px",marginBottom:"20px"}}>বাংলাদেশের নার্সদের নিজস্ব প্ল্যাটফর্ম</div>
<h1 className="h1" style={{margin:"0 auto 16px",maxWidth:"820px",fontSize:"50px",lineHeight:"1.25"}}>আপনার নার্সিং ক্যারিয়ারের পরের ধাপ এখানেই</h1>
<p style={{margin:"0 auto 32px",maxWidth:"620px",fontSize:"19px",lineHeight:"1.65",color:"#F3D9E8"}}>নিয়োগ বিজ্ঞপ্তি, রেজাল্ট, প্রস্তুতি ও CV সেবা, সব এক জায়গায়।</p>
<div className="srch" style={{display:"flex",gap:"10px",maxWidth:"720px",margin:"0 auto",background:"#fff",padding:"10px",borderRadius:"16px",boxSizing:"border-box"}}>
<label htmlFor="q" style={{position:"absolute",left:"-9999px"}}>খুঁজুন</label>
<input id="q" placeholder="পদ, হাসপাতাল বা জেলা লিখুন" style={{flex:"1",minHeight:"52px",padding:"0 16px",border:"0",font:"inherit",fontSize:"17px",color:"#2A1E27",outline:"none",minWidth:"0"}} />
<button style={{minHeight:"52px",padding:"0 36px",background:"#B0006D",color:"#fff",border:"0",borderRadius:"10px",font:"inherit",fontSize:"17px",fontWeight:"700",cursor:"pointer"}}>খুঁজুন</button>
</div>
</div>
</section>

<section className="wrap" style={{marginTop:"-90px",position:"relative"}}>
<div className="tiles"><a href="#" className="tile"><span className="ico"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg></span><span className="tt">চাকরি</span><span className="td">সরকারি ও বেসরকারি</span></a><a href="#" className="tile"><span className="ico"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><rect x="4" y="3" width="16" height="18" rx="2"/></svg></span><span className="tt">রেজাল্ট</span><span className="td">ফলাফল দেখুন</span></a><a href="#" className="tile"><span className="ico"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5M12 17h.01"/></svg></span><span className="tt">MCQ</span><span className="td">পরীক্ষার প্রস্তুতি</span></a><a href="#" className="tile"><span className="ico"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM18 9h2v9a2 2 0 0 1-2 2M8 8h7M8 12h7M8 16h4"/></svg></span><span className="tt">নিউজ</span><span className="td">নার্সিং ও স্বাস্থ্য</span></a><a href="#" className="tile"><span className="ico"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 8h6"/></svg></span><span className="tt">আর্টিকেল</span><span className="td">শিক্ষা ও পেশাগত তথ্য</span></a><a href="#" className="tile"><span className="ico"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M7.5 17c.8-2 2.4-3 4.5-3s3.7 1 4.5 3"/></svg></span><span className="tt">CV সার্ভিস</span><span className="td">CV, কভার লেটার</span></a></div>
</section>

<section className="wrap" style={{paddingTop:"64px"}}>
<div className="sh"><h2>সর্বশেষ নিয়োগ বিজ্ঞপ্তি</h2><a href="#">সব দেখুন →</a></div>
<a href="#" className="job"><span className="lg">স</span><span className="jm"><span className="jt">স্টাফ নার্স</span><span className="jo">[হাসপাতালের নাম] · ঢাকা</span></span><span className="jr"><span className="tg">সরকারি</span><span className="dl">শেষ: [তারিখ]</span></span></a><a href="#" className="job"><span className="lg">স</span><span className="jm"><span className="jt">সিনিয়র স্টাফ নার্স</span><span className="jo">[হাসপাতালের নাম] · চট্টগ্রাম</span></span><span className="jr"><span className="tg">বেসরকারি</span><span className="dl">শেষ: [তারিখ]</span></span></a><a href="#" className="job"><span className="lg">ম</span><span className="jm"><span className="jt">মিডওয়াইফ</span><span className="jo">[প্রতিষ্ঠানের নাম] · সিলেট</span></span><span className="jr"><span className="tg">এনজিও</span><span className="dl">শেষ: [তারিখ]</span></span></a><a href="#" className="job"><span className="lg">ন</span><span className="jm"><span className="jt">নার্সিং ইন্সট্রাক্টর</span><span className="jo">[ইনস্টিটিউটের নাম] · রাজশাহী</span></span><span className="jr"><span className="tg">সরকারি</span><span className="dl">শেষ: [তারিখ]</span></span></a>
</section>

<section className="wrap" style={{paddingTop:"40px"}}>
<div className="two" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"24px"}}>
<div className="panel"><div className="sh"><h2>রেজাল্ট</h2><a href="#">সব →</a></div><a href="#" className="rw"><span>[পরীক্ষার নাম] ফলাফল</span><span className="mu">[তারিখ]</span></a><a href="#" className="rw"><span>[পরীক্ষার নাম] ফলাফল</span><span className="mu">[তারিখ]</span></a><a href="#" className="rw"><span>[পরীক্ষার নাম] ফলাফল</span><span className="mu">[তারিখ]</span></a><a href="#" className="rw"><span>[পরীক্ষার নাম] ফলাফল</span><span className="mu">[তারিখ]</span></a></div>
<div className="panel"><div className="sh"><h2>নিউজ</h2><a href="#">সব →</a></div><a href="#" className="rw"><span>[নার্সিং বা স্বাস্থ্য বিষয়ক শিরোনাম]</span><span className="mu">[তারিখ]</span></a><a href="#" className="rw"><span>[নার্সিং বা স্বাস্থ্য বিষয়ক শিরোনাম]</span><span className="mu">[তারিখ]</span></a><a href="#" className="rw"><span>[নার্সিং বা স্বাস্থ্য বিষয়ক শিরোনাম]</span><span className="mu">[তারিখ]</span></a><a href="#" className="rw"><span>[নার্সিং বা স্বাস্থ্য বিষয়ক শিরোনাম]</span><span className="mu">[তারিখ]</span></a></div>
</div>
</section>

<section className="wrap" style={{padding:"56px 24px 72px"}}>
<div style={{background:"#B0006D",color:"#fff",borderRadius:"24px",padding:"44px",display:"flex",flexWrap:"wrap",gap:"24px",alignItems:"center",justifyContent:"space-between"}}>
<div style={{maxWidth:"620px"}}><h2 style={{margin:"0 0 10px",fontSize:"30px"}}>একটি নির্ভুল CV, ভালো সুযোগের প্রথম ধাপ</h2><p style={{margin:"0",lineHeight:"1.65",color:"#FBE4F1",fontSize:"18px"}}>CV তৈরি, রিভিউ ও কভার লেটার, আমরা আপনার হয়ে করে দেব।</p></div>
<a href="#" style={{minHeight:"52px",boxSizing:"border-box",display:"flex",alignItems:"center",padding:"0 32px",background:"#fff",color:"#8A0053",borderRadius:"12px",fontWeight:"700",fontSize:"17px"}}>সার্ভিস দেখুন</a>
</div>
</section>

<footer style={{background:"#7A0049",color:"#fff",padding:"56px 0 32px"}}>
<div className="wrap" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"36px"}}>
<div><div className="fh">BD Nursing Jobs</div><p style={{margin:"0",color:"#F3D9E8",lineHeight:"1.7"}}>বাংলাদেশের নার্সিং ও হেলথকেয়ার পেশাজীবীদের জন্য তথ্যভিত্তিক প্ল্যাটফর্ম।</p></div>
<div className="fl"><div className="fh">লিংক</div><a href="#">চাকরি</a><a href="#">রেজাল্ট</a><a href="#">MCQ</a><a href="#">CV সার্ভিস</a></div>
<div className="fl"><div className="fh">তথ্য</div><a href="#">আমাদের সম্পর্কে</a><a href="#">যোগাযোগ</a><a href="#">প্রাইভেসি পলিসি</a><a href="#">শর্তাবলী</a><a href="#">ডিসক্লেইমার</a></div>
</div>
<p className="wrap" style={{margin:"40px auto 0",color:"#E9BDD6",fontSize:"14px"}}>© BD Nursing Jobs</p>
</footer>
</div>
    </>
  );
}
