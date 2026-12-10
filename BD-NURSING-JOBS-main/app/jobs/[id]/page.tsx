import Link from "next/link";
import SiteShell, { AdSlot } from "../../components/SiteShell";
import PageHead from "../../components/PageHead";
import { sbGet, fmtDate } from "../../lib/supabase";
import { waLink } from "../../site";
import type { Job } from "../data";

export const dynamic = "force-dynamic";

export default async function JobDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = /^\d+$/.test(id) ? (await sbGet<Job>("jobs", `id=eq.${id}&limit=1`))[0] : undefined;

  if (!job) {
    return (
      <SiteShell>
        <PageHead title="বিজ্ঞপ্তি পাওয়া যায়নি" crumb="চাকরি" />
        <section className="wrap" style={{ marginTop: -28, position: "relative" }}>
          <div className="panel"><Link href="/jobs" style={{ color: "#B0006D", fontWeight: 600 }}>← সব চাকরি দেখুন</Link></div>
        </section>
      </SiteShell>
    );
  }

  const rows: [string, string][] = [
    ["প্রতিষ্ঠান", job.org],
    ["ধরন", job.type],
    ["জেলা", job.district ?? "—"],
    ["বেতন", job.salary ?? "—"],
    ["আবেদনের শেষ তারিখ", fmtDate(job.deadline)],
  ];

  return (
    <SiteShell>
      <PageHead title={job.title} crumb="চাকরি" />
      <section className="wrap" style={{ marginTop: -28, position: "relative" }}>
        <div className="panel">
          {rows.map(([k, v]) => (
            <div key={k} className="rw"><span style={{ color: "#6B5863" }}>{k}</span><span style={{ fontWeight: 600, textAlign: "right" }}>{v}</span></div>
          ))}
          {job.description && <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.85, fontSize: 17, marginTop: 20 }}>{job.description}</p>}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 20 }}>
            {job.apply_url && <a className="btnp" href={job.apply_url} target="_blank" rel="noopener noreferrer">আবেদন করুন</a>}
            <a className="btno" href={waLink(`আমি এই চাকরিতে আবেদন সেবা চাই: ${job.title} (${job.org})`)} target="_blank" rel="noopener noreferrer">আমাদের মাধ্যমে আবেদন করুন</a>
          </div>
        </div>
        <div style={{ margin: "20px 0" }}><AdSlot /></div>
      </section>
    </SiteShell>
  );
}
