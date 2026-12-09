import type { Metadata } from "next";
import ListPage from "../components/ListPage";
import { sbGet, fmtDate, type Row } from "../lib/supabase";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "আর্টিকেল | BD Nursing Jobs", description: "নার্সিং শিক্ষা ও পেশাগত বিষয়ে প্রয়োজনীয় লেখা।" };

export default async function Page() {
  const rows = await sbGet<Row>("articles", "order=created_at.desc");
  const items = rows.map((r) => ({ title: r.title, date: fmtDate(r.published_on ?? r.created_at), tag: "আর্টিকেল", href: `/articles/${r.id}` }));
  return <ListPage title="আর্টিকেল" crumb="আর্টিকেল" intro="নার্সিং শিক্ষা ও পেশাগত বিষয়ে প্রয়োজনীয় লেখা।" items={items} />;
}
