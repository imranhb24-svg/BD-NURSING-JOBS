import type { Metadata } from "next";
import SiteShell from "../components/SiteShell";
import PageHead from "../components/PageHead";

export const metadata: Metadata = { title: "MCQ প্রস্তুতি | BD Nursing Jobs", description: "নার্সিং নিয়োগ পরীক্ষার MCQ প্রস্তুতি।" };

const subjects = ["অ্যানাটমি", "ফিজিওলজি", "ফান্ডামেন্টাল অব নার্সিং", "মেডিকেল-সার্জিক্যাল নার্সিং", "মিডওয়াইফারি", "কমিউনিটি হেলথ নার্সিং", "ফার্মাকোলজি", "মাইক্রোবায়োলজি"];

export default function Page() {
  return (
    <SiteShell>
      <PageHead title="MCQ প্রস্তুতি" crumb="MCQ" intro="নিয়োগ পরীক্ষার জন্য বিষয়ভিত্তিক প্রশ্ন অনুশীলন।" />
      <section className="wrap" style={{ marginTop: -28, position: "relative" }}>
        <div className="cgrid">
          {subjects.map((s) => (
            <div key={s} className="scard">
              <h3>{s}</h3>
              <p>বিষয়ভিত্তিক MCQ ও উত্তর।</p>
              <span className="soon">শীঘ্রই আসছে</span>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
