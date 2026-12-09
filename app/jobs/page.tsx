import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "../components/SiteShell";
import JobsList from "./JobsList";

export const metadata: Metadata = {
  title: "নার্সিং চাকরির নিয়োগ বিজ্ঞপ্তি | BD Nursing Jobs",
  description: "বাংলাদেশের সরকারি ও বেসরকারি নার্সিং চাকরির সর্বশেষ নিয়োগ বিজ্ঞপ্তি।",
};

export default function JobsPage() {
  return (
    <SiteShell>
      <section className="pagehead">
        <div className="wrap">
          <div className="crumb"><Link href="/">হোম</Link> / চাকরি</div>
          <h1 style={{ margin: 0, fontSize: 38, lineHeight: 1.3 }}>নার্সিং চাকরির নিয়োগ বিজ্ঞপ্তি</h1>
        </div>
      </section>
      <JobsList />
    </SiteShell>
  );
}
