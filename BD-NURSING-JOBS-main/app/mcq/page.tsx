import type { Metadata } from "next";
import SiteShell from "../components/SiteShell";
import PageHead from "../components/PageHead";
import ExamClient from "./ExamClient";

export const metadata: Metadata = {
  title: "ফ্রি MCQ পরীক্ষা | BDNURSINGJOBS",
  description: "নার্সিং নিয়োগ পরীক্ষার জন্য অনলাইন MCQ মডেল টেস্ট।",
};

export default function Page() {
  return (
    <SiteShell>
      <PageHead title="ফ্রি MCQ পরীক্ষা" crumb="MCQ পরীক্ষা" intro="নিয়োগ পরীক্ষার প্রস্তুতির জন্য অনলাইন মডেল টেস্টে অংশ নিন।" />
      <section className="wrap" style={{ marginTop: -28, position: "relative" }}>
        <ExamClient />
      </section>
    </SiteShell>
  );
}
