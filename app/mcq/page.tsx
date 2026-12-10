import type { Metadata } from "next";
import SiteShell from "../components/SiteShell";
import PageHead from "../components/PageHead";
import ExamClient from "./ExamClient";

export const metadata: Metadata = {
  title: "অনলাইন MCQ পরীক্ষা | BD Nursing Jobs",
  description: "নার্সিং নিয়োগ পরীক্ষার জন্য অনলাইনে সময় ধরে MCQ মডেল টেস্ট দিন এবং তাৎক্ষণিক ফলাফল দেখুন।",
};

export default function Page() {
  return (
    <SiteShell>
      <PageHead title="অনলাইন MCQ পরীক্ষা" crumb="MCQ পরীক্ষা" intro="সময় ধরে পরীক্ষা দিন, উত্তর জমা দিন এবং তাৎক্ষণিক ফলাফল দেখুন।" />
      <ExamClient />
    </SiteShell>
  );
}
