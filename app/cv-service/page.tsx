
import type { Metadata } from "next";
import SiteShell from "../components/SiteShell";
import PageHead from "../components/PageHead";
import { waLink } from "../site";

export const metadata: Metadata = {
  title: "CV ও ক্যারিয়ার সার্ভিস | Bdnursingjobs",
  description:
    "নার্সদের জন্য প্রফেশনাল CV তৈরি, CV রিভিউ, কভার লেটার এবং সরকারি ও বেসরকারি চাকরিতে আবেদন সহযোগিতা।",
};

const services = [
  {
    t: "প্রফেশনাল CV তৈরি",
    d: "আপনার শিক্ষাগত যোগ্যতা, অভিজ্ঞতা ও দক্ষতা অনুযায়ী নার্সিং পেশার উপযোগী প্রফেশনাল CV তৈরি।",
    name: "প্রফেশনাল CV তৈরি",
  },
  {
    t: "CV রিভিউ ও ভুল সংশোধন",
    d: "আপনার বর্তমান CV পরীক্ষা করে বানান, তথ্য, ফরম্যাট ও অন্যান্য ভুল শনাক্ত করে সংশোধনের পরামর্শ।",
    name: "CV রিভিউ ও ভুল সংশোধন",
  },
  {
    t: "CV আপডেট ও ফরম্যাটিং",
    d: "পুরোনো CV-তে নতুন অভিজ্ঞতা, প্রশিক্ষণ ও যোগ্যতা যুক্ত করে আরও সুন্দর ও গোছানো ফরম্যাট তৈরি।",
    name: "CV আপডেট ও ফরম্যাটিং",
  },
  {
    t: "কভার লেটার তৈরি",
    d: "নির্দিষ্ট পদ, প্রতিষ্ঠান ও চাকরির বিজ্ঞপ্তি অনুযায়ী প্রফেশনাল কভার লেটার তৈরি।",
    name: "কভার লেটার তৈরি",
  },
  {
    t: "সরকারি চাকরিতে আবেদন",
    d: "সরকারি চাকরির বিজ্ঞপ্তি অনুযায়ী আবেদন ফরম পূরণ ও অনলাইন আবেদন প্রক্রিয়ায় সহযোগিতা।",
    name: "সরকারি চাকরিতে আবেদন",
  },
  {
    t: "বেসরকারি চাকরিতে আবেদন",
    d: "বেসরকারি হাসপাতাল, ক্লিনিক ও অন্যান্য প্রতিষ্ঠানে চাকরির আবেদন প্রস্তুত ও জমা দেওয়ার সহযোগিতা।",
    name: "বেসরকারি চাকরিতে আবেদন",
  },
  {
    t: "অনলাইন আবেদন ও ডকুমেন্ট প্রস্তুতি",
    d: "চাকরির আবেদন সংক্রান্ত প্রয়োজনীয় তথ্য, কাগজপত্র ও ডকুমেন্ট প্রস্তুত করতে সহযোগিতা।",
    name: "অনলাইন আবেদন ও ডকুমেন্ট প্রস্তুতি",
  },
];

const steps = [
  "WhatsApp-এ আপনার প্রয়োজনীয় সার্ভিসটি নির্বাচন করে জানান।",
  "প্রয়োজনীয় তথ্য ও কাগজপত্র আমাদের কাছে পাঠান।",
  "কাজের ধরন ও মূল্য সম্পর্কে বিস্তারিত জেনে নিশ্চিত করুন।",
  "প্রস্তুতকৃত কাজ যাচাই করে চূড়ান্ত ফাইল গ্রহণ করুন।",
];

export default function Page() {
  return (
    <SiteShell>
      <PageHead
        title="CV ও ক্যারিয়ার সার্ভিস"
        crumb="CV সার্ভিস"
        intro="আপনার ক্যারিয়ারকে এগিয়ে নিতে প্রয়োজনীয় প্রফেশনাল সেবা এখন এক জায়গায়।"
      />

      <section
        className="wrap"
        style={{ marginTop: -28, position: "relative" }}
      >
        <div className="cgrid">
          {services.map((s) => (
            <div key={s.t} className="scard">
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <span className="price">[দাম] টাকা</span>
              <a
                className="btnp"
                style={{ marginTop: "auto" }}
                href={waLink(
                  `আমি "${s.name}" সার্ভিসটি নিতে চাই। বিস্তারিত জানাবেন।`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                অর্ডার করুন
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 56 }}>
        <h2 style={{ margin: "0 0 20px", fontSize: 26 }}>
          কীভাবে অর্ডার করবেন
        </h2>

        <div className="panel">
          {steps.map((s, i) => (
            <div key={s} className="step">
              <span className="num">
                {(i + 1).toLocaleString("bn-BD")}
              </span>
              <span style={{ paddingTop: 7, fontSize: 18 }}>
                {s}
              </span>
            </div>
          ))}
        </div>

        <p style={{ color: "#6B5863", lineHeight: 1.7 }}>
          আপনার ব্যক্তিগত তথ্য ও ডকুমেন্টের গোপনীয়তা রক্ষা করা হবে।
          আপনার অনুমতি ছাড়া এসব তথ্য অন্য কারও সঙ্গে শেয়ার করা হবে না।
          চাকরির আবেদনের ক্ষেত্রে প্রদত্ত তথ্যের সঠিকতা নিশ্চিত করা
          আবেদনকারীর দায়িত্ব।
        </p>
      </section>
    </SiteShell>
  );
}
