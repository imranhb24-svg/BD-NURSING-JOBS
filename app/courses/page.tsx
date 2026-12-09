import type { Metadata } from "next";
import SiteShell from "../components/SiteShell";
import PageHead from "../components/PageHead";

export const metadata: Metadata = { title: "অনলাইন কোর্স | BD Nursing Jobs", description: "নার্সদের দক্ষতা বাড়ানোর অনলাইন কোর্স।" };

export default function Page() {
  return (
    <SiteShell>
      <PageHead title="অনলাইন কোর্স" crumb="অনলাইন কোর্স" intro="নার্সদের দক্ষতা বাড়ানোর কোর্স শীঘ্রই আসছে।" />
      <section className="wrap" style={{ marginTop: -28, position: "relative" }}>
        <div className="panel" style={{ textAlign: "center", padding: 40 }}>
          <span className="soon">শীঘ্রই আসছে</span>
          <p style={{ margin: "14px 0 0", color: "#4B3A45", lineHeight: 1.8 }}>কোর্স চালু হলে এখানে জানানো হবে। আপডেট পেতে সাইটের নিউজ পাতা দেখুন।</p>
        </div>
      </section>
    </SiteShell>
  );
}
