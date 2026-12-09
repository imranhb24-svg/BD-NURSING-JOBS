import type { Metadata } from "next";
import ListPage from "../components/ListPage";

export const metadata: Metadata = { title: "নিউজ | BD Nursing Jobs", description: "নার্সিং ও স্বাস্থ্য বিষয়ক সর্বশেষ সংবাদ।" };

// নমুনা তথ্য। পরে ডাটাবেস থেকে আসবে।
const items = Array.from({ length: 8 }, () => ({ title: "[নার্সিং বা স্বাস্থ্য বিষয়ক শিরোনাম]", date: "[তারিখ]", tag: "সংবাদ" }));

export default function Page() {
  return <ListPage title="নিউজ" crumb="নিউজ" intro="নার্সিং ও স্বাস্থ্য বিষয়ক সর্বশেষ সংবাদ।" items={items} />;
}
