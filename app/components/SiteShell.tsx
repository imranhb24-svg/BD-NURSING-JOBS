import Link from "next/link";
import SiteHeader from "./SiteHeader";
import AdSlot from "./AdSlot";
import Announcement from "./Announcement";
import SocialIcons from "./SocialIcons";
import Ico from "./xicons";
import { css } from "./siteCss";
import { LOGO_WHITE, LOGO_W, LOGO_H, FAVICON } from "./logoData";
import { site } from "../site";

export { AdSlot };

export default function SiteShell({ children, ad = true }: { children: React.ReactNode; ad?: boolean }) {
  const phone = /^\d+$/.test(site.whatsapp) ? `+${site.whatsapp}` : "";
  const arrow = <Ico name="arrow" size={14} />;
  return (
    <div className="site">
      <link rel="icon" href={FAVICON} />
      <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <style>{css}</style>
      <div className="xtop">
        <div className="wrap xtopin">
          <Announcement />
          <span className="xtr">
            <span className="xtl"><Link href="/contact">যোগাযোগ</Link><i /><Link href="/about">আমাদের সম্পর্কে</Link></span>
            <SocialIcons />
          </span>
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
            <img src={LOGO_WHITE} width={LOGO_W} height={LOGO_H} alt="BDNursingJobs" style={{ height: 46, width: "auto", maxWidth: "100%" }} />
            <p style={{ margin: "14px 0 0", color: "#F3D9E8", lineHeight: 1.75, fontSize: 17 }}>বাংলাদেশের নার্সদের জন্য একটি নির্ভরযোগ্য চাকরি ও ক্যারিয়ার প্ল্যাটফর্ম।</p>
          </div>
          <div className="fl">
            <div className="fh">দ্রুত লিংক</div>
            <Link href="/">{arrow}হোম</Link><Link href="/jobs">{arrow}চাকরি</Link><Link href="/cv-service">{arrow}CV তৈরি</Link><Link href="/news">{arrow}নিউজ</Link>
          </div>
          <div className="fl">
            <div className="fh">গুরুত্বপূর্ণ লিংক</div>
            <Link href="/results">{arrow}রেজাল্ট</Link><Link href="/mcq">{arrow}MCQ পরীক্ষা</Link><Link href="/articles">{arrow}ক্যারিয়ার গাইড</Link><Link href="/contact">{arrow}যোগাযোগ</Link>
          </div>
          <div className="fl">
            <div className="fh">যোগাযোগ</div>
            <span><Ico name="mail" size={18} />{site.email}</span>
            <span><Ico name="pin" size={18} />ঢাকা, বাংলাদেশ</span>
            {phone && <span><Ico name="phone" size={18} />{phone}</span>}
            <SocialIcons big />
          </div>
        </div>
        <div className="wrap xfbot">
          <span className="xfl"><span>© {new Date().getFullYear()} BD Nursing Jobs. সর্বস্বত্ব সংরক্ষিত</span><Link href="/privacy">গোপনীয়তা নীতি</Link><Link href="/terms">ব্যবহারের শর্তাবলী</Link><Link href="/about">আমাদের সম্পর্কে</Link><Link href="/disclaimer">ডিসক্লেইমার</Link></span>
          <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>Made with <span style={{ color: "#FF3B6B", display: "inline-flex" }}><Ico name="heart" size={16} fill /></span> for Nurses of Bangladesh</span>
        </div>
      </footer>
    </div>
  );
}
