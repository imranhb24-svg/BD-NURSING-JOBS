import type { Metadata } from "next";
import ListPage from "../components/ListPage";

export const metadata: Metadata = { title: "আর্টিকেল | BD Nursing Jobs", description: "নার্সিং শিক্ষা ও পেশাগত বিষয়ে প্রয়োজনীয় লেখা।" };

// নমুনা তথ্য। পরে ডাটাবেস থেকে আসবে।
const items = Array.from({ length: 8 }, () => ({ title: "[আর্টিকেলের শিরোনাম]", date: "[তারিখ]", tag: "আর্টিকেল" }));

export default function Page() {
  return <ListPage title="আর্টিকেল" crumb="আর্টিকেল" intro="নার্সিং শিক্ষা ও পেশাগত বিষয়ে প্রয়োজনীয় লেখা।" items={items} />;
}
