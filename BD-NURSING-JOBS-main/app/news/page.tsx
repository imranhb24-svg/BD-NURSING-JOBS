import type { Metadata } from "next";
import ListPage from "../components/ListPage";
import { sbGet, fmtDate, type Row } from "../lib/supabase";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "নিউজ | BD Nursing Jobs", description: "নার্সিং ও স্বাস্থ্য বিষয়ক সর্বশেষ সংবাদ।" };

export default async function Page() {
  const rows = await sbGet<Row>("news", "order=created_at.desc");
  const items = rows.map((r) => ({ title: r.title, date: fmtDate(r.published_on ?? r.created_at), tag: "সংবাদ", href: `/news/${r.id}` }));
  return <ListPage title="নিউজ" crumb="নিউজ" intro="নার্সিং ও স্বাস্থ্য বিষয়ক সর্বশেষ সংবাদ।" items={items} />;
}
