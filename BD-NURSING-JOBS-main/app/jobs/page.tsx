import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "../components/SiteShell";
import JobsList from "./JobsList";
import { sbGet } from "../lib/supabase";
import type { Job } from "./data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "নার্সিং চাকরির নিয়োগ বিজ্ঞপ্তি | BD Nursing Jobs",
  description: "বাংলাদেশের সরকারি ও বেসরকারি নার্সিং চাকরির সর্বশেষ নিয়োগ বিজ্ঞপ্তি।",
};

export default async function JobsPage({ searchParams }: { searchParams?: Promise<{ q?: string; type?: string }> }) {
  const sp = searchParams ? await searchParams : undefined;
  const jobs = await sbGet<Job>("jobs", "order=created_at.desc");
  return (
    <SiteShell>
      <section className="pagehead">
        <div className="wrap">
          <div className="crumb"><Link href="/">হোম</Link> / চাকরি</div>
          <h1 style={{ margin: 0, fontSize: 38, lineHeight: 1.3 }}>নার্সিং চাকরির নিয়োগ বিজ্ঞপ্তি</h1>
        </div>
      </section>
      <JobsList jobs={jobs} initialQ={sp?.q ?? ""} initialType={sp?.type ?? "সব"} />
    </SiteShell>
  );
}
