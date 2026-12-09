import Link from "next/link";
import SiteHeader from "./SiteHeader";
import { css } from "./siteCss";

export function AdSlot() {
  return <div className="ad">বিজ্ঞাপন · Google AdSense স্থান (৭২৮×৯০ / রেসপন্সিভ)</div>;
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <style>{css}</style>
      <SiteHeader />
      <div className="wrap" style={{ padding: "16px 24px" }}>
        <AdSlot />
      </div>
      {children}
      <footer style={{ background: "#7A0049", color: "#fff", padding: "56px 0 32px", marginTop: 72 }}>
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 36 }}>
          <div>
            <div className="fh">BD Nursing Jobs</div>
            <p style={{ margin: 0, color: "#F3D9E8", lineHeight: 1.7 }}>বাংলাদেশের নার্সিং ও হেলথকেয়ার পেশাজীবীদের জন্য তথ্যভিত্তিক প্ল্যাটফর্ম।</p>
          </div>
          <div className="fl">
            <div className="fh">লিংক</div>
            <Link href="/jobs">চাকরি</Link><Link href="/cv-service">CV তৈরি</Link><Link href="/news">নিউজ</Link><Link href="/results">রেজাল্ট</Link><Link href="/mcq">ফ্রি MCQ পরীক্ষা</Link><Link href="/articles">আর্টিকেল</Link>
          </div>
          <div className="fl">
            <div className="fh">তথ্য</div>
            <Link href="/about">আমাদের সম্পর্কে</Link><Link href="/contact">যোগাযোগ</Link><Link href="/privacy">প্রাইভেসি পলিসি</Link><Link href="/terms">শর্তাবলী</Link><Link href="/disclaimer">ডিসক্লেইমার</Link>
          </div>
        </div>
        <p className="wrap" style={{ margin: "40px auto 0", color: "#E9BDD6", fontSize: 14 }}>© BD Nursing Jobs</p>
      </footer>
    </div>
  );
}
