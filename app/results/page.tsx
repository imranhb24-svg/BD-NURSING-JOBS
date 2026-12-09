import type { Metadata } from "next";
import ListPage from "../components/ListPage";
import { sbGet, fmtDate, type Row } from "../lib/supabase";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "রেজাল্ট | BD Nursing Jobs", description: "নিয়োগ ও পরীক্ষার সর্বশেষ ফলাফল এক জায়গায়।" };

export default async function Page() {
  const rows = await sbGet<Row>("results", "order=created_at.desc");
  const items = rows.map((r) => ({ title: r.title, date: fmtDate(r.published_on ?? r.created_at), tag: "ফলাফল", href: `/results/${r.id}` }));
  return <ListPage title="রেজাল্ট" crumb="রেজাল্ট" intro="নিয়োগ ও পরীক্ষার সর্বশেষ ফলাফল এক জায়গায়।" items={items} />;
}
