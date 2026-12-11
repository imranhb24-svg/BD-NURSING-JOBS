import type { Metadata } from "next";
import SiteShell from "../components/SiteShell";
import PageHead from "../components/PageHead";
import AiCvReviewer from "../components/AiCvReviewer";
import { waLink } from "../site";

export const metadata: Metadata = {
  title: "CV ও ক্যারিয়ার সার্ভিস | BD Nursing Jobs",
  description: "নার্সদের জন্য CV তৈরি, রিভিউ, কভার লেটার ও চাকরিতে আবেদন সেবা।",
};

const services = [
  { t: "CV তৈরি", d: "আপনার তথ্য থেকে নার্সিং পেশার উপযোগী পরিপাটি, নির্ভুল CV।", name: "CV তৈরি" },
  { t: "CV রিভিউ ও উন্নয়ন", d: "আপনার বর্তমান CV দেখে ভুল ঠিক করে আরও গোছানো করে দেওয়া।", name: "CV রিভিউ" },
  { t: "কভার লেটার", d: "পদ ও প্রতিষ্ঠান অনুযায়ী আলাদা কভার লেটার।", name: "কভার লেটার" },
  { t: "চাকরিতে আবেদন", d: "সরকারি ও বেসরকারি চাকরিতে আপনার হয়ে নির্ভুলভাবে আবেদন।", name: "চাকরিতে আবেদন" },
];

const steps = [
  "WhatsApp-এ কোন সেবা লাগবে জানান",
  "প্রয়োজনীয় তথ্য ও কাগজপত্র পাঠান",
  "প্রথম খসড়া দেখে মতামত দিন",
  "চূড়ান্ত ফাইল বুঝে নিন",
];

export default function Page() {
  return (
    <SiteShell>
      <PageHead
        title="CV ও ক্যারিয়ার সার্ভিস"
        crumb="CV সার্ভিস"
        intro="আপনার সময় বাঁচান, ভুলহীন কাগজপত্রে সুযোগ কাজে লাগান।"
      />

      <section className="wrap" style={{ marginTop: -28, position: "relative" }}>
        <div className="cgrid">
          {services.map((s) => (
            <div key={s.t} className="scard">
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <span className="price">[দাম] টাকা</span>
              <a
                className="btnp"
                style={{ marginTop: "auto" }}
                href={waLink(`আমি "${s.name}" সেবা অর্ডার করতে চাই।`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                অর্ডার করুন
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* নতুন যুক্ত করা AI CV রিভিউ সেকশন */}
      <section className="wrap" style={{ paddingTop: 48 }}>
        <AiCvReviewer />
      </section>

      <section className="wrap" style={{ paddingTop: 56 }}>
        <h2 style={{ margin: "0 0 20px", fontSize: 26 }}>কীভাবে অর্ডার করবেন</h2>
        <div className="panel">
          {steps.map((s, i) => (
            <div key={s} className="step">
              <span className="num">{(i + 1).toLocaleString("bn-BD")}</span>
              <span style={{ paddingTop: 7, fontSize: 18 }}>{s}</span>
            </div>
          ))}
        </div>
        <p style={{ color: "#6B5863", lineHeight: 1.7 }}>
          আপনার ব্যক্তিগত তথ্য শুধু কাজের জন্য ব্যবহার করা হবে, অন্য কাউকে দেওয়া হবে না।
        </p>
      </section>
    </SiteShell>
  );
}
