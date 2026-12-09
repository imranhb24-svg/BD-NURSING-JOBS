import type { Metadata } from "next";
import ListPage from "../components/ListPage";

export const metadata: Metadata = { title: "রেজাল্ট | BD Nursing Jobs", description: "নিয়োগ ও পরীক্ষার সর্বশেষ ফলাফল এক জায়গায়।" };

// নমুনা তথ্য। পরে ডাটাবেস থেকে আসবে।
const items = Array.from({ length: 8 }, () => ({ title: "[পরীক্ষার নাম] ফলাফল প্রকাশ", date: "[তারিখ]", tag: "ফলাফল" }));

export default function Page() {
  return <ListPage title="রেজাল্ট" crumb="রেজাল্ট" intro="নিয়োগ ও পরীক্ষার সর্বশেষ ফলাফল এক জায়গায়।" items={items} />;
}
