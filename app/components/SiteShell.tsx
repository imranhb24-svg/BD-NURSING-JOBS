import Link from "next/link";
import SiteHeader from "./SiteHeader";
import AdSlot from "./AdSlot";
import Announcement from "./Announcement";
import SocialIcons from "./SocialIcons";
import Ico from "./xicons";
import { css } from "./siteCss";
import { LOGO_WHITE, LOGO_W, LOGO_H, FAVICON } from "./logoData";
import { site, waLink } from "../site";

export { AdSlot };

export default function SiteShell({ children, ad = true }: { children: React.ReactNode; ad?: boolean }) {
  return (
    <div className="site">
      <link rel="icon" href={FAVICON} />
      <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <style>{css}</style>
      <div className="xtop">
        <div className="wrap xtopin">
          <Announcement />
          <SocialIcons />
        </div>
      </div>
      <SiteHeader />
      {ad && (
        <div className="wrap" style={{ padding: "16px 24px" }}>
          <AdSlot />
        </div>
      )}
      {children}
      <footer className="xfoot">
        <div className="wrap xfgrid">
          <div>
            <img src={LOGO_WHITE} width={LOGO_W} height={LOGO_H} alt="BDNursingJobs" style={{ height: 44, width: "auto", maxWidth: "100%" }} />
            <p style={{ margin: "14px 0 0", color: "#F3D9E8", lineHeight: 1.7 }}>বাংলাদেশের নার্সদের জন্য একটি নির্ভরযোগ্য চাকরি ও ক্যারিয়ার প্ল্যাটফর্ম।</p>
          </div>
          <div className="fl">
            <div className="fh">দ্রুত লিংক</div>
            <Link href="/">হোম</Link><Link href="/jobs">চাকরি</Link><Link href="/cv-service">CV তৈরি</Link><Link href="/news">নিউজ</Link>
          </div>
          <div className="fl">
            <div className="fh">গুরুত্বপূর্ণ লিংক</div>
            <Link href="/results">রেজাল্ট</Link><Link href="/mcq">MCQ পরীক্ষা</Link><Link href="/articles">আর্টিকেল</Link><Link href="/contact">যোগাযোগ</Link>
          </div>
          <div className="fl">
            <div className="fh">যোগাযোগ</div>
            <span style={{ display: "flex", gap: 8, alignItems: "center" }}><Ico name="mail" size={18} />{site.email}</span>
            <a href={waLink("আসসালামু আলাইকুম")} target="_blank" rel="noopener noreferrer" style={{ display: "flex", gap: 8, alignItems: "center" }}><Ico name="wa" size={18} />WhatsApp-এ মেসেজ দিন</a>
            <SocialIcons size={18} />
          </div>
        </div>
        <div className="wrap xfbot">
          <span>© {new Date().getFullYear()} BD Nursing Jobs. সর্বস্বত্ব সংরক্ষিত</span>
          <span className="xfl"><Link href="/privacy">প্রাইভেসি পলিসি</Link><Link href="/terms">শর্তাবলী</Link><Link href="/disclaimer">ডিসক্লেইমার</Link><Link href="/about">আমাদের সম্পর্কে</Link></span>
        </div>
      </footer>
    </div>
  );
}
